# Known Issues

This file documents confirmed environmental limitations and their evidence.

---

## ISSUE-001 — Hydration warning from browser extensions

**Category:** Environmental (third-party browser extensions)
**Severity:** Cosmetic — developer console only, no user impact
**Status:** WONTFIX — cannot be fixed from application code
**First observed:** M1.5.3

### Symptom

In a browser with certain extensions installed, the console shows:

    A tree hydrated but some attributes of the server rendered HTML
    didn not match the client properties.

The diff points to Next-internal markup:

    <__next_metadata_boundary__>
      <div hidden bis_skin_checked="1">

### Root-cause evidence (verified by inspection)

Server-side HTML inspection via curl against the running dev server:

- grep for extension attribute markers in the server response:
  bis_skin_checked, bis_register, data-gr-ext, data-new-gr-c-s-check-loaded,
  __processed_[a-z0-9]+
  Result: ZERO matches.
  None of these attributes exist in the server response.

- Our html and body opening tags as delivered to the browser:
  <html lang="en" class="... h-full antialiased">
  <body class="min-h-full flex flex-col">
  Clean, minimal, only expected classes. No foreign attributes.

Therefore the attributes observed in the browser DOM are injected AFTER
the server response arrives and BEFORE hydration completes. The only
thing capable of doing that in the browser is a browser extension. In
the testing environment these correspond to Microsoft/Bing extensions
(bis_*), Grammarly (data-gr-*), and at least one additional injector
(__processed_*).

### Why application code cannot fix it

- suppressHydrationWarning is applied to html and body in
  src/app/layout.tsx. It silences attribute diffs on those two elements.
- The remaining warning concerns a div hidden inside a
  __next_metadata_boundary__ — Next-internal markup that our JSX does
  not render and cannot annotate.
- React suppressHydrationWarning does not cascade to descendants.

### Impact

- Users without the extensions: no warning, no impact.
- Users with the extensions: console warning, no visual or functional
  impact — page renders and works normally.
- SEO, performance, data integrity: unaffected.

### Verification method

If this warning ever needs re-checking: open the same URL in a fresh
Incognito or Private window (extensions disabled by default). If the
warning is absent there and present in a normal window, root cause is
confirmed as environmental.
