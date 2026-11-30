# Prima onboarding page → Google Sheet

The page the client sees is plain HTML, CSS and JS at the root of this folder (`index.html`, `styles.css`, `app.js`, `config.js`, `drafts/`). It's published with GitHub Pages. `apps-script/Code.gs` saves every answer into a Google Sheet, with one row per client.

## 1. Set up the Google Sheet (5 minutes)

1. Signed in to the Google account that should own the answers, create a new Google Sheet, e.g. "Prima Onboarding Responses".
2. In the Sheet, go to **Extensions › Apps Script**. Delete the sample code and paste all of `apps-script/Code.gs`. To get the "client tapped Send" email somewhere other than the Sheet owner's inbox, type that address in `NOTIFY_EMAIL` at the top. Save.
3. Pick **setup** in the toolbar and click **Run**, then approve the permissions (Advanced › Go to project › Allow).
4. Click **Deploy › New deployment**, click the gear icon, and choose **Web app**:
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Click **Deploy**, allow the permissions (it asks for Sheets and email access), and copy the **Web app URL** (it ends in `/exec`).
6. Paste that URL into `config.js` as `ENDPOINT: "https://script.google.com/macros/s/…/exec"`.

The "Responses" tab and its column headers are created automatically the first time she answers. Each question becomes a column, and each draft gets a "reaction" column and a "comment" column.

**If you edit Code.gs later:** go to Deploy › Manage deployments › edit (pencil) › Version: New version › Deploy. The URL stays the same.

## 2. The page online

This repo is published with GitHub Pages from the `main` branch. After you change `config.js` or a draft, commit and push, and the page updates in about a minute.

## 3. How it behaves

- **Saving:** answers save to the Sheet about 2 seconds after she types, and are also kept on her device. If she closes the page and opens it again on the same phone, her answers are still there.
- **Status column:** shows `In progress`, `Submitted`, or `Submitted (edited after)`. You get an email the first time she taps Send.
- **No internet:** answers stay on her device and are retried. "Copy my answers" lets her paste everything into Messenger.
- **Adding a draft:** put the image in `drafts/`, add a line to `DRAFTS` in `config.js`, then commit and push.

## Safety notes

- Anyone with the page link can send answers, so only share it with the client.
- The script only accepts its own response IDs, caps the size of every field, and stores answers as plain text, so a typed formula never runs in the Sheet.

## Photo credits

The draft graphics use free photos from [Pexels](https://www.pexels.com/license/), used as stand-ins only: 5206949, 9574324, 16388112, 8088852, 20100299, 3735705, 6622518. Facebook cover drafts: 704219 (December), 9574324 (year-round). Final posts will use photos from the on-site shoot.

The PhilHealth YAKAP logo is cropped from PhilHealth's official YAKAP page banner (philhealth.gov.ph/yakap). Before final posts, check PhilHealth's YAKAP signage guidelines (Advisory 2026-0020).
