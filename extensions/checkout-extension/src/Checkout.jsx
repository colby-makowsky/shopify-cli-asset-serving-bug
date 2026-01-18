import '@shopify/ui-extensions/preact';
import {render} from "preact";

/**
 * Checkout UI Extension - Bug Reproduction
 *
 * This is a minimal checkout extension. Making changes to this file
 * while the dev server is running triggers the bug where theme app
 * extension assets stop being served.
 *
 * To reproduce the bug:
 * 1. Start the dev server with `shopify app dev`
 * 2. Verify the theme extension badge appears on the storefront
 * 3. Make a change to this file (e.g., change the banner text below)
 * 4. Save the file
 * 5. Refresh the storefront - the theme extension assets will 404
 */

export default async () => {
  render(<Extension />, document.body)
};

function Extension() {
  return (
    <s-banner heading="Checkout Extension Active" tone="info">
      <s-text>
        This extension is used to trigger the asset serving bug.
        Edit this file while dev server is running, then check
        if theme extension assets still load!
      </s-text>
    </s-banner>
  );
}