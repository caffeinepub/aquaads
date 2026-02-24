# Specification

## Summary
**Goal:** Add branding customization options for advertisers, allowing them to personalize their campaign appearance with a logo URL, brand color, and tagline.

**Planned changes:**
- Add a customization panel/settings section where advertisers can input a brand logo URL (with live preview), select a primary brand color via color picker or hex input, and enter a custom tagline (max 100 characters)
- Extend the backend `RegisteredBusiness` type with optional fields: `logoUrl`, `brandColor`, and `tagline`
- Update `registerBusiness` to accept and persist the new optional fields, and ensure `getAllBusinesses` returns them
- Update the admin dashboard `BusinessTable` to display a logo thumbnail, brand color swatch, and tagline alongside existing columns, with graceful placeholders for missing values

**User-visible outcome:** Advertisers can customize their campaign profile with a logo, brand color, and tagline during sign-up or via a settings page, and admins can see these branding details in the business dashboard table.
