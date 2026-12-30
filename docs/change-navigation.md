# How to change navigation

1. Open [src/components/Header.astro](../src/components/Header.astro) and find `const items` near the top.
2. Edit a link's `label` or `href`, or move its entry to change the order. A normal link looks like this:

   ```js
   { label: 'Hire me', href: '/hire-me/' },
   ```

3. A dropdown has a `label` and a `children` array of links instead of an `href`. The navigation has two dropdowns, **About me** and **Writing**. For example:

   ```js
   { label: 'Writing', children: [
     { label: 'Blog', href: '/blog' },
     { label: 'Stories', href: '/stories' },
   ] },
   ```

   Edit or add entries inside `children` to change a dropdown's links. A dropdown label isn't a page and doesn't link anywhere.
4. The Reading link uses the label `'Reading'` and the URL `READING_BASE` from [src/lib/reading.ts](../src/lib/reading.ts). To change only the label, keep `READING_BASE`. Link only to an existing page.
5. [Preview locally](preview-locally.md). Check each changed destination in the desktop navigation and in the mobile menu, including both dropdowns, then [deploy changes](deploy-changes.md).
