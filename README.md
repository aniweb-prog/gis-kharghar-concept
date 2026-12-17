# Global International School, Kharghar: website design concept

Not the school's official website (that is https://gisedu.in/). The enquiry form is a demo and sends nothing.

- Live: https://aniweb-prog.github.io/gis-kharghar-concept/
- Style: claymorphism with a bento photo grid
- `index.html` is the built page. The 3D clay globe uses three.js; where the GPU is off, the frames in `img/globe/` take over.
- Source is in `src/`. Build with `npm install`, then `node build.mjs` (it writes to `out/`).
- Logo, photos and text belong to the school. Images load from gisedu.in and are not copied into this repo.
