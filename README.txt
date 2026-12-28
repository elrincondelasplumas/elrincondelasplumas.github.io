El Rincón de las Plumas
Static website for El Rincón de las Plumas, a poultry farm in Zimatlán, Oaxaca.


About

This is a static, multi-page website for the farm, hosted on GitHub Pages. The site
content is written in Mexican Spanish; code and file names are in English (see spec.md).

WhatsApp: +52 56 5310 7701 (https://wa.me/525653107701)
Facebook: https://www.facebook.com/profile.php?id=61596963845352


Pages

	index.html      Inicio - farm overview
	about.html      Nosotros - about the farm
	products.html   Productos - ranch eggs, chicks, laying hens, roosters and quails
	contact.html    Contacto - how to reach the farm


Project structure

	assets/css/     Compiled stylesheets (main.css, noscript.css) and Font Awesome
	assets/sass/    Sass sources (optional; compile to assets/css/)
	assets/js/      jQuery and template scripts
	assets/webfonts/ Font Awesome web fonts
	images/         SVG illustrations (banner, eggs, hens, chicks, quails, rooster)
	images/gallery/ Gallery photos (foto-NN.jpg and foto-NN-thumb.jpg)
	spec.md         Project requirements
	.github/workflows/static.yml  GitHub Pages deployment


Adding photos

Phone photos carry EXIF metadata, including the GPS location where they were
taken. Remove it from every new image before committing it: converting with
sips (for example from HEIC) keeps the GPS data. Requires Pillow
(pip3 install Pillow).

1. Convert and resize (longest side 1600 px for the photo, 700 px for the
   thumbnail):

	sips -s format jpeg -Z 1600 IMG_1234.HEIC --out images/gallery/foto-16.jpg
	sips -s format jpeg -Z 700 IMG_1234.HEIC --out images/gallery/foto-16-thumb.jpg

2. Strip all metadata. This applies the EXIF rotation first, so the photo is
   not left sideways once the orientation tag is gone:

	python3 -c 'import sys; from PIL import Image, ImageOps
	for f in sys.argv[1:]: ImageOps.exif_transpose(Image.open(f)).save(f, quality=85, optimize=True)' images/gallery/foto-16*.jpg

3. Check that every file prints "clean":

	python3 -c 'import sys; from PIL import Image; [print(f, "GPS FOUND" if Image.open(f).getexif().get_ifd(0x8825) else "clean") for f in sys.argv[1:]]' images/gallery/*.jpg

Never commit the original phone files (HEIC or JPEG straight from the camera).


Local development

No build step is required. Open index.html in a browser, or serve the folder:

	python3 -m http.server 8000

then visit http://localhost:8000.


Deployment

Every push to main deploys the whole repository to GitHub Pages through the
"Deploy static content to Pages" workflow (.github/workflows/static.yml). It can
also be run manually from the Actions tab.


License

Based on the "Twenty" template by HTML5 UP (html5up.net | @ajlkn), free for
personal and commercial use under the CCA 3.0 license (html5up.net/license).
See LICENSE.txt.


Credits:

	Template:
		Twenty by HTML5 UP (html5up.net | @ajlkn)

	Demo Images:
		Michael Domaradzki (md.photomerchant.net)
			"Night Vision"
			"At the Station II"
			"Airchitecture II"
			"Livewires II"
			"Midnite Xpress I"

	Icons:
		Font Awesome (fontawesome.io)

	Other:
		jQuery (jquery.com)
		Scrollex (github.com/ajlkn/jquery.scrollex)
		Responsive Tools (github.com/ajlkn/responsive-tools)
