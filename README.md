# Fomi — AI Image & Video Generation Web Interface

Responsive, production-quality **Next.js** web application built for the **Tarum / Fomi** Frontend Developer Technical Assessment. It includes both the **1-to-1 Reference Design Implementation (Submission 1)** and an original **Bonus Creative Studio (Submission 2)** powered by a shared local dummy API that returns images and real playable H.264 MP4 videos.

---

## Website is live at: [https://tarum-frontend.vercel.app/](https://tarum-frontend.vercel.app/)


## Screenshots

### Submission 1 — Main Reference Design (`/` & `/reference`)

#### Desktop — Warm Light Mode (1440×900)
![Fomi Main Reference UI — Desktop Light Mode](screenshots/main-desktop-light.png)

#### Active Navbar State & Selected History Item
> Notice the sliding orange indicator bar moving directly over the focused **Image** icon (using dedicated filled vs. outline SVG icon pairs) and the fully unclipped orange border around the selected History thumbnail.

![Fomi Main Reference UI — Active Navbar & History Ring](screenshots/main-desktop-active-states.png)

#### Desktop — Dark Mode (1440×900)
![Fomi Main Reference UI — Desktop Dark Mode](screenshots/main-desktop-dark.png)

#### Responsive Layouts — Tablet (768×1024) & Mobile (390×844)
| Tablet (768×1024) | Mobile (390×844) |
| :---: | :---: |
| ![Fomi Tablet Layout](screenshots/main-tablet.png) | ![Fomi Mobile Layout](screenshots/main-mobile.png) |

---

### Submission 2 — Bonus Creative Studio (`/creative`)

An original dark-mode creative workspace inspired by **Higgsfield**, **Krea**, **OpenArt**, and **Magnific**, featuring a collapsible left navigation rail, adaptive gallery grid, high-contrast lime accents (`#D4FF3F`), and a floating bottom command dock connected to the same `/api/generations` backend.

#### Desktop — Creative Studio V2 (1440×900)
![Fomi Creative Studio V2 — Desktop](screenshots/bonus-creative-desktop.png)

#### Mobile — Creative Studio V2 (390×844)
<p align="center">
  <img src="screenshots/bonus-creative-mobile.png" alt="Fomi Creative Studio V2 — Mobile" width="320" />
</p>

---

## Routes & Submissions

| Route | Purpose |
| --- | --- |
| `/` & `/reference` | **Submission 1 — Reference Design**: Faithful recreation of the supplied mockup (`assessment/image.png`) with fixed navbar, paired filled/outline nav icons, sliding active indicator bar, unclipped History selection ring, dark mode, modals, and live dummy API. |
| `/creative` | **Submission 2 — Creative Studio (Bonus)**: Original dark-mode AI image & video creation studio with a floating bottom command dock, credits tracker, hover action rails, search, and video playback. |
| `/api/generations` | **Dummy API Endpoint**: `GET` lists seeded/session batches (filterable by `type=image` or `type=video`); `POST` simulates ~900ms diffusion latency and returns new image or looping `.mp4` video batches. |

---

## Key Features Implemented

### Core UI & UX
- **Fixed Top Navbar**: Stays pinned at the top of the viewport (`fixed top-0 z-50`) across desktop, tablet, and mobile with translucent backdrop blur.
- **Paired Focused / Unfocused Icons**: All 5 center navigation items (**Home**, **Image**, **Video**, **AI Tools**, **Projects**) render distinct outline SVG icons when unfocused and solid filled SVG icons when active.
- **Sliding Orange Active Indicator Bar**: The rounded horizontal bar above the navigation icons smoothly translates (`translateX`) directly over whichever item is currently focused.
- **Unclipped History Selection Ring**: Generous scroll-container padding keeps the full orange selection border visible around active thumbnails on all four sides without clipping inside the History strip.
- **Functional Navbar Controls**:
  - **Home / Image / Video**: Filter and switch workspace mode smoothly.
  - **AI Tools (Wand)**: Opens the interactive AI Creative Tools modal (4K Upscaler, Prompt Enhancer, Style Transfer, Scene Relight).
  - **Projects (Folder)**: Opens saved collections and includes a direct launch card to **Creative Studio V2 (`/creative`)**.
  - **Gallery**: Full searchable gallery modal with `All`, `Images`, `Videos`, and `Favorites` filters.
  - **Support**: FAQ accordion, feedback contact form with confirmation toast, and Tarum / Fomi.art (NSTP, Islamabad) details.
  - **Theme Toggle**: Smooth light/dark mode persisted in `localStorage`.
  - **Avatar Menu**: Account summary, generation quota bar, Creative Studio switch, Keyboard Shortcuts modal, and Demo Reset.

### Generation Controls & Gallery
- Mode toggle (**Image** / **Video**), multiline prompt box with embedded **Generate** button (`Ctrl/⌘ + Enter`), and quick **Enhance** helper.
- Compact dropdown pills for **# Images**, **Aspect Ratio**, and **AI Model**.
- Expandable **Advance** accordion (Negative Prompt, Seed + Randomizer, Guidance Scale slider) and **Styles** preset picker with visual thumbnails.
- Shimmer loading skeletons during simulated `POST /api/generations` requests.
- Hover actions on every gallery tile (**Favorite**, **Download**, **Reuse Prompt**, **Preview Lightbox**), plus looping MP4 playback for videos and arrow-key navigation in the lightbox.

### Responsiveness Verified
Tested via automated headless Chrome DevTools Protocol checks at desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`):
- **Desktop (1440×900)**: Full sidebar + History strip + 4-column portrait grid, zero overflow.
- **Tablet (768×1024)**: `scrollWidth <= innerWidth` (**no horizontal overflow**), slide-over settings drawer.
- **Mobile (390×844)**: `scrollWidth <= innerWidth` (**no horizontal overflow**) on both `/` and `/creative`.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** JavaScript
- **Styling:** Tailwind CSS 3 + CSS Custom Properties (`app/globals.css`)
- **Icons:** Custom paired outline/filled SVGs + Lucide React
- **Media:** Optimized `next/image` local assets (`public/images/`) + local H.264 MP4 loops (`public/videos/`)

---

## Project Structure

```text
app/
├── api/generations/route.js   # Dummy GET / POST generation API
├── creative/page.js           # Submission 2 route
├── reference/page.js          # Submission 1 alias route
├── globals.css                # Light & Dark theme tokens + animations
├── layout.js                  # Root layout & Google Fonts
└── page.js                    # Submission 1 entry route
components/
├── common/                    # FomiLogo, Dropdown, Modal, Toast
├── gallery/                   # HistoryStrip, ImageGallery, ImagePreview
├── generation/                # GenerationSidebar
├── layout/                    # AppHeader (fixed navbar, paired icons, sliding bar)
├── modals/                    # Gallery, Tools, Projects, Support, History
├── CreativeStudio.js          # Submission 2 dark-mode workspace
└── ReferenceStudio.js         # Submission 1 main workspace
lib/
└── mockData.js                # Models, style presets, history & seeded batches
public/
├── images/                    # Portraits, history thumbnails & showcase art
└── videos/                    # Playable H.264 MP4 loops (sample-01..04.mp4)
screenshots/                   # Captured 2x screenshots for documentation
```

---

## Getting Started Locally

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open:
- **Main Reference Design:** [http://localhost:3000](http://localhost:3000) (or `/reference`)
- **Bonus Creative Studio:** [http://localhost:3000/creative](http://localhost:3000/creative)

For a production build:

```bash
npm run build
npm start
```

---

## Dummy API Reference

### `GET /api/generations?type=image|video`
Returns `{ success: true, total, data, items }`.

### `POST /api/generations`
```json
{
  "prompt": "A smiling redheaded woman in soft gallery light",
  "type": "image",
  "count": 4,
  "aspectRatio": "3:4",
  "model": "Flux Pro",
  "modelShort": "Model",
  "style": "Natural",
  "guidance": 7.5
}
```
Returns HTTP `201` with `{ success: true, data: { id, type, model, prompt, items, ... } }`.
