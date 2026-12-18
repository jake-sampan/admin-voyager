# admin-voyager

Admin for the Voyager superyacht charter site. This is a static prototype with no build step. Guests, bookings and figures are made up and reset on refresh.

Yachts, charter services, destinations and events are the public site's real content, and they are connected to it. Edits are saved in the browser's `localStorage` under `voyager-content`, and the public site (the `voyager` repo, `site.js` and `content.js`) reads them. This works because both sites share one address, so only the browser that made an edit sees it. Other visitors see the public pages as written. A shared database would replace this.

To try both together on your computer, serve the folder that holds both repos (`python -m http.server 8124 --bind 127.0.0.1` from there), then open `/admin-voyager/` and `/voyager/`.

The full brief is `voyager-admin-dashboard-spec.md`. Every page in it is built.

- `tokens.css`: colors, type, spacing and statuses. Brand values come from the public site's `site.css`.
- `admin.css`: styles for the shell and shared components.
- `data.js`: sample records and the rules for filtering, totals, dates and validation. `TODAY` is the demo's fixed date. Check it with `node data.test.js`.
- `ui.js`: shared components (badges, panels, tables, charts, form fields, toast, confirm).
- `calendar.js`: Calendar. `people.js`: Inquiries and Guests. `builder.js`: Booking form builder. `office.js`: Media library, Reports and Settings.
- `collections.js`: Yachts, Charter services, Destinations and Events. Each is an entry in `COLLECTIONS` with its records and edit fields; add a field there and the form picks it up. It also saves the edits for the public site.
- `pages.js`: Overview, Bookings, and the list of pages in sidebar order.
- `app.js`: routing and the click, typing and submit handlers. Pages register theirs in `actions`, `live`, `changed` and `forms`.
- `assets/`: photos from the public site. A new one also needs a line in `MEDIA` in `data.js`.
