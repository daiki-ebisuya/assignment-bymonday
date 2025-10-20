FakeStore Dashboard
#Overview

This is a single-page interactive dashboard that fetches live data from the Platzi Fake Store API
. Users can explore products with filtering, searching, and sorting, all on the client side—no backend server required.

#How to Run Locally

Clone or download the repository.

Open index.html in your browser.

All functionality works directly via the browser; no server setup is needed.

API Endpoints

Products: GET /products
Fields used: title, price, description, category.name

Categories: manually defined options (optional: could fetch from GET /categories for dynamic list)

#Features

1. Data Fetch & Render

Fetches product data from the API and renders cards showing:

Product title

Price

Category

Loading state: Displays “Loading …” while fetching data.

Error handling: Shows inline error message if the request fails.

2. Filters

Category: Filter products by category (all, clothes, furniture)

Price range: Minimum and maximum price filter

Search text: Filter by title or description

All filters are combined, so users can refine results with multiple criteria simultaneously.

3. Sorting

Sort by price ascending or descending

Initial sort: low to high price

Uses the sortSelect dropdown for control.

4. Debounce

Search and price inputs are debounced (300ms) to reduce excessive filtering on each keystroke.

5. Empty State

If no products match the filters, displays a friendly “No results” message.

6. Responsive Design

Layout adapts from mobile to desktop using Tailwind CSS

Mobile menu toggle implemented with jQuery

Metrics / Computed Data

Currently, the dashboard shows product count via rendered cards.

Could extend to include:

Minimum price

Maximum price

Average price of filtered products

Implementation Notes

Client-side only: fetches directly from the API

jQuery is used for DOM manipulation, events, and smooth transitions

Debounce implemented with a reusable debounce function

Sorting and filtering are handled in-place without page reloads

ARIA / Accessibility: Labels on all inputs; #empty provides inline feedback

Known Limitations

Categories are hardcoded; dynamic fetching from /categories is optional

Images are not displayed in the current version

API rate limits or CORS issues may occasionally prevent fetch

#Files

index.html: Main dashboard layout

style.css: Custom styles (if needed)

app.js: All functionality: fetch, filter, search, sort, debounce