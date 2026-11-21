import fs from 'fs';
import zlib from 'zlib';
import wawoff2 from 'wawoff2';
import opentype from 'opentype.js';

function toArrayBuffer(b) {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
}

function crc32(buf) {
  let c = -1;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1));
  }
  return (c ^ -1) >>> 0;
}

function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function writePng(width, height, rgba, outPath) {
  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    raw[y * (1 + width * 4)] = 0;
    rgba.copy(raw, y * (1 + width * 4) + 1, y * width * 4, (y + 1) * width * 4);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const png = Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', zlib.deflateSync(raw)),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
  fs.writeFileSync(outPath, png);
}

function pathToPolygons(commands) {
  const polys = [];
  let poly = [];
  let cx = 0, cy = 0, sx = 0, sy = 0;
  const steps = 32;
  for (const cmd of commands) {
    if (cmd.type === 'M') {
      if (poly.length > 0) polys.push(poly);
      poly = [{ x: cmd.x, y: cmd.y }];
      cx = sx = cmd.x; cy = sy = cmd.y;
    } else if (cmd.type === 'L') {
      poly.push({ x: cmd.x, y: cmd.y });
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === 'Q') {
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt * mt * cx + 2 * mt * t * cmd.x1 + t * t * cmd.x;
        const y = mt * mt * cy + 2 * mt * t * cmd.y1 + t * t * cmd.y;
        poly.push({ x, y });
      }
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === 'C') {
      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const mt = 1 - t;
        const x = mt*mt*mt*cx + 3*mt*mt*t*cmd.x1 + 3*mt*t*t*cmd.x2 + t*t*t*cmd.x;
        const y = mt*mt*mt*cy + 3*mt*mt*t*cmd.y1 + 3*mt*t*t*cmd.y2 + t*t*t*cmd.y;
        poly.push({ x, y });
      }
      cx = cmd.x; cy = cmd.y;
    } else if (cmd.type === 'Z') {
      poly.push({ x: sx, y: sy });
      polys.push(poly);
      poly = [];
    }
  }
  if (poly.length > 0) polys.push(poly);
  return polys;
}

export function renderTextAA(font, lines, width, height, fontSize, outPath) {
  const cov = new Float32Array(width * height);
  const sub = 4;
  lines.forEach((line, idx) => {
    const path = font.getPath(line, 30, (idx + 1) * (fontSize * 1.35), fontSize);
    const polys = pathToPolygons(path.commands);
    const yMin = Math.max(0, Math.floor(idx * fontSize * 1.35));
    const yMax = Math.min(height, Math.ceil((idx + 1.5) * fontSize * 1.35));
    for (let y = yMin; y < yMax; y++) {
      for (let syIdx = 0; syIdx < sub; syIdx++) {
        const sy = y + (syIdx + 0.5) / sub;
        const intersections = [];
        for (const poly of polys) {
          for (let i = 0; i < poly.length - 1; i++) {
            const p1 = poly[i], p2 = poly[i + 1];
            if ((p1.y <= sy && p2.y > sy) || (p2.y <= sy && p1.y > sy)) {
              const x = p1.x + (sy - p1.y) * (p2.x - p1.x) / (p2.y - p1.y);
              intersections.push({ x, dir: p2.y > p1.y ? 1 : -1 });
            }
          }
        }
        intersections.sort((a, b) => a.x - b.x);
        let winding = 0;
        for (let i = 0; i < intersections.length - 1; i++) {
          winding += intersections[i].dir;
          if (winding !== 0) {
            const x0 = intersections[i].x;
            const x1 = intersections[i + 1].x;
            const xiStart = Math.max(0, Math.floor(x0));
            const xiEnd = Math.min(width - 1, Math.floor(x1));
            for (let x = xiStart; x <= xiEnd; x++) {
              const left = Math.max(x, x0);
              const right = Math.min(x + 1, x1);
              if (right > left) {
                cov[y * width + x] += (right - left) / sub;
              }
            }
          }
        }
      }
    }
  });

  const rgba = Buffer.alloc(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    const c = Math.min(1, cov[i]);
    const v = Math.round(15 + c * 240);
    rgba[i * 4] = v;
    rgba[i * 4 + 1] = v;
    rgba[i * 4 + 2] = v;
    rgba[i * 4 + 3] = 255;
  }
  writePng(width, height, rgba, outPath);
}

export { writePng, pathToPolygons };

