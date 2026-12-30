# How to edit the homepage

1. Open [src/pages/index.astro](../src/pages/index.astro).
2. Edit `greeting` and the introduction inside `HeroWithFigure`. Keep the introduction to text and inline markup such as `<em>`; do not put another paragraph inside it.
3. To replace the portrait, add an image to `public/images/` and update `figure.src` and `figure.alt`. For example, replace the current `figure` value with:

   ```astro
   figure={{ src: '/images/new-portrait.jpg', alt: 'Portrait of David Amos' }}
   ```

   Replace the filename and alternative text with your image's details.
4. Below the hero, the homepage fills in two sections automatically:
   - **Latest writing** shows your newest blog posts and stories together, newest first. To show more or fewer items, change `LATEST_WRITING_LIMIT` near the top of the file.
   - **Currently reading** shows the same works as the Currently reading section of `/reading/`.

   If a section has nothing to show, it's hidden. To change what appears, publish content rather than editing these sections. Text about your work belongs on the [My work page](edit-the-my-work-page.md).
5. [Preview locally](preview-locally.md) at `/`. Check the text, portrait, and both sections at wide and narrow widths, then [deploy changes](deploy-changes.md).
