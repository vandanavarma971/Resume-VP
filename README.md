# Civil Engineering Academic Portfolio

A responsive, accessible, static academic portfolio template for a Civil Engineering academician or research scholar. It is designed for GitHub Pages and has no backend, build step, database, paid API, or JavaScript package dependency.

> **Before publishing as your profile:** every bracketed value is a prompt. Replace it with accurate information. Education, employment, publications, events, skills, awards, projects, and memberships are intentionally empty. Research-topic cards are optional prompts; keep only topics that genuinely describe your work.

## Preview locally

The page fetches `assets/data/profile.json`, so serve the folder over HTTP rather than opening `index.html` directly (browsers may block local JSON requests).

With Python installed:

```sh
python -m http.server 8000
```

Then open <http://localhost:8000>. Alternatively, use an editor's static-site preview or any local static HTTP server. No dependencies need to be installed for deployment.

## Update your profile

Most profile content is in [`assets/data/profile.json`](assets/data/profile.json). Edit the JSON, save it, and reload the page. Keep valid JSON syntax: use double quotes, commas between fields, and no trailing comma after the last item.

1. Replace the bracketed `personal` fields with your name, designation, department, institution, location, email, biography, and contact information.
2. Add only verified entries to `education`, `experience`, `teaching`, `publications`, `conferences`, `workshops`, `skills`, `certifications`, `achievements`, `projects`, and `memberships`. Remove any research prompt that does not apply.
3. Use your own image in `assets/images/` and set `personal.photo` to its relative path. Update the image's alt text in `index.html` or add a `photoAlt` value in the profile data.
4. Add gallery entries only for images you have permission to publish. Store image files under `assets/images/gallery/` and set their relative paths in the `gallery` array.
5. Replace `assets/documents/academic-cv.pdf` with your own PDF CV. The included file is a clearly identified blank sample, not a real CV. The **Print / Save as PDF** control prints the currently rendered portfolio; choose “Save as PDF” in the browser's print dialog to create an updated document.
6. Update the page title and SEO/social metadata in `index.html` if you want custom search or link previews.

### Content shape

- **Education:** `degree`, `specialization`, `institution`, `year`, and optional `grade` / `thesis`.
- **Experience:** `designation`, `institution`, `department`, `period`, and optional `responsibilities`, `teaching`, `research`, and `administration`.
- **Teaching:** arrays of subjects under the eight Civil Engineering discipline keys. A subject may be a string or an object with `name`, `level`, `academicYear`, `semester`, `description`, and optional `resources` (URL strings or `{ "label", "url" }` objects).
- **Research:** a short `statement` and an `interests` array of `{ "title", "description" }`.
- **Publications:** `title`, `authors`, `category`, `year`, `venue`, optional `volume`, `issue`, `pages`, `doi`, `publisher`, and `url`. `category` should match one of `publicationCategories`.
- **Conferences:** `title`, `organizer`, `type` (`National` or `International`), `date`, `venue`, `participation`, optional `paperTitle`, `certificate`, `image`, and `imageAlt`.
- **Workshops:** `title`, `organizer`, `type`, `duration`, `year`, and optional `certificate`.
- **Skills:** a string or `{ "name", "level" }`. Include only skills you actually possess.
- **Certifications:** `name`, `issuer`, `year`, optional `url`.
- **Achievements:** `title`, `type`, `organization`, `year`, optional `description` and `url`.
- **Projects:** `title`, `fundingAgency`, `duration`, `role`, `objectives`, optional `outcomes`, `image`, and `imageAlt`.
- **Memberships:** `organization`, optional `grade`, `number`, and `year`. Add a membership number only if you intend to publish it.
- **Gallery:** `image`, `title`, `caption`, and descriptive `alt`.

The publication category and year selectors and conference format and participation selectors are generated from the saved data. They show an empty state until you add real entries. Profile links are omitted unless you provide valid HTTP(S) URLs.

## Files

```text
index.html
README.md
assets/
  css/style.css
  js/main.js
  data/profile.json
  images/profile-placeholder.svg
  images/conferences/       (add your own event images here)
  images/research/          (add your own research images here)
  images/gallery/           (add your own gallery images here)
  documents/academic-cv.pdf (blank sample; replace with your CV)
  icons/favicon.svg
```

All local asset references are relative to the repository root. Google Fonts are an optional external font enhancement; system font fallbacks are included. The page remains a static site and does not send profile data to a service.

## GitHub Pages deployment

1. Push the site files to your GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and the repository root (`/`), then save.
4. Wait for the Pages deployment to finish. GitHub displays the published URL in the Pages settings.

For this repository, the configured site is <https://vandanavarma971.github.io/Resume-VP/>. A user-site repository named `YOUR-GITHUB-USERNAME.github.io` is instead served at `https://YOUR-GITHUB-USERNAME.github.io/`.

## Features and accessibility

- Responsive layouts, sticky navigation, mobile menu, active section indication, smooth anchor navigation, and back-to-top control.
- Accessible landmarks, skip link, keyboard-operable controls, visible focus states, reduced-motion support, descriptive image text, and a native dialog for the gallery lightbox.
- Publication filters by category and year; conference filters by classification and participation type.
- Expandable professional experience entries and browser print styles.
- SEO metadata, social preview metadata, and SVG favicon.

Use the browser developer tools to check the console and network panel after editing. Confirm JSON parses, all local image paths exist, external profile links are public, and the published page loads at its GitHub Pages URL.
