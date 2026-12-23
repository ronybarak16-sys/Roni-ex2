# Round trip: phone -> Pages -> Worker -> back

```mermaid
sequenceDiagram
    actor Phone as Phone (browser)
    participant Pages as Cloudflare Pages (site/index.html)
    participant Worker as Cloudflare Worker (chef-kitchen)

    Phone->>Pages: GET / (open the site)
    Pages-->>Phone: index.html (menu and buttons)
    Note over Phone: Tap the nuts button for dish 2
    Phone->>Worker: fetch GET /?dish=2
    Note over Worker: Look up dish 2
    Worker-->>Phone: JSON (dish, nuts, answer) + CORS header
    Note over Phone: Show the chef's answer next to the dish
```

Pages only delivers the page. The button's `fetch` runs in the phone's browser and goes straight to the Worker, which is why the Worker needs the `Access-Control-Allow-Origin` header.
