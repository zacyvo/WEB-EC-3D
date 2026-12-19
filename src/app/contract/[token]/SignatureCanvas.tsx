'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Button, Stack, TextField, Typography } from '@mui/material';
import GestureOutlinedIcon from '@mui/icons-material/GestureOutlined';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import { drawStrokes, isDrawingLargeEnough, normalizeName, strokesToPng, type Stroke } from './signatureImage';

const CANVAS_HEIGHT = 200;

/**
 * Khung vẽ chữ ký bằng chuột / ngón tay — pointer events thuần, không thêm thư viện. Giữ danh sách
 * nét vẽ (không chỉ pixel) để vẽ lại khi xoay màn hình và xuất ảnh đúng tỉ lệ, cắt sát chữ ký.
 */
export default function SignatureCanvas({
  name,
  onNameChange,
  submitting,
  onSubmit,
}: {
  name: string;
  onNameChange: (name: string) => void;
  submitting: boolean;
  onSubmit: (imageBase64: string, confirmedName: string) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activePointerRef = useRef<number | null>(null);
  const [hasSignature, setHasSignature] = useState(false);

  const redraw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawStrokes(ctx, strokesRef.current);
  }, []);

  // Độ phân giải canvas bám theo kích thước hiển thị — nếu không, trên điện thoại chữ ký bị kéo méo
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const observer = new ResizeObserver(() => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      redraw();
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [redraw]);

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const start = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (submitting || activePointerRef.current !== null || e.button !== 0) return;
    activePointerRef.current = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
    strokesRef.current.push([getPos(e)]);
    redraw();
  };

  const move = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerRef.current !== e.pointerId) return;
    strokesRef.current[strokesRef.current.length - 1].push(getPos(e));
    redraw();
  };

  const end = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (activePointerRef.current !== e.pointerId) return;
    activePointerRef.current = null;
    setHasSignature(isDrawingLargeEnough(strokesRef.current));
  };

  const clear = () => {
    strokesRef.current = [];
    setHasSignature(false);
    redraw();
  };

  const confirmedName = normalizeName(name);

  return (
    <Stack spacing={2}>
      <TextField
        label="Họ và tên người ký *"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="VD: Nguyễn Văn A"
        disabled={submitting}
        slotProps={{ htmlInput: { maxLength: 120 } }}
        fullWidth
      />

      <Box>
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
          Ký tên vào khung bên dưới (dùng chuột hoặc ngón tay)
        </Typography>
        <Box sx={{ border: '1px dashed', borderColor: 'grey.400', borderRadius: 3, bgcolor: '#fff', overflow: 'hidden' }}>
          <canvas
            ref={canvasRef}
            aria-label="Khung vẽ chữ ký"
            style={{ width: '100%', height: CANVAS_HEIGHT, display: 'block', cursor: 'crosshair', touchAction: 'none' }}
            onPointerDown={start}
            onPointerMove={move}
            onPointerUp={end}
            onPointerCancel={end}
          />
        </Box>
      </Box>

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ justifyContent: 'flex-end' }}>
        <Button
          variant="outlined"
          startIcon={<DeleteOutlineIcon />}
          onClick={clear}
          disabled={submitting}
          sx={{ textTransform: 'none', borderRadius: 3 }}
        >
          Xoá, ký lại
        </Button>
        <Button
          variant="contained"
          startIcon={<GestureOutlinedIcon />}
          onClick={() => onSubmit(strokesToPng(strokesRef.current), confirmedName)}
          disabled={submitting || !hasSignature || !confirmedName}
          sx={{ textTransform: 'none', borderRadius: 3, fontWeight: 600 }}
        >
          {submitting ? 'Đang xác nhận...' : 'Xác nhận chữ ký'}
        </Button>
      </Stack>
    </Stack>
  );
}
