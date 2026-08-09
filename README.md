# BuildingTechPros.com — self-hosted recreation

A static recreation of BuildingTechPros.com: plain HTML/CSS/JS, no build step and
no server required. The whole site can be copied to any host as-is.

## Status

Awaiting the source content of the live site. The build environment's network
policy blocks `buildingtechpros.com`, so the pages have to be supplied manually
(see below) before the recreation can begin.

## Supplying the source content

Any one of these is enough to rebuild a page faithfully:

- **Saved page (best).** In the browser, open the page and press `Ctrl+S` /
  `Cmd+S`, then choose **"Webpage, Complete"**. That saves the HTML plus a
  folder of its images and stylesheets.
- **Page source.** Right-click the page → **View Page Source**, select all, copy.
  This captures the markup and text but not the images.
- **Screenshots plus the text.** Enough to match the layout and styling by eye.

Repeat for each page of the site (Home, Services, About, Contact, and so on).

## Layout

```
index.html          # home page
css/                # stylesheets
js/                 # scripts, if any
images/             # logo, photos, icons
```

## Previewing locally

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

## Hosting

Because the output is static files, any of these work with no code changes:

| Host | How |
| --- | --- |
| GitHub Pages | Settings → Pages → deploy from this branch |
| Netlify / Cloudflare Pages | Connect the repo; no build command, publish the root |
| Any web host / VPS | Upload the files to the web root over SFTP |

To use the real domain, point the `buildingtechpros.com` DNS record at whichever
host is chosen.
