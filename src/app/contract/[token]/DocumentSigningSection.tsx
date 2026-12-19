'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import { Alert, Box, Button, ButtonBase, Paper, Stack, Typography } from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import UsbOutlinedIcon from '@mui/icons-material/UsbOutlined';
import GestureOutlinedIcon from '@mui/icons-material/GestureOutlined';
import DrawOutlinedIcon from '@mui/icons-material/DrawOutlined';
import SignatureCanvas from './SignatureCanvas';
import TypedSignature from './TypedSignature';
import type { PartyASignature, PublicContract, SimpleSignatureMethod } from './ContractDocument';
import { contractApi, downloadBlob, errMsg } from './contractApi';

type SignMode = 'pki' | 'draw' | 'type';

const SIGN_MODES: { value: SignMode; label: string; hint: string; Icon: typeof UsbOutlinedIcon }[] = [
  { value: 'pki', label: 'USB token', hint: 'Tải file về ký trên máy rồi tải lên lại', Icon: UsbOutlinedIcon },
  { value: 'draw', label: 'Vẽ chữ ký', hint: 'Dùng chuột hoặc ngón tay', Icon: GestureOutlinedIcon },
  { value: 'type', label: 'Nhập tên', hint: 'Tự động chuyển thành chữ ký tay', Icon: DrawOutlinedIcon },
];

/**
 * Bên A ký văn bản (hợp đồng hoặc phụ lục) theo 1 trong 3 cách: chữ ký số PKI (tải file mới nhất
 * về, ký bằng USB token rồi tải lên), vẽ chữ ký, hoặc nhập tên. Ký trước hay sau Bên B đều được.
 * Endpoint theo `basePath`: `/contracts/public/:token` (hợp đồng) hoặc
 * `/contracts/public/:token/addenda/:id` (phụ lục).
 */
export default function DocumentSigningSection({
  basePath,
  partyASignature,
  partyBSigned,
  downloadFileName,
  defaultSignerName,
  authHeaders,
  onSigned,
  title = 'Ký hợp đồng',
  signedTitle = 'Chữ ký của bạn (Bên A)',
  documentName = 'hợp đồng',
  embedded = false,
}: {
  basePath: string;
  partyASignature?: PartyASignature;
  /** Cửa hàng (Bên B) đã ký số chưa — chỉ đổi lời dẫn, không chặn khách ký */
  partyBSigned: boolean;
  downloadFileName: string;
  defaultSignerName?: string;
  authHeaders: Record<string, string> | undefined;
  onSigned: (c: PublicContract) => void;
  title?: string;
  signedTitle?: string;
  /** Tên văn bản trong câu hướng dẫn: "hợp đồng" hoặc "phụ lục" */
  documentName?: string;
  /** Hiển thị lồng trong khối khác (không viền Paper riêng) */
  embedded?: boolean;
}) {
  const [mode, setMode] = useState<SignMode | null>(null);
  const [signerName, setSignerName] = useState(defaultSignerName ?? '');
  const [uploadingPki, setUploadingPki] = useState(false);
  const [submittingSimple, setSubmittingSimple] = useState(false);
  const busy = uploadingPki || submittingSimple;
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const paperSx = embedded
    ? { p: { xs: 1.5, md: 2 }, borderRadius: 3, bgcolor: 'grey.50' }
    : { p: { xs: 2, md: 3 }, borderRadius: 4, border: '1px solid', borderColor: 'grey.200' };

  const uploadPki = async (file: File) => {
    setUploadingPki(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await contractApi.post(`${basePath}/document/party-a-signed`, form, {
        headers: { ...authHeaders, 'Content-Type': 'multipart/form-data' },
        timeout: 60000, // tải lên + đối chiếu file gốc + xác thực chữ ký
      });
      onSigned(res.data.data);
      toast.success('Đã xác thực chữ ký số của bạn');
    } catch (err) {
      toast.error(errMsg(err, 'Tải lên file đã ký thất bại'));
    } finally {
      setUploadingPki(false);
    }
  };

  const submitSimple = async (canvasImageBase64: string, confirmedName: string, method: SimpleSignatureMethod) => {
    setSubmittingSimple(true);
    try {
      const res = await contractApi.post(
        `${basePath}/document/party-a-simple-signature`,
        // DRAWN là mặc định phía server — bỏ qua để vẽ tay vẫn chạy với backend chưa có field `method`
        { canvasImageBase64, confirmedName, ...(method === 'TYPED' && { method }) },
        { headers: authHeaders, timeout: 60000 },
      );
      onSigned(res.data.data);
      toast.success('Đã ghi nhận xác nhận của bạn');
    } catch (err) {
      toast.error(errMsg(err, 'Xác nhận chữ ký thất bại'));
    } finally {
      setSubmittingSimple(false);
    }
  };

  if (partyASignature?.status === 'VERIFIED') {
    return (
      <Paper elevation={0} sx={paperSx}>
        <Typography sx={{ fontWeight: 700, mb: 1.5 }}>{signedTitle}</Typography>
        {!partyBSigned && (
          <Alert severity="info" sx={{ borderRadius: 3, mb: 1.5 }}>
            Bạn đã ký xong. {documentName === 'phụ lục' ? 'Phụ lục' : 'Hợp đồng'} đang <b>chờ cửa hàng ký</b>.
          </Alert>
        )}
        {partyASignature.mode === 'SIMPLE' ? (
          <Stack spacing={1}>
            <Alert severity="warning" sx={{ borderRadius: 3 }}>
              Chữ ký điện tử đơn giản — không phải chữ ký số PKI.
            </Alert>
            <Typography variant="body2">
              {partyASignature.simpleSignature?.method === 'TYPED' ? 'Ký bằng cách nhập tên' : 'Ký bằng cách vẽ tay'}
              {' '}bởi <b>{partyASignature.simpleSignature?.confirmedName}</b>
              {partyASignature.simpleSignature?.confirmedAt
                ? ` lúc ${new Date(partyASignature.simpleSignature.confirmedAt).toLocaleString('vi-VN')}` : ''}
            </Typography>
            {partyASignature.simpleSignature?.canvasImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={partyASignature.simpleSignature.canvasImageUrl}
                alt="Chữ ký của bạn"
                style={{ height: 60, border: '1px solid #e5e7eb', borderRadius: 8, background: '#fff', alignSelf: 'flex-start' }}
              />
            )}
          </Stack>
        ) : (
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <VerifiedUserOutlinedIcon color="success" fontSize="small" />
            <Typography variant="body2">
              Đã ký bằng chữ ký số — {partyASignature.signerCertCN || 'đã xác thực'}
            </Typography>
          </Stack>
        )}
      </Paper>
    );
  }

  return (
    <Paper elevation={0} sx={paperSx}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', mb: 0.5 }}>
        <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
        <Link href="/contract/huong-dan-ky" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
          <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 600 }}>
            Xem hướng dẫn ký →
          </Typography>
        </Link>
      </Stack>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {partyBSigned
          ? `Cửa hàng đã ký ${documentName} này bằng chữ ký số. Chọn một trong ba cách dưới đây để ký xác nhận.`
          : `Bạn có thể ký ngay, cửa hàng sẽ ký số sau. Chọn một trong ba cách dưới đây để ký ${documentName}.`}
      </Typography>
      {partyASignature?.status === 'REJECTED' && partyASignature.rejectReason && (
        <Alert severity="error" sx={{ borderRadius: 3, mb: 2 }}>
          Chữ ký trước đó không hợp lệ: {partyASignature.rejectReason}. Vui lòng ký lại.
        </Alert>
      )}

      <Box
        role="radiogroup"
        aria-label="Cách ký"
        sx={{ display: 'grid', gap: 1.5, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, mb: mode ? 2.5 : 0 }}
      >
        {SIGN_MODES.map(({ value, label, hint, Icon }) => {
          const selected = mode === value;
          return (
            <ButtonBase
              key={value}
              role="radio"
              aria-checked={selected}
              onClick={() => setMode(value)}
              disabled={busy}
              sx={{
                display: 'flex', justifyContent: 'flex-start', alignItems: 'flex-start', gap: 1.25, textAlign: 'left',
                p: 1.5, borderRadius: 3, bgcolor: '#fff',
                border: '2px solid', borderColor: selected ? 'primary.main' : 'grey.200',
              }}
            >
              <Icon fontSize="small" color={selected ? 'primary' : 'action'} sx={{ mt: 0.25 }} />
              <Box>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>{label}</Typography>
                <Typography variant="caption" color="text.secondary">{hint}</Typography>
              </Box>
            </ButtonBase>
          );
        })}
      </Box>

      {mode === 'pki' && (
        <Stack spacing={1.5}>
          <Typography variant="body2" color="text.secondary">
            1. Tải file PDF bên dưới về máy. 2. Ký bằng phần mềm ký số của bạn (đã cắm USB token).
            3. Tải file đã ký lên đây.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
            <Button
              variant="outlined"
              startIcon={<DownloadOutlinedIcon />}
              onClick={() =>
                downloadBlob(`${basePath}/document/to-sign`, downloadFileName, authHeaders)
                  .catch((err) => toast.error(errMsg(err, 'Tải file thất bại')))}
              sx={{ textTransform: 'none', borderRadius: 3 }}
            >
              Tải file cần ký
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              hidden
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) uploadPki(file);
                e.target.value = '';
              }}
            />
            <Button
              variant="contained"
              startIcon={<UploadFileOutlinedIcon />}
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadingPki}
              sx={{ textTransform: 'none', borderRadius: 3, fontWeight: 600 }}
            >
              {uploadingPki ? 'Đang tải lên & xác thực...' : 'Tải lên file đã ký'}
            </Button>
          </Stack>
        </Stack>
      )}

      {(mode === 'draw' || mode === 'type') && (
        <Stack spacing={2}>
          <Alert severity="warning" sx={{ borderRadius: 3 }}>
            Đây là <b>chữ ký điện tử đơn giản</b> để xác nhận nội dung, <b>KHÔNG phải chữ ký số</b> (chữ
            ký điện tử an toàn) theo Nghị định 130/2018. Nếu bạn có chữ ký số, nên chọn cách ký bằng USB
            token để có giá trị pháp lý cao nhất.
          </Alert>
          {mode === 'draw' ? (
            <SignatureCanvas
              name={signerName}
              onNameChange={setSignerName}
              submitting={submittingSimple}
              onSubmit={(image, name) => submitSimple(image, name, 'DRAWN')}
            />
          ) : (
            <TypedSignature
              name={signerName}
              onNameChange={setSignerName}
              submitting={submittingSimple}
              onSubmit={(image, name) => submitSimple(image, name, 'TYPED')}
            />
          )}
        </Stack>
      )}
    </Paper>
  );
}
