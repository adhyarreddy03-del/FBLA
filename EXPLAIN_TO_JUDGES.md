# Explore Raleigh — 7th Grader's Guide to Explaining the Code

This project has only **3 code files**, zero external libraries, and works 100% offline by double-clicking `index.html`.

---

## 1. What Each File Does

| File | What It Does | Simple Analogy |
| :--- | :--- | :--- |
| **`index.html`** | Holds all the words, headings, buttons, and sections. | The **skeleton** of the house |
| **`styles.css`** | Controls colors, fonts, spacing, cards, and mobile layout. | The **paint and furniture** |
| **`script.js`** | Makes the buttons and trip planner interactive. | The **light switches & electricity** |

---

## 2. How to Explain `index.html`

- **Semantic HTML5 tags**: Instead of using `<div>` everywhere, we used meaningful tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>`. Screen readers and browsers understand what each part is for.
- **`data-category="..."`**: Each place card has a small label like `data-category="museums"` or `data-category="parks"`. JavaScript reads that label when filtering!
- **Research Citations**: Located in the `<footer>` so judges can see our verified sources (`VisitRaleigh.com`, `RaleighNC.gov`, and official museum websites).

---

## 3. How to Explain `styles.css` (C.R.A.P. Principles)

Judges love hearing about the **4 C.R.A.P. Graphic Design Principles**:

1. **Contrast**: Dark navy (`#132a3e`) headers and text on a warm light cream (`#faf8f5`) background make everything easy to read.
2. **Repetition**: Every card uses the exact same white box, rounded corners (`border-radius: 10px`), border, and spacing.
3. **Alignment**: Every section sits inside `.container` (`max-width: 1000px; margin: 0 auto;`) so the left and right edges line up cleanly.
4. **Proximity**: Related details (tag, title, description, address) are grouped closely inside each `.card`.

### Extra CSS Features You Can Point Out:
- **CSS Variables (`:root`)**: Stores our main colors (`--navy`, `--green`, `--gold`, `--cream`) in one place at the top.
- **CSS Grid (`.grid-3` and `.grid-2`)**: Automatically arranges cards into 3 columns or 2 columns.
- **Responsive Design (`@media (max-width: 768px)`)**: On phones and narrow screens, `.grid-3` and `.grid-2` switch to `1fr` (one column) so nothing gets squished.

---

## 4. How to Explain `script.js` (Only 3 Simple Functions!)

1. **`filterPlaces(category, clickedButton)`**:
   - Uses a `for` loop to remove the `active` color from all filter buttons, then highlights the clicked button.
   - Loops through every `.place-card` and checks its `dataset.category`. If it matches (or `"all"` was clicked), it removes `.hidden`; otherwise it adds `.hidden`.
2. **`showSeason(season, clickedButton)`**:
   - Checks which season button was clicked (`spring`, `summer`, `fall`, or `winter`) using `if / else if` and updates `#season-box` with `.innerHTML`.
3. **`makeTripPlan()`**:
   - Reads the selected option from the `<select id="trip-type">` dropdown (`.value`) and puts a matching 1-day Raleigh plan inside `#trip-result`.

---

## 5. Quick Practice Answers for Judge Questions

- **"Why didn't you use a framework like Bootstrap or React?"**  
  *"I wanted clean, lightweight code that loads instantly offline at the competition without needing Wi-Fi, and where I understand every single line I wrote."*
- **"How did you make it mobile-friendly?"**  
  *"I included the `<meta name="viewport">` tag in HTML and a `@media (max-width: 768px)` rule in CSS that stacks the 3-column grid into 1 column on phones."*
- **"How do you test your site?"**  
  *"I open `index.html` in the browser, resize the window to check mobile layout, and click every navigation link, filter button, season tab, and the trip planner."*
