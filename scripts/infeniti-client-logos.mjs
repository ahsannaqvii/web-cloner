// infeniti.io's client logos are white (made for a dark background). This makes black versions for the
// white logo grid: same shapes (alpha kept), trimmed, and placed on a common 600x252 canvas (the
// proportions of the grid's other logos) so they look evenly sized and left-aligned.
// Usage: node scripts/infeniti-client-logos.mjs
import sharp from "sharp";
// @TODO: remove later

const dir = "public/sites/infeniti/clients";
const [W, H, MAX_W, MAX_H] = [600, 252, 440, 124];

for (let i = 1; i <= 9; i++) {
  const { data, info } = await sharp(`${dir}/client-${i}.png`)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  for (let p = 0; p < data.length; p += 4) data[p] = data[p + 1] = data[p + 2] = 0;
  const black = await sharp(data, { raw: info }).png().toBuffer();
  const mark = await sharp(black)
    .trim()
    .resize(MAX_W, MAX_H, { fit: "inside" })
    .png()
    .toBuffer({ resolveWithObject: true });
  await sharp({
    create: {
      width: W,
      height: H,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([
      {
        input: mark.data,
        left: 0,
        top: Math.round((H - mark.info.height) / 2),
      },
    ])
    .png()
    .toFile(`${dir}/client-${i}-dark.png`);
}
console.log("wrote 9 dark logos");
