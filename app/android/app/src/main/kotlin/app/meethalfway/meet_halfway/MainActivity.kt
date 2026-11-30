package app.meethalfway.meet_halfway

import io.flutter.embedding.android.FlutterActivity
import io.flutter.embedding.engine.FlutterEngine
import io.flutter.plugin.common.MethodChannel
import com.google.firebase.Firebase
import com.google.firebase.FirebaseApp
import com.google.firebase.FirebaseOptions
import com.google.firebase.ai.ai
import com.google.firebase.ai.OnDeviceConfig
import com.google.firebase.ai.InferenceMode
import com.google.firebase.ai.ondevice.FirebaseAIOnDevice
import com.google.firebase.ai.ondevice.OnDeviceModelStatus
import com.google.firebase.ai.ondevice.DownloadStatus
import com.google.firebase.ai.type.GenerativeBackend
import com.google.firebase.ai.type.PublicPreviewAPI
import kotlinx.coroutines.*

@OptIn(PublicPreviewAPI::class)
class MainActivity : FlutterActivity() {
    private val localScope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private var localJob: Job? = null
    private var localConfig: Map<*, *>? = null

    override fun configureFlutterEngine(flutterEngine: FlutterEngine) {
        super.configureFlutterEngine(flutterEngine)
        MethodChannel(flutterEngine.dartExecutor.binaryMessenger, "app.meethalfway/firebase-local")
            .setMethodCallHandler { call, result ->
                if (call.method == "cancel" || call.method == "release") {
                    localJob?.cancel()
                    result.success(emptyMap<String, Any>())
                    return@setMethodCallHandler
                }
                if (call.method == "progress") {
                    result.success(mapOf("progress" to 0))
                    return@setMethodCallHandler
                }
                val job = localScope.launch {
                    try {
                        when (call.method) {
                            "status" -> {
                                localConfig = (call.argument<Map<String, Any>>("config"))?.get("android") as? Map<*, *>
                                val status = FirebaseAIOnDevice.checkStatus()
                                result.success(mapOf(
                                    "available" to (status != OnDeviceModelStatus.UNAVAILABLE),
                                    "ready" to (status == OnDeviceModelStatus.AVAILABLE),
                                    "reason" to "Gemini Nano is unavailable on this Android device. Choose the portable model or use manual preferences."
                                ))
                            }
                            "prepare" -> {
                                if (FirebaseAIOnDevice.checkStatus() != OnDeviceModelStatus.AVAILABLE) {
                                    FirebaseAIOnDevice.download().collect { state ->
                                        if (state is DownloadStatus.DownloadFailed) error("Device model download failed")
                                    }
                                }
                                check(FirebaseAIOnDevice.checkStatus() == OnDeviceModelStatus.AVAILABLE)
                                result.success(mapOf("ready" to true))
                            }
                            "generate" -> {
                                val prompt = call.argument<String>("prompt") ?: error("Missing local prompt")
                                require(prompt.length <= 12000)
                                check(FirebaseAIOnDevice.checkStatus() == OnDeviceModelStatus.AVAILABLE)
                                if (FirebaseApp.getApps(this@MainActivity).isEmpty()) {
                                    val config = localConfig ?: error("Missing Firebase configuration")
                                    FirebaseApp.initializeApp(this@MainActivity, FirebaseOptions.Builder()
                                        .setApiKey(config["apiKey"] as String)
                                        .setApplicationId(config["appId"] as String)
                                        .setProjectId(config["projectId"] as String)
                                        .setGcmSenderId(config["messagingSenderId"] as String)
                                        .build())
                                }
                                // ONLY_ON_DEVICE is essential: a private note must never fall back to cloud.
                                val model = Firebase.ai(backend = GenerativeBackend.googleAI()).generativeModel(
                                    modelName = "gemini-3.8-flash",
                                    onDeviceConfig = OnDeviceConfig(mode = InferenceMode.ONLY_ON_DEVICE)
                                )
                                val response = withTimeout(115000) { model.generateContent(prompt) }
                                result.success(mapOf("text" to (response.text ?: error("Empty device response"))))
                            }
                            else -> result.notImplemented()
                        }
                    } catch (_: CancellationException) {
                        result.error("cancelled", "Device AI was cancelled. Your note was not shared.", null)
                    } catch (_: Exception) {
                        // Never expose prompts or provider error payloads through platform errors.
                        result.error("device_ai", "Firebase device AI could not finish on this phone.", null)
                    }
                }
                if (call.method == "generate" || call.method == "prepare") localJob = job
            }
    }

    override fun onDestroy() {
        localScope.cancel()
        super.onDestroy()
    }
}
