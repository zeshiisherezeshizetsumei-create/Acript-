# ACRIPTS on Netlify

Netlify serves the static site from `public/` and routes API requests to `netlify/functions/api.mjs`. The files are already in deployable form, so no build command or ZIP extraction is needed.

The owner sign-in reads `ACRIPTS_OWNER_EMAIL`, `ACRIPTS_OWNER_PASSWORD`, and `ACRIPTS_OWNER_PIN` from the Netlify Functions environment. If any are missing, owner sign-in is disabled. Use new credentials rather than reusing the ones associated with the original archive.
