# Startup Funnel Kit

Two editable signup flows for static hosting. The included examples run with plain HTML, CSS and JavaScript.

![Splicelet waitlist with an email signup and sample clip library](examples/splicelet-waitlist.webp)

## Run the examples

From the repo root, start any static server. With Python 3 installed, run:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/` and choose a template.

| Template | Example flow |
| --- | --- |
| Waitlist | Join the Splicelet clip library waitlist, see the confirmation and copy a referral link. |
| Free trial | Request a 14-day Meterroom studio planner trial and see the confirmation. |

Use a sample address such as `editor@example.com`. The demo clears it on signup and keeps a random link identifier in browser session storage so you can revisit the final steps. Referral links include this identifier and the entry route. You can paste a copied link into a fresh tab to see the entry page as a referred visitor.

## Make a funnel yours

Edit the example's copy and preview rows in `funnels.js`, and change its theme colors in `style.css`. Keep the form labels and confirmation message aligned with what your product will deliver.

When you have a signup service, set the example's `endpoint` to its URL. The form sends a JSON `POST` with `funnel`, `email` and `ref` if the entry URL contains a valid referral code. A successful 2xx response advances the flow. An error keeps the form available for a retry. A cross-origin endpoint needs to allow this origin and the JSON content type.

```json
{
  "funnel": "waitlist",
  "email": "editor@example.com",
  "ref": "2d385ff09aa3c4e1"
}
```

Handle email validation, duplicate requests, rate limiting, attribution and trial or waitlist fulfillment in your service. If you want to credit the person who shared a link, issue and associate referral IDs on the server. The stock demo generates new IDs in the browser and passes inbound IDs through to your endpoint.

Deploy `index.html`, `style.css`, `funnels.js` and `app.js` to the same folder on your static host. Hash routes work from a subdirectory without rewrites. Use HTTPS for browser clipboard access.

## With a coding agent

Codex can start from [AGENTS.md](AGENTS.md). In Claude Code, ask it to read [SKILL.md](SKILL.md) and give it the product, action and confirmation copy you want to adapt.

## Credit

[marketing.how](https://how.marketing/) inspired the idea of shipping sample funnel flows. Creators Toolbox wrote the kit, examples and artwork separately. The kit uses the [MIT License](LICENSE).
