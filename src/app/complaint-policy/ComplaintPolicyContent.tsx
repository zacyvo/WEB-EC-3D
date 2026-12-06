'use client';

import Link from 'next/link';
import { Box, Container, Typography, Stack, Divider, alpha } from '@mui/material';
import { STORE, STORE_OWNER_LINES } from '@/lib/store-config';
import { RETURN_WINDOW_DAYS } from '@/lib/utils';

const LAST_UPDATED = '06/12/2026';

/** Thời hạn xử lý — sửa ở đây thì kiểm tra lại Điều khoản dịch vụ (Mục 14) cho khớp. */
const ACK_HOURS = 24;
const PROPOSE_DAYS = 3;
const MAX_RESOLVE_DAYS = 10;

type ContentItem = { subtitle?: string; body: string };
type Channel = { label: string; value: string; href?: string; note?: string };
type Step = { title: string; deadline: string; body: string };
type Section = {
  id: string;
  title: string;
  content: ContentItem[];
  list?: string[];
  channels?: Channel[];
  steps?: Step[];
  afterList?: ContentItem[];
  /** Renders the website owner's identification block. */
  owner?: boolean;
};

const CHANNELS: Channel[] = [
  {
    label: 'Trên website (trực tuyến)',
    value: 'Yêu cầu "Trả hàng/Hoàn tiền" tại trang chi tiết đơn hàng',
    href: '/orders',
    note: `Dành cho khiếu nại về sản phẩm lỗi, hư hỏng, giao sai hoặc thiếu hàng trong ${RETURN_WINDOW_DAYS} ngày kể từ khi đơn "Đã giao" (cần đăng nhập tài khoản đã đặt hàng).`,
  },
  {
    label: 'Email',
    value: STORE.email,
    href: `mailto:${STORE.email}`,
    note: 'Kênh tiếp nhận chính thức, áp dụng cho mọi loại khiếu nại.',
  },
  {
    label: 'Zalo',
    value: STORE.phone,
    href: STORE.zalo,
  },
  ...(STORE.zaloOa
    ? [{ label: 'Zalo Official Account', value: `${STORE.name} Official`, href: STORE.zaloOa }]
    : []),
  ...(STORE.facebook
    ? [{ label: 'Facebook', value: `Nhắn tin trang ${STORE.name}`, href: STORE.facebook }]
    : []),
  {
    label: 'Hotline',
    value: STORE.phone,
    href: `tel:${STORE.phone}`,
    note: STORE.supportHours,
  },
  {
    label: 'Gửi thư hoặc đến trực tiếp',
    value: STORE.address,
  },
];

const STEPS: Step[] = [
  {
    title: 'Bước 1 — Tiếp nhận',
    deadline: `Trong vòng ${ACK_HOURS} giờ`,
    body: `Chúng tôi xác nhận đã nhận khiếu nại qua chính kênh bạn đã gửi (với yêu cầu trả hàng trên website, trạng thái hiển thị ngay tại trang đơn hàng). Khiếu nại gửi ngoài giờ làm việc được tính từ đầu giờ làm việc kế tiếp.`,
  },
  {
    title: 'Bước 2 — Xác minh',
    deadline: 'Ngay sau khi tiếp nhận',
    body: 'Chúng tôi đối chiếu thông tin đơn hàng, hình ảnh, video bạn cung cấp và thông tin từ đơn vị vận chuyển, ngân hàng (nếu cần). Nếu thiếu thông tin, chúng tôi liên hệ để bạn bổ sung.',
  },
  {
    title: 'Bước 3 — Đề xuất phương án',
    deadline: `Trong vòng ${PROPOSE_DAYS} ngày làm việc`,
    body: `Kể từ khi nhận đủ thông tin, chúng tôi thông báo kết quả xác minh và phương án giải quyết để bạn xem xét. Nếu từ chối khiếu nại, chúng tôi nêu rõ lý do.`,
  },
  {
    title: 'Bước 4 — Thực hiện',
    deadline: 'Sau khi bạn đồng ý phương án',
    body: 'Chúng tôi thực hiện phương án đã thống nhất: gửi bù, đổi sản phẩm, bảo hành hoặc hoàn tiền. Tiền hoàn được chuyển khoản trong 3–5 ngày làm việc kể từ khi thống nhất phương án; nếu cần gửi trả sản phẩm, kể từ khi chúng tôi nhận và kiểm tra hàng trả về.',
  },
];

const SECTIONS: Section[] = [
  {
    id: '1',
    title: '1. Phạm vi áp dụng',
    content: [
      {
        body: `Chính sách này quy định cách ${STORE.legalName || STORE.name} tiếp nhận và giải quyết phản ánh, khiếu nại của khách hàng liên quan đến sản phẩm, đơn hàng, giao hàng, thanh toán, hoàn tiền, hóa đơn, việc xử lý dữ liệu cá nhân và thái độ phục vụ khi mua hàng trên website ${STORE.website.replace(/^https?:\/\//, '').replace(/\/+$/, '')}.`,
      },
      {
        body: 'Đơn hàng mua qua sàn thương mại điện tử (như Shopee) được giải quyết theo quy trình khiếu nại của sàn đó; chúng tôi vẫn hỗ trợ bạn khi bạn liên hệ qua các kênh dưới đây.',
      },
    ],
  },
  {
    id: '2',
    title: '2. Kênh tiếp nhận khiếu nại',
    content: [
      {
        body: 'Bạn có thể gửi khiếu nại qua bất kỳ kênh nào sau đây. Các kênh trực tuyến tiếp nhận 24/7; khiếu nại được xử lý trong giờ làm việc.',
      },
    ],
    channels: CHANNELS,
    afterList: [
      {
        body: 'Với đơn đặt không đăng nhập (theo dõi bằng link và mã bảo mật), vui lòng gửi khiếu nại qua email, Zalo hoặc hotline, kèm mã đơn và số điện thoại đặt hàng.',
      },
    ],
  },
  {
    id: '3',
    title: '3. Thông tin cần cung cấp',
    content: [
      {
        body: 'Để được xử lý nhanh, vui lòng cung cấp:',
      },
    ],
    list: [
      'Họ tên và số điện thoại đặt hàng',
      'Mã đơn hàng (nếu khiếu nại liên quan đến đơn hàng)',
      'Nội dung khiếu nại và yêu cầu cụ thể của bạn (đổi sản phẩm, hoàn tiền, bảo hành…)',
      'Hình ảnh, video sản phẩm, kiện hàng hoặc chứng từ liên quan (nếu có) — với hàng hư hỏng, nên có video mở hộp',
    ],
  },
  {
    id: '4',
    title: '4. Quy trình và thời hạn giải quyết',
    content: [],
    steps: STEPS,
    afterList: [
      {
        subtitle: 'Thời hạn tối đa',
        body: `Toàn bộ khiếu nại được giải quyết xong không quá ${MAX_RESOLVE_DAYS} ngày làm việc kể từ khi chúng tôi nhận đủ thông tin, không tính thời gian bạn gửi trả sản phẩm qua đơn vị vận chuyển và thời gian chờ bạn bổ sung thông tin. Trường hợp cần xác minh với bên thứ ba (đơn vị vận chuyển, ngân hàng), chúng tôi thông báo cho bạn lý do và tiến độ xử lý.`,
      },
      {
        subtitle: 'Phương án giải quyết',
        body: 'Tùy trường hợp: gửi bù sản phẩm còn thiếu, đổi sản phẩm mới, bảo hành, hoặc hoàn tiền một phần/toàn bộ. Điều kiện đổi trả, bảo hành và chi phí vận chuyển khi gửi trả áp dụng theo Chính sách bảo hành đổi trả. Khi lỗi thuộc về chúng tôi (sản phẩm lỗi, giao sai, hư hỏng khi vận chuyển), chúng tôi chịu chi phí vận chuyển gửi trả và gửi lại sản phẩm.',
      },
    ],
  },
  {
    id: '5',
    title: '5. Khi bạn không đồng ý với kết quả giải quyết',
    content: [
      {
        body: 'Chúng tôi ưu tiên thương lượng để bảo đảm quyền lợi của bạn. Nếu hai bên không thống nhất được, bạn có quyền lựa chọn một trong các phương thức sau theo Luật Bảo vệ quyền lợi người tiêu dùng:',
      },
    ],
    list: [
      'Hòa giải thông qua tổ chức hòa giải',
      'Gửi yêu cầu tới cơ quan quản lý nhà nước về bảo vệ quyền lợi người tiêu dùng (Sở Công Thương nơi bạn cư trú hoặc Sở Công Thương TP. Hồ Chí Minh) hoặc tổ chức xã hội tham gia bảo vệ quyền lợi người tiêu dùng',
      'Trọng tài, nếu hai bên có thỏa thuận trọng tài',
      'Khởi kiện tại Tòa án có thẩm quyền theo quy định của pháp luật',
    ],
  },
  {
    id: '6',
    title: '6. Cam kết của chúng tôi',
    content: [],
    list: [
      'Không thu bất kỳ khoản phí nào cho việc tiếp nhận và giải quyết khiếu nại',
      'Phản hồi đúng thời hạn nêu tại Mục 4 và thông báo kết quả qua kênh bạn đã liên hệ',
      'Bảo mật thông tin khiếu nại, chỉ sử dụng để giải quyết khiếu nại theo Chính sách bảo mật',
      'Lưu hồ sơ khiếu nại cùng hồ sơ đơn hàng để đối chiếu khi cần',
      'Không gây khó khăn, cản trở việc bạn khiếu nại hoặc lựa chọn phương thức giải quyết tranh chấp',
    ],
  },
  {
    id: '7',
    title: '7. Thông tin đơn vị giải quyết khiếu nại',
    content: [],
    owner: true,
  },
];

function SectionText({ item }: { item: ContentItem }) {
  return (
    <Box>
      {item.subtitle && (
        <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
          {item.subtitle}
        </Typography>
      )}
      <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
        {item.body}
      </Typography>
    </Box>
  );
}

export default function ComplaintPolicyContent() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 2 }}>
            Pháp lý
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
            Chính sách giải quyết khiếu nại
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Cập nhật lần cuối: {LAST_UPDATED}
          </Typography>
          <Divider sx={{ mt: 3 }} />
        </Box>

        {/* Summary */}
        <Box
          sx={{
            bgcolor: (t) => alpha(t.palette.primary.main, 0.05),
            border: '1px solid',
            borderColor: (t) => alpha(t.palette.primary.main, 0.15),
            borderRadius: 3,
            p: 3,
            mb: 5,
          }}
        >
          <Typography variant="body1" sx={{ lineHeight: 1.8, color: 'text.secondary' }}>
            Gửi khiếu nại trực tuyến qua email <strong>{STORE.email}</strong>, Zalo <strong>{STORE.phone}</strong>{' '}
            hoặc ngay tại trang đơn hàng. Chúng tôi xác nhận tiếp nhận trong vòng <strong>{ACK_HOURS} giờ</strong>,
            đề xuất phương án trong <strong>{PROPOSE_DAYS} ngày làm việc</strong> và giải quyết xong không quá{' '}
            <strong>{MAX_RESOLVE_DAYS} ngày làm việc</strong> kể từ khi nhận đủ thông tin.
          </Typography>
        </Box>

        {/* Sections */}
        <Stack spacing={5}>
          {SECTIONS.map((section) => (
            <Box key={section.id} id={`muc-${section.id}`}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                {section.title}
              </Typography>
              <Stack spacing={1.5}>
                {section.content.map((item, idx) => (
                  <SectionText key={idx} item={item} />
                ))}

                {section.channels && (
                  <Box sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 2, overflow: 'hidden' }}>
                    {section.channels.map((ch, idx) => (
                      <Box
                        key={ch.label}
                        sx={{
                          display: 'flex',
                          flexDirection: { xs: 'column', sm: 'row' },
                          gap: { xs: 0.25, sm: 2 },
                          px: 2.5,
                          py: 1.5,
                          borderTop: idx ? '1px solid' : 'none',
                          borderColor: 'divider',
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 600, width: { sm: 210 }, flexShrink: 0 }}>
                          {ch.label}
                        </Typography>
                        <Box sx={{ minWidth: 0 }}>
                          <Typography variant="body2" color="text.secondary" sx={{ wordBreak: 'break-word' }}>
                            {ch.href ? (
                              <Link
                                href={ch.href}
                                target={ch.href.startsWith('http') ? '_blank' : undefined}
                                rel={ch.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                style={{ color: 'inherit', fontWeight: 600 }}
                              >
                                {ch.value}
                              </Link>
                            ) : (
                              <strong>{ch.value}</strong>
                            )}
                          </Typography>
                          {ch.note && (
                            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.25, lineHeight: 1.6 }}>
                              {ch.note}
                            </Typography>
                          )}
                        </Box>
                      </Box>
                    ))}
                  </Box>
                )}

                {section.steps && (
                  <Stack spacing={1.5}>
                    {section.steps.map((step) => (
                      <Box key={step.title} sx={{ bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2.5 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2, flexWrap: 'wrap', mb: 0.5 }}>
                          <Typography variant="body1" sx={{ fontWeight: 700 }}>
                            {step.title}
                          </Typography>
                          <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
                            {step.deadline}
                          </Typography>
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.7 }}>
                          {step.body}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                )}

                {section.list && (
                  <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
                    {section.list.map((item) => (
                      <Box component="li" key={item} sx={{ mb: 0.75 }}>
                        <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                          {item}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                )}

                {section.afterList?.map((item, idx) => (
                  <SectionText key={`after-${idx}`} item={item} />
                ))}

                {section.owner && (
                  <Box sx={{ bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider', borderRadius: 2, p: 2.5 }}>
                    <Stack spacing={0.75}>
                      {STORE_OWNER_LINES.map((line) => (
                        <Typography key={line.label} variant="body2" color="text.secondary">
                          {line.label}: <strong>{line.value}</strong>
                        </Typography>
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Box>
          ))}
        </Stack>

        {/* Footer nav */}
        <Divider sx={{ my: 6 }} />
        <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
          <Link href="/return-policy" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
              Chính sách bảo hành đổi trả →
            </Typography>
          </Link>
          <Link href="/terms-of-service" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="text.secondary">
              Điều khoản dịch vụ
            </Typography>
          </Link>
          <Link href="/privacy-policy" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="text.secondary">
              Chính sách bảo mật
            </Typography>
          </Link>
          <Link href="/contact" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="text.secondary">
              Liên hệ chúng tôi
            </Typography>
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
