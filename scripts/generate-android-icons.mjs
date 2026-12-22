#!/usr/bin/env node
/**
 * Zero-dependency PNG icon generator for Android mipmap resources.
 * Resizes public/pwa-512x512.png and public/pwa-maskable-512x512.png into all
 * required Android launcher densities (mdpi, hdpi, xhdpi, xxhdpi, xxxhdpi).
 */
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

// Precomputed CRC32 table
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  CRC_TABLE[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePngRgba(filePath) {
  const buf = fs.readFileSync(filePath);
  if (!buf.subarray(0, 8).equals(PNG_SIGNATURE)) {
    throw new Error(`Invalid PNG signature: ${filePath}`);
  }
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idatChunks = [];

  while (offset < buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    const data = buf.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
    throw new Error(`Unsupported PNG format (bitDepth=${bitDepth}, colorType=${colorType})`);
  }

  const bpp = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const stride = width * bpp;
  const unfilt = Buffer.alloc(height * stride);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const rowIn = y * (stride + 1) + 1;
    const rowOut = y * stride;
    for (let x = 0; x < stride; x++) {
      const val = raw[rowIn + x];
      const a = x >= bpp ? unfilt[rowOut + x - bpp] : 0;
      const b = y > 0 ? unfilt[rowOut - stride + x] : 0;
      const c = x >= bpp && y > 0 ? unfilt[rowOut - stride + x - bpp] : 0;
      let out = val;
      if (filter === 1) out = (val + a) & 0xff;
      else if (filter === 2) out = (val + b) & 0xff;
      else if (filter === 3) out = (val + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) out = (val + paeth(a, b, c)) & 0xff;
      unfilt[rowOut + x] = out;
    }
  }

  if (colorType === 6) {
    return {width, height, rgba: unfilt};
  }

  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0, j = 0; i < unfilt.length; i += 3, j += 4) {
    rgba[j] = unfilt[i];
    rgba[j + 1] = unfilt[i + 1];
    rgba[j + 2] = unfilt[i + 2];
    rgba[j + 3] = 255;
  }
  return {width, height, rgba};
}

function resizeRgbaBilinear(src, dstW, dstH) {
  const dst = Buffer.alloc(dstW * dstH * 4);
  const scaleX = src.width / dstW;
  const scaleY = src.height / dstH;

  for (let y = 0; y < dstH; y++) {
    const sy = (y + 0.5) * scaleY - 0.5;
    const y0 = Math.max(0, Math.min(src.height - 1, Math.floor(sy)));
    const y1 = Math.max(0, Math.min(src.height - 1, y0 + 1));
    const wy = sy - Math.floor(sy);

    for (let x = 0; x < dstW; x++) {
      const sx = (x + 0.5) * scaleX - 0.5;
      const x0 = Math.max(0, Math.min(src.width - 1, Math.floor(sx)));
      const x1 = Math.max(0, Math.min(src.width - 1, x0 + 1));
      const wx = sx - Math.floor(sx);

      const i00 = (y0 * src.width + x0) * 4;
      const i10 = (y0 * src.width + x1) * 4;
      const i01 = (y1 * src.width + x0) * 4;
      const i11 = (y1 * src.width + x1) * 4;
      const di = (y * dstW + x) * 4;

      for (let ch = 0; ch < 4; ch++) {
        const top = src.rgba[i00 + ch] * (1 - wx) + src.rgba[i10 + ch] * wx;
        const bot = src.rgba[i01 + ch] * (1 - wx) + src.rgba[i11 + ch] * wx;
        dst[di + ch] = Math.round(top * (1 - wy) + bot * wy);
      }
    }
  }
  return {width: dstW, height: dstH, rgba: dst};
}

function makeChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([lenBuf, typeBuf, data, crcBuf]);
}

function encodePngRgba({width, height, rgba}) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, {level: 9});

  return Buffer.concat([
    PNG_SIGNATURE,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', compressed),
    makeChunk('IEND', Buffer.alloc(0)),
  ]);
}

const root = process.cwd();
const baseIcon = decodePngRgba(path.join(root, 'public', 'pwa-512x512.png'));
const maskableIcon = decodePngRgba(
  path.join(root, 'public', 'pwa-maskable-512x512.png'),
);

const DENSITIES = [
  {dir: 'mipmap-mdpi', launcher: 48, foreground: 108},
  {dir: 'mipmap-hdpi', launcher: 72, foreground: 162},
  {dir: 'mipmap-xhdpi', launcher: 96, foreground: 216},
  {dir: 'mipmap-xxhdpi', launcher: 144, foreground: 324},
  {dir: 'mipmap-xxxhdpi', launcher: 192, foreground: 432},
];

let written = 0;
for (const d of DENSITIES) {
  const outDir = path.join(root, 'android', 'app', 'src', 'main', 'res', d.dir);
  fs.mkdirSync(outDir, {recursive: true});

  const launcherPng = encodePngRgba(
    resizeRgbaBilinear(baseIcon, d.launcher, d.launcher),
  );
  const fgPng = encodePngRgba(
    resizeRgbaBilinear(maskableIcon, d.foreground, d.foreground),
  );

  fs.writeFileSync(path.join(outDir, 'ic_launcher.png'), launcherPng);
  fs.writeFileSync(path.join(outDir, 'ic_launcher_round.png'), launcherPng);
  fs.writeFileSync(path.join(outDir, 'ic_launcher_foreground.png'), fgPng);
  written += 3;
}

console.log(`Generated ${written} Android launcher icons from Misi Memori Bijak PWA icons.`);
