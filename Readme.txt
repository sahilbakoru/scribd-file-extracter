SCRIBD HTML TO IMAGE EXTRACTOR & PRINTABLE RENDERER
===================================================

OVERVIEW
--------
This project extracts page image URLs from a downloaded Scribd HTML file and generates:

- Direct image links for every page
- A clean printable HTML file
- One page per screen and one page per PDF page

It converts Scribd page URLs like:

https://html.scribdassets.com/DOC_ID/pages/1-abcdef1234.jsonp

into image URLs like:

https://html.scribdassets.com/DOC_ID/images/1-abcdef1234.jpg

This is done automatically using a Node.js script.


WHY THIS IS USEFUL
------------------
Scribd HTML files often contain page data in JSONP format, not direct images. This script extracts the exact image links so you can:

- Print the document cleanly
- Save as PDF
- View all pages locally
- Archive documents
- Reuse later


REQUIREMENTS
------------
You only need:

- Node.js installed

To check if Node is installed, run:

node -v

If not installed, download from:
https://nodejs.org


PROJECT STRUCTURE
-----------------

project-folder/

document.html
extract-images.js
image-links.txt        (generated)
images.html            (generated)
README.txt


SETUP INSTRUCTIONS
------------------

Step 1: Save your Scribd HTML file

Save the Scribd page as:

document.html

Place it in your project folder.


Step 2: Create extract-images.js

Paste the extraction script into:

extract-images.js


Step 3: Run the script

Open terminal in the project folder and run:

node extract-images.js


OUTPUT FILES
------------

1. image-links.txt

Contains all extracted image URLs:

Example:

https://html.scribdassets.com/.../images/1-xxxx.jpg
https://html.scribdassets.com/.../images/2-xxxx.jpg
https://html.scribdassets.com/.../images/3-xxxx.jpg


2. images.html

Contains all images rendered in a clean printable layout.

Open this file in browser to view.


PRINTING TO PDF
---------------

Open images.html in Chrome, Edge, or any browser.

Press:

Ctrl + P     (Windows)
Cmd + P      (Mac)

Use these settings:

Destination: Save as PDF
Margins: None
Scale: 100%
Enable: Background Graphics

Each image will print as one page.


IMAGE DISPLAY CSS USED
----------------------

img {
  display: block;
  width: 100vw;
  height: 100vh;
  object-fit: contain;
  page-break-after: always;
}

body {
  margin: 0;
}


HOW THE SCRIPT WORKS INTERNALLY
-------------------------------

The script:

1. Reads the HTML file
2. Finds all contentUrl values
3. Converts:

   /pages/
   to
   /images/

4. Converts:

   .jsonp
   to
   .jpg

5. Writes output files


EXAMPLE CONVERSION
------------------

Input:

https://html.scribdassets.com/abc123/pages/5-xyz789.jsonp

Output:

https://html.scribdassets.com/abc123/images/5-xyz789.jpg


COMMON USE CASES
----------------

- Printing Scribd documents
- Archiving documents
- Offline viewing
- Generating PDFs
- Extracting page images


TROUBLESHOOTING
---------------

Problem: No links extracted

Solution:
Make sure the HTML file contains lines like:

contentUrl: "https://html.scribdassets.com/.../pages/...jsonp"


Problem: Images not printing correctly

Solution:
Set print margins to NONE
Set scale to 100%


Problem: Images not loading

Solution:
Check internet connection


FUTURE IMPROVEMENTS (OPTIONAL)
------------------------------

You can extend the script to:

- Download all images automatically
- Generate PDF automatically
- Support batch processing
- Support multiple documents


END
---