# Submission and video recording — November 30, 2026

The official deadline is **November 30 at 2 p.m. Pacific / 5 p.m. Eastern**. Submit before 4:30 p.m. Eastern to leave time for processing and form errors. The [official rules](https://firebasehybridaihackathon.devpost.com/rules) require a public, open-source repository, a working Firebase AI Logic integration with a supported local model, and an English (or English-subtitled) demonstration on **public YouTube**, at most **three minutes**. An app-store listing is not required.

## Prepare before recording

1. Open https://meethalfway-2026-e43ca6.web.app/ in current desktop Chrome. Use a normal profile for the host and an incognito window or a second device for another participant. Separate tabs in the same profile share one Firebase identity.
2. In Preferences, leave **Use Firebase device AI** enabled, choose **Prepare device AI**, and finish the model setup before recording. Test a real draft and check its on-device Firebase AI Logic receipt. Desktop Chrome needs its Prompt API, compatible hardware, sufficient storage and a downloaded Gemini Nano model. See [Chrome setup and requirements](https://developer.chrome.com/docs/ai/prompt-api). Android uses the system Gemini Nano model on supported hardware. Unsupported devices clearly offer manual controls or an explicitly selected portable model.
3. The connected iPhone 13 does not support Apple Intelligence. It can demonstrate the same planning UI, cloud AI and shared room. Its optional Qwen model is a portable LiteRT model, **not** Firebase local inference. Do not label that footage as Apple Foundation Models or use it as evidence for the iOS-specific local-model requirement.
4. Use a future date, e.g. December 5, 2026. Create a live plan called “Saturday, sorted” as Alex. Join its invitation in the other browser as Maya. Use Toronto sample activities and label them as sample data. Keep sample people separate from real cross-device participation.
5. Prepare this note: “I’m near the Annex, can spend up to $20, prefer art or coffee, and can travel 30 minutes by transit. A quiet indoor place between 2 and 6 works.” Review the resulting card; AI output is never automatically approved. Receipts are under **Privacy → AI in this session** (on a phone, **More → Privacy**); capture a short receipt insert after each successful request.
6. Turn on Do Not Disturb, close private tabs, hide bookmarks, set browser zoom to 100%, and use a 1920×1080 recording canvas. Record the iPhone in portrait separately and insert a short clearly labelled clip. Finish downloads, permission prompts and account setup before the take.

## A 2:50 recording and narration

| Time | Show | Say |
| --- | --- | --- |
| 0:00–0:15 | App home, then Alex and Maya in the live room | “Planning with friends means balancing different budgets, travel limits and interests. TGTHR helps everyone find a plan they can actually agree to.” |
| 0:15–0:45 | Preferences → type note → Draft on this device → editable card → on-device receipt | “Firebase AI Logic turns this private note into a draft on the device. I review the card before sharing. The private note has no automatic cloud fallback.” |
| 0:45–1:10 | Share the card; second browser/iPhone displays the same room | “Only approved preferences enter our shared Firebase room. The same interface works on the web, Android and iPhone.” Show only platforms actually captured. |
| 1:10–1:35 | Lower Maya’s budget; shortlist changes; show Outside our limits | “A high average score cannot erase someone’s hard limit. The planner filters those limits first, then looks for the fairest fit.” |
| 1:35–2:00 | Cloud explanation disclosure → approve → genuine response and model receipt | “With permission, Firebase’s cloud model explains the eligible shortlist. It receives approved cards and options; it cannot override the constraints.” |
| 2:00–2:30 | Host proposes; Maya chooses discuss, then accepts; Alex accepts; confirm | “Nobody is counted in silently. A changed proposal needs fresh votes, and confirmation requires everyone.” |
| 2:30–2:45 | Confirmed plan → calendar export/share | “Now the group has a plan, a time and something they can put in their calendars.” |
| 2:45–2:50 | End card: app URL and public GitHub repo | “TGTHR. Good plans, together.” |

Record the real app first and narrate afterward. Keep roughly 320–360 spoken words. Trim dead time; if an inference wait is shortened, label the cut “wait shortened.” Keep the successful input/output and receipt visible. Do not fabricate responses, relabel a sample group as live users, or claim bookings, live venue prices or measured user impact without evidence.

## Recording tools

On Linux, [OBS Studio](https://obsproject.com/kb/quick-start-guide) can capture the application window with a 1920×1080 canvas, 30 fps and microphone audio. Record to MKV, then use OBS File → Remux Recordings to create an MP4. The iPhone’s [built-in Screen Recording control](https://support.apple.com/guide/iphone/iph52f6e1987/ios) can capture its app clip; enable its microphone only if needed. A full desktop recording with a short phone insert is easier to follow than filming a monitor with another phone.

The ready-made [five-second logo-to-home intro](https://meethalfway-2026-e43ca6.web.app/demo/intro/) has a browser preview, a compatible 1080p/30 fps MP4, a ZIP download and a matching end frame. Download the MP4 and import it into the editor; match the web recording to the final frame at 1920×1080. Its media files live in `web/demo/intro/` and are copied by the web packager without being added to the app's offline cache.

## Submit

Upload the final video to YouTube with **Public** visibility. Confirm playback and the app/repository links in a signed-out browser. In Devpost, include the live URL, the public code repository, installation instructions, what was built during the contest, Firebase AI Logic’s actual local/cloud use, hardware limitations, and all team members. This repository has an open-source license. Choose the Web/Chrome or Android category only when the required Firebase local-model path has actually worked; source code and compilation alone are not inference evidence. Complete the final submission form before the deadline.
