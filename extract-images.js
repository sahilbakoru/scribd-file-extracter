const fs = require("fs");
const path = require("path");

// 🔧 CHANGE THIS to your HTML file path
const INPUT_FILE = path.join(__dirname, "document.html");

// optional output files
const OUTPUT_TXT = path.join(__dirname, "image-links.txt");
const OUTPUT_HTML = path.join(__dirname, "images.html");

try {
  // 1️⃣ Read HTML file
  const html = fs.readFileSync(INPUT_FILE, "utf8");

  // 2️⃣ Extract all contentUrl values
  const regex = /contentUrl:\s*"([^"]+)"/g;
  const matches = [...html.matchAll(regex)];

  if (matches.length === 0) {
    console.log("No contentUrl found.");
    process.exit(0);
  }

  // 3️⃣ Convert to image URLs
  const imageUrls = matches.map(m =>
    m[1]
      .replace("/pages/", "/images/")
      .replace(".jsonp", ".jpg")
  );

  // 4️⃣ Save TXT file
  fs.writeFileSync(OUTPUT_TXT, imageUrls.join("\n"));

  // 5️⃣ Save clean printable HTML file
  const htmlOutput = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Printable Images</title>
<style>
body { margin:0; }
img {
  width:100%;
  display:block;
  page-break-after: always;
}
</style>
</head>
<body>
${imageUrls.map(url => `<img src="${url}">`).join("\n")}
</body>
</html>
`;

  fs.writeFileSync(OUTPUT_HTML, htmlOutput);

  console.log("✅ Done!");
  console.log("Image links saved to:", OUTPUT_TXT);
  console.log("Printable HTML saved to:", OUTPUT_HTML);

} catch (err) {
  console.error("Error:", err.message);
}