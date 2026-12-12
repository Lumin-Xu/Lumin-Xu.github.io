# Xu Liu — Academic Website

Source for [xuliu.luminx.cn](https://xuliu.luminx.cn), the academic homepage of Xu Liu.

The site is intentionally framework-free. It uses semantic HTML, responsive CSS, and a small amount of vanilla JavaScript, so GitHub Pages can serve it directly without a build step.

## Local preview

```sh
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Updating content

- Main content lives in `index.html`.
- Visual styling lives in `styles.css`.
- Navigation and progressive reveal behavior live in `script.js`.
- Optimized images live under `assets/`.

The original CV and portrait source are intentionally excluded from the public repository.

## Private analytics

The site uses [Umami Cloud](https://cloud.umami.is/) when `umamiWebsiteId` in `script.js` contains the public website ID for `xuliu.luminx.cn`. An empty ID disables the tracker. Keep account credentials and API keys out of this repository.

The tracker loads only on the production hostname. It respects Do Not Track and omits URL queries and fragments. Section jumps stay within a single pageview.

In the Umami dashboard, use **Visitors** for estimated unique visitors and **Views** for pageviews. Under **Events**, each `Paper - …` name groups clicks for one publication. The `destination` property identifies DOI, IEEE Xplore, or arXiv. The `placement` property identifies the research figure, selected list, or archive. Keep the event name identical across links to the same paper. Google Scholar clicks have their own event.
