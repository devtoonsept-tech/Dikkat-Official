# DIKKAT OFFICIAL

A lightweight, seven-page artist portfolio by KISHORX Technologies.

## Run locally (Windows CMD)

Extract the archive. Open the DIKKAT-OFFICIAL folder in VS Code.
From the project root:

```cmd
cd frontend
python -m http.server 5500 --bind 127.0.0.1
```

Open http://127.0.0.1:5500/ in your browser. The HTML pages also work when
opened directly; a local server is recommended for the clipboard feature.

## Pages

- index.html — artist introduction, selected music, story, creative work, gallery, bookings
- about.html — artist biography
- music.html — searchable selected releases and official platform links
- shoots.html — visual creative disciplines and official portfolio profile
- writes.html — writing profile and creative disciplines
- gallery.html — supplied portrait with native lightbox
- contact.html — direct Instagram links and local enquiry message builder

## Replace the portrait

The supplied reference is included at `frontend/assets/images/dikkat official.png`.
It is a screenshot-derived portrait with social-interface elements visible; replace
it with the original high-resolution, artist-approved PNG using exactly that filename.
HTML uses `dikkat%20official.png` to encode the space. The photo is rendered in grayscale
through CSS to match the site palette. Update the width/height attributes if needed.

## Content notes

Selected release names and direct Apple Music links were checked against the supplied
Dikkat Official Apple Music profile (artist ID 1527615261). Typographic release tiles
are temporary design treatments, not original album artwork. No unrelated projects,
unconfirmed celebrity associations, fake event schedules or invented lyrics are included.
The school-magazine biography and debut month come from the supplied artist research;
confirm them with the artist before public launch. The other profile links come from
supplied social profiles. No live audience counts are used.

The `data/` JSON files are readable reference records for future content updates; the
current pages are intentionally static, so edit the corresponding HTML to change what
visitors see. `projects.json` is empty until approved project details are available.

## Contact and hosting

The contact form prepares a message locally and lets visitors copy it and open the
appropriate Instagram profile. It does not submit, store or automatically send messages.
No database, Flask, npm, or external JavaScript libraries are needed. Google Fonts are
optional network resources with system font fallbacks. Upload the contents of `frontend/`
to your hosting document root. Add the final canonical URL and social-sharing artwork
once the domain and approved media are available.
