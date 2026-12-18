# Voyager Superyacht --- Admin Dashboard

## Static Website Build Specification

**Project:** Voyager Superyacht\
**Deliverable:** Static admin dashboard website mockup\
**Purpose:** Create a polished, realistic dashboard experience to
demonstrate the proposed admin workflow before connecting it to the
WordPress/PHP backend.

------------------------------------------------------------------------

## 1. Project Overview

Build a modern, premium-feeling admin dashboard for managing Voyager
Superyacht's charter operations.

The dashboard is a **static frontend prototype**. It should look and
behave like a real admin web application, but it will use mock data and
browser-side interactions only. It is intended for design review and
stakeholder demonstrations---not live booking management.

### Overall website architecture

-   **Public website:** WordPress, editable with Elementor.
-   **Admin dashboard:** A separate, custom-coded WordPress application
    is planned (for example, `admin.voyagersuperyacht.com`).
-   **Guest portal:** A separate authenticated area connected to the
    same WordPress data in the eventual implementation.
-   **Current prototype:** Build only the admin dashboard as a static
    website. Do not connect to WordPress, a database, payment provider,
    email service, or live APIs.

The public website will eventually display a custom booking form managed
from the admin dashboard. The form will be embedded on the public
website using a shortcode. **Do not use or design this project around a
third-party booking plugin.**

------------------------------------------------------------------------

## 2. Goals for the Static Prototype

1.  Present a clear overview of charter business activity.
2.  Demonstrate how staff can review inquiries and manage reservations.
3.  Show how yachts, charter services, destinations, and events could be
    maintained.
4.  Demonstrate a visual booking calendar and booking detail workflow.
5.  Include a booking form builder concept to show how the public
    booking form could be managed.
6.  Provide a cohesive, premium interface that is easy to understand
    during a client presentation.

### Prototype limitations

-   Use realistic sample data only.
-   All records are fictional demonstration content.
-   CRUD actions should update the frontend state only where practical.
-   Refreshing the page may reset mock changes; persistence is not
    required.
-   Do not imply that a booking, payment, email, or notification is
    actually being sent.
-   Use clear demo labels or subtle helper text where an action is
    simulated.

------------------------------------------------------------------------

## 3. Design Direction

### Visual style

Create a premium hospitality / yacht-management interface: elegant,
calm, modern, and operationally clear. Avoid a generic, overly dense
enterprise dashboard.

### Existing Voyager website — mandatory design reference

**Use the current Voyager public website as the source of truth for the dashboard's visual identity:**

https://jake-sampan.github.io/voyager/

The admin dashboard must feel like it belongs to the same Voyager brand. It is a separate operational application, but it must carry forward the public website's existing design language rather than introduce a new or unrelated dashboard theme.

Before implementing the UI:

1. Open and inspect the current Voyager website, including its desktop and mobile layouts.
2. Inspect the website's source stylesheets, CSS variables, font imports, and available assets wherever accessible.
3. Identify and reuse the actual brand colors, typography (font families and weights), button styles, border treatments, corner radii, spacing rhythm, and relevant image treatment.
4. Reuse the existing Voyager logo/wordmark and appropriate brand assets when available. Do not redraw or substitute a different logo without a reason.
5. Create shared design tokens for the dashboard based on the values actually found in the existing website.

**Do not treat a generic dashboard palette as authoritative.** If an exact token cannot be identified from the website, choose a restrained supporting color that complements the existing brand and document it as a new dashboard-only token. Do not change the established brand colors or fonts just to make the dashboard look like a generic SaaS template.

### Design token requirements

Create a central theme/token file (for example, CSS custom properties or the equivalent in the chosen stack) for:

- Brand primary, secondary, accent, and background colors.
- Heading, body, muted, and inverse text colors.
- Font families, weights, and type scale.
- Page background, card/surface, border, and divider colors.
- Primary, secondary, outline, and destructive button styles.
- Input, select, focus, hover, and disabled states.
- Status colors for bookings, inquiries, and payments.
- Spacing scale, border radii, shadows, and responsive breakpoints.

Use the existing Voyager brand typography for the dashboard wherever practical. A functional admin interface may use a highly legible body style and a clear type scale, but it should remain consistent with the public website's typography and overall character.

Use status colors consistently and do not rely on color alone to communicate status.

### UI characteristics

-   Light interface with navy sidebar and white content surfaces.
-   Clear typography with strong hierarchy.
-   Generous whitespace and consistent spacing.
-   Rounded cards and inputs (approximately 10--14px radius).
-   Subtle borders and restrained shadows.
-   High-quality yacht, ocean, and destination imagery where
    appropriate.
-   Simple line icons with consistent sizing.
-   Responsive layouts for desktop, tablet, and mobile.
-   Accessible contrast, visible focus states, and clear labels.

------------------------------------------------------------------------

## 4. Main Application Layout

### Sidebar navigation

Use a persistent left sidebar on desktop with the Voyager logo/wordmark
at the top.

Recommended navigation:

1.  Overview
2.  Bookings
3.  Calendar
4.  Inquiries
5.  Guests
6.  Yachts
7.  Charter Services
8.  Destinations
9.  Events
10. Booking Form Builder
11. Media Library
12. Reports
13. Settings

At the bottom of the sidebar, show the signed-in demo administrator's
profile and a sign-out control (visual demo only).

On smaller screens, collapse the sidebar into a drawer or compact
navigation.

### Top bar

Include:

-   Current page title and optional breadcrumb.
-   Search control.
-   Notification icon with a sample unread indicator.
-   Help/support link or icon.
-   Administrator avatar and dropdown menu.
-   A primary page action where relevant (for example, **Create
    Booking**).

### Main content area

-   Use a consistent max-width content container.
-   Keep page headings, descriptions, and actions aligned.
-   Use reusable cards, tables, filters, status badges, dropdowns,
    dialogs, and form controls.
-   Provide empty states for pages with no matching results.

------------------------------------------------------------------------

## 5. Dashboard Pages and Requirements

### 5.1 Overview Dashboard

The landing page should quickly communicate the current state of charter
operations.

**Summary cards:**

-   Total Bookings
-   New Inquiries
-   Confirmed Charters
-   Upcoming Departures
-   Revenue (sample/demo figure)

**Charts and visual summaries:**

-   Booking activity over time.
-   Booking status breakdown.
-   Revenue overview (sample data).
-   Optional inquiry-to-confirmation conversion summary.

**Operational sections:**

-   Recent Bookings table.
-   Upcoming Charters list.
-   Recent Inquiries.
-   Upcoming Events.
-   Quick Actions:
    -   Create Booking
    -   Add Yacht
    -   Add Destination
    -   Manage Booking Form

Use believable sample records and dates, clearly treated as demo
content.

### 5.2 Bookings

A central table for viewing and managing reservations.

**Table columns:**

-   Booking Reference
-   Guest
-   Yacht / Charter
-   Departure Date
-   Duration
-   Guests
-   Booking Status
-   Payment Status
-   Actions

**Filters:**

-   Search by guest name or booking reference.
-   Booking status.
-   Payment status.
-   Yacht.
-   Date range.

**Booking status workflow:**

1.  New Inquiry
2.  Under Review
3.  Quote Sent
4.  Awaiting Deposit
5.  Confirmed
6.  In Progress
7.  Completed
8.  Cancelled

**Payment status examples:**

-   Unpaid
-   Deposit Pending
-   Partially Paid
-   Paid
-   Refunded

**Booking detail view:**

Selecting a booking should open a detail page, drawer, or modal
containing:

-   Booking reference and status.
-   Guest contact details.
-   Selected yacht and charter service.
-   Departure and return dates.
-   Guest count.
-   Requested destination or itinerary.
-   Special requests.
-   Price estimate and payment summary (demo data).
-   Internal notes.
-   Activity timeline.
-   Actions to change status, edit details, or add an internal note.

All actions are simulated in the static prototype.

### 5.3 Calendar

Create a visual calendar for operational planning.

-   Month and week views (at minimum, a functional month view).
-   Previous/next navigation.
-   Today shortcut.
-   Color-coded booking statuses.
-   Sample charter reservations displayed on relevant dates.
-   Clicking an event opens its booking summary.
-   Optional filters by yacht or booking status.

Make the calendar readable and avoid overcrowding.

### 5.4 Inquiries

Show prospective guest requests that have not yet become confirmed
bookings.

**Suggested columns:**

-   Inquiry ID
-   Guest Name
-   Email
-   Requested Yacht / Service
-   Preferred Date
-   Guest Count
-   Received
-   Status
-   Actions

**Inquiry statuses:**

-   New
-   Contacted
-   Qualified
-   Quote Sent
-   Converted
-   Closed

Inquiry detail should show the original request, guest information,
preferred dates, notes, and a simulated action to convert the inquiry
into a booking.

### 5.5 Guests

A guest/customer directory.

**Table columns:**

-   Guest Name
-   Email
-   Phone
-   Total Bookings
-   Last Charter
-   Guest Type
-   Actions

Guest detail should include:

-   Contact information.
-   Booking history.
-   Upcoming reservation.
-   Notes and preferences.
-   Documents section (visual placeholder).
-   Guest portal status (for example, Not Invited / Invited / Active).

Do not expose sensitive real guest information; use fictional data.

### 5.6 Yachts

A directory of yachts available for charter.

**Yacht cards or table fields:**

-   Yacht image
-   Yacht name
-   Yacht type
-   Capacity
-   Length
-   Cabins
-   Starting price (sample value)
-   Availability indicator
-   Publication status

Yacht detail/edit form should demonstrate:

-   Name and description.
-   Featured image and gallery.
-   Specifications.
-   Guest capacity.
-   Amenities.
-   Charter pricing.
-   Availability notes.
-   Published / Draft status.

### 5.7 Charter Services

Manage charter offerings and experiences.

Examples may include:

-   Private Yacht Charter
-   Day Charter
-   Multi-Day Charter
-   Sunset Cruise
-   Special Occasion Charter

Each service should support a title, description, image, duration,
starting price, included features, and publication status.

Use fictional sample content and avoid implying that the sample pricing
is an approved real-world rate.

### 5.8 Destinations

A destination directory for places featured on the public website.

Each destination should include:

-   Destination name.
-   Region or location.
-   Short description.
-   Featured image.
-   Gallery.
-   Highlights / points of interest.
-   Suggested itinerary notes.
-   Publication status.

Include a map-style preview or placeholder to demonstrate where an
interactive destination map could appear. Do not require a real Google
Maps API key for this static prototype. Use a static illustration, map
placeholder, or locally supplied map asset.

### 5.9 Events

Manage special events and experiences.

**Suggested fields:**

-   Event name.
-   Event type.
-   Date and time.
-   Location.
-   Description.
-   Featured image.
-   Capacity.
-   Availability / status.
-   Related yacht or charter service.

Show upcoming and past events with clear status labels.

### 5.10 Booking Form Builder

This page is especially important because the eventual public booking
form will be managed from the admin dashboard and embedded on the public
WordPress website using a shortcode.

Build a convincing **visual form-builder prototype**.

**Builder layout:**

-   Left panel: available form fields.
-   Center panel: form preview / field arrangement.
-   Right panel: selected field settings.

**Example available fields:**

-   Full Name
-   Email Address
-   Phone Number
-   Preferred Yacht
-   Charter Service
-   Preferred Departure Date
-   Return Date
-   Number of Guests
-   Preferred Destination
-   Special Requests
-   Terms and Conditions Checkbox

**Interactions to demonstrate:**

-   Add a field to the form.
-   Select a field to edit its label and required state.
-   Reorder fields if practical.
-   Remove a field.
-   Preview the form.
-   Show a simulated Save / Publish action.
-   Display the intended shortcode:

`[voyager_booking_form]`

Show a small note explaining that the shortcode will eventually be
placed in an Elementor page on the public website. In this static
prototype, the shortcode is illustrative only and does not render a live
form.

### 5.11 Media Library

A simple media-management interface.

-   Grid view of sample images.
-   Image filename and type.
-   Search and category filter.
-   Simulated upload button.
-   Image preview modal.
-   Basic details panel.

Use placeholder assets or project-provided images. Do not implement real
file uploads in the static prototype.

### 5.12 Reports

A reporting page with sample operational data.

Suggested report sections:

-   Bookings by month.
-   Revenue by month.
-   Booking status breakdown.
-   Most requested yachts.
-   Inquiry conversion overview.
-   Charter activity summary.

Include date-range filters and export buttons as visual demo controls.
Charts and figures must be identified as sample data.

### 5.13 Settings

Organize settings into clear sections:

-   General business information.
-   Contact details.
-   Booking preferences.
-   Currency and timezone display.
-   Notification preferences.
-   Staff accounts and roles (visual prototype only).
-   Guest portal preferences.
-   Public booking form settings.

Do not implement real authentication, permissions, or system
configuration in this static version.

------------------------------------------------------------------------

## 6. Core Interaction Requirements

The prototype should feel interactive rather than like a collection of
screenshots.

Implement where practical:

-   Sidebar navigation between pages.
-   Active navigation state.
-   Search and table filtering.
-   Tabs and dropdown menus.
-   Calendar month navigation.
-   Opening and closing detail drawers/modals.
-   Form input and validation states.
-   Add/edit/delete interactions using in-memory sample data.
-   Booking and inquiry status changes.
-   Booking form-builder field selection and editing.
-   Responsive mobile navigation.
-   Toast messages for simulated actions.
-   Confirmation dialog before simulated destructive actions.

For actions that would normally contact a backend, show a clear demo
response such as **"Demo only --- changes are not saved to a live
system."**

------------------------------------------------------------------------

## 7. Sample Data

Use consistent fictional records throughout the prototype.

Suggested sample entities:

-   Guests: Alex Morgan, Sophia Bennett, Daniel Carter.
-   Yachts: M/Y Azure, M/Y Solstice, M/Y Horizon.
-   Destinations: Example coastal destinations and island locations.
-   Bookings: A mix of new inquiries, quotes, confirmed charters, and
    completed trips.
-   Events: Private celebrations, sunset experiences, and seasonal
    events.

Keep booking references consistent, for example:

-   VYG-2026-001
-   VYG-2026-002
-   VYG-2026-003

Use realistic dates and amounts for visual demonstration, but label all
financial figures as sample data.

------------------------------------------------------------------------

## 8. Suggested Component System

Build reusable UI components rather than duplicating markup.

-   `AppShell`
-   `Sidebar`
-   `Topbar`
-   `PageHeader`
-   `StatCard`
-   `StatusBadge`
-   `DataTable`
-   `SearchInput`
-   `FilterBar`
-   `Dropdown`
-   `Modal`
-   `SideDrawer`
-   `Toast`
-   `EmptyState`
-   `ConfirmDialog`
-   `FormField`
-   `ChartCard`
-   `CalendarGrid`
-   `YachtCard`
-   `ActivityTimeline`

Maintain consistent spacing, typography, button styles, form controls,
and status treatments across all pages.

------------------------------------------------------------------------

## 9. Technical Scope for This Build

Build this as a standalone static dashboard website using the chosen
frontend stack.

### Include

-   Frontend page layouts and reusable components.
-   Responsive styling.
-   Client-side routing or an equivalent page-switching approach.
-   Mock data stored in local frontend files.
-   In-memory interactions.
-   Static assets and placeholder imagery.
-   Clear demo-only states.

### Exclude for now

-   WordPress API integration.
-   PHP backend development.
-   Database tables or migrations.
-   Real user authentication.
-   WordPress roles and capabilities.
-   Real booking creation or availability checking.
-   Payment processing.
-   Email and SMS delivery.
-   Live Google Maps integration.
-   Real media uploads.
-   Live shortcode registration or rendering.
-   Production security and deployment configuration.

Keep the code organized so the frontend can later be connected to a
WordPress/PHP backend without redesigning the entire interface.

------------------------------------------------------------------------

## 10. Future WordPress Integration (Not Part of the Static Build)

The intended production direction is:

-   WordPress remains the central content and data platform.
-   The public website remains editable through Elementor.
-   The custom admin application manages bookings, guests, yachts,
    charter services, destinations, events, and the booking form.
-   The custom booking form is managed in the admin application and
    embedded on the public website using `[voyager_booking_form]`.
-   The guest portal provides authenticated access to a guest's own
    bookings, quotes, payments, itinerary, documents, and messages.
-   Staff access should eventually be controlled through appropriate
    WordPress roles and permissions.
-   Booking and guest records should be shared safely between the admin
    application, public website, and guest portal.

These are future architecture goals. Do not build or imply that these
integrations already exist in the static prototype.

------------------------------------------------------------------------

## 11. Recommended Build Order

1.  Establish the design tokens, app shell, sidebar, and top bar.
2.  Build the Overview dashboard with realistic mock data.
3.  Build the Bookings table and booking detail view.
4.  Build Inquiries and the inquiry-to-booking demonstration flow.
5.  Build the Calendar.
6.  Build Guests and Yachts.
7.  Build Charter Services, Destinations, and Events.
8.  Build the Booking Form Builder and shortcode display.
9.  Build Media Library, Reports, and Settings.
10. Add responsive behavior, empty states, validation, and interaction
    polish.
11. Review all pages for consistent design and ensure every visible
    control has a sensible demo behavior.

------------------------------------------------------------------------

## 12. Acceptance Checklist

-   [ ] The dashboard has a consistent premium Voyager visual identity.
-   [ ] Sidebar navigation works across all planned pages.
-   [ ] Overview metrics and charts use coherent sample data.
-   [ ] Bookings can be searched, filtered, and opened.
-   [ ] Booking details show the complete sample reservation summary.
-   [ ] Booking statuses can be changed in the frontend demo.
-   [ ] Calendar navigation works and sample bookings are visible.
-   [ ] Inquiries can be reviewed and their status changed.
-   [ ] Guest and yacht directories are present.
-   [ ] Charter Services, Destinations, and Events pages are present.
-   [ ] Booking Form Builder demonstrates adding and editing fields.
-   [ ] `[voyager_booking_form]` is displayed as the intended future
    shortcode.
-   [ ] Reports and Settings pages are present.
-   [ ] Mobile and tablet layouts are usable.
-   [ ] All simulated actions are clearly distinguished from live
    operations.
-   [ ] No booking plugin, live backend, or external service is required
    for the prototype.

**Final deliverable:** A polished, responsive, interactive static admin
dashboard website that can be presented to the Voyager stakeholder as a
visual and functional prototype of the planned WordPress-based admin
application.
