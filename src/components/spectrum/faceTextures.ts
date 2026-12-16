import * as THREE from "three";
import { ROYAL_SERVICES } from "@/data/services";

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawRegistrationMark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx, cy, size * 0.45, 0, Math.PI * 2);
  ctx.moveTo(cx - size, cy);
  ctx.lineTo(cx + size, cy);
  ctx.moveTo(cx, cy - size);
  ctx.lineTo(cx, cy + size);
  ctx.stroke();
  ctx.restore();
}

function drawHeaderBand(
  ctx: CanvasRenderingContext2D,
  w: number,
  indexStr: string,
  title: string,
  accent: string,
  darkMode = false
) {
  const fg = darkMode ? "#FAFAF8" : "#121212";
  const muted = darkMode ? "rgba(250,250,248,0.58)" : "rgba(18,18,18,0.52)";
  const line = darkMode ? "rgba(250,250,248,0.16)" : "rgba(18,18,18,0.14)";

  // Crop / registration marks in corners
  drawRegistrationMark(ctx, 48, 48, 12, muted);
  drawRegistrationMark(ctx, w - 48, 48, 12, muted);

  ctx.fillStyle = accent;
  ctx.fillRect(48, 86, 44, 6);

  ctx.fillStyle = muted;
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.fillText(`SPECIMEN ${indexStr}`, 106, 95);

  ctx.fillStyle = fg;
  ctx.font = "700 40px system-ui, -apple-system, sans-serif";
  ctx.fillText(title.toUpperCase(), 48, 152, w - 96);

  ctx.strokeStyle = line;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(48, 178);
  ctx.lineTo(w - 48, 178);
  ctx.stroke();
}

export function createServiceFaceTexture(
  serviceIndex: number,
  maxAnisotropy = 4
): THREE.CanvasTexture {
  const service = ROYAL_SERVICES[serviceIndex];
  const w = 768;
  const h = 1152;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    return fallback;
  }

  // Subtle architectural grid helper
  const drawGrid = (stroke: string, step = 48) => {
    ctx.save();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    ctx.restore();
  };

  switch (serviceIndex) {
    case 0: {
      // 01 Designing Services — Warm Studio Paper + Grid + Typography Specimen
      ctx.fillStyle = "#F6F3EA";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(18,18,18,0.045)", 48);
      drawHeaderBand(ctx, w, "01", "Designing", service.accent, false);

      // Golden-ratio proportion construction circles
      ctx.save();
      ctx.strokeStyle = "rgba(18,18,18,0.14)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(56, 224, w - 112, 340);
      ctx.beginPath();
      ctx.arc(240, 394, 130, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(460, 394, 80, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(56, 394);
      ctx.lineTo(w - 56, 394);
      ctx.moveTo(370, 224);
      ctx.lineTo(370, 564);
      ctx.stroke();
      ctx.restore();

      // Brand colour palette strip
      const palette = ["#121212", "#F5D83D", "#F39A24", "#E52B38", "#38A64A", "#2857B8", "#36BCE0"];
      palette.forEach((col, i) => {
        const bw = (w - 112 - 6 * 10) / 7;
        const bx = 56 + i * (bw + 10);
        ctx.fillStyle = col;
        roundRect(ctx, bx, 600, bw, 96, 6);
        ctx.fill();
      });

      // Editorial type scale guide at bottom
      ctx.fillStyle = "#121212";
      ctx.font = "700 84px system-ui, sans-serif";
      ctx.fillText("Aa Bb", 56, 845);
      ctx.font = "500 22px system-ui, sans-serif";
      ctx.fillStyle = "rgba(18,18,18,0.62)";
      ctx.fillText("BRAND ARCHITECTURE · VECTOR GRID · PRE-PRESS", 56, 892);
      break;
    }

    case 1: {
      // 02 Printing Services — Crisp CMYK Press Sheet
      ctx.fillStyle = "#FAFAF8";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(54,188,224,0.06)", 48);
      drawHeaderBand(ctx, w, "02", "Printing", service.accent, false);

      // CMYK halftone & density calibration bar
      const cmyk = ["#36BCE0", "#E52B38", "#F5D83D", "#121212"];
      cmyk.forEach((col, i) => {
        for (let step = 0; step < 5; step++) {
          ctx.fillStyle = col;
          ctx.globalAlpha = 1 - step * 0.18;
          ctx.fillRect(56 + i * 168 + step * 28, 220, 24, 52);
        }
      });
      ctx.globalAlpha = 1;

      // Press sheet outline
      ctx.strokeStyle = "rgba(18,18,18,0.16)";
      ctx.lineWidth = 2;
      ctx.strokeRect(56, 304, w - 112, 540);
      ctx.fillStyle = "rgba(18,18,18,0.55)";
      ctx.font = "600 20px system-ui, sans-serif";
      ctx.fillText("350 GSM MATTE ART CARD · SPOT UV · OFFSET", 80, 344);
      break;
    }

    case 2: {
      // 03 Corporate Gift Items — Warm Slate Presentation Board
      ctx.fillStyle = "#1B1B1D";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(250,250,248,0.04)", 48);
      drawHeaderBand(ctx, w, "03", "Corporate Gifts", service.accent, true);

      // Subtle architectural plinth shadow band
      const grad = ctx.createLinearGradient(0, 240, 0, h - 100);
      grad.addColorStop(0, "rgba(243,154,36,0.10)");
      grad.addColorStop(1, "rgba(18,18,18,0.45)");
      ctx.fillStyle = grad;
      roundRect(ctx, 48, 224, w - 96, 800, 14);
      ctx.fill();

      ctx.fillStyle = "rgba(250,250,248,0.58)";
      ctx.font = "500 21px system-ui, sans-serif";
      ctx.fillText("LASER ENGRAVED · UV PRINTED · EXECUTIVE SETS", 64, 1000);
      break;
    }

    case 3: {
      // 04 Premium Packaging — Deep Architectural Studio Backdrop
      ctx.fillStyle = "#161B26";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(40,87,184,0.12)", 48);
      drawHeaderBand(ctx, w, "04", "Packaging", service.accent, true);

      // Die-line blueprint lines in subtle cyan/white
      ctx.save();
      ctx.strokeStyle = "rgba(250,250,248,0.16)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(64, 226, w - 128, 220);
      ctx.strokeRect(180, 226, w - 360, 220);
      ctx.restore();

      ctx.fillStyle = "rgba(250,250,248,0.62)";
      ctx.font = "500 21px system-ui, sans-serif";
      ctx.fillText("RIGID MAGNETIC BOARD · FOIL STAMPING · DIE-CUT", 56, 1005);
      break;
    }

    case 4: {
      // 05 Signage Manufacturing — Brushed Architectural Slate
      ctx.fillStyle = "#18181A";
      ctx.fillRect(0, 0, w, h);
      // Horizontal brushed metal lines
      ctx.strokeStyle = "rgba(255,255,255,0.035)";
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 4) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      drawHeaderBand(ctx, w, "05", "Signage", service.accent, true);

      // Subtle architectural elevation ticks
      ctx.strokeStyle = "rgba(229,43,56,0.35)";
      ctx.lineWidth = 2;
      ctx.strokeRect(56, 232, w - 112, 680);

      ctx.fillStyle = "rgba(250,250,248,0.6)";
      ctx.font = "500 21px system-ui, sans-serif";
      ctx.fillText("3D ACRYLIC · BRUSHED METAL · LED BACKLIT", 56, 1005);
      break;
    }

    case 5: {
      // 06 Exhibition Stands & Mall Kiosks — Architectural Blueprint & Floor Plan
      ctx.fillStyle = "#F4F6F4";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(56,166,74,0.08)", 36);
      drawHeaderBand(ctx, w, "06", "Exhibitions", service.accent, false);

      // Technical dimension lines
      ctx.strokeStyle = "rgba(18,18,18,0.22)";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(56, 220, w - 112, 160);
      ctx.fillStyle = "rgba(18,18,18,0.58)";
      ctx.font = "600 20px system-ui, sans-serif";
      ctx.fillText("MODULAR PAVILION · 6M × 4M ELEVATION", 80, 265);
      ctx.fillText("CUSTOM CARPENTRY & RETAIL KIOSK BUILD", 80, 305);
      break;
    }

    case 6: {
      // 07 Glass Frosting — Crisp Architectural Daylight Interior
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#E7EFF2");
      bg.addColorStop(1, "#D4E2E8");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      drawHeaderBand(ctx, w, "07", "Glass Frosting", service.accent, false);

      // Subtle architectural mullions behind glass
      ctx.fillStyle = "rgba(18,18,18,0.07)";
      ctx.fillRect(140, 220, 14, 760);
      ctx.fillRect(614, 220, 14, 760);
      ctx.fillStyle = "rgba(250,250,248,0.45)";
      ctx.fillRect(180, 240, 410, 720);

      ctx.fillStyle = "rgba(18,18,18,0.62)";
      ctx.font = "500 21px system-ui, sans-serif";
      ctx.fillText("ETCHED VINYL · PRIVACY BANDS · MANIFESTATION", 56, 1025);
      break;
    }

    default: {
      // 08 Office & Vehicle Branding — Urban Studio Concrete & Fleet Bay
      ctx.fillStyle = "#EAEAE6";
      ctx.fillRect(0, 0, w, h);
      drawGrid("rgba(18,18,18,0.05)", 48);
      drawHeaderBand(ctx, w, "08", "Fleet & Office", service.accent, false);

      // Dynamic diagonal brand stripes on upper wall graphic
      ctx.save();
      ctx.beginPath();
      ctx.rect(56, 224, w - 112, 320);
      ctx.clip();
      const stripes = ["#121212", "#E52B38", "#F39A24", "#F5D83D", "#38A64A", "#2857B8", "#36BCE0"];
      stripes.forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        const sx = 90 + i * 74;
        ctx.moveTo(sx, 544);
        ctx.lineTo(sx + 48, 544);
        ctx.lineTo(sx + 210, 224);
        ctx.lineTo(sx + 162, 224);
        ctx.closePath();
        ctx.fill();
      });
      ctx.restore();

      ctx.fillStyle = "rgba(18,18,18,0.62)";
      ctx.font = "500 21px system-ui, sans-serif";
      ctx.fillText("CAST FLEET WRAPS · WORKSPACE WALL GRAPHICS", 56, 1015);
      break;
    }
  }

  // Quiet studio signature makes every physical display a branded Royal Colors edition.
  ctx.fillStyle = serviceIndex >= 2 && serviceIndex <= 4 ? "#FAFAF8" : "#121212";
  ctx.font = "600 24px system-ui, sans-serif";
  ctx.fillText("ROYAL COLORS", 56, 1080);
  ctx.fillStyle = service.accent;
  ctx.fillRect(w - 110, 1062, 54, 18);

  // Bottom bar on every specimen plate
  ctx.fillStyle = service.accent;
  ctx.fillRect(48, h - 56, w - 96, 5);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}
