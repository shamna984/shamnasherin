SHAMNA SHERIN | PORTFOLIO WEBSITE
=================================

HOW TO PREVIEW
1. Extract the ZIP.
2. Double-click index.html. It opens in your browser. No internet or server is needed
   (Bootstrap 5 and the fonts are included in the vendor/ and fonts/ folders).

HOW TO PUBLISH ON GITHUB PAGES
1. Create a GitHub repository and upload everything from this folder (index.html must be in the root).
2. Go to Settings > Pages, choose "Deploy from a branch", select the main branch and the / (root) folder, then Save.
3. Your site appears at https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/

HOW TO REPLACE IMAGES
Save your own PNG with the exact filename below and overwrite the file in the images/ folder.
No code changes are needed. Keep the file in PNG format.
Images are never stretched: they are cropped to fit (cover) or shown in full (certificates).

  FILE                          USED FOR                              RECOMMENDED SIZE
  images/image1.png             Hero background + small hero frame    1920 x 1080 px (16:9). Put the person on the
                                                                      right side, near the top; the name sits on the left.
                                                                      The top of the image is always kept in view
  images/image2.png             About photo (left of the About text)  800 x 1000 px (4:5)
  images/project1.png           Project 1 (Bara’ah Collective)1536 x 1024 px (3:2)
  images/project2.png           Project 2 (NexaDocs) 1536 x 1024 px (3:2)
  images/project3.png           Project 3 (Bdot)                             1536 x 1024 px (3:2)
  images/project4.png           Project 4 (Techvision)                            1536 x 1024 px (3:2)
  images/project5.png           Project 5 (Ezrehyn)                            1536 x 1024 px (3:2)
  images/project6.png           Project 6 (Fareej)                            1536 x 1024 px (3:2)
  images/project7.png           Project 7 (Nooty Liode)                            1536 x 1024 px (3:2)
  images/certificate1.png       Certificate 1                         1200 x 850 px (any ratio works)
  images/certificate2.png       Certificate 2                         1200 x 850 px
  images/certificate3.png       Certificate 3                         1200 x 850 px
  images/logo.png               Logo in header and footer             Square 256 x 256 px, or wide up to
                                                                      about 600 x 160 px (shown 40 px tall)
  images/favicon.png            Browser tab icon                      128 x 128 px (square)

If a new image does not show up, refresh with Ctrl + F5 (Cmd + Shift + R on Mac).

RESUME
resume.pdf (root folder) was made from your CV. To update it, replace resume.pdf with your new
PDF using the same name. The "Download resume" buttons then download the new file.

THINGS TO EDIT IN index.html
- Certificates: the three cards in the "Certifications" section are titled
  "Internship - Bdot", "Digital Marketing Course - HACA" and "UG - Calicut University".
  Change the title text (and data-title) if needed. If you have none yet, delete
  that whole section plus its links in the navbar and footer.
- Project links: each project opens a details window. To add a live link, put the URL inside that
  project's data-link="" attribute, and a "Visit project" button appears automatically.
- Contact form: the button opens WhatsApp (wa.me) with the visitor's message ready to send to your number.
  The number is set at the top of that section in js/main.js (WHATSAPP_NUMBER, country code first).
  It works on GitHub Pages without a backend.
- Colours: change the first four variables at the top of css/style.css
  (--primary, --secondary, --bg, --text).

FOLDER STRUCTURE
  index.html
  resume.pdf
  css/style.css
  js/main.js
  vendor/   (Bootstrap 5.3.3 CSS and JS)
  fonts/    (Oswald and Space Grotesk, self-hosted)
  images/   (all PNG images)
