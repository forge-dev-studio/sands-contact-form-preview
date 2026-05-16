# S&S Land Surveying - Contact Form Preview

Design preview of a redesigned contact form for [sandslandsurveying.com](https://www.sandslandsurveying.com/contact.html).

**Live preview:** https://forge-dev-studio.github.io/sands-contact-form-preview/

## Problem this solves

The current form gets leads with:
- "Georgia" typed into the County field (should be a county name like "Polk")
- Partial addresses with no city or ZIP

## What changed

- **County** is now a dropdown of all 159 Georgia counties (impossible to type "Georgia")
- **Address** is now split into Street, City, State (locked to GA), ZIP - all required, ZIP must be 5 digits
- A toggle handles rural land with no street address by swapping in a Parcel ID field

## Note

Submitting the form on this preview does **not** send a real lead. It shows the captured data inline so you can see how the new fields behave.
