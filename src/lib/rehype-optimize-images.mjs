import fs from 'node:fs';
import path from 'node:path';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const dimensionCache = new Map();

function readPngDimensions(buf) {
  if (buf.length < 24 || buf.readUInt32BE(0) !== 0x89504e47) return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function readGifDimensions(buf) {
  if (buf.length < 10 || buf.toString('ascii', 0, 3) !== 'GIF') return null;
  return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
}

function readJpegDimensions(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) break;
    while (offset < buf.length && buf[offset] === 0xff) offset += 1;
    const marker = buf[offset];
    offset += 1;
    if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > buf.length) break;
    const segmentLength = buf.readUInt16BE(offset);
    if (segmentLength < 2 || offset + segmentLength > buf.length) break;
    const isSof =
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf);
    if (isSof && offset + 7 <= buf.length) {
      return {
        height: buf.readUInt16BE(offset + 3),
        width: buf.readUInt16BE(offset + 5),
      };
    }
    offset += segmentLength;
  }
  return null;
}

function readWebpDimensions(buf) {
  if (buf.length < 30 || buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') {
    return null;
  }
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X' && buf.length >= 30) {
    const width = 1 + buf.readUIntLE(24, 3);
    const height = 1 + buf.readUIntLE(27, 3);
    return { width, height };
  }
  if (chunk === 'VP8 ' && buf.length >= 30 && buf[23] === 0x9d && buf[24] === 0x01 && buf[25] === 0x2a) {
    return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L' && buf.length >= 25 && buf[20] === 0x2f) {
    const bits = buf.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
}

function getLocalImageDimensions(src) {
  if (!src || !src.startsWith('/') || src.startsWith('//')) return null;
  const cleanSrc = src.split(/[?#]/u, 1)[0];
  let decoded;
  try {
    decoded = decodeURIComponent(cleanSrc);
  } catch {
    return null;
  }
  const filePath = path.resolve(PUBLIC_DIR, `.${decoded}`);
  if (!filePath.startsWith(`${PUBLIC_DIR}${path.sep}`)) return null;
  if (dimensionCache.has(filePath)) return dimensionCache.get(filePath);

  let dimensions = null;
  try {
    const buf = fs.readFileSync(filePath);
    dimensions =
      readPngDimensions(buf) ??
      readJpegDimensions(buf) ??
      readGifDimensions(buf) ??
      readWebpDimensions(buf);
  } catch {
    dimensions = null;
  }
  dimensionCache.set(filePath, dimensions);
  return dimensions;
}

function enhanceRawImgTag(tag) {
  let attrs = '';
  if (!/\bloading\s*=/i.test(tag)) attrs += ' loading="lazy"';
  if (!/\bdecoding\s*=/i.test(tag)) attrs += ' decoding="async"';
  if (!/\bwidth\s*=/i.test(tag) && !/\bheight\s*=/i.test(tag)) {
    const srcMatch = tag.match(/\bsrc\s*=\s*(?:"([^"]+)"|'([^']+)')/i);
    const dims = getLocalImageDimensions(srcMatch?.[1] ?? srcMatch?.[2]);
    if (dims) attrs += ` width="${dims.width}" height="${dims.height}"`;
  }
  if (!attrs) return tag;
  return tag.replace(/\s*\/?>$/, (end) => `${attrs}${end}`);
}

/** Add lazy loading, async decoding, and intrinsic dimensions to Markdown images. */
export default function rehypeOptimizeImages() {
  return function transform(tree) {
    function walk(node) {
      if (node.type === 'element' && node.tagName === 'img') {
        node.properties ??= {};
        node.properties.loading ??= 'lazy';
        node.properties.decoding ??= 'async';
        if (!node.properties.width && !node.properties.height && typeof node.properties.src === 'string') {
          const dims = getLocalImageDimensions(node.properties.src);
          if (dims) {
            node.properties.width = dims.width;
            node.properties.height = dims.height;
          }
        }
      } else if (node.type === 'raw' && typeof node.value === 'string' && node.value.includes('<img')) {
        node.value = node.value.replace(/<img\b[^>]*>/gi, enhanceRawImgTag);
      }
      for (const child of node.children ?? []) walk(child);
    }
    walk(tree);
  };
}
