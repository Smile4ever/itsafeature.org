# itsafeature.org

Personal website of Geoffrey De Belie (Smile4ever): open source software, Firefox add-ons and tools for Wikipedia.

Live: https://itsafeature.org

## Structure

- `nl/`, `en/`, `es/`, `af/`: the site in Dutch, English, Spanish and Afrikaans
- `index.php`: picks a language based on the browser
- `404.html` and `404.js`: the error page, in the language of the address or the browser
- `css/fancy.css`: the only stylesheet (no framework)
- `menu.js`: mobile menu, `contact.js`: contact form via [Web3Forms](https://web3forms.com)
- `tools/`: small tools (Bugsqueeze, Wikistats, ...)
- `file/`: downloads and archived files
- `.htaccess`: HTTPS redirect and redirects for old URLs

Plain HTML, CSS and a bit of JavaScript and PHP. No build step.

## Deployment

Every push to `main` is uploaded to the web host over FTP by the workflow in `.github/workflows/deploy.yml`.
It needs these repository secrets: `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` and `FTP_SERVER_DIR`.
Without them, the workflow skips the upload.

When you change `css/fancy.css`, bump the `?v=` number in the stylesheet links so browsers fetch the new version.

## License

Unless noted otherwise, the texts on this website are © Geoffrey De Belie, all rights reserved. See the license page on the site.
