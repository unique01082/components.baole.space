# Illustrated States

## Purpose

On-brand clay-and-glass illustrations (silk ribbon mascot, indigo `#5854CE` → teal `#28B5AD`) for full-page and section-level states: 404, 500, 403, offline, maintenance, no results, success and welcome. They are built on `Result` and `EmptyState`, so every prop of those components still works.

## When to Use

### ✅ Use illustrated states when:

- A whole page or large panel is replaced by a state (404, 403, 500, offline, maintenance)
- A search or filtered list returns nothing and there is room for art (`NoResults`)
- Celebrating a finished flow or greeting a new user (`Success`, `Welcome`)

### ❌ Don't use illustrated states when:

- Space is tight (table cell, dropdown, small card) → Use `EmptyState` with an `icon`
- The feedback is transient or inline → Use `Alert`, `Message` or a toast

## Installation

```typescript
import {
  NotFound,
  ServerError,
  Forbidden,
  Offline,
  Maintenance,
  NoResults,
  Success,
  Welcome,
} from "@baolq/ui";
```

## Presets

| Component     | Built on     | Image             | Default title          |
| ------------- | ------------ | ----------------- | ---------------------- |
| `NotFound`    | `Result`     | `error-404.webp`  | Page not found         |
| `ServerError` | `Result`     | `error-500.webp`  | Something went wrong   |
| `Forbidden`   | `Result`     | `forbidden.webp`  | Access denied          |
| `Offline`     | `Result`     | `offline.webp`    | You're offline         |
| `Maintenance` | `Result`     | `maintenance.webp`| Down for maintenance   |
| `Success`     | `Result`     | `success.webp`    | All done!              |
| `Welcome`     | `Result`     | `welcome.webp`    | Welcome aboard         |
| `NoResults`   | `EmptyState` | `no-results.webp` | No results found       |

`Result`-based presets accept every `Result` prop (`title`, `subtitle`, `extra`, `illustrationSize`, …) with `title` optional. `NoResults` accepts every `EmptyState` prop (`title`, `description`, `action`, …).

The raw image URLs are exported too, for use with `Result` / `EmptyState` directly:
`notFoundIllustration`, `serverErrorIllustration`, `forbiddenIllustration`, `offlineIllustration`, `maintenanceIllustration`, `noResultsIllustration`, `successIllustration`, `welcomeIllustration`.

## Illustration Props API

`Illustration` is the plate the presets render. Use it directly for custom layouts.

| Prop        | Type                          | Default      | Description                                                 |
| ----------- | ----------------------------- | ------------ | ----------------------------------------------------------- |
| `src`       | `string`                      | **required** | Image URL — a bundled preset or your own asset              |
| `alt`       | `string`                      | `""`         | Alt text; empty = decorative (`aria-hidden`)                |
| `size`      | `"sm"` \| `"md"` \| `"lg"`    | `"md"`       | 128 / 176 / 240 px square                                   |
| `plate`     | `boolean`                     | `true`       | Rounded light plate with indigo/teal glow                   |
| `className` | `string`                      | –            | Additional CSS classes                                      |

## Examples

### 404 Route

```tsx
<NotFound
  extra={
    <Button variant="gradient" onClick={() => navigate("/")}>
      Go home
    </Button>
  }
/>
```

### Custom Copy

```tsx
<Forbidden
  title="This workspace is private"
  subtitle="Ask an owner to invite you."
  extra={<Button onClick={requestAccess}>Request access</Button>}
/>
```

### Empty Search

```tsx
<NoResults
  description={`Nothing matches “${query}”.`}
  action={<Button size="sm" onClick={clearFilters}>Clear filters</Button>}
/>
```

### Product Empty States (your own image)

Per-product art (e.g. `products/<key>/empty-state.png` from the baole.space wallpapers set) is **not** shipped in this package. Optimise it in your app (WebP, ≤ 480 px square) and pass the URL:

```tsx
import emptyNotes from "./assets/lightnote-empty.webp";

<EmptyState
  illustration={emptyNotes}
  title="No notes yet"
  description="Capture your first thought."
  action={<Button onClick={createNote}>New note</Button>}
/>;
```

## Design Notes

- The art has an opaque light background (`≈ #F5F5FA`) baked in. On dark surfaces it sits on a matching rounded plate with a soft indigo/teal glow, so the light square reads as an intentional card. A hairline inner ring keeps the edge visible on white pages.
- `plate={false}` drops the glow and hairline — use it only on light surfaces close to `#F5F5FA`.
- Images are 480 × 480 WebP (7–13 KB each), sharp at `lg` on 2× screens.

## Bundle Size

In the library build each image is inlined as a data URI next to the preset that uses it. Every preset is a `/*#__PURE__*/` factory call, so ESM bundlers (Vite/Rollup, esbuild, webpack) drop unused presets **and their images**: importing `NotFound` adds only `error-404.webp` (~17 KB as base64). Importing none adds no image bytes. The CommonJS build (`index.cjs`) cannot be tree-shaken and contains all eight (~108 KB).

Do not collect the images into a shared lookup object inside the library — that would pull every image into every consumer.

Because the bundled images are `data:` URIs, apps with a Content Security Policy must allow them: `img-src 'self' data:`.

## Accessibility

- The illustration is decorative by default (`alt=""`, wrapper `aria-hidden`); the title carries the meaning
- Pass `illustrationAlt` / `alt` when the image adds information the text does not
- Images use `loading="lazy"` and fixed `width`/`height` to avoid layout shift
