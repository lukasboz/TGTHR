// Firebase AI Logic is the only caller of Chrome's model. Private prompts never
// use a cloud fallback. The portable model remains a separate, explicit choice.
(() => {
  let sdk, model, ready = false, progress = 0, controller;
  async function status(config) {
    if (!globalThis.isSecureContext || !globalThis.LanguageModel) {
      return {available: false, reason: 'Gemini Nano needs desktop Chrome with the on-device Prompt API enabled. Choose the portable model below, or use manual preferences.'};
    }
    const availability = await LanguageModel.availability();
    if (availability === 'unavailable') {
      return {available: false, reason: 'Chrome’s on-device model is unavailable on this computer. Choose the portable model below, or use manual preferences.'};
    }
    if (!config?.web?.apiKey || !config.appCheckSiteKey) {
      return {available: false, reason: 'Firebase device AI is not configured in this build. Manual preferences remain available.'};
    }
    if (!model) {
      const version = '13.3.0';
      const [core, check, ai] = await Promise.all(['app', 'app-check', 'ai'].map(
        name => import(`https://www.gstatic.com/firebasejs/${version}/firebase-${name}.js`),
      ));
      const app = core.getApps().find(app => app.name === 'meet-local-only') ??
        core.initializeApp(config.web, 'meet-local-only');
      check.initializeAppCheck(app, {
        provider: new check.ReCaptchaEnterpriseProvider(config.appCheckSiteKey),
        isTokenAutoRefreshEnabled: true,
      });
      sdk = ai;
      model = ai.getGenerativeModel(ai.getAI(app, {
        backend: new ai.GoogleAIBackend(), useLimitedUseAppCheckTokens: true,
      }), {mode: ai.InferenceMode.ONLY_ON_DEVICE});
    }
    return {available: true, ready};
  }
  globalThis.meetFirebaseLocal = async (operation, argumentsJson) => {
    const args = JSON.parse(argumentsJson);
    let result = {};
    switch (operation) {
      case 'status': result = await status(args.config); break;
      case 'prepare':
        if (!model) throw new Error('Open device AI settings before preparing the model.');
        progress = 0;
        await model.initializeDeviceModel(value => { progress = value; });
        ready = true;
        result = {ready, progress: 1};
        break;
      case 'generate': {
        if (!ready) throw new Error('Prepare Gemini Nano before drafting.');
        if (typeof args.prompt !== 'string' || args.prompt.length > 12000) throw new Error('Invalid local prompt.');
        controller = new AbortController();
        try {
          const {response} = await model.generateContent(args.prompt, {signal: controller.signal});
          if (response.inferenceSource !== sdk.InferenceSource.ON_DEVICE) {
            throw new Error('The model did not confirm on-device inference.');
          }
          result = {text: response.text()};
        } finally { controller = undefined; }
        break;
      }
      case 'progress': result = {progress}; break;
      case 'cancel': controller?.abort(); break;
      case 'release':
        controller?.abort();
        ready = false;
        // Chrome owns the shared model download; this only releases app use.
        break;
      default: throw new Error('Unknown device AI operation.');
    }
    return JSON.stringify(result);
  };
})();
