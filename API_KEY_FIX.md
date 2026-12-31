# API key configuration

The frontend previously sent a hard-coded API key that could differ from the
backend's `API_KEY`, causing `/search`, `/saves`, and `/chat` requests to fail
with `401 Unauthorized`.

The frontend no longer embeds an API key. In local development, leave the
**API Key** field empty when the backend allows requests without a key. If the
backend is configured with an API key, enter the matching value in that field;
the frontend will omit the `x-api-key` header when the field is blank.

After updating, restart the frontend and refresh the browser. Confirm that
search and saved conditions load. The React root-element message in the
browser console is informational. The frontend also serves its favicon from
`/favicon.svg`.

Do not treat a key placed in frontend code or a built frontend bundle as
secret. Production authentication and authorization must be enforced by the
backend.
