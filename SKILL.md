---
name: startup-funnel-kit
description: Adapt and verify a static waitlist or free-trial funnel with a signup form, confirmation and optional share link.
---

# Adapt a signup flow

1. Write down the visitor, the product's promise and what happens after signup. Choose the waitlist or trial example in `funnels.js` that matches the action.
2. Replace the headline, description and button with specific copy. Show product details that help the visitor understand the offer. Use the preview rows for plausible sample content.
3. Edit the confirmation to match what your service actually does. Keep a referral step only if a share link helps the visitor. Avoid claiming credit for referrals unless your backend tracks it.
4. Keep the endpoint empty while you review the flow. Use a test address and verify that signup reaches confirmation, refresh preserves the current step and the waitlist share URL opens the entry page in a new tab.
5. Connect a confirmed signup endpoint when you're ready. Verify its success and error responses with sample data before publishing. Check the form labels, keyboard focus and layout at desktop and narrow mobile widths.
