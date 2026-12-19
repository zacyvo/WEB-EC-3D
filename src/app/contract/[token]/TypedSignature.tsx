'use client';

import { useEffect, useState } from 'react';
import { Alert, Box, Button, ButtonBase, Stack, TextField, Typography } from '@mui/material';
import DrawOutlinedIcon from '@mui/icons-material/DrawOutlined';
import { SIGNATURE_FONTS } from './signatureFonts';
import { normalizeName, typedNameToPng } from './signatureImage';

/**
 * Nhập họ tên → tự chuyển thành chữ ký viết tay, khách chọn 1 trong các kiểu chữ. Ảnh xem trước
 * chính là ảnh sẽ gửi đi.
 */
export default function TypedSignature({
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
  const [fontId, setFontId] = useState(SIGNATURE_FONTS[0].id);
  const [preview, setPreview] = useState<{ name: string; images: Record<string, string> }>({ name: '', images: {} });
  const [failed, setFailed] = useState(false);

  const confirmedName = normalizeName(name);

  useEffect(() => {
    setFailed(false);
    if (!confirmedName) {
      setPreview({ name: '', images: {} });
      return undefined;
    }
    let cancelled = false;
    Promise.all(SIGNATURE_FONTS.map(async (f) => [f.id, await typedNameToPng(confirmedName, f)] as const))
      .then((entries) => {
        if (!cancelled) setPreview({ name: confirmedName, images: Object.fromEntries(entries) });
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => { cancelled = true; };
  }, [confirmedName]);

  // Ảnh đang hiện có thể là của tên vừa gõ trước đó — chỉ cho gửi khi đã khớp tên hiện tại
  const ready = !!confirmedName && preview.name === confirmedName;

  return (
    <Stack spacing={2}>
      <TextField
        label="Họ và tên người ký *"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="VD: Nguyễn Văn A"
        helperText="Tên bạn nhập sẽ tự động chuyển thành chữ ký tay"
        disabled={submitting}
        slotProps={{ htmlInput: { maxLength: 120 } }}
        fullWidth
      />

      {failed && (
        <Alert
          severity="error"
          sx={{ borderRadius: 3 }}
          // Font đã lỗi thì trình duyệt không tải lại trong cùng trang — phải tải lại trang (phiên vẫn giữ)
          action={
            <Button color="inherit" size="small" onClick={() => window.location.reload()} sx={{ textTransform: 'none', whiteSpace: 'nowrap' }}>
              Tải lại trang
            </Button>
          }
        >
          Không tải được kiểu chữ ký. Vui lòng kiểm tra kết nối mạng rồi tải lại trang, hoặc chọn cách vẽ chữ ký.
        </Alert>
      )}

      {confirmedName && !failed && (
        <Box>
          <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>
            Chọn kiểu chữ ký
          </Typography>
          <Box
            role="radiogroup"
            aria-label="Kiểu chữ ký"
            sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' } }}
          >
            {SIGNATURE_FONTS.map((f) => {
              const selected = f.id === fontId;
              return (
                <ButtonBase
                  key={f.id}
                  role="radio"
                  aria-checked={selected}
                  aria-label={f.label}
                  onClick={() => setFontId(f.id)}
                  disabled={submitting}
                  sx={{
                    flexDirection: 'column', alignItems: 'stretch', p: 1.5, borderRadius: 3, bgcolor: '#fff',
                    border: '2px solid', borderColor: selected ? 'primary.main' : 'grey.200',
                  }}
                >
                  <Box sx={{ height: 72, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {preview.images[f.id] && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={preview.images[f.id]}
                        alt={`Chữ ký ${preview.name} — ${f.label}`}
                        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      />
                    )}
                  </Box>
                  <Typography variant="caption" color={selected ? 'primary.main' : 'text.secondary'} sx={{ mt: 0.5, fontWeight: selected ? 700 : 400 }}>
                    {f.label}
                  </Typography>
                </ButtonBase>
              );
            })}
          </Box>
        </Box>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          startIcon={<DrawOutlinedIcon />}
          onClick={() => onSubmit(preview.images[fontId], confirmedName)}
          disabled={submitting || !ready || failed}
          sx={{ textTransform: 'none', borderRadius: 3, fontWeight: 600 }}
        >
          {submitting ? 'Đang xác nhận...' : 'Xác nhận chữ ký'}
        </Button>
      </Stack>
    </Stack>
  );
}
