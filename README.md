# SNOWSport TEAM Aachen

Static website for the SNOWSport Team. It introduces the team, its activities and ways to get
involved. The intended production host is Cloudflare Pages at `snowsportteam-aachen.com`.
GitHub Pages also serves a public copy from the repository.

## Structure

- `index.html` is the homepage.
- `wintersport/`, `lehrgaenge/`, `team/`, `team-treff/`, `skiboerse/`, and `gluehende-kante/` each
  contain an `index.html` for a clean `/section/` URL.
- `impressum/index.html` and `datenschutz/index.html` contain the legal notices. Each page keeps
  its own text; shared header and footer remain in `site.js`.
- `site.js` renders the shared header and footer and displays the dates from `events.js`.
- `styles.css` contains the shared layout and design tokens.
- `assets/logos/` contains the supplied SVGs. `assets/fonts/` contains the locally hosted Inter font
  and its OFL license. `assets/images/` contains page-specific photo folders; its README explains
  where to add images. `Prototype Pictures/` keeps the supplied design references locally and is
  excluded from Git.

All internal links are relative, so the site works on the custom domain and in local previews.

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
  example, `team-treff/`). Check event dates with the team before each update.
- The homepage and Team-Treff page show the recurring meeting time and location. Keep both in sync
  when these details change.
- Current prices, booking details and participation rules remain on the linked Hochschulsport pages.
- The site operator and public contact details in `impressum/` and `datenschutz/` were confirmed
  by Tomasz Karg. The privacy notice describes both Cloudflare Pages and the GitHub Pages copy,
  as well as anticipated Cloudflare Web Analytics. Check each deployed site for analytics, cookies
  and additional requests after hosting changes.
- Internal privacy audit and publication checklist are kept locally in `docs/`, which is excluded
  from Git so they cannot be served by branch-based GitHub Pages.

## Hosting

- **Cloudflare Pages:** Connect the repository, leave the build command empty, and use `.` as the
  output directory. Set `snowsportteam-aachen.com` as the custom domain in the Pages project.
- **GitHub Pages:** A public copy is deployed from the repository on GitHub's `github.io` domain.

After deploying, check the production domain, internal links, media files and legal pages. The
website's event, meeting and media details should be reviewed regularly by the team.
