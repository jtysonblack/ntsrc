# notthatserious

website for the **not that serious run club**. plain html/css/js, no build step, no framework — kept dead simple on purpose.

## structure

```
notthatserious/
  site/
    index.html      home
    about.html      about us
    contact.html    contact (instagram)
    signup.html     current event + google form embed
    styles.css      all styling / design tokens
    assets/         event graphics
```

## run it locally

pick whichever you have installed:

```bash
npm run dev       # serves site/ at http://localhost:3000 via `serve`
# or
npm run dev:py    # serves site/ at http://localhost:3000 via python
```

no build step — just static files, so any static server works.

## adding a new event

`signup.html` is written to hold one event at a time (see the comment at
the top of the file). when a new race is announced:

1. duplicate the `<section class="event">` block in `signup.html`
2. drop the new race graphic in `site/assets/`
3. swap the receipt stats and the google form embed url
4. update `index.html`'s "this year" section to point at it

## known placeholders to swap later

- **contact.html** — instagram link is a placeholder (`@notthatseriousrunclub`). swap the `href` and visible text once the real account exists.

## the bit

everything on the site is lowercase, on purpose. don't "fix" the capitalization — that's the joke.
