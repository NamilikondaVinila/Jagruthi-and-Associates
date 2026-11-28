# Jagruthi-and-Associates

Website for Jagruthi & Associates, Chartered Accountants.

- `client/`: the website (React + Vite)
- `server/`: a small Express API that emails contact form enquiries to the firm

The firm's phone numbers, email, address and branches live in one file:
`client/src/siteInfo.js`.

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```powershell
cd server; npm install; cd ..\client; npm install; cd ..
```

Then use two terminals:

```powershell
cd server; npm run dev      # API on http://localhost:5000
```

```powershell
cd client; npm run dev      # website on http://localhost:3000
```

## Contact form emails

1. Copy `server/.env.example` to `server/.env`.
2. Set `SMTP_PASS` to a Gmail **App password** for the account in `SMTP_USER`
   (Google Account > Security > 2-Step Verification > App passwords).
   Don't use the normal Gmail password.
3. Restart the server. `http://localhost:5000/api/health` shows `"email": true` when email is set up.

Without `.env`, enquiries are only printed in the server terminal.
Never commit `server/.env`.

## Put it online

### Netlify (current host)

`netlify.toml` tells Netlify to build the `client` folder, publish `client/dist`, and run the
contact form as a Netlify Function (`client/netlify/functions/contact.js`, served at `/api/contact`).
The Express server isn't used on Netlify.

In Netlify > Project configuration > Environment variables, add `SMTP_USER`, `SMTP_PASS`
(Gmail app password) and `MAIL_TO`, then redeploy. Without them the contact form shows
"Could not send your message".

### Any Node host

```powershell
cd client; npm run build; cd ..\server; npm start
```

When `client/dist` exists, the Express server also serves the website, so one Node host
(Render, Railway, a VPS and so on) runs both. If the website is hosted separately, set
`VITE_API_URL` in `client/.env` to the API's address before building, and set
`CLIENT_ORIGIN` in `server/.env` to the website's address.

## Before going live

ICAI's guidelines limit what a Chartered Accountant firm's website may say
(for example, no claims of superiority, testimonials or client counts used to attract work).
The text was toned down to plain facts. Please have the partner in charge review it, and add the
partners' names, ICAI membership numbers and the firm registration number (FRN).
There is a TODO for this in `client/src/pages/About.jsx`.
