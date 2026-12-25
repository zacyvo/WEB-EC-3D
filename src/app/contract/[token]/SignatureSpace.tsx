import type { PartyASignature, PartyBSignature } from './ContractDocument';

/**
 * Khoảng ký tên dưới "ĐẠI DIỆN BÊN A/B" trên văn bản hợp đồng. Chưa ký → để trống; ký đơn giản →
 * ảnh chữ ký; ký số → tên chứng thư + thời điểm. Chiều cao cố định để văn bản không xô lệch khi ký.
 */
export default function SignatureSpace({
  signature,
  height,
}: {
  signature?: PartyASignature & Pick<PartyBSignature, 'signMethod'>;
  height: number;
}) {
  const verified = signature?.status === 'VERIFIED' ? signature : undefined;
  const simple = verified?.simpleSignature;
  const onPaper = verified?.mode === 'PAPER' || verified?.signMethod === 'PAPER_COPY';
  const signedAt = verified?.signingTime ?? verified?.verifiedAt;

  return (
    <div style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {simple ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={simple.canvasImageUrl}
          alt={`Chữ ký của ${simple.confirmedName}`}
          style={{ maxHeight: height - 8, maxWidth: 220, objectFit: 'contain' }}
        />
      ) : verified && (
        <div style={{ border: '1px solid #b91c1c', color: '#b91c1c', padding: '4px 8px', fontSize: 11, lineHeight: 1.4, maxWidth: 220 }}>
          {onPaper ? 'Đã ký trên bản giấy' : 'Đã ký số'}{verified.signerCertCN && <> bởi <b>{verified.signerCertCN}</b></>}
          {signedAt && <><br />{new Date(signedAt).toLocaleString('vi-VN')}</>}
        </div>
      )}
    </div>
  );
}
