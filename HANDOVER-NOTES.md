# Handover notes: effectivealtruism.dk

A short map of how this site works, for whoever picks it up next.

## Stack

- **[Hugo](https://gohugo.io/)** static site generator (extended edition). No Node, no database, no server code.
- **Theme:** our own, in `themes/eadk/`. Templates are in `themes/eadk/layouts/`, CSS in `themes/eadk/static/css/`, images in `themes/eadk/static/images/`.
- **Design:** the live look is the "Norge Rød" variant (`[params] theme = "roed"` in `hugo.toml`). It is a stylesheet layered on top of `style.css`; see `DESIGN.md` and the comment at the top of `themes/eadk/layouts/partials/theme-assets.html`. The floating design switcher (`themePicker`) only appears under `hugo server`, never on the live site.

## Where things live

| What | Where |
|---|---|
| Page text (English) | `content/<page>.md` |
| Page text (Danish) | `content/<page>.da.md`, next to the English file. The Danish web address comes from `slug:` (or `url:`) in its front matter, e.g. `slug: "introforloeb"` gives `/da/introforloeb/`. |
| Home page | Layout: `themes/eadk/layouts/index.html`. Its text (buttons, cards, FAQ) is in the translation files below, not in `content/`. |
| Interface text and home page copy | `i18n/en.toml` and `i18n/da.toml`. Every key must exist in both files. |
| Main navigation | `hugo.toml`, under `[[languages.en.menu.main]]` and `[[languages.da.menu.main]]`. `weight` sets the order. |
| Site-wide settings (email, CVR, address, social links, Slack invite) | `hugo.toml`, under `[params]` |
| Positive Impact Programme dates and sign-up form link | `data/intro_programme.toml` (see below) |
| Reusable page blocks (cards, videos, calendar, promo boxes…) | `themes/eadk/layouts/shortcodes/`; each file explains its own usage at the top |

## Run it locally

1. Install Hugo extended: `brew install hugo` (macOS) or see https://gohugo.io/installation/
2. From the repo root: `hugo server`
3. Open http://localhost:1313 (Danish: http://localhost:1313/da/). The page reloads when you save a file.

To check a production build: `hugo --minify`. Output goes to `public/`, which is git-ignored.

## Deploy

Pushing to `main` deploys automatically. `.github/workflows/hugo.yml` builds the site with **Hugo 0.141.0** and publishes it to GitHub Pages; `static/CNAME` points it at effectivealtruism.dk. There is no staging site, so work on a branch and open a pull request.

Your local Hugo may be newer than 0.141. Stick to features that 0.141 supports, or raise `HUGO_VERSION` in the workflow.

## Common jobs

**Update the Positive Impact Programme for a new semester.** Edit `data/intro_programme.toml`: the sign-up form link, the next start date and the sign-up deadline (dates as `"YYYY-MM-DD"`). The page switches between "next round starts…" and "not scheduled yet, notify me" by itself, in both languages. It decides at build time, so a date that passes takes effect on the next push to `main`.

**Add an event.** Events come from the public EA Denmark Google Calendar that is embedded on the Events page (`{{< gcal … >}}` in `content/events.md`). Add the event to that calendar; the website doesn't need to change.

**Change a page.** Edit both `content/<page>.md` and `content/<page>.da.md`.

**Add a page.** Create `content/<name>.md` and `content/<name>.da.md` (the Danish one with a `slug:`), and add a menu entry for each language in `hugo.toml` if it belongs in the navigation.

## Conventions for open items

- `TODO(board): …` marks a fact the board still has to supply. Where it would show on a page, it appears as a dashed red box, so it can't slip through unnoticed.
- `TODO(review-da)` marks Danish copy that a native speaker should check.
- List them all with: `grep -rn "TODO(" content data i18n themes/eadk/layouts`
