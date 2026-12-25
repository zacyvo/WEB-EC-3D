'use client';

import { useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { Alert, Button, Paper, Stack, Typography } from '@mui/material';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import UploadFileOutlinedIcon from '@mui/icons-material/UploadFileOutlined';
import type { PublicContract } from './ContractDocument';
import { contractApi, downloadBlob, errMsg } from './contractApi';

const MAX_FILE_SIZE = 20 * 1024 * 1024;

/** Khách ký trên giấy rồi gửi bản scan — có hiệu lực sau khi cửa hàng kiểm tra và xác nhận */
export default function SignedCopySection({
  token,
  contract,
  authHeaders,
  onUploaded,
}: {
  token: string;
  contract: PublicContract;
  authHeaders: Record<string, string> | undefined;
  onUploaded: (c: PublicContract) => void;
}) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const sent = contract.customerSignedCopy;
  const pending = sent?.reviewStatus === 'PENDING';

  const upload = async (file: File) => {
    if (file.size > MAX_FILE_SIZE) {
      toast.error('File vượt quá 20MB');
      return;
    }
    setUploading(true);
    try {
      const form = new FormData();
      form.append('file', file);
      const res = await contractApi.post(`/contracts/public/${token}/signed-copy`, form, {
        headers: { ...authHeaders, 'Content-Type': 'multipart/form-data' },
        timeout: 120000,
      });
      onUploaded(res.data.data);
      toast.success('Đã gửi hợp đồng đã ký. Cửa hàng sẽ kiểm tra và xác nhận.');
    } catch (err) {
      toast.error(errMsg(err, 'Tải file lên thất bại'));
    } finally {
      setUploading(false);
    }
  };

  return (
    <Paper elevation={0} sx={{ p: { xs: 2, md: 3 }, borderRadius: 4, border: '1px solid', borderColor: 'grey.200' }}>
      <Typography sx={{ fontWeight: 700, mb: 0.5 }}>Tải lên hợp đồng đã ký</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        Dành cho trường hợp ký trên giấy: in hợp đồng, ký tên, scan thành một file PDF đủ các trang rồi tải lên đây.
        Nếu cửa hàng chưa ký, bạn vẫn gửi được bản có chữ ký của mình.
      </Typography>

      {sent && pending && (
        <Alert severity="info" sx={{ borderRadius: 3, mb: 2, wordBreak: 'break-word' }}>
          Đã gửi <b>{sent.originalFileName}</b> lúc {new Date(sent.uploadedAt).toLocaleString('vi-VN')}.
          Đang <b>chờ cửa hàng xác nhận</b>.
        </Alert>
      )}
      {sent?.reviewStatus === 'REJECTED' && (
        <Alert severity="error" sx={{ borderRadius: 3, mb: 2, wordBreak: 'break-word' }}>
          Cửa hàng chưa chấp nhận file <b>{sent.originalFileName}</b>: {sent.rejectReason}. Vui lòng gửi lại.
        </Alert>
      )}

      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5}>
        {contract.unsignedPdfUrl && (
          <Button
            variant="outlined"
            startIcon={<DownloadOutlinedIcon />}
            onClick={() =>
              downloadBlob(
                `/contracts/public/${token}/document/view`,
                `hop-dong-${contract.contractNo.replace(/\//g, '-')}.pdf`,
                authHeaders,
              ).catch((err) => toast.error(errMsg(err, 'Tải file thất bại')))}
            sx={{ textTransform: 'none', borderRadius: 3 }}
          >
            Tải hợp đồng để in
          </Button>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="application/pdf"
          hidden
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = '';
            if (file) upload(file);
          }}
        />
        <Button
          variant={pending ? 'outlined' : 'contained'}
          startIcon={<UploadFileOutlinedIcon />}
          onClick={() => inputRef.current?.click()}
          disabled={uploading}
          sx={{ textTransform: 'none', borderRadius: 3, fontWeight: 600 }}
        >
          {uploading ? 'Đang tải lên...' : pending ? 'Gửi file khác' : 'Tải lên hợp đồng đã ký'}
        </Button>
      </Stack>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        File PDF, tối đa 20MB.
      </Typography>
    </Paper>
  );
}
