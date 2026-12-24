# Nako

An independent visitor guide to Nako in Kinnaur, Himachal Pradesh. It covers the lake, monastery, road through Khab and route towards Tashigang.

![Cover panorama of Nako from the original project](public/asset/nakobg.webp)

## Explore the site

| Route | What visitors can do |
| --- | --- |
| `/` | Explore the mountain cover and four photographs, switch seasons, browse village stories and pick a type of stay |
| `/experiences` | Read the four field guides, select landmarks and switch map layers |
| `/events` | Explore the seasonal calendar |
| `/journal` | Filter 25 photographs by subject and move between them with the arrow keys |
| `/stays` | Search 9 homestays, 8 hotels and a camp, bookmark places, check their locations and visit their websites |
| `/planning` | Check local weather, compare routes and build a two-, three- or five-day itinerary |
| `/faq` and `/contact` | Find travel advice, public information and transport links |

The front page links directly to homestays (`/stays?type=Homestay`), hotels (`/stays?type=Hotel`) and camping (`/stays?type=Camp`). The directory remembers the category in the URL. A Google Maps search loads on demand when a visitor chooses **Map**. Check the location with the property before travelling.

The stay shortlist, itinerary choices and packing progress are saved in the visitor’s browser. Visitors can copy their itinerary, saved property links and packing checklist as plain text. NakoGuide is available in the Travel guide menu and footer.

## Local development

Use Node.js 22.13+ or 24 LTS and npm.

```sh
npm ci
npm run dev
```

The React frontend runs on Vite. Its development middleware serves the chat endpoint locally. For a production build and static preview, run the following commands.

```sh
npm run lint
node --test
npm run build
npm run preview
```

## Hosting and optional services

Deploy the repository root as a Vite project on Vercel. The output directory is `dist`. The included rewrite supports direct links to guide pages and leaves `/api/chat` to the server function.

- **Chat** uses local topic answers by default when the server endpoint is unavailable. For live responses, configure `OPENAI_API_KEY` in the hosting environment or in an untracked `.env.local` for development. Keep the key server-side. Apply request and budget limits before opening a paid endpoint to public traffic.
- **Maps** load Leaflet on the experiences route. Esri, CARTO and OpenTopoMap supply the layers. The pins are for orientation. The site includes named Google Maps links for directions.
- **Weather** uses [Open-Meteo](https://open-meteo.com/). The route guide and planner remain available if the request fails.
- **Motion and sound** use GSAP, Lenis and the Web Audio API. The site honours reduced motion. The expanded gallery includes an opt-in sound control.

## Content and credits

Edit the JSON files in [public/data](public/data). Each stay links to an external property or listing. Bookings, prices and availability are handled there.

The opening artwork comes from `nakobg.jpg` in the original project. The hand-traced ridge in `Hero.jsx` uses the coordinates of that panorama. Replacing the artwork requires updating its clip path. The Nako lettering, mountain emblem and footer illustration are original SVGs.

The hillside photograph of Nako Lake is by [Ktoya](https://commons.wikimedia.org/wiki/File:Ktoya%2C_Nako_Lake_88.jpg), [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), resized and converted to WebP. The smaller lake image is a responsive version of the same photograph. Credit and licence details for the guide and journal photographs are recorded in [photos.json](public/data/photos.json) and displayed at `/journal#credits`. Each WebP photograph retains its source licence. The local Newsreader and DM Sans fonts include their respective [OFL licences](public/fonts).

The guide draws on [Kinnaur district information](https://hpkinnaur.nic.in/tourist-place/nako/), [Himachal Tourism](https://himachaltourism.gov.in/destination/kinnaur/), the [Nako Preservation Project](https://cirdis-archive.univie.ac.at/fsp-programm/wmf/nako-monumentslong.html), [permit guidance](https://himachaltourism.gov.in/travel-safety-tips/) and [CDC high-altitude travel advice](https://wwwnc.cdc.gov/travel/page/travel-to-high-altitudes). Confirm road access, restrictions and local event dates before travelling.

The project code is released under the [MIT licence](LICENSE).
