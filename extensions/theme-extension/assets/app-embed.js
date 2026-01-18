/**
 * Theme App Extension - Asset Serving Bug Test
 *
 * This script creates a visible badge on the page to help verify
 * when the dev server stops serving extension assets.
 *
 * If you see the badge and console logs, assets are being served correctly.
 * If the badge disappears or console shows 404 errors, the bug has occurred.
 */

(function() {
  'use strict';

  const BADGE_ID = 'cli-asset-bug-test-badge';

  // Log to console to help debug asset loading
  console.log('[Theme Extension] app-embed.js loaded successfully');
  console.log('[Theme Extension] Timestamp:', new Date().toISOString());

  function createBadge() {
    // Don't create duplicate badges
    if (document.getElementById(BADGE_ID)) {
      console.log('[Theme Extension] Badge already exists');
      return;
    }

    const badge = document.createElement('div');
    badge.id = BADGE_ID;
    badge.innerHTML = `
      <span class="cli-bug-test-icon">&#10003;</span>
      <span class="cli-bug-test-text">Extension Assets Loaded</span>
    `;

    document.body.appendChild(badge);
    console.log('[Theme Extension] Badge created and appended to body');
  }

  // Create badge when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createBadge);
  } else {
    createBadge();
  }

  // Also log periodically to help verify the script is still active
  setInterval(() => {
    console.log('[Theme Extension] Heartbeat - assets still loaded');
  }, 30000); // Every 30 seconds
})();
