// Rebuilds public/sohan-editorial.webp at full resolution from the original photo.
// The original has a dark studio background, so the cutout comes from a saved alpha
// mask, and a tone curve learned from the earlier graded cutout keeps the same look.
import sharp from "sharp"

const source = "assets/source/sohan-editorial.png"
const mask = "assets/source/sohan-editorial-mask.png"
const graded = "assets/source/sohan-editorial-graded.png"
const output = "public/sohan-editorial.webp"

const { width, height } = await sharp(source).metadata()

/** Per-channel lookup table mapping source grey to the graded cutout's colour, from fully opaque pixels. */
async function learnCurve() {
  const { width: w, height: h } = await sharp(graded).metadata()
  const target = await sharp(graded).ensureAlpha().raw().toBuffer()
  const base = await sharp(source).resize(w, h).greyscale().extractChannel(0).raw().toBuffer()
  const sums = Array.from({ length: 256 }, () => [0, 0, 0, 0])
  for (let i = 0; i < w * h; i++) {
    if (target[i * 4 + 3] < 250) continue
    const bucket = sums[base[i]]
    for (let c = 0; c < 3; c++) bucket[c] += target[i * 4 + c]
    bucket[3]++
  }
  const curve = []
  let last = [0, 0, 0]
  for (let v = 0; v < 256; v++) {
    const [r, g, b, n] = sums[v]
    last = n ? [r / n, g / n, b / n] : last
    curve.push(last)
  }
  return curve
}

const curve = await learnCurve()
console.assert(curve.length === 256)
const grey = await sharp(source).greyscale().extractChannel(0).raw().toBuffer()
const rgb = Buffer.alloc(width * height * 3)
for (let i = 0; i < width * height; i++) {
  for (let c = 0; c < 3; c++) rgb[i * 3 + c] = Math.round(curve[grey[i]][c])
}

// Upscale the mask, then pull its edge in about a pixel so the dark backdrop never fringes.
const alpha = await sharp(mask).extractChannel(0).resize(width, height, { kernel: "lanczos3" }).blur(0.7).linear(1.3, -48).extractChannel(0).raw().toBuffer()

const info = await sharp(rgb, { raw: { width, height, channels: 3 } })
  .sharpen({ sigma: 0.6 })
  .joinChannel(alpha, { raw: { width, height, channels: 1 } })
  .webp({ quality: 90, alphaQuality: 100, effort: 6 })
  .toFile(output)

console.log(`${output}: ${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB`)
