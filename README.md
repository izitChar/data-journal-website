# Data Journal

A website for sharing open datasets, built with plain HTML, CSS, and JavaScript. I made it by myself, Charis Surijakko, as my COMP6800 Human and Computer Interaction project. I designed it in Figma first, then coded it without any framework.

Data Journal is a made-up company from the project case. All datasets, numbers, and people on the site are fictional.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: intro, featured datasets, top contributors |
| `explore.html` | Explore: every dataset grouped by field (Natural Language, Computer Vision, Bioinformatics, Finance) |
| `detail.html` | Dataset detail for Indo News Corpus 2025, with download and save buttons |
| `about.html` | About Us: mission, timeline, values, team |
| `upload.html` | Upload form for contributors |

## Running it

There is nothing to install. Clone the repo and open `index.html` in a browser:

```
git clone https://github.com/izitChar/data-journal-website.git
```

The fonts load from Google Fonts. Without an internet connection the site still works, but it falls back to the browser's default font.

## What it does

- The layout adjusts to the screen width. Below 1024px two-column sections stack. Below 768px the navigation moves into a hamburger menu, which also closes with the Escape key.
- On the detail page, clicking Save Dataset changes the button to Saved and adds one to the save count. Clicking it again undoes that. Download Dataset downloads a small sample CSV.
- The upload form has an email field, a text field, a select, a file input with drag and drop, radio buttons, and checkboxes. JavaScript validates it instead of the browser's built-in validation:
  - Email: required, with a single @ and a dot in the domain
  - Dataset name: 3 to 80 characters
  - License: one must be chosen
  - File: CSV, JSON, Parquet, or ZIP, up to 2 GB
  - Visibility: Public or Private
  - Both agreement boxes must be ticked

  Errors appear under each field, and a success message shows after a valid submit.

## Folder structure

```
assets/
  files/    sample CSV for the download button
  icons/    SVG icons
  images/   Data Journal logo
css/
  style.css one stylesheet for every page
js/
  main.js   mobile menu, used on every page
  detail.js save button on the detail page
  upload.js upload form validation and drag and drop
```

## Credits

- Fonts: [Inter](https://fonts.google.com/specimen/Inter) and [Inter Tight](https://fonts.google.com/specimen/Inter+Tight) from Google Fonts
- Icons: [Bootstrap Icons](https://icons.getbootstrap.com/), MIT license
- I made the logo and the sample CSV myself.
