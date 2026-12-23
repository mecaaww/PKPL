// CSS untuk halaman publik (layouts/app.blade.php). Versi 3.4.17 sama dengan Tailwind CDN yang dipakai sebelumnya.
// Build ulang setiap kali class di tampilan berubah:
// npx tailwindcss@3.4.17 -c tailwind.publik.config.js -i resources/css/publik.css -o public/css/app.css --minify
export default {
  content: [
    './resources/views/layouts/app.blade.php',
    './resources/views/layouts/search.blade.php',
    './resources/views/home.blade.php',
    './resources/views/partials/**/*.blade.php',
    './resources/views/components/**/*.blade.php',
    './resources/views/products/**/*.blade.php',
    './public/js/*.js',
    './app/Models/*.php',
  ],
};
