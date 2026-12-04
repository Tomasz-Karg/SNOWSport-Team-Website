# SNOWSport TEAM Aachen

Static website for the SNOWSport Team. It introduces the team, its activities and ways to get
involved. GitHub Pages and Cloudflare Pages can host it without a build step.

## Structure

- `index.html` is the homepage.
- `wintersport/`, `lehrgaenge/`, `team/`, `team-treff/`, `skiboerse/`, and `gluehende-kante/` each
  contain an `index.html` for a clean `/section/` URL.
- `impressum/index.html` and `datenschutz/index.html` contain the editable legal drafts. Each page
  keeps its own text; shared header and footer remain in `site.js`.
- `site.js` renders the shared header and footer and displays the dates from `events.js`.
- `styles.css` contains the shared layout and design tokens.
- `assets/logos/` contains the supplied SVGs. `assets/fonts/` contains the locally hosted Inter font
  and its OFL license. `assets/images/` contains page-specific photo folders; its README explains
  where to add images. `Prototype Pictures/` keeps the supplied design references locally and is
  excluded from Git.

All internal links are relative, so the site also works under a GitHub Pages repository path.

## Local preview

From the project directory, run `python -m http.server 8765` and open <http://localhost:8765/>. A
local server is recommended for checking the `/section/` routes.

## Source formatting

Keep hand-maintained HTML, CSS, JavaScript, Markdown and Python files within 100 characters per
line. `.editorconfig` records the preferred limit; run `python scripts/check_line_length.py` to
enforce it. Generated SVG logos, binary assets and the local, Git-ignored `docs/` folder are not
part of this website source check.

## Updating information

- Edit `events.js` to update the homepage date card. Entries use `YYYY-MM-DD` dates and 24-hour
  times. Add an optional `href` relative to the site root to make the entire event clickable (for
  example, `team-treff/`). The current entries came from the mockup and are examples until
  confirmed.
- The Team-Treff time and location are marked as needing confirmation on the homepage and team page.
- Current prices, booking details and participation rules remain on the linked Hochschulsport pages.
- Complete and review `impressum/` and `datenschutz/` before **any public release**, including a
  feedback preview. Both pages currently contain prominent placeholders.
- Internal privacy audit and publication checklist are kept locally in `docs/`, which is excluded
  from Git so they cannot be served by branch-based GitHub Pages.

## Hosting

- **GitHub Pages:** Publish the repository root from the `main` branch in the repository's Pages
  settings. The included `.nojekyll` file keeps the static files as they are. A project site will
  appear at `https://<username>.github.io/<repository>/`.
- **Cloudflare Pages:** Connect the repository, leave the build command empty, and use `.` as the
  output directory.

The calendar entries are examples. Public hosting must stay disabled until the legal drafts and the
internal publication checklist are completed and checked.
