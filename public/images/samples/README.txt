CJ Marble & Granite — Sample Images
====================================

Drop your OWN project photos here. They will appear in the "Selected Works"
showcase gallery on the homepage.

How to use
----------
1. Copy your photos into this folder (this `public/images/samples/` directory).
2. Open  /app/../components/Showcase.tsx  (or components/Showcase.tsx)
   and edit the `works` array at the top of the file.
3. For each photo, add an entry like:

     {
       src: "/images/samples/your-photo.jpg",
       title: "Calacatta Marble Kitchen Island",
       category: "Kitchen",
       location: "Lekki, Lagos",
     }

4. Recommended image specs:
   - Format:  .jpg  or  .webp  (webp is smaller / faster)
   - Size:    1200 x 1500 px (portrait) or 1600 x 1200 px (landscape)
   - File:    under 400 KB each (use tinypng.com if needed)

The placeholder images that ship with the site (showcase-foyer.jpg etc.)
live one folder up, in  /public/images/.  Replace them with your own real
project photos before going live.
