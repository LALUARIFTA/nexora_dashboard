# Nexora Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

A responsive dashboard template for tracking sales, payments, and operations. The demo runs in the browser without a backend, account, or API key.

[Open the live demo](https://laluarifta.github.io/nexora_dashboard/)

## Preview

![Nexora dashboard showing performance metrics, the sales chart, reports, and payments](docs/images/dashboard-preview.png)

## Run locally

Requires Node.js 22 or later and npm. Build the site, then serve `dist/` with any static HTTP server. For example, with Python 3 installed:

```bash
npm ci
npm run build
python -m http.server 8080 --directory dist
```

Open <http://localhost:8080/>. Run `npm run build` again after changing a source file.

## Customize the template

| Path | Edit here |
| --- | --- |
| `index.html` | Dashboard layout, labels, and dialogs |
| `assets/css/dashboard.css` | Custom styles and motion |
| `tailwind.config.cjs` | Brand colors, type, and utility tokens |
| `assets/js/demo-data.js` | Sample payments, reports, catalog, chart, and calendar data |
| `assets/js/dashboard.js` | Navigation, metrics, charts, and payment/report interactions |
| `assets/js/workspace.js` | Operational views, workspace settings, and file import/export |
| `docs/images/` | README screenshots |
| `scripts/build.mjs` | Static site assembly |

The demo stores edits in `localStorage` for the current browser. Use **Import Data → Reset Seluruh Data ke Default Awal** to restore the sample data. Do not enter real financial or personal information. The demo uses Google Fonts and Unsplash for its font and photos; the application code and compiled styles are served locally.

## Deploy a copy

Choose **Use this template** on GitHub and create your own repository. In its **Settings → Pages**, choose **GitHub Actions** as the source. The workflow in `.github/workflows/pages.yml` builds and publishes `dist/` on pushes to `main`; you can also run it from the **Actions** tab. To use another static host, upload the same `dist/` directory.
