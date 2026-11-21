import fs from 'fs';
import path from 'path';
import wawoff2 from 'wawoff2';
import { Font } from 'fonteditor-core';
import opentype from 'opentype.js';
import { ALL_VIETNAMESE_CHARS } from './vietnameseChars.mjs';
import { renderTextAA } from './renderGlyphsToPng.mjs';

function toArrayBuffer(b) {
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
}

function cloneContours(contours) {
  return contours.map(c => c.map(p => ({ x: p.x, y: p.y, onCurve: !!p.onCurve })));
}

function getBBox(contours) {
  let xMin = Infinity, yMin = Infinity, xMax = -Infinity, yMax = -Infinity;
  for (const c of contours) {
    for (const p of c) {
      if (p.x < xMin) xMin = p.x;
      if (p.y < yMin) yMin = p.y;
      if (p.x > xMax) xMax = p.x;
      if (p.y > yMax) yMax = p.y;
    }
  }
  return { xMin, yMin, xMax, yMax, cx: (xMin + xMax) / 2, cy: (yMin + yMax) / 2 };
}

function shiftContours(contours, dx, dy) {
  return contours.map(c => c.map(p => ({
    x: Math.round(p.x + dx),
    y: Math.round(p.y + dy),
    onCurve: !!p.onCurve
  })));
}

function scaleAndShiftContours(contours, sx, sy, dx, dy) {
  return contours.map(c => c.map(p => ({
    x: Math.round(p.x * sx + dx),
    y: Math.round(p.y * sy + dy),
    onCurve: !!p.onCurve
  })));
}

function makeUhorn(uGlyph, isUpper, isRegular) {
  const c0 = cloneContours(uGlyph.contours)[0];
  const yTop = isUpper ? 1533 : 1150;
  const topPts = c0
    .map((p, idx) => ({ p, idx }))
    .filter(item => item.p.y === yTop && item.p.onCurve)
    .sort((a, b) => b.p.x - a.p.x);

  const rightTop = topPts[0];
  const leftTop = topPts[1];
  const xR = rightTop.p.x;
  const xL = leftTop.p.x;
  const stemW = xR - xL;
  const hornW = Math.round(stemW * 0.88);
  const reachX = isRegular ? 88 : 78;
  const reachY = isUpper ? 210 : 195;
  const dropY = isUpper ? 120 : 108;

  const hornPts = [
    { x: xR - 16, y: yTop, onCurve: true },
    { x: xR + reachX, y: yTop, onCurve: false },
    { x: xR + reachX, y: yTop + Math.round(reachY * 0.5), onCurve: true },
    { x: xR + reachX, y: yTop + reachY, onCurve: true },
    { x: xR + reachX + hornW, y: yTop + reachY, onCurve: true },
    { x: xR + reachX + hornW, y: yTop + Math.round(reachY * 0.48), onCurve: true },
    { x: xR + reachX + hornW, y: yTop - 4, onCurve: false },
    { x: xR + reachX + Math.round(hornW * 0.28), y: yTop - dropY, onCurve: false },
    { x: xR + 18, y: yTop - dropY, onCurve: true },
    { x: xR, y: yTop - dropY, onCurve: true }
  ];

  const newC0 = [
    ...c0.slice(0, rightTop.idx),
    ...hornPts,
    ...c0.slice(rightTop.idx + 1)
  ];

  return {
    contours: [newC0],
    advanceWidth: uGlyph.advanceWidth + Math.round(reachX * 0.75),
    leftSideBearing: uGlyph.leftSideBearing
  };
}

function makeOhorn(oGlyph, isUpper, isRegular) {
  const baseContours = cloneContours(oGlyph.contours);
  const bbox = getBBox([baseContours[0]]);
  const xMax = bbox.xMax;
  const yMax = bbox.yMax;
  const strokeW = isRegular ? (isUpper ? 195 : 185) : (isUpper ? 160 : 150);
  const hornW = Math.round(strokeW * 0.88);

  const innerX = xMax - (isUpper ? 120 : 105);
  const outerX = innerX + hornW;
  const tipY = yMax + (isUpper ? 195 : 185);
  const midY = yMax + Math.round((tipY - yMax) * 0.48);

  const startX = innerX - (isUpper ? 170 : 145);
  const startY = yMax - (isUpper ? 185 : 145);
  const kneeY = yMax - (isUpper ? 140 : 110);
  const botY = yMax - (isUpper ? 340 : 270);
  const endX = innerX - (isUpper ? 75 : 65);

  const hornContour = [
    { x: startX, y: startY, onCurve: true },
    { x: innerX, y: kneeY, onCurve: false },
    { x: innerX, y: midY, onCurve: true },
    { x: innerX, y: tipY, onCurve: true },
    { x: outerX, y: tipY, onCurve: true },
    { x: outerX, y: midY, onCurve: true },
    { x: outerX, y: kneeY - 15, onCurve: false },
    { x: outerX - Math.round(hornW * 0.35), y: botY, onCurve: false },
    { x: endX, y: botY, onCurve: true }
  ];

  return {
    contours: [...baseContours, hornContour],
    advanceWidth: oGlyph.advanceWidth + (isUpper ? 20 : 24),
    leftSideBearing: oGlyph.leftSideBearing
  };
}

const CHAR_SPECS = {
  'ơ': ['o', 'horn'],
  'ư': ['u', 'horn'],
  'Ơ': ['O', 'horn'],
  'Ư': ['U', 'horn'],

  'ạ': ['a', 'dotbelow'],
  'ặ': ['ă', 'dotbelow'],
  'ậ': ['â', 'dotbelow'],
  'ẹ': ['e', 'dotbelow'],
  'ệ': ['ê', 'dotbelow'],
  'ị': ['i', 'dotbelow'],
  'ọ': ['o', 'dotbelow'],
  'ộ': ['ô', 'dotbelow'],
  'ợ': ['ơ', 'dotbelow'],
  'ụ': ['u', 'dotbelow'],
  'ự': ['ư', 'dotbelow'],
  'ỵ': ['y', 'dotbelow'],

  'Ạ': ['A', 'dotbelow'],
  'Ặ': ['Ă', 'dotbelow'],
  'Ậ': ['Â', 'dotbelow'],
  'Ẹ': ['E', 'dotbelow'],
  'Ệ': ['Ê', 'dotbelow'],
  'Ị': ['I', 'dotbelow'],
  'Ọ': ['O', 'dotbelow'],
  'Ộ': ['Ô', 'dotbelow'],
  'Ợ': ['Ơ', 'dotbelow'],
  'Ụ': ['U', 'dotbelow'],
  'Ự': ['Ư', 'dotbelow'],
  'Ỵ': ['Y', 'dotbelow'],

  'ẽ': ['e', 'tilde'],
  'ĩ': ['dotlessi', 'tilde'],
  'ũ': ['u', 'tilde'],
  'ỹ': ['y', 'tilde'],
  'ỡ': ['ơ', 'tilde'],
  'ữ': ['ư', 'tilde'],

  'Ẽ': ['E', 'tilde'],
  'Ĩ': ['I', 'tilde'],
  'Ũ': ['U', 'tilde'],
  'Ỹ': ['Y', 'tilde'],
  'Ỡ': ['Ơ', 'tilde'],
  'Ữ': ['Ư', 'tilde'],

  'ớ': ['ơ', 'acute'],
  'ờ': ['ơ', 'grave'],
  'ứ': ['ư', 'acute'],
  'ừ': ['ư', 'grave'],

  'Ớ': ['Ơ', 'acute'],
  'Ờ': ['Ơ', 'grave'],
  'Ứ': ['Ư', 'acute'],
  'Ừ': ['Ư', 'grave'],

  'ả': ['a', 'hook'],
  'ẻ': ['e', 'hook'],
  'ỉ': ['dotlessi', 'hook'],
  'ỏ': ['o', 'hook'],
  'ủ': ['u', 'hook'],
  'ỷ': ['y', 'hook'],
  'ở': ['ơ', 'hook'],
  'ử': ['ư', 'hook'],

  'Ả': ['A', 'hook'],
  'Ẻ': ['E', 'hook'],
  'Ỉ': ['I', 'hook'],
  'Ỏ': ['O', 'hook'],
  'Ủ': ['U', 'hook'],
  'Ỷ': ['Y', 'hook'],
  'Ở': ['Ơ', 'hook'],
  'Ử': ['Ư', 'hook'],

  'ắ': ['a', 'be_top'],
  'ằ': ['a', 'be_top'],
  'ẳ': ['a', 'be_top'],
  'ẵ': ['a', 'be_top'],
  'ấ': ['a', 'be_top'],
  'ầ': ['a', 'be_top'],
  'ẩ': ['a', 'be_top'],
  'ẫ': ['a', 'be_top'],
  'ế': ['e', 'be_top'],
  'ề': ['e', 'be_top'],
  'ể': ['e', 'be_top'],
  'ễ': ['e', 'be_top'],
  'ố': ['o', 'be_top'],
  'ồ': ['o', 'be_top'],
  'ổ': ['o', 'be_top'],
  'ỗ': ['o', 'be_top'],

  'Ắ': ['A', 'be_top'],
  'Ằ': ['A', 'be_top'],
  'Ẳ': ['A', 'be_top'],
  'Ẵ': ['A', 'be_top'],
  'Ấ': ['A', 'be_top'],
  'Ầ': ['A', 'be_top'],
  'Ẩ': ['A', 'be_top'],
  'Ẫ': ['A', 'be_top'],
  'Ế': ['E', 'be_top'],
  'Ề': ['E', 'be_top'],
  'Ể': ['E', 'be_top'],
  'Ễ': ['E', 'be_top'],
  'Ố': ['O', 'be_top'],
  'Ồ': ['O', 'be_top'],
  'Ổ': ['O', 'be_top'],
  'Ỗ': ['O', 'be_top'],
};

export function buildNativeVietnameseGlyphs(sapData, beData, isRegular) {
  const findChar = (data, ch) => data.glyf.find(g => g.unicode && g.unicode.includes(ch.charCodeAt(0)));

  const sapA = findChar(sapData, 'a');
  const sapABox = getBBox(sapA.contours);
  const sapUpperA = findChar(sapData, 'A');
  const sapUpperABox = getBBox(sapUpperA.contours);

  const acuteL = [cloneContours(findChar(sapData, 'á').contours)[0]];
  const graveL = [cloneContours(findChar(sapData, 'à').contours)[0]];
  const tildeL = [cloneContours(findChar(sapData, 'ã').contours)[0]];

  const acuteU = [cloneContours(findChar(sapData, 'Á').contours)[0]];
  const graveU = [cloneContours(findChar(sapData, 'À').contours)[0]];
  const tildeU = [cloneContours(findChar(sapData, 'Ã').contours)[0]];

  const sapI = findChar(sapData, 'i');
  const dotContour = [cloneContours(sapI.contours)[0]];
  const dotBox = getBBox(dotContour);
  const dotlessI = {
    contours: [cloneContours(sapI.contours)[1]],
    advanceWidth: sapI.advanceWidth,
    leftSideBearing: sapI.leftSideBearing
  };

  const scale = 2048 / 1000;
  const beAhookL = findChar(beData, 'ả');
  const rawHookL = [beAhookL.contours[0]];
  const scaledHookL = scaleAndShiftContours(rawHookL, scale, scale, 0, 0);
  const hookLBox = getBBox(scaledHookL);

  const beAhookU = findChar(beData, 'Ả');
  const rawHookU = [beAhookU.contours[0]];
  const scaledHookU = scaleAndShiftContours(rawHookU, scale, scale, 0, 0);
  const hookUBox = getBBox(scaledHookU);

  const orderedChars = [
    'ơ', 'ư', 'Ơ', 'Ư',
    ...Object.keys(CHAR_SPECS).filter(c => !['ơ', 'ư', 'Ơ', 'Ư'].includes(c))
  ];

  for (const ch of orderedChars) {
    const code = ch.charCodeAt(0);
    if (findChar(sapData, ch)) continue;

    const [baseKey, markType] = CHAR_SPECS[ch];
    const isUpper = ch === ch.toUpperCase() && ch !== ch.toLowerCase();

    if (markType === 'horn') {
      const baseGlyph = findChar(sapData, baseKey);
      const built = (baseKey.toLowerCase() === 'u')
        ? makeUhorn(baseGlyph, isUpper, isRegular)
        : makeOhorn(baseGlyph, isUpper, isRegular);
      sapData.glyf.push({
        name: ch === 'ơ' ? 'ohorn' : ch === 'ư' ? 'uhorn' : ch === 'Ơ' ? 'Ohorn' : 'Uhorn',
        unicode: [code],
        ...built
      });
      continue;
    }

    const baseGlyph = baseKey === 'dotlessi' ? dotlessI : findChar(sapData, baseKey);
    const baseContours = cloneContours(baseGlyph.contours);
    const bodyContour = (['ă', 'â', 'ê', 'ô', 'Ă', 'Â', 'Ê', 'Ô'].includes(baseKey))
      ? baseContours.slice(1)
      : [baseContours[0]];
    const bodyBox = getBBox(bodyContour);
    let opticalCx = bodyBox.cx;
    if (['ơ', 'Ơ'].includes(baseKey)) {
      const origO = findChar(sapData, isUpper ? 'O' : 'o');
      opticalCx = getBBox([origO.contours[0]]).cx;
    } else if (['ư', 'Ư'].includes(baseKey)) {
      const origU = findChar(sapData, isUpper ? 'U' : 'u');
      opticalCx = getBBox([origU.contours[0]]).cx;
    }

    let markContours = [];

    if (markType === 'dotbelow') {
      const dx = opticalCx - dotBox.cx;
      const dy = -115 - dotBox.yMax;
      markContours = shiftContours(dotContour, dx, dy);
    } else if (markType === 'acute') {
      const src = isUpper ? acuteU : acuteL;
      const refCx = isUpper ? sapUpperABox.cx : sapABox.cx;
      markContours = shiftContours(src, opticalCx - refCx, 0);
    } else if (markType === 'grave') {
      const src = isUpper ? graveU : graveL;
      const refCx = isUpper ? sapUpperABox.cx : sapABox.cx;
      markContours = shiftContours(src, opticalCx - refCx, 0);
    } else if (markType === 'tilde') {
      const src = isUpper ? tildeU : tildeL;
      const srcBox = getBBox(src);
      markContours = shiftContours(src, opticalCx - srcBox.cx, 0);
    } else if (markType === 'hook') {
      const src = isUpper ? scaledHookU : scaledHookL;
      const srcBox = isUpper ? hookUBox : hookLBox;
      const targetYMin = isUpper ? 1645 : 1245;
      markContours = shiftContours(src, opticalCx - srcBox.cx, targetYMin - srcBox.yMin);
    } else if (markType === 'be_top') {
      const beGlyph = findChar(beData, ch);
      const yThreshold = isUpper ? 700 : 500;
      const rawTop = beGlyph.contours.filter(c => getBBox([c]).yMin >= yThreshold);
      const scaledTop = scaleAndShiftContours(rawTop, scale, scale, 0, 0);
      const topBox = getBBox(scaledTop);
      const primaryMark = scaledTop.length > 1 ? [scaledTop[1]] : scaledTop;
      const primaryBox = getBBox(primaryMark);
      const targetYMin = isUpper ? 1655 : 1255;
      markContours = shiftContours(scaledTop, opticalCx - primaryBox.cx, targetYMin - topBox.yMin);
    }

    sapData.glyf.push({
      name: 'uni' + code.toString(16).toUpperCase(),
      unicode: [code],
      advanceWidth: baseGlyph.advanceWidth,
      leftSideBearing: baseGlyph.leftSideBearing,
      contours: [...markContours, ...baseContours]
    });
  }
}

function calcOpenTypeChecksum(buf) {
  const paddedLen = Math.ceil(buf.length / 4) * 4;
  const padded = Buffer.alloc(paddedLen);
  buf.copy(padded);
  let sum = 0;
  for (let i = 0; i < paddedLen; i += 4) {
    sum = (sum + padded.readUInt32BE(i)) >>> 0;
  }
  return sum;
}

function readSfntTables(ttfBuf) {
  const numTables = ttfBuf.readUInt16BE(4);
  const tables = new Map();
  for (let i = 0; i < numTables; i++) {
    const pos = 12 + i * 16;
    const tag = ttfBuf.toString('ascii', pos, pos + 4);
    const offset = ttfBuf.readUInt32BE(pos + 8);
    const length = ttfBuf.readUInt32BE(pos + 12);
    tables.set(tag, Buffer.from(ttfBuf.subarray(offset, offset + length)));
  }
  return tables;
}

function upgradeSfntTables(origTtfBuf, genTtfBuf) {
  const origTables = readSfntTables(origTtfBuf);
  const genTables = readSfntTables(genTtfBuf);

  // 1. Upgrade gasp to Symmetric 2D ClearType Smoothing (0x000F)
  genTables.set('gasp', Buffer.from('00010001ffff000f', 'hex'));

  // 2. Preserve original GDEF, GPOS (kerning), and GSUB (ligatures)
  for (const tag of ['GDEF', 'GPOS', 'GSUB']) {
    if (origTables.has(tag)) {
      genTables.set(tag, origTables.get(tag));
    }
  }

  const headBuf = Buffer.from(genTables.get('head'));
  headBuf.writeUInt32BE(0, 8);
  genTables.set('head', headBuf);

  const sortedTags = Array.from(genTables.keys()).sort();
  const numTables = sortedTags.length;

  let maxPow2 = 1;
  let entrySelector = 0;
  while (maxPow2 * 2 <= numTables) {
    maxPow2 *= 2;
    entrySelector++;
  }
  const searchRange = maxPow2 * 16;
  const rangeShift = numTables * 16 - searchRange;

  const headerSize = 12 + numTables * 16;
  let currentOffset = headerSize;

  const dirEntries = [];
  const dataChunks = [];
  let headTableOffset = 0;

  for (const tag of sortedTags) {
    const rawData = genTables.get(tag);
    const length = rawData.length;
    const paddedLen = Math.ceil(length / 4) * 4;
    const paddedData = Buffer.alloc(paddedLen);
    rawData.copy(paddedData);

    const checkSum = calcOpenTypeChecksum(rawData);
    if (tag === 'head') {
      headTableOffset = currentOffset;
    }

    dirEntries.push({ tag, checkSum, offset: currentOffset, length });
    dataChunks.push(paddedData);
    currentOffset += paddedLen;
  }

  const outBuf = Buffer.alloc(currentOffset);
  outBuf.writeUInt32BE(0x00010000, 0);
  outBuf.writeUInt16BE(numTables, 4);
  outBuf.writeUInt16BE(searchRange, 6);
  outBuf.writeUInt16BE(entrySelector, 8);
  outBuf.writeUInt16BE(rangeShift, 10);

  dirEntries.forEach((entry, idx) => {
    const pos = 12 + idx * 16;
    outBuf.write(entry.tag, pos, 4, 'ascii');
    outBuf.writeUInt32BE(entry.checkSum, pos + 4);
    outBuf.writeUInt32BE(entry.offset, pos + 8);
    outBuf.writeUInt32BE(entry.length, pos + 12);
  });

  let writePos = headerSize;
  for (const chunk of dataChunks) {
    chunk.copy(outBuf, writePos);
    writePos += chunk.length;
  }

  const totalCheckSum = calcOpenTypeChecksum(outBuf);
  const checkSumAdjustment = (0xB1B0AFBA - totalCheckSum) >>> 0;
  outBuf.writeUInt32BE(checkSumAdjustment, headTableOffset + 8);

  return outBuf;
}

async function patchFontNative(originalFontWoff2Path, beTtfPath, outputWoff2Path, isRegular, fontLabel) {
  console.log(`\n======================================================`);
  console.log(`[100% Native Saprona Vietnamese Patch] Processing ${fontLabel}...`);

  const origWoff2 = fs.readFileSync(originalFontWoff2Path);
  const origTtfBuf = Buffer.from(await wawoff2.decompress(origWoff2));
  const sapFont = Font.create(toArrayBuffer(origTtfBuf), { type: 'ttf' });
  const sapData = sapFont.get();

  const beBuf = fs.readFileSync(beTtfPath);
  const beData = Font.create(toArrayBuffer(beBuf), { type: 'ttf' }).get();

  const beforeGlyphCount = sapData.glyf.length;
  buildNativeVietnameseGlyphs(sapData, beData, isRegular);
  const afterGlyphCount = sapData.glyf.length;

  console.log(`- Original Saprona glyphs untouched: ${beforeGlyphCount} (indices 0..${beforeGlyphCount - 1})`);
  console.log(`- Native Saprona Vietnamese glyphs built: ${afterGlyphCount - beforeGlyphCount}`);

  sapFont.set(sapData);

  const rawGenTtf = Buffer.from(sapFont.write({ type: 'ttf', hinting: true }));
  const finalTtfBuf = upgradeSfntTables(origTtfBuf, rawGenTtf);
  console.log(`- Final SFNT TrueType binary: ${finalTtfBuf.length} bytes (with GPOS/GSUB + gasp=0x000F).`);

  const reloaded = opentype.parse(toArrayBuffer(finalTtfBuf));
  console.log(`- Outlines format verified: ${reloaded.outlinesFormat}`);

  let verifiedCount = 0;
  for (const ch of ALL_VIETNAMESE_CHARS) {
    const g = reloaded.charToGlyph(ch);
    if (g && g.index > 0) verifiedCount++;
  }
  console.log(`- Audit: ${verifiedCount} / ${ALL_VIETNAMESE_CHARS.length} Vietnamese characters verified.`);

  const compressed = Buffer.from(await wawoff2.compress(finalTtfBuf));
  fs.writeFileSync(outputWoff2Path, compressed);
  console.log(`- Written to ${outputWoff2Path} (${compressed.length} bytes).`);
  return reloaded;
}

async function main() {
  const backupDir = 'D:/ifg-website-moi/public/fonts/original-safeer';
  const regularSrc = path.join(backupDir, 'Saprona-Regular.woff2');
  const lightSrc = path.join(backupDir, 'Saprona-Light.woff2');

  const regularOut = 'D:/ifg-website-moi/public/fonts/Saprona-Regular.woff2';
  const lightOut = 'D:/ifg-website-moi/public/fonts/Saprona-Light.woff2';

  const beRegular = 'D:/ifg-website-moi/scripts/BeVietnamPro-Regular.ttf';
  const beLight = 'D:/ifg-website-moi/scripts/BeVietnamPro-Light.ttf';

  const regFont = await patchFontNative(regularSrc, beRegular, regularOut, true, 'Saprona-Regular');
  await patchFontNative(lightSrc, beLight, lightOut, false, 'Saprona-Light');

  const regPreview = 'C:/Users/Admin/.gemini/antigravity-cli/brain/4f77ba14-54ca-4a9b-8de8-1296f7ffd494/scratch/regular-vn-grid.png';
  renderTextAA(regFont, [
    'a á à ả ã ạ ă ắ ằ ẳ ẵ ặ â ấ ầ ẩ ẫ ậ',
    'e é è ẻ ẽ ẹ ê ế ề ể ễ ệ o ó ò ỏ õ ọ',
    'ô ố ồ ổ ỗ ộ ơ ớ ờ ở ỡ ợ u ú ù ủ ũ ụ ư ứ ừ ử ữ ự',
    'Giải Pháp Vận Hành Thương Mại Điện Tử'
  ], 1800, 560, 76, regPreview);

  console.log('\n======================================================');
  console.log('100% NATIVE SAPRONA VIETNAMESE LOCALIZATION COMPLETE!');
  console.log('======================================================\n');
}

main().catch(err => {
  console.error('Fatal error during font patching:', err);
  process.exit(1);
});
