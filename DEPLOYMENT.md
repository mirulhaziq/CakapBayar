# Deployment (Vercel)

## Required environment variables

Set these in **Vercel** → your project → **Settings** → **Environment Variables**:

| Variable | Where | Purpose |
|----------|--------|--------|
| `INTERNAL_API_KEY` | Server | Lets trusted servers call the API routes, including email and WhatsApp reports. Keep it secret: never send it to the browser and never add a `NEXT_PUBLIC_` copy. |

The voice order page needs no key. Its routes accept requests from the app's own pages.

### Optional (for AI features)

| Variable | Purpose |
|----------|--------|
| `ELEVENLABS_API_KEY` | Text-to-speech (ElevenLabs) |
| `ELEVENLABS_VOICE_ID` | Optional; override default voice |
| `GROQ_API_KEY` | Speech-to-text (transcription via Groq Whisper) |

After adding or changing environment variables, **redeploy** the project (Deployments → … → Redeploy).
