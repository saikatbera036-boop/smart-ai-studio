# Smart AI Studio V15

Mobile-first creative studio starter with a static frontend, Express API starter, and PWA files.

## Run locally
Requires Node.js 20 or newer.

```bash
npm install
npm start
```

Open http://localhost:3000

## Enable image generation
Set `OPENAI_API_KEY` as a server-side environment secret. Optional:
- `OPENAI_IMAGE_MODEL` (defaults to the model configured in server.js)

Never put API keys in `public/`, HTML, source control, screenshots, or chat messages. Image generation can incur API charges and requires an eligible API account.

## Deploy
- Render blueprint: review `render.yaml`, connect this repository, and add `OPENAI_API_KEY` in the service's Environment settings.
- Health check: `/api/health`
- Do not publish until you have tested the deployed service, set usage limits, reviewed moderation/security, and completed the privacy policy with accurate data practices.

## Android
The included `capacitor.config.json` is a starting point only. A native APK/AAB still requires installing Capacitor Android dependencies, Android Studio, configuring signing, building, and testing on real devices. See `RELEASE_KIT_BN/02_ANDROID_PWA_AND_NATIVE_BN.md`.

## Important
This is a starter project, not a hosted website, production security audit, compiled Android app, or Play Store release. Review the Bengali privacy/terms drafts and replace placeholders before public launch.
