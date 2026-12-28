# CLAUDE.md

Project requirements are in spec.md; setup and structure are in README.txt.

## Adding images

Phone photos carry EXIF metadata, including the GPS location where they were
taken. Every new image must have all metadata removed before it is committed.
Converting with `sips` (e.g. from HEIC) keeps the GPS data, so stripping is a
separate, required step.

1. Convert and resize into `images/gallery/` (longest side 1600 px for the
   photo, 700 px for the thumbnail), using the next free `foto-NN` number:

   ```sh
   sips -s format jpeg -Z 1600 IMG_1234.HEIC --out images/gallery/foto-16.jpg
   sips -s format jpeg -Z 700 IMG_1234.HEIC --out images/gallery/foto-16-thumb.jpg
   ```

2. Strip all metadata. This applies the EXIF rotation first, so the photo is
   not left sideways once the orientation tag is gone (needs Pillow):

   ```sh
   python3 -c 'import sys; from PIL import Image, ImageOps
   for f in sys.argv[1:]: ImageOps.exif_transpose(Image.open(f)).save(f, quality=85, optimize=True)' images/gallery/foto-16*.jpg
   ```

3. Verify that every file prints "clean" before committing:

   ```sh
   python3 -c 'import sys; from PIL import Image; [print(f, "GPS FOUND" if Image.open(f).getexif().get_ifd(0x8825) else "clean") for f in sys.argv[1:]]' images/gallery/*.jpg
   ```

Never commit the original phone files (HEIC or camera JPEGs).
