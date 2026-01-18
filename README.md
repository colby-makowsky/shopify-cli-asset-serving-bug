# Shopify CLI Asset Serving Bug - Minimal Reproduction

This repository demonstrates a bug where the Shopify CLI dev server stops serving theme app extension assets (JavaScript and CSS files) after making changes to a checkout UI extension.

## Bug Summary

When running `shopify app dev`, theme app extension assets initially load correctly from the dev server CDN path. However, after making any file change to a checkout UI extension, the theme extension assets begin returning 404 errors, even though the checkout extension continues to work.

## Related Discussion

- [Community Thread: Dev server stops serving extension assets after file changes](https://community.shopify.dev/t/issue-dev-server-stops-serving-extension-assets-after-file-changes/25633/10)

## Environment

| Component | Version |
|-----------|---------|
| Shopify CLI | 3.88.1 |
| Node.js | v22.13.0 |
| npm | 11.6.1 |
| OS | macOS (Darwin 25.2.0) |

## Project Structure

```
├── app/                          # Remix admin app (default scaffold)
├── extensions/
│   ├── theme-extension/          # Theme App Extension
│   │   ├── assets/
│   │   │   ├── app-embed.js      # JS that creates a visible badge
│   │   │   └── app-embed.css     # Styles for the badge
│   │   └── blocks/
│   │       └── app-embed.liquid  # App embed block loading the assets
│   └── checkout-extension/       # Checkout UI Extension
│       └── src/
│           └── Checkout.jsx      # Simple banner component
└── shopify.app.toml
```

## Steps to Reproduce

### Initial Setup

1. Clone this repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Link to your Shopify Partners app (or create a new one):
   ```bash
   shopify app config link
   ```
4. Start the dev server:
   ```bash
   shopify app dev
   ```
5. When prompted, select a development store

### Enable the Theme Extension

1. Open the development store's theme customizer
2. Go to **App embeds** in the theme editor sidebar
3. Enable the **"Asset Bug Test"** app embed
4. Save the theme

### Verify Initial State

1. Open the storefront in a new browser tab
2. You should see a **green badge** in the bottom-right corner that says "Extension Assets Loaded"
3. Open browser DevTools → Console
4. Confirm you see: `[Theme Extension] app-embed.js loaded successfully`
5. Check the Network tab - assets should load from a URL like:
   ```
   https://extensions.shopifycdn.com/extensions/.../dev-.../assets/app-embed.js
   ```

### Trigger the Bug

1. Keep the dev server running
2. Open `extensions/checkout-extension/src/Checkout.jsx`
3. Make any change (e.g., change "Checkout Extension Active" to "Checkout Extension Running")
4. Save the file
5. Wait for the CLI to show the extension has been rebuilt

### Observe the Bug

1. **Hard refresh** the storefront page (Cmd+Shift+R or Ctrl+Shift+R)
2. The green badge will be **missing**
3. Check the browser DevTools → Network tab
4. The theme extension assets (`app-embed.js`, `app-embed.css`) now return **404 errors**
5. The checkout extension continues to work normally

## Expected Behavior

Theme app extension assets should continue to be served correctly after making changes to other extensions (like the checkout UI extension).

## Actual Behavior

After saving changes to the checkout UI extension:
- Theme extension asset requests return 404 errors
- The CDN path for theme extension assets appears to become invalid
- Only a full restart of `shopify app dev` restores asset serving

## Workaround

Restart the dev server:
```bash
# Stop the dev server (Ctrl+C)
# Then restart it
shopify app dev
```

## Additional Observations

- The bug occurs consistently after the first file change to the checkout extension
- The checkout extension itself continues to hot-reload correctly
- The theme extension's Liquid code still renders, only the asset URLs break
- The asset URLs in the page source still point to valid-looking CDN paths, but those paths 404

## Screenshots

_Add screenshots here showing:_
1. _The working badge before the bug_
2. _The missing badge after the bug_
3. _Network tab showing 404 errors_
