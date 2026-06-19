# Images

Drop real photos here, then point the code at them. Right now the site uses
branded **`.svg` placeholders** so the layout renders cleanly before the shoot.

| File to add        | Used in                          | Ratio | Notes                                                        |
| ------------------ | -------------------------------- | ----- | ----------------------------------------------------------- |
| `reception.jpg`    | Hero supporting visual           | 4:5   | Warm, human — the bright reception / waiting area.          |
| `dr-rufus.jpg`     | "Meet your doctor" section       | 4:5   | Friendly portrait of Dr. Rufus.                             |
| `storefront.jpg`   | SEO / social share (JSON-LD, OG) | ~1.91:1 | The night signboard shot from the brief works well here.  |

## To swap a placeholder for a real photo

1. Add the `.jpg` (or `.webp`) file to this folder.
2. Update the matching `src` in the code:
   - `reception` → `src/components/Hero.tsx`
   - `dr-rufus` → `src/components/Doctor.tsx`
   - `storefront` → `src/app/layout.tsx` (JSON-LD `image` + used for social cards)
3. Keep the `alt` text accurate to the real photo.

The `.svg` placeholders can be deleted once real images are in.
