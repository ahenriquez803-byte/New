# BuildingTech Pros — self-hosted website

A static recreation of BuildingTechPros.com: plain HTML, CSS, and a little
JavaScript. No build step, no framework, no server-side code. The whole site is
three files plus images, and it can be copied to any host as-is.

## Layout

```
index.html          # the entire single-page site
css/styles.css      # all styling; colors are defined at the top
js/main.js          # mobile menu, contact form, footer year
images/             # site photography (see "Images" below)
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

**Phone and email** appear in `index.html` (the hero "Call Now" button and the
contact rows) and in `js/main.js` (`CONTACT_EMAIL`).

## Images

The page expects one photograph:

| File | Used for |
| --- | --- |
| `images/nyc-building.jpg` | The wide photo between the two "expertise" blocks |

Until that file exists the page shows a dark gradient in its place, so nothing
looks broken. Drop the real photo in at that path and it appears automatically.
Roughly 1600×900 or wider works best.

## Contact form

Static hosting has no server to receive a form submission, so the form has two
modes, controlled at the top of `js/main.js`:

- **Default** — opens the visitor's email app with the details filled in.
  Works everywhere with zero setup, but relies on the visitor having mail
  configured.
- **Recommended** — sign up for a form service such as Formspree or Basin
  (both have free tiers), then paste the endpoint they give you into
  `FORM_ENDPOINT`. Submissions then arrive in your inbox directly, and the
  visitor never leaves the page.

## Hosting

Because the output is static files, any of these work with no code changes:

| Host | How |
| --- | --- |
| GitHub Pages | Repo → Settings → Pages → deploy from this branch, folder `/` |
| Netlify / Cloudflare Pages | Connect the repo; no build command, publish directory `/` |
| Any web host or VPS | Upload the files to the web root over SFTP |

To use the real domain, point the `buildingtechpros.com` DNS records at
whichever host is chosen.
