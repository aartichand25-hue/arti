# Emergency Help Bot (MVP)

A lightweight, browser-based emergency assistance app aligned with your project plan.

## Features Included

- Emergency type reporting (Accident, Medical, Lost Item, Fire, Safety, Missing Person/Pet)
- Detailed user input (text + optional voice input where supported)
- Optional location sharing via browser geolocation
- Step-by-step AI guidance flow
- Emergency contact quick-call list by incident type
- Follow-up state (resolved / need more help)
- Optional admin snapshot (recent reports in current session)

## How to Run

1. Open `index.html` in a browser.
2. Select emergency type, add details, optionally share location.
3. Click **Get Guidance**.

No build step is required.

## OpenAI Integration (Optional)

By default, the app uses safe fallback guidance rules.

To enable OpenAI-generated guidance:

1. Open `app.js`
2. Set:
   - `CONFIG.OPENAI_API_KEY`
   - `CONFIG.OPENAI_MODEL` (default is `gpt-4o-mini`)
3. Serve over HTTPS/localhost when testing browser APIs.

## Notes

- Emergency numbers are prefilled with common India-style values based on your example (`108`, `100`, `101`, `112`).
- For deployment in other regions, replace `contactsByType` with local official numbers.
- For production, move OpenAI calls to a backend service (Node.js/Python) to protect API keys and add secure logging.
