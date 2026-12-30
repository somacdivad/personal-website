# How to edit the My work page

1. Open [src/pages/about/work.astro](../src/pages/about/work.astro). The page lives at `/about/work/` and appears in the navigation as **About me → My work**.
2. To change what you do now, edit the paragraphs under `<h2>Now</h2>`. This file uses HTML, not Markdown.
3. To add a past role, copy a `<section class="timeline-point">` inside `<div class="hand-drawn-timeline">` and place it in date order, newest first. Put the year or range in the `<h3>` and the description after the `<header>`. Give each entry its own `timelineStyle` key so its hand-drawn stroke differs from its neighbors. For example:

   ```astro
   <section class="timeline-point" style={timelineStyle('work:2022-2023')}>
     <header><h3>2022 – 2023</h3></header>
     <p>Wrote tutorials for an example company.</p>
   </section>
   ```

4. To replace your CV, overwrite [public/files/david-amos-cv.pdf](../public/files/david-amos-cv.pdf) with the new PDF and keep the same filename. Both download buttons will use the new file.
5. [Preview locally](preview-locally.md) at `/about/work/`. Check the text, the timeline, and both CV buttons, then [deploy changes](deploy-changes.md).
