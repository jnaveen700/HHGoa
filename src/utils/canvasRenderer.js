import QRCode from 'qrcode';

// Canvas standard dimensions
export const PFP_SIZE = 1024; // Format A: Square 1024x1024
export const CARD_WIDTH = 1000; // Format B: Portrait Card 1000x1400
export const CARD_HEIGHT = 1400;

// Filter definitions
export function applyCanvasFilter(ctx, filterType) {
  switch (filterType) {
    case 'warm':
      ctx.filter = 'sepia(0.35) contrast(1.1) saturate(1.3) brightness(1.02)';
      break;
    case 'cyber':
      ctx.filter = 'hue-rotate(290deg) contrast(1.2) saturate(1.4)';
      break;
    case 'bw':
      ctx.filter = 'grayscale(1) contrast(1.2) brightness(0.95)';
      break;
    case 'vivid':
      ctx.filter = 'saturate(1.6) contrast(1.15)';
      break;
    default:
      ctx.filter = 'none';
      break;
  }
}

/**
 * Main draw loop for Format A: PFP Frame Overlay
 */
export async function renderPfpFrame(canvas, imgObj, params) {
  const {
    zoom = 1,
    panX = 0,
    panY = 0,
    rotation = 0,
    flipH = false,
    filter = 'none',
    frameStyle = 'tropical', // tropical | neon | pirate | matrix
    customBadge = 'BUILDER'
  } = params;

  const ctx = canvas.getContext('2d');
  canvas.width = PFP_SIZE;
  canvas.height = PFP_SIZE;

  // Clear background
  ctx.fillStyle = '#FAF8E7';
  ctx.fillRect(0, 0, PFP_SIZE, PFP_SIZE);

  // 1. Draw User Photo with transforms inside circular/rounded clipping or full frame
  ctx.save();
  
  // Center point
  const centerX = PFP_SIZE / 2;
  const centerY = PFP_SIZE / 2;
  ctx.translate(centerX + panX, centerY + panY);
  ctx.rotate((rotation * Math.PI) / 180);
  if (flipH) ctx.scale(-1, 1);

  applyCanvasFilter(ctx, filter);

  // Scale image to cover 1024x1024 base
  if (imgObj) {
    const scale = Math.max(PFP_SIZE / imgObj.width, PFP_SIZE / imgObj.height) * zoom;
    const w = imgObj.width * scale;
    const h = imgObj.height * scale;
    ctx.drawImage(imgObj, -w / 2, -h / 2, w, h);
  } else {
    // Placeholder image pattern
    ctx.fillStyle = '#0C613A';
    ctx.fillRect(-PFP_SIZE / 2, -PFP_SIZE / 2, PFP_SIZE, PFP_SIZE);
  }

  ctx.restore();

  // Reset filter for frame overlays
  ctx.filter = 'none';

  // 2. Draw Branded Frame Overlay based on selected style
  if (frameStyle === 'tropical') {
    drawTropicalFrame(ctx, customBadge);
  } else if (frameStyle === 'neon') {
    drawNeonFrame(ctx, customBadge);
  } else if (frameStyle === 'pirate') {
    drawPirateFrame(ctx, customBadge);
  } else if (frameStyle === 'matrix') {
    drawMatrixFrame(ctx, customBadge);
  } else {
    drawTropicalFrame(ctx, customBadge);
  }
}

/**
 * Format A - Style 1: Tropical Neo-Brutalist Frame
 */
function drawTropicalFrame(ctx, customBadge) {
  const S = PFP_SIZE;

  // Outer border ring
  const strokeWidth = 28;
  ctx.lineWidth = strokeWidth;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(strokeWidth / 2, strokeWidth / 2, S - strokeWidth, S - strokeWidth);

  // Corner Accents in Forest Green & Hot Pink
  ctx.fillStyle = '#0C613A';
  // Top-left corner block
  ctx.fillRect(0, 0, 140, 140);
  ctx.lineWidth = 6;
  ctx.strokeRect(0, 0, 140, 140);

  // Bottom-right corner block
  ctx.fillRect(S - 140, S - 140, 140, 140);
  ctx.strokeRect(S - 140, S - 140, 140, 140);

  // Palm Emojis / silhouettes in corners
  ctx.font = '70px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🌴', 70, 70);
  ctx.fillText('🌊', S - 70, S - 70);

  // Top Header Banner - Devanagari & English
  const topBannerH = 110;
  ctx.fillStyle = '#FF007A';
  ctx.fillRect(140, 0, S - 280, topBannerH);
  ctx.fillStyle = '#111111';
  ctx.fillRect(140, topBannerH - 6, S - 280, 6);

  // Top Text: "हैकर हाउस गोवा 2026"
  ctx.fillStyle = '#FFDE00';
  ctx.font = '900 38px "Rozha One", "Tiro Devanagari Hindi", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('हैकर हाउस गोवा • 2026', S / 2, 40);

  ctx.fillStyle = '#FAF8E7';
  ctx.font = '700 18px "Space Mono", monospace';
  ctx.fillText('HACKER HOUSE GOA • OCT 14-18', S / 2, 82);

  // Bottom Footer Banner
  const botBannerH = 130;
  ctx.fillStyle = '#FFDE00';
  ctx.fillRect(0, S - botBannerH, S, botBannerH);
  ctx.fillStyle = '#111111';
  ctx.fillRect(0, S - botBannerH, S, 8);

  // Badge pill inside bottom banner
  const badgeW = 420;
  const badgeH = 54;
  const badgeX = (S - badgeW) / 2;
  const badgeY = S - botBannerH + 20;

  ctx.fillStyle = '#FF007A';
  ctx.fillRect(badgeX, badgeY, badgeW, badgeH);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(badgeX, badgeY, badgeW, badgeH);

  // Badge shadow
  ctx.fillStyle = '#111111';
  ctx.fillRect(badgeX + 6, badgeY + badgeH, badgeW, 6);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 24px "Space Mono", monospace';
  ctx.fillText(`#FrameInGoa • ${customBadge.toUpperCase()}`, S / 2, badgeY + 28);

  // Hashtag stamp bottom left
  ctx.fillStyle = '#111111';
  ctx.font = '700 16px "Space Mono", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('⚡ 100% DEGEN', 24, S - 25);

  ctx.textAlign = 'right';
  ctx.fillText('GOA, INDIA 🇮🇳', S - 24, S - 25);
}

/**
 * Format A - Style 2: Neon Devanagari Frame
 */
function drawNeonFrame(ctx, customBadge) {
  const S = PFP_SIZE;

  // Thick hot pink border with yellow inner line
  ctx.lineWidth = 32;
  ctx.strokeStyle = '#FF007A';
  ctx.strokeRect(16, 16, S - 32, S - 32);

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(32, 32, S - 64, S - 64);

  // Inner yellow highlight frame
  ctx.strokeStyle = '#FFDE00';
  ctx.strokeRect(40, 40, S - 80, S - 80);

  // Circular Badge Stamp top right
  ctx.save();
  ctx.translate(S - 140, 140);
  ctx.fillStyle = '#FFDE00';
  ctx.beginPath();
  ctx.arc(0, 0, 75, 0, Math.PI * 2);
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  ctx.fillStyle = '#FF007A';
  ctx.font = '900 22px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('GOA', 0, -22);
  ctx.fillStyle = '#111111';
  ctx.font = '900 28px "Space Mono", monospace';
  ctx.fillText('2026', 0, 10);
  ctx.font = '700 12px "Space Mono", monospace';
  ctx.fillText('#FrameInGoa', 0, 38);
  ctx.restore();

  // Bottom Floating Pill Banner
  const pillW = 680;
  const pillH = 90;
  const pillX = (S - pillW) / 2;
  const pillY = S - 140;

  // Pill Shadow
  ctx.fillStyle = '#111111';
  ctx.fillRect(pillX + 8, pillY + 8, pillW, pillH);

  // Pill Fill
  ctx.fillStyle = '#0C613A';
  ctx.fillRect(pillX, pillY, pillW, pillH);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#FFDE00';
  ctx.strokeRect(pillX, pillY, pillW, pillH);

  ctx.fillStyle = '#FFDE00';
  ctx.font = '900 36px "Rozha One", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`हैकर हाउस गोवा • ${customBadge.toUpperCase()}`, S / 2, pillY + 45);
}

/**
 * Format A - Style 3: DeFi Pirate & Wave Frame
 */
function drawPirateFrame(ctx, customBadge) {
  const S = PFP_SIZE;

  // Outer dark green frame
  ctx.lineWidth = 40;
  ctx.strokeStyle = '#0C613A';
  ctx.strokeRect(20, 20, S - 40, S - 40);

  ctx.lineWidth = 6;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(40, 40, S - 80, S - 80);

  // Top Label Tag
  ctx.fillStyle = '#FFDE00';
  ctx.fillRect(60, 40, 320, 60);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(60, 40, 320, 60);

  ctx.fillStyle = '#111111';
  ctx.font = '900 20px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('🏴‍☠️ DEFI PIRATE PASS', 220, 70);

  // Bottom Wave & Hashtag Bar
  ctx.fillStyle = '#FF007A';
  ctx.fillRect(40, S - 120, S - 80, 80);
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(40, S - 120, S - 80, 80);

  ctx.fillStyle = '#FAF8E7';
  ctx.font = '900 30px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`HH GOA 2026 // #FrameInGoa`, S / 2, S - 80);
}

/**
 * Format A - Style 4: Matrix / Terminal Code Frame
 */
function drawMatrixFrame(ctx, customBadge) {
  const S = PFP_SIZE;

  // Dark retro outline
  ctx.lineWidth = 36;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(18, 18, S - 36, S - 36);

  // Top monospaced header bar
  ctx.fillStyle = '#FAF8E7';
  ctx.fillRect(36, 36, S - 72, 70);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(36, 36, S - 72, 70);

  ctx.fillStyle = '#0C613A';
  ctx.font = '700 20px "Space Mono", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('root@hhgoa:~# ./generate_pfp --tag=#FrameInGoa', 60, 71);

  // Bottom matrix bar
  ctx.fillStyle = '#0C613A';
  ctx.fillRect(36, S - 120, S - 72, 84);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(36, S - 120, S - 72, 84);

  ctx.fillStyle = '#FFDE00';
  ctx.font = '900 26px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(`STATUS: VERIFIED ${customBadge.toUpperCase()} // GOA 2026`, S / 2, S - 78);
}


let cachedBgImg = null;

async function loadIdCardBgImage() {
  if (cachedBgImg) return cachedBgImg;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise((resolve, reject) => {
      img.onload = () => resolve(img);
      img.onerror = (e) => reject(e);
      img.src = '/builder-id-bg.png';
    });
    cachedBgImg = img;
    return img;
  } catch (e) {
    console.warn("Background template load error", e);
    return null;
  }
}

/**
 * Main draw loop for Format B: Builder ID Card (Refined Authentic Event Badge Renderer)
 */
export async function renderBuilderIdCard(canvas, imgObj, params) {
  const {
    name = "Satoshi Nakamoto",
    handle = "@satoshi",
    role = "Fullstack Dev",
    builderTitle = "Protocol Alchemist",
    serialNo = "HHGOA-2026-BDG#0042",
    zoom = 1,
    panX = 0,
    panY = 0,
    rotation = 0,
    flipH = false,
    filter = 'none'
  } = params;

  const ctx = canvas.getContext('2d');
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;

  const W = CARD_WIDTH;
  const H = CARD_HEIGHT;

  // 1. Background Card Base & Custom Goan Tropical Background Artwork
  ctx.fillStyle = '#FAF8E7';
  ctx.fillRect(0, 0, W, H);

  // Draw custom Goan tropical illustration background image
  const bgImg = await loadIdCardBgImage();
  if (bgImg) {
    ctx.drawImage(bgImg, 0, 0, W, H);
  }

  // Outer Crisp Border
  ctx.lineWidth = 12;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(6, 6, W - 12, H - 12);

  // 2. Top Lanyard Slot (Rounded Pill Cutout)
  const holeW = 140;
  const holeH = 26;
  const holeX = (W - holeW) / 2;
  ctx.fillStyle = '#111111';
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(holeX, 22, holeW, holeH, 13);
  } else {
    ctx.rect(holeX, 22, holeW, holeH);
  }
  ctx.fill();

  // 3. Header Section Redesign (Deep Forest Green Banner)
  const headerH = 210;
  const headerY = 60;
  ctx.fillStyle = '#0C613A';
  ctx.fillRect(24, headerY, W - 48, headerH);
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.strokeRect(24, headerY, W - 48, headerH);

  // Devanagari Heading: "हैकर हाउस गोवा 2026"
  ctx.fillStyle = '#FFDE00';
  ctx.font = '900 48px "Rozha One", "Tiro Devanagari Hindi", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText('हैकर हाउस गोवा 2026', W / 2, headerY + 26);

  // Clean Unstretched English Subheader: "OFFICIAL BUILDER BADGE"
  ctx.fillStyle = '#FAF8E7';
  ctx.font = '700 22px "Space Mono", monospace';
  ctx.fillText('OFFICIAL BUILDER BADGE', W / 2, headerY + 96);

  // Event Details inside Green Header (No inner pink box!)
  ctx.fillStyle = '#FAF8E7';
  ctx.font = '700 18px "Space Mono", monospace';
  ctx.fillText('OCT 14-18, 2026 • GOA, INDIA 🌴', W / 2, headerY + 152);


  // 4. Avatar Photo Section (Clean Rounded Container, 2px border, no black rect fill, no verified badge)
  const photoSize = 460;
  const photoX = (W - photoSize) / 2;
  const photoY = 300;
  const photoRadius = 16;

  // Clean Container Background & 3px Border
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(photoX, photoY, photoSize, photoSize, photoRadius);
  } else {
    ctx.rect(photoX, photoY, photoSize, photoSize);
  }
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  // Draw User Photo clipped inside rounded rectangle
  ctx.save();
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(photoX + 3, photoY + 3, photoSize - 6, photoSize - 6, photoRadius - 2);
  } else {
    ctx.rect(photoX + 3, photoY + 3, photoSize - 6, photoSize - 6);
  }
  ctx.clip();

  const photoCenterX = photoX + photoSize / 2;
  const photoCenterY = photoY + photoSize / 2;

  ctx.translate(photoCenterX + panX, photoCenterY + panY);
  ctx.rotate((rotation * Math.PI) / 180);
  if (flipH) ctx.scale(-1, 1);

  applyCanvasFilter(ctx, filter);

  if (imgObj) {
    const scale = Math.max(photoSize / imgObj.width, photoSize / imgObj.height) * zoom;
    const w = imgObj.width * scale;
    const h = imgObj.height * scale;
    ctx.drawImage(imgObj, -w / 2, -h / 2, w, h);
  } else {
    ctx.fillStyle = '#0C613A';
    ctx.fillRect(-photoSize / 2, -photoSize / 2, photoSize, photoSize);
  }
  ctx.restore();

  ctx.filter = 'none';


  // 5. Name, Handle & Role Typography
  const infoY = 790;

  // Name ("AARAV SHARMA"): Clean strong sans-serif
  ctx.fillStyle = '#111111';
  ctx.font = '900 44px "Outfit", "Syne", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(name.toUpperCase(), W / 2, infoY);

  // Handle ("@aarav_builder ✓"): Hot Pink monospace text with subtle checkmark
  const handleText = handle.startsWith('@') ? handle : `@${handle}`;
  ctx.fillStyle = '#FF007A';
  ctx.font = '700 24px "Space Mono", monospace';
  ctx.fillText(`${handleText}  ✓`, W / 2, infoY + 54);

  // Role Pill Badge: Light cream fill with 1.5px black outline
  const roleW = 440;
  const roleH = 46;
  const roleX = (W - roleW) / 2;
  const roleY = infoY + 98;

  ctx.fillStyle = '#FAF8E7';
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(roleX, roleY, roleW, roleH, 23);
  } else {
    ctx.rect(roleX, roleY, roleW, roleH);
  }
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  ctx.fillStyle = '#111111';
  ctx.font = '700 18px "Space Mono", monospace';
  ctx.textBaseline = 'middle';
  ctx.fillText(`ROLE: ${role.toUpperCase()}`, W / 2, roleY + 23);


  // 6. Generated Builder Title Banner
  const titleBoxY = infoY + 168;
  const titleBoxH = 82;

  ctx.fillStyle = '#0C613A';
  ctx.beginPath();
  if (ctx.roundRect) {
    ctx.roundRect(40, titleBoxY, W - 80, titleBoxH, 12);
  } else {
    ctx.rect(40, titleBoxY, W - 80, titleBoxH);
  }
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  ctx.fillStyle = '#FFDE00';
  ctx.font = '700 14px "Space Mono", monospace';
  ctx.textBaseline = 'top';
  ctx.fillText('✨ GENERATED BUILDER TITLE ✨', W / 2, titleBoxY + 12);

  ctx.fillStyle = '#FAF8E7';
  ctx.font = '900 30px "Syne", "Playfair Display", serif';
  ctx.fillText(`"${builderTitle}"`, W / 2, titleBoxY + 38);


  // 7. Footer 3-Column Metadata Section
  const footerY = 1120;

  // Column 1 (Left): QR Code (fixed 140x140)
  try {
    const qrDataUrl = await QRCode.toDataURL('https://x.com/hashtag/FrameInGoa', {
      margin: 1,
      width: 150,
      color: {
        dark: '#111111',
        light: '#FAF8E7'
      }
    });
    const qrImg = await new Promise((resolve) => {
      const q = new Image();
      q.onload = () => resolve(q);
      q.src = qrDataUrl;
    });
    ctx.drawImage(qrImg, 45, footerY + 10, 140, 140);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#111111';
    ctx.strokeRect(45, footerY + 10, 140, 140);
  } catch (e) {
    console.warn("QR code generation fallback", e);
  }

  // Column 2 (Middle): Compact Monospace Metadata
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  ctx.fillStyle = '#FF007A';
  ctx.font = '700 16px "Space Mono", monospace';
  ctx.fillText(`SERIAL: ${serialNo}`, 210, footerY + 22);

  ctx.fillStyle = '#0C613A';
  ctx.font = '700 15px "Space Mono", monospace';
  ctx.fillText('PASS: FULL ACCESS BUILDER', 210, footerY + 58);

  ctx.fillStyle = '#111111';
  ctx.font = '700 15px "Space Mono", monospace';
  ctx.fillText('HASHTAG: #FrameInGoa', 210, footerY + 94);

  ctx.fillStyle = '#555555';
  ctx.font = '700 12px "Space Mono", monospace';
  ctx.fillText('VERIFY SELECTION ON X', 210, footerY + 125);

  // Column 3 (Right): Properly Aligned Barcode Graphic
  drawBarcode(ctx, W - 245, footerY + 20, 200, 110);
}

/**
 * Draws decorative retro barcode graphic
 */
function drawBarcode(ctx, x, y, w, h) {
  ctx.fillStyle = '#111111';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#FAF8E7';

  let currentX = x + 12;
  const barWidths = [4, 2, 6, 3, 2, 5, 2, 7, 3, 2, 4, 6, 2, 4, 3, 5, 2, 4];

  for (let i = 0; i < barWidths.length; i++) {
    const bw = barWidths[i];
    if (i % 2 === 0) {
      ctx.fillRect(currentX, y + 10, bw, h - 34);
    }
    currentX += bw + 3;
    if (currentX >= x + w - 12) break;
  }

  ctx.fillStyle = '#FAF8E7';
  ctx.font = '700 12px "Space Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('HH-GOA-2026', x + w / 2, y + h - 8);
}
