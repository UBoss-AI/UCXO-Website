# UCXO demo request handoff

"Request my demo" posts the form to `/api/demo-request/` on the site. It does not open the visitor's mail app. The server:

1. Checks every field (required fields, lengths, allowed choices, email format, date/time format), refuses cross-site posts, silently drops spam caught by the hidden honeypot field, and allows five requests per IP every ten minutes.
2. Saves the request in the MySQL table `demo_requests`, which it creates on first use.
3. Emails the details to sales@ubossai.com in plain text, with the visitor's address as Reply-To. Sales can reply directly.
4. Marks the row `emailed = 1` once the email is sent.

The visitor sees a thank-you panel if the request was saved or emailed. If both fail, they see an error with sales@ubossai.com, and their details stay in the form. Failures are logged on the server with the prefix `[demo-request]`.

## Server environment variables (Hostinger Node.js app settings; never commit them)

| Variable | Value |
| --- | --- |
| `UCXO_SMTP_USER` | Hostinger mailbox that sends the email, e.g. `no-reply@ucxo.ai` (required) |
| `UCXO_SMTP_PASSWORD` | That mailbox's password (required) |
| `UCXO_SMTP_HOST` | Optional, defaults to `smtp.hostinger.com` |
| `UCXO_SMTP_PORT` | Optional, defaults to `465` (SSL) |
| `UCXO_MAIL_FROM` | Optional sender address, defaults to `UCXO_SMTP_USER` |
| `UCXO_DEMO_TO` | Optional recipient, defaults to `sales@ubossai.com` |
| `UCXO_DB_NAME`, `UCXO_DB_USER`, `UCXO_DB_PASSWORD` | Hostinger MySQL database and user. Without these, requests are emailed but not saved. |
| `UCXO_DB_HOST`, `UCXO_DB_PORT` | Optional, default `127.0.0.1` and `3306`. Use 127.0.0.1, not the srvNNNN.hstgr.io host. |

The sending mailbox's domain should have SPF/DKIM set up in Hostinger so the email isn't marked as spam.

## Public settings (build-time; rebuild after changing)

- `NEXT_PUBLIC_UCXO_BOOKING_URL`: Pranav's shareable HTTPS booking-calendar URL. The calendar section under the form appears only when this is set. Use a booking page that allows embedding; the link below the frame opens the same page.
- `NEXT_PUBLIC_UCXO_LINKEDIN` (defaults to https://www.linkedin.com/showcase/ubossai/about/), `NEXT_PUBLIC_UCXO_INSTAGRAM`, `NEXT_PUBLIC_UCXO_YOUTUBE`, `NEXT_PUBLIC_UCXO_WHATSAPP`: footer icons appear only for HTTPS URLs that are set.
- `NEXT_PUBLIC_UCXO_LEGAL_NAME`: the company's legal name. The footer line "UBOSS AI™, UCXO.ai™ and UAvatar AI™ are trademarks of …" appears only when this is set.
