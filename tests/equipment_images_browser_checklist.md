# Equipment image browser checklist

- Open Equipment Catalog and confirm every active equipment row loads a non-zero-width image.
- Open Equipment Management and confirm each item uses the same built-in fallback as the catalog.
- Open Borrowing Request Form and confirm its inventory thumbnails use the same mapping.
- In each view, force an uploaded image URL to fail; confirm it switches to the built-in asset, then to the neutral placeholder if that asset also fails.
- Confirm there are no broken-image icons or image-related console errors.
