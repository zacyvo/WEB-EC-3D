import type { Metadata } from 'next';
import { STORE } from '@/lib/store-config';
import ComplaintPolicyContent from './ComplaintPolicyContent';

export const metadata: Metadata = {
  title: 'Chính sách giải quyết khiếu nại',
  description: `Chính sách tiếp nhận và giải quyết khiếu nại của ${STORE.name} — kênh tiếp nhận trực tuyến, quy trình và thời hạn xử lý.`,
};

export default function ComplaintPolicyPage() {
  return <ComplaintPolicyContent />;
}
