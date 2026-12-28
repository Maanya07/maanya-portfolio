# Content guide

All site content lives in `src/data/`. You never need to touch components to add content.
Run `npm run dev` to preview changes, and `npm run build` to check that everything still compiles.

**Anything left empty is simply not shown.** For example:
- a link without a URL;
- a booklet page with no text;
- a research section with no paragraphs or bullets;
- a project with `status: 'draft'`;
- a Beyond the Bricks section whose interest isn't ready, such as the bookshelf with no books
  (and Beyond the Bricks itself in the navigation, until one section is ready).

There are no "coming soon" placeholders, so the site always looks finished. Your private
checklist of open items is `CONTENT_TODO.md`, which Git doesn't track.

| What | File |
| --- | --- |
| Books and reviews (Beyond the Bricks) | `src/data/books.ts` |
| Beyond the Bricks sections | `src/interests/index.ts` |
| Research projects | `src/data/research.ts` |
| Project kits (Kit-O-Matic) | `src/data/projects.ts` |
| Profile, experience, skills | `src/data/profile.ts` |

---

## Add a book

My Bookshelf is the first section of Beyond the Bricks (`/beyond-the-bricks`).

1. Open `src/data/books.ts`.
2. Copy the commented template at the top into the `books` list (between the `[` and `]`).
3. Fill in `id`, `title`, `author` and `status`, and delete any lines you don't need.

```ts
export const books: Book[] = [
  {
    id: 'the-book-title',      // lowercase-with-dashes; becomes /beyond-the-bricks?book=the-book-title
    title: 'The Book Title',
    author: 'Author Name',
    status: 'reading',         // 'reading' | 'finished' | 'want'
    genres: ['Memoir', 'Philosophy'],
  },
]
```

All books stand together on one shelf, in the order they're listed in this file; a second row appears only when they no longer fit on one. The book you're reading wears a small bookmark ribbon. The filter buttons (Currently reading, Finished, Want to read, Favorites) appear for whatever is on the shelf, once there's more than one to choose from.

Optional extras:
- `rating: 1–5`: shown as five studs.
- `favorite: true`: adds a gold stud on top of the spine and a Favorites filter.
- `started` and `finished`: free text, e.g. `'Nov 2026'`.
- `tags: ['…']`.
- `cover: '/books/file.jpg'`: put the image in `public/books/`. Without one, an illustrated cover is drawn from the spine.

Each book has its own shareable link: `maanya.dev/beyond-the-bricks?book=<id>`. Old `maanya.dev/bookshelf?book=<id>` links still work; they move to the new address.

## Design a spine

Give a book a spine that echoes its cover. Every setting is optional:

```ts
spine: {
  color: 'sandGreen',   // any brick color in src/components/bricks/palette.ts
  height: 'tall',       // 'short' | 'medium' | 'tall'
  thickness: 'thin',    // 'thin' | 'medium' | 'thick'
  lettering: 'serif',   // 'sans' (default) | 'serif' | 'heavy' (bold capitals)
  ink: 'white',         // title color; defaults to a readable one for the spine
  detail: 'hills',      // 'bands' (default) | 'rules' (fine double lines) | 'hills' (a landscape at the foot) | 'plain'
  accent: 'tan',        // color of the detail
},
```

Colors include `red`, `blue`, `sky`, `yellow`, `green`, `sandGreen`, `orange`, `tan`, `brown`, `darkGray`, `black` and `white`. The illustrated cover in the reading journal uses the same design. A long title wraps onto a second line on a medium or thick spine; on a thin spine, choose `tall` so it fits.

## Write a review

Add any of these fields to a book. Only the sections you fill in appear; a book with none of them opens to a single journal page with its details.

```ts
rating: 4,
review: `First paragraph.

Second paragraph. Leave a blank line between paragraphs. One line or a long essay both work.`,
stayedWithMe: 'What stayed with me.',
questioned: 'What I questioned.',
recommendTo: 'Who I would recommend it to.',
spoilers: ['questioned'],   // hides those sections until the reader clicks "Show spoilers"
// spoilers: true           // hides every section except the recommendation
```

Use backticks (`` ` ``) around text that spans several lines. `favoriteMoments: ['…', '…']` is also available as a list.

**Test fixtures:** to try the shelf with more books, open `/beyond-the-bricks?samples=1` (10 sample books) or `/beyond-the-bricks?samples=30` (30 books, to see the shelf wrap) in `npm run dev`. They come from `src/data/books.sample.ts`, never appear otherwise, and are never included in the production build.

## Add an interest to Beyond the Bricks

Each interest is its own section on `/beyond-the-bricks`, with its own interactive LEGO creation.

1. Create a folder `src/interests/<id>/` (for example `src/interests/piano/`) with a component for the section, plus its CSS and any data it needs.
2. Register it in `src/interests/index.ts`: `{ id, title, intro, brick, ready, Section }`.
   - `id` is the section's anchor: `/beyond-the-bricks#<id>`.
   - `brick` is the color of the small brick beside the title.
   - `ready` decides whether the section shows. Tie it to the data (the bookshelf uses `books.length > 0`), so an unfinished interest never appears.
3. To link a footer interest to it, add the interest to `profile.interestLinks` in `src/data/profile.ts`, e.g. `Piano: '/beyond-the-bricks#piano'`. The link only shows while the section is ready.

Beyond the Bricks appears in the navigation as soon as one interest is ready.

## Add a research project

Open `src/data/research.ts`, copy the existing object in the `research` list and edit it.

- **Required:** `id`, `title`, `authors`, `affiliation` (one line) and `status`. The status is shown once, on the stamp, e.g. `'Manuscript in preparation'`.
- **Header:** the title, `subtitle`, then an author line and the affiliation, like a paper.
  - `authors`: a list of `{ name, role?, profileUrl? }` in byline order, e.g. `[{ name: 'Om Patel' }, { name: 'Maanya Jagannathan' }]`. Every name is set in the same size and weight; with a `profileUrl` the name becomes a link. Add a co-author's profile link only if they share one.
  - Two or more authors also label the file "Collaborative research".
- **Voice:** write the shared work (`question`, `sections`) as "we", and only `contributions` as "I".
- **Main column:**
  - `question`: the research question.
  - `abstract`: paragraphs.
  - `sections`: a list of `{ title, paragraphs?, bullets?, note? }`, shown in order, e.g. Why it matters, Data, Method, Key findings, Limitations. `note` adds a small label under the title, such as "not forecasts".
- **Side column:**
  - `timeline`.
  - `contributions: { paragraphs?, bullets }`: your own part, in the first person, under the heading "My contributions".
  - `advisors`: `{ name, role?, profileUrl? }`.
  - `areas` and `tools`: chips.
- **Research materials row:** `materials`, a list of `{ kind, label, detail?, url }`.
  - `kind: 'code'` is a blue repository button.
  - `'document'` is a paper document button.
  - `'paper'` is the red button for the finished paper, which always comes first.
- **Also optional:** `publications` (`{ citation, url? }`), `presentations` (`{ title, venue?, date?, url? }`) and `folder` (tab color).

Each project becomes a folder in the filing tray. With more than one, each gets a link: `/research?project=<id>`.

## Add a research paper PDF

1. Put the file in `public/research/`, e.g. `public/research/bond-etf-discounts.pdf`.
2. Add it to the project's `materials`:
   ```ts
   { kind: 'paper', label: 'Read the paper', detail: 'PDF', url: '/research/bond-etf-discounts.pdf' },
   ```
3. Update `status`, e.g. to `'Paper available'` or the venue it was published in.

Only link a finished paper.

## Add a new project kit

1. Open `src/data/projects.ts` and copy an existing entry.
2. Give it a new `id` and a free `slot`. The machine shows slots in list order, e.g. `C1`.
3. Fill in `name`, `subtitle`, `period`, `location`, `summary`, `tech` (the Parts used list) and `boxColor`.
4. Links:
   - `{ label: 'Live demo', url: 'https://…' }` becomes a blue brick button. Only add URLs you've checked.
   - `{ label: 'Source code', url: '', private: true }` shows a quiet "Source code: private repository" note.
   - Anything else without a URL is hidden.
5. Booklet pages are a list of `{ title, paragraphs: [...] }`. A page with nothing in it is skipped and the page numbers adjust. A booklet with a single page has no page buttons. A page can also have:
   - `bullets: [...]`
   - `stats: [{ value, label }]` and `statsNote`
   - `links: [{ label, url }]`
6. **Illustration:**
   - Either reuse an existing scene key, or add a new one in `src/components/bricks/scenes.tsx`.
   - To add one: add its key to `SceneKey`, then add a 12 × 18 entry to `SCENES`. List `bricks` in studs and plates, and draw small printed details in `decor`.
   - The SideTable scene (`sideTable`) is a good template.
   - Set `scene` and a descriptive `sceneLabel` for screen readers.
7. `status: 'draft'` keeps the kit out of the machine until you're ready. Change it to `'ready'` to show it.

## Individual contributions on team projects

Add a booklet page with `kind: 'contributions'`, written in the first person:

```ts
{
  title: 'My Contributions',
  kind: 'contributions',
  paragraphs: ['What I owned on the team.'],
  bullets: ['Something I built.', 'Something else I built.'],
},
```

This page gets a red "My part · individual work" stamp. The kit also shows a **My contributions** button that opens the booklet straight to it.

Mark team-wide numbers as such with `statsNote: 'Team-wide results'`. For team projects, also set `team: 'Four developers'` and `affiliation: 'Course, University'` on the project.
