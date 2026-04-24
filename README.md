# LearnHub — LMS Web Prototype

A fully clickable, static-HTML web prototype for a Learning Management System (LMS), created as the interactive equivalent of a Figma prototype. No build step or server required — open any `.html` file directly in a browser.

## Pages

| File | Description |
|------|-------------|
| `index.html` | Login page — deep-blue gradient card with email/password form, guest access, and instructor login |
| `dashboard.html` | Student dashboard — welcome banner, stat counters (enrolled courses, lessons completed, avg progress), in-progress course cards with progress bars, upcoming deadlines, weekly goal, and recommendations |
| `courses.html` | Course catalog — live search bar, category/level/duration filter dropdowns, 6 course cards with colour-coded thumbnails, ratings, and enrollment counts |
| `course-detail.html` | Course detail — hero banner, tabbed layout (Overview / Curriculum / Instructor / Reviews), 5-module accordion curriculum, sticky enrollment sidebar |
| `lesson.html` | Lesson viewer — sticky sidebar curriculum tree with completion state, video placeholder, code block, Notes/Discussion/Resources tabs, mark-complete navigation |
| `instructor.html` | Instructor dashboard — stat row, bar chart, courses management table, activity feed, create-course modal |

## Design

- **Colours:** Deep blue `#1e3a5f` · Accent orange `#f4a261` · White background
- **Typography:** [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts CDN
- **Icons:** [Font Awesome 6](https://fontawesome.com/) via CDN
- **Layout:** Desktop-first, responsive at 1024 / 768 / 480 px breakpoints
- **Tech:** Plain HTML + CSS + vanilla JavaScript — zero frameworks, zero build step

## Screenshots

### Login
![Login](https://github.com/user-attachments/assets/ecc04f57-fdc1-4e74-9838-4c1ef4a24d14)

### Student Dashboard
![Dashboard](https://github.com/user-attachments/assets/01b5baa5-bb08-4bc5-baa5-1d86be71eb2b)

### Course Catalog
![Courses](https://github.com/user-attachments/assets/38d1bd30-ac17-4525-aeff-1c5e862d9343)

### Course Detail
![Course Detail](https://github.com/user-attachments/assets/760c6440-c131-482c-9a4f-47f544c401b1)

### Lesson Viewer
![Lesson](https://github.com/user-attachments/assets/8e9a2d68-45b2-45a8-a6ae-3c74367cd057)

### Instructor Dashboard
![Instructor](https://github.com/user-attachments/assets/f0148a64-244e-4dd6-b23d-8131e360baae)

## How to run

```bash
# Option 1 – open directly in browser (no server needed)
open index.html

# Option 2 – serve locally
python3 -m http.server 8080
# then visit http://localhost:8080
```
