# Italian Wardrobe 2027

Static personal wardrobe configurator. All 63 combinations are deterministically generated from 3 coats × 7 tops × 3 trousers; the boots are constant. The site includes colour/search filters, favourites, budget editor, accessories, front illustrations and a rotating stylized WebGL mannequin. Three.js is loaded from a pinned CDN; the front illustration remains available if WebGL or the CDN is unavailable.

The reference image atlas contains AI-generated previews, not actual product photos or a scan of the wearer. Only the first nine looks have a matching reference preview; other looks can receive local session-only photographs. Product IDs and variants derive from the previous selection; prices are editable targets rather than live offers, and listing availability/links have not been independently revalidated.

Run with any static HTTP server, e.g. python -m http.server 8080. Publish the main branch root with GitHub Pages. No build step, backend, or credentials required.
