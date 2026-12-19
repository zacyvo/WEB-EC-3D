import type { SignatureFont } from './signatureFonts';

/**
 * Dựng ảnh chữ ký (PNG nền trong suốt, cắt sát nét) từ nét vẽ tay hoặc từ họ tên. Ảnh cắt sát để
 * khi đặt vào ô ký trên văn bản hợp đồng chữ ký không bị nhỏ lọt giữa khoảng trắng.
 */

export interface Point {
  x: number;
  y: number;
}
export type Stroke = Point[];

const INK = '#1e293b';
const STROKE_WIDTH = 2.5;
const PADDING = 8;
/** Độ phân giải ảnh xuất so với lúc vẽ — đủ nét khi in */
const EXPORT_SCALE = 3;
const MAX_IMAGE_WIDTH = 1500;
const TYPED_FONT_SIZE = 140;

/** Nhỏ hơn mức này coi như lỡ chạm, chưa phải chữ ký */
const MIN_DRAWING_SIZE = 20;

export function drawStrokes(ctx: CanvasRenderingContext2D, strokes: Stroke[]) {
  ctx.lineWidth = STROKE_WIDTH;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  for (const stroke of strokes) {
    ctx.beginPath();
    if (stroke.length === 1) {
      ctx.arc(stroke[0].x, stroke[0].y, STROKE_WIDTH / 2, 0, Math.PI * 2);
      ctx.fill();
      continue;
    }
    ctx.moveTo(stroke[0].x, stroke[0].y);
    // Nối qua trung điểm để nét cong mượt thay vì gấp khúc
    for (let i = 1; i < stroke.length - 1; i++) {
      const mid = { x: (stroke[i].x + stroke[i + 1].x) / 2, y: (stroke[i].y + stroke[i + 1].y) / 2 };
      ctx.quadraticCurveTo(stroke[i].x, stroke[i].y, mid.x, mid.y);
    }
    const last = stroke[stroke.length - 1];
    ctx.lineTo(last.x, last.y);
    ctx.stroke();
  }
}

function strokesBox(strokes: Stroke[]) {
  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const { x, y } of strokes.flat()) {
    left = Math.min(left, x);
    top = Math.min(top, y);
    right = Math.max(right, x);
    bottom = Math.max(bottom, y);
  }
  return { left, top, width: right - left, height: bottom - top };
}

export function isDrawingLargeEnough(strokes: Stroke[]): boolean {
  const { width, height } = strokesBox(strokes);
  return Math.max(width, height) >= MIN_DRAWING_SIZE;
}

/** Canvas vừa khít vùng nội dung width × height; `draw` nhận gốc toạ độ tại góc trái trên nội dung */
function exportPng(width: number, height: number, baseScale: number, draw: (ctx: CanvasRenderingContext2D) => void): string {
  const fullWidth = width + PADDING * 2;
  const fullHeight = height + PADDING * 2;
  const scale = Math.min(baseScale, MAX_IMAGE_WIDTH / fullWidth);
  const canvas = document.createElement('canvas');
  canvas.width = Math.ceil(fullWidth * scale);
  canvas.height = Math.ceil(fullHeight * scale);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Trình duyệt không hỗ trợ canvas');
  ctx.scale(scale, scale);
  ctx.translate(PADDING, PADDING);
  draw(ctx);
  return canvas.toDataURL('image/png');
}

export function strokesToPng(strokes: Stroke[]): string {
  const box = strokesBox(strokes);
  return exportPng(box.width, box.height, EXPORT_SCALE, (ctx) => {
    ctx.translate(-box.left, -box.top);
    drawStrokes(ctx, strokes);
  });
}

/** Họ tên → ảnh chữ viết tay. Ném lỗi nếu không tải được font (không âm thầm dùng font thường). */
export async function typedNameToPng(name: string, font: SignatureFont): Promise<string> {
  const fontSpec = `${font.weight} ${TYPED_FONT_SIZE}px ${font.family}`;
  // Truyền `name` để trình duyệt tải đúng phần font chứa dấu tiếng Việt
  const loaded = await document.fonts.load(fontSpec, name);
  if (loaded.length === 0) throw new Error(`Không tải được font ${font.id}`);

  const measureCtx = document.createElement('canvas').getContext('2d');
  if (!measureCtx) throw new Error('Trình duyệt không hỗ trợ canvas');
  measureCtx.font = fontSpec;
  const m = measureCtx.measureText(name);
  return exportPng(
    m.actualBoundingBoxLeft + m.actualBoundingBoxRight,
    m.actualBoundingBoxAscent + m.actualBoundingBoxDescent,
    1,
    (ctx) => {
      ctx.font = fontSpec;
      ctx.fillStyle = INK;
      ctx.fillText(name, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
    },
  );
}

/** Gộp khoảng trắng + chuẩn hoá NFC (tên dán từ macOS/iOS hay ở dạng tách dấu, vẽ ra bị lệch dấu) */
export function normalizeName(name: string): string {
  return name.normalize('NFC').replace(/\s+/g, ' ').trim();
}
