# BuildingTech Pros — self-hosted website

A static recreation of BuildingTechPros.com: plain HTML, CSS, and a little
JavaScript. No build step, no framework, no server-side code, no third-party
requests. The whole site can be copied to any host as-is.

## Layout

```
index.html                    # the entire single-page site
404.html                      # not-found page
css/styles.css                # all styling; colors are defined at the top
js/main.js                    # mobile menu, skyline art, contact form
images/                       # og-image.png, apple-touch-icon.png, photography
favicon.svg                   # browser tab icon
robots.txt, sitemap.xml       # search engine basics
tools/generate-images.js      # regenerates the social card and touch icon
.github/workflows/pages.yml   # publishes to GitHub Pages on every push
```

## Previewing locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Editing

**Colors** are CSS variables at the top of `css/styles.css`. Changing `--brand`
recolors every button, heading, icon, and the call-to-action band at once.

**Text** is written directly in `index.html`, in the order it appears on the
page. Each section is marked with a comment banner.

**Phone and email** appear in three places: the hero "Call Now" button and the
contact rows in `index.html`, the `CONTACT_EMAIL` constant in `js/main.js`, and
the structured-data block in the `<head>` of `index.html`.

## Images

| File | Purpose |
| --- | --- |
| `images/nyc-building.jpg` | The wide photo in the expertise section. **Not yet supplied.** |
| `images/og-image.png` | Preview card shown when the site is shared. Generated. |
| `images/apple-touch-icon.png` | iOS home-screen icon. Generated. |

Until `nyc-building.jpg` exists, the page draws an illustrated night skyline in
its place, so the section looks finished rather than broken. Drop a real photo
in at that path — roughly 1600×900 or wider — and it takes over automatically
with no code change.

The two generated images can be rebuilt after a branding change with:

```bash
node tools/generate-images.js
```

## Contact form

Static hosting has no server to receive a submission, so the form posts to
FormSubmit, which forwards it to the address in `CONTACT_EMAIL`. There is no
account and no API key.

**One-time activation:** the first submission after going live triggers a
confirmation email from FormSubmit. Click the link in it. Until that is done,
submissions are held rather than delivered — so send a test through the live
site yourself before relying on it.

A hidden `_honey` field sits in the form as a spam trap. People never see it;
bots fill it in, and anything that touches it is discarded before a request is
made.

To change where submissions go, edit `CONTACT_EMAIL` at the top of `js/main.js`
— that address is also what the page displays in its contact section, so update
the matching contact row in `index.html` too.

Setting `FORM_ENDPOINT` to `''` reverts to opening the visitor's mail app
instead. Any service that accepts a JSON POST (Formspree, Basin, Web3Forms)
works by putting its endpoint there.

## Publishing

A workflow at `.github/workflows/pages.yml` deploys the site on every push. To
switch it on — this works fine from a phone browser:

1. Open the repository on github.com
2. **Settings** → **Pages**
3. Under **Source**, choose **GitHub Actions**

The first deploy takes a couple of minutes, after which the live URL appears on
that same page.

### Using the real domain

1. In **Settings → Pages → Custom domain**, enter `www.buildingtechpros.com`
   and save. GitHub writes a `CNAME` file to the repository.
2. At your domain registrar, point the DNS records at GitHub Pages:
   - a `CNAME` record for `www` → `<your-github-username>.github.io`
   - four `A` records for the bare domain → `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. Back in **Settings → Pages**, tick **Enforce HTTPS** once the certificate has
   been issued (usually within the hour).

Leave the existing site up until the new one is live and checked — DNS changes
take effect gradually.

### Other hosts

Because the output is static files, these work with no code changes:

| Host | How |
| --- | --- |
| Netlify / Cloudflare Pages | Connect the repo; no build command, publish directory `/` |
| Any web host or VPS | Upload the files to the web root over SFTP |
