# Content guide

All site content lives in `src/data/`. You never need to touch components to add content.
Run `npm run dev` to preview changes, and `npm run build` to check that everything still compiles.

**Anything left empty is simply not shown.** For example:
- a link without a URL;
- a booklet page with no text;
- a research section with no paragraphs or bullets;
- a project with `status: 'draft'`;
- the Bookshelf link in the top navigation and the footer's "Reading" link, until
  `src/data/books.ts` has at least one book. The `/bookshelf` page itself always works.

There are no "coming soon" placeholders, so the site always looks finished. Your private
checklist of open items is `CONTENT_TODO.md`, which Git doesn't track.

| What | File |
| --- | --- |
| Books and reviews | `src/data/books.ts` |
| Research projects | `src/data/research.ts` |
| Project kits (Kit-O-Matic) | `src/data/projects.ts` |
| Profile, experience, skills | `src/data/profile.ts` |

---

## Add a book

1. Open `src/data/books.ts`.
2. Copy the commented template at the top into the `books` list (between the `[` and `]`).
3. Fill in `id`, `title`, `author` and `status`, and delete any lines you don't need.

Bookshelf appears in the navigation (and "Reading" in the footer becomes a link) as soon as
the list has one book. Nothing else needs to change.

```ts
export const books: Book[] = [
  {
    id: 'the-book-title',      // lowercase-with-dashes; becomes /bookshelf?book=the-book-title
    title: 'The Book Title',
    author: 'Author Name',
    status: 'reading',         // 'reading' | 'finished' | 'want'
  },
]
```

The status picks the shelf: Currently reading, Finished or Want to read.

Optional extras:
- `favorite: true`: adds a gold stud on top of the spine and includes the book in the Favorites filter.
- `rating: 1–5`: shown as five studs.
- `genre`, `tags: ['…']`.
- `started` and `finished`: free text, e.g. `'Nov 2026'`.
- `cover: '/books/file.jpg'`: put the image in `public/books/`. Without one, an illustrated cover is drawn.
- `spine: { color, height, thickness }`
  - `color` is any brick color in `src/components/bricks/palette.ts`: `red`, `blue`, `sky`, `yellow`, `green`, `orange`, `tan`, `brown`, `darkGray`, `white` and others.
  - `height` is `short`, `medium` or `tall`; `thickness` is `thin`, `medium` or `thick`.
  - Leave out any of these and a consistent look is chosen for you.

Each book has its own shareable link: `maanya.dev/bookshelf?book=<id>`.

## Write a review

Add any of these fields to a book. Only the sections you fill in appear.

```ts
review: `First paragraph.

Second paragraph. Leave a blank line between paragraphs. One line or a long essay both work.`,
stayedWithMe: 'A thought or quote that stuck.',
favoriteMoments: ['A moment', 'Another moment'],
recommendTo: 'Who would enjoy it.',
spoilers: ['favoriteMoments'],   // hides those sections until the reader clicks "Show spoilers"
// spoilers: true                // hides review, stayedWithMe and favoriteMoments
```

Use backticks (`` ` ``) around a review that spans several lines.

**Test fixtures:** to try the shelf before you've added books, open `/bookshelf?samples=1` in `npm run dev`. It loads the fixtures in `src/data/books.sample.ts`. They never appear otherwise, and they are never included in the production build.

## Add a research project

Open `src/data/research.ts`, copy the existing object in the `research` list and edit it.

- **Required:** `id`, `title`, `authors`, `affiliation` (one line) and `status`. The status is shown once, on the stamp, e.g. `'Manuscript in preparation'`.
- **Header:** the title, `subtitle`, then an author line and the affiliation, like a paper.
  - `authors`: a list of `{ name, role?, profileUrl? }` in byline order, e.g. `[{ name: 'Maanya Jagannathan' }, { name: 'Om Patel' }]`. Every name is set in the same size and weight; with a `profileUrl` the name becomes a link. Add a co-author's profile link only if they share one.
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
