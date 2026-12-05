# zech's portfolio

Plain HTML, CSS and JavaScript. No build step, no framework, no server.

## Files

```
index.html               the page
404.html                 shown by GitHub Pages for a missing URL
.nojekyll                tells GitHub Pages to serve files as they are
assets/css/style.css     all the styles and scene animations
assets/js/art.js         illustrations for the bigger projects, and the cub3D raycaster (canvas)
assets/js/art2.js        illustrations for the other projects
assets/js/main.js        the list of projects, filters, the detail view, skills
assets/img/              portrait (webp + jpg, full size and phone size)

assets/favicon.svg
```

All paths are relative, so the site works both at `https://zech-chi.github.io/`
and at a project address like `https://zech-chi.github.io/portfolio/`.

## Run it locally

```
python3 -m http.server 8000
```

then open http://localhost:8000

## Deploy on GitHub Pages

1. Push this folder's contents to the root of a GitHub repository.
   - Repo named `zech-chi.github.io`: the site is at `https://zech-chi.github.io/`.
   - Any other name, like `portfolio`: the site is at `https://zech-chi.github.io/portfolio/`.
2. In the repository, open **Settings > Pages**.
3. Under **Build and deployment**, pick **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. Wait a minute, then open the address shown on that page.

## Editing content

- Projects: `PROJECTS` in `assets/js/main.js`. Each one names its picture with `art` and its filter with `cat`.
- Pictures: one function per project in `assets/js/art.js` or `assets/js/art2.js`.
- After changing CSS, JS or the photo, bump its `?v=` number in `index.html` so browsers load the new file.
- Skills: `SKILLS` in `assets/js/main.js`.
