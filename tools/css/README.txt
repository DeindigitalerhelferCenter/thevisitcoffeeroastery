CSS neu bauen (nach Änderungen an index.html / cms.js):
  cd tools/css && npx -y tailwindcss@3.4.17 -c tailwind.config.cjs -i input.css -o ../../public/assets/site.css --minify
