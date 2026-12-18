# admin-voyager

Admin for the Voyager superyacht charter site. This is a static prototype: the data is made up, nothing is saved, and there is no build step. Open `index.html`.

The full brief is `voyager-admin-dashboard-spec.md`. Built so far: the shell, Overview and Bookings (build order steps 1 to 3). The other pages list what is planned.

- `tokens.css`: colors, type, spacing and statuses. Brand values come from the public site's `site.css`.
- `admin.css`: styles for the shell and shared components.
- `data.js`: sample records and the rules for filtering, totals and validation. `TODAY` is the demo's fixed date. Check it with `node data.test.js`.
- `ui.js`: shared components (badges, panels, tables, charts, fields, toast, confirm).
- `pages.js`: one entry per page in `PAGES`. To build a planned page, replace its `planned` list with a `render` function.
- `app.js`: routing and interactions.
