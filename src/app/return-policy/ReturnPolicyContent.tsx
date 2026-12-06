'use client';

import Link from 'next/link';
import { Box, Container, Typography, Stack, Divider, alpha } from '@mui/material';
import { STORE } from '@/lib/store-config';
import { RETURN_WINDOW_DAYS } from '@/lib/utils';

const LAST_UPDATED = '06/12/2026';

type ContentItem = { subtitle?: string; body: string };
type Section = {
  id: string;
  title: string;
  content: ContentItem[];
  list?: string[];
  afterList?: ContentItem[];
  contact?: boolean;
};

const SECTIONS: Section[] = [
  {
    id: '1',
    title: '1. Thời hạn đổi trả',
    content: [
      {
        body: `${STORE.name} chấp nhận yêu cầu trả hàng/hoàn tiền trong vòng ${RETURN_WINDOW_DAYS} ngày kể từ ngày đơn hàng được giao thành công (trạng thái "Đã giao"). Sau thời hạn này, nút yêu cầu trả hàng sẽ không còn hiển thị.`,
      },
    ],
  },
  {
    id: '2',
    title: '2. Điều kiện đổi trả',
    content: [
      {
        body: 'Sản phẩm được chấp nhận đổi trả khi đáp ứng đủ các điều kiện sau:',
      },
    ],
    list: [
      'Sản phẩm chưa qua sử dụng, còn nguyên vẹn hiện trạng ban đầu',
      'Còn đầy đủ bao bì, phụ kiện đi kèm (đế đèn, dây nguồn, bóng đèn nếu có)',
      'Kèm hóa đơn hoặc thông tin đơn hàng để đối chiếu',
    ],
  },
  {
    id: '3',
    title: '3. Trường hợp được đổi trả miễn phí',
    content: [
      {
        body: 'Các trường hợp sau được đổi trả hoặc đổi mới hoàn toàn miễn phí, không giới hạn ở lý do đổi ý:',
      },
    ],
    list: [
      'Sản phẩm bị lỗi kỹ thuật từ nhà sản xuất',
      'Giao sai sản phẩm so với đơn hàng đã đặt',
      'Sản phẩm bị hư hỏng, vỡ trong quá trình vận chuyển',
    ],
  },
  {
    id: '4',
    title: '4. Trường hợp không áp dụng đổi trả',
    content: [
      {
        body: 'Sản phẩm thiết kế theo yêu cầu (custom order — khắc tên, hình ảnh, logo cá nhân) không được đổi trả vì lý do đổi ý, trừ khi có lỗi sản xuất. Sản phẩm đã qua sử dụng hoặc bị tác động vật lý (rơi vỡ, trầy xước do người dùng) sau khi nhận hàng cũng không được chấp nhận đổi trả.',
      },
    ],
  },
  {
    id: '5',
    title: '5. Quy trình đổi trả',
    content: [
      {
        body: 'Yêu cầu trả hàng được gửi trực tuyến ngay trên website, tại mục "Đơn hàng của tôi":',
      },
    ],
    list: [
      'Bước 1 — Gửi yêu cầu: mở đơn hàng đã giao, bấm "Yêu cầu trả hàng/hoàn tiền". Chọn sản phẩm và số lượng muốn trả, chọn lý do, mô tả tình trạng, đính kèm 1–5 ảnh và nhập tài khoản ngân hàng nhận tiền hoàn (bắt buộc với đơn đã thanh toán).',
      'Bước 2 — Shop duyệt: chúng tôi xem xét trong 1–2 ngày làm việc. Nếu chấp nhận, trang đơn hàng hiển thị địa chỉ và hướng dẫn gửi trả; nếu từ chối, bạn sẽ thấy lý do cụ thể.',
      'Bước 3 — Gửi trả hàng: đóng gói sản phẩm kèm đầy đủ phụ kiện, bao bì, ghi mã đơn trên kiện hàng, gửi qua đơn vị vận chuyển bất kỳ rồi nhập mã vận đơn vào trang đơn hàng.',
      'Bước 4 — Shop nhận và kiểm tra hàng: khi hàng về, chúng tôi xác nhận đã nhận và kiểm tra tình trạng sản phẩm so với điều kiện đổi trả.',
      'Bước 5 — Hoàn tiền: nếu hàng đạt, chúng tôi chốt số tiền hoàn và chuyển khoản trong 3–5 ngày làm việc; trạng thái chuyển sang "Trả hàng thành công". Nếu hàng không đạt, yêu cầu bị từ chối kèm lý do và sản phẩm được gửi lại cho bạn.',
      'Bạn có thể theo dõi từng bước tại tab "Trả hàng/Hoàn tiền" và hủy yêu cầu khi chưa gửi hàng đi. Mỗi đơn hàng chỉ được gửi một yêu cầu trả hàng — sau khi hủy sẽ không gửi lại được.',
      'Đơn đặt không đăng nhập (theo dõi bằng link và mã bảo mật): vui lòng gửi yêu cầu trả hàng qua email, Zalo hoặc hotline tại Mục 9, kèm mã đơn, số điện thoại đặt hàng và hình ảnh — chúng tôi tiếp nhận và xử lý theo các bước trên.',
      `Đơn hàng mua qua sàn thương mại điện tử (Shopee...) vui lòng yêu cầu trả hàng trên ứng dụng của sàn đó.`,
    ],
    afterList: [
      {
        subtitle: 'Đổi sang sản phẩm mới',
        body: 'Nếu bạn muốn đổi sản phẩm mới (cùng mẫu hoặc mẫu khác) thay vì nhận hoàn tiền, vui lòng liên hệ chúng tôi qua các kênh tại Mục 9. Thời hạn, điều kiện và chi phí áp dụng như trả hàng; nếu sản phẩm mới có giá khác, hai bên thanh toán phần chênh lệch.',
      },
    ],
  },
  {
    id: '6',
    title: '6. Chi phí đổi trả — ai chịu?',
    content: [],
    list: [
      'Lỗi từ phía chúng tôi (lỗi sản xuất, giao sai, giao thiếu, hư hỏng trong quá trình vận chuyển): chúng tôi chịu toàn bộ chi phí — phí gửi trả được hoàn lại cho bạn cùng tiền hàng, phí gửi sản phẩm thay thế (nếu đổi) do chúng tôi trả.',
      'Đổi ý (sản phẩm còn nguyên vẹn, không phải hàng thiết kế theo yêu cầu): bạn chịu phí gửi trả hàng; phí giao hàng ban đầu không được hoàn; nếu đổi sang sản phẩm khác, bạn chịu phí giao sản phẩm mới.',
      'Hàng trả về không đạt điều kiện đổi trả: yêu cầu bị từ chối kèm lý do; sản phẩm được gửi lại cho bạn và bạn chịu phí gửi lại.',
      'Bảo hành (Mục 7): sửa chữa hoặc thay thế linh kiện miễn phí; bạn chịu phí gửi sản phẩm đến chúng tôi, chúng tôi chịu phí gửi trả lại cho bạn.',
    ],
  },
  {
    id: '7',
    title: '7. Bảo hành sản phẩm',
    content: [
      {
        body: 'Bộ đế đèn LED và dây nguồn đi kèm được bảo hành 12 tháng kể từ ngày giao hàng thành công, đối với lỗi kỹ thuật từ nhà sản xuất (không sáng, chập chờn do linh kiện). Bảo hành không áp dụng cho hư hỏng do sử dụng sai điện áp, ngấm nước hoặc tác động vật lý từ người dùng.',
      },
      {
        subtitle: 'Cách yêu cầu bảo hành',
        body: 'Liên hệ chúng tôi qua email, Zalo hoặc hotline (Mục 9) kèm mã đơn hàng, mô tả và video/hình ảnh lỗi. Chúng tôi kiểm tra và hướng dẫn gửi sản phẩm (hoặc gửi linh kiện thay thế nếu bạn tự lắp được). Sản phẩm được sửa chữa hoặc thay thế trong vòng 7 ngày làm việc kể từ khi chúng tôi nhận được và gửi trả lại cho bạn.',
      },
    ],
  },
  {
    id: '8',
    title: '8. Hoàn tiền',
    content: [
      {
        body: 'Tiền chỉ được hoàn khi đơn hàng đã thanh toán, sau khi chúng tôi nhận và kiểm tra sản phẩm trả về đạt điều kiện, trong vòng 3–5 ngày làm việc, qua chuyển khoản vào tài khoản bạn cung cấp khi gửi yêu cầu (áp dụng cả đơn COD). Số tiền hoàn bằng giá các sản phẩm trả trừ phần giảm giá/mã khuyến mãi đã phân bổ cho chúng, không vượt quá số tiền đã thanh toán; phí giao hàng ban đầu không được hoàn. Với lỗi từ phía shop, phí gửi trả sẽ được hoàn thêm.',
      },
    ],
  },
  {
    id: '9',
    title: '9. Liên hệ',
    content: [
      {
        body: 'Mọi thắc mắc, yêu cầu đổi trả, bảo hành, vui lòng liên hệ (khiếu nại được giải quyết theo Chính sách giải quyết khiếu nại):',
      },
    ],
    contact: true,
  },
];

export default function ReturnPolicyContent() {
  return (
    <Box sx={{ py: { xs: 6, md: 10 } }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ mb: 6 }}>
          <Typography
            variant="overline"
            sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: 2 }}
          >
            Pháp lý
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: 700, mt: 1, mb: 2, fontSize: { xs: '1.8rem', md: '2.4rem' } }}>
            Chính sách bảo hành đổi trả
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Cập nhật lần cuối: {LAST_UPDATED}
          </Typography>
          <Divider sx={{ mt: 3 }} />
        </Box>

        {/* Intro */}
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
            {STORE.name} mong muốn bạn hoàn toàn hài lòng với sản phẩm. Trang này giải thích chi tiết
            điều kiện, quy trình đổi trả và chính sách bảo hành cho các sản phẩm đèn in 3D handcraft.
          </Typography>
        </Box>

        {/* Sections */}
        <Stack spacing={5}>
          {SECTIONS.map((section) => (
            <Box key={section.id}>
              <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
                {section.title}
              </Typography>
              <Stack spacing={1.5}>
                {section.content.map((item, idx) => (
                  <Box key={idx}>
                    {'subtitle' in item && item.subtitle && (
                      <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {item.subtitle}
                      </Typography>
                    )}
                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                      {item.body}
                    </Typography>
                  </Box>
                ))}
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
                  <Box key={`after-${idx}`}>
                    {'subtitle' in item && item.subtitle && (
                      <Typography variant="body1" sx={{ fontWeight: 600, mb: 0.5 }}>
                        {item.subtitle}
                      </Typography>
                    )}
                    <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                      {item.body}
                    </Typography>
                  </Box>
                ))}
                {section.contact && (
                  <Box
                    sx={{
                      bgcolor: 'grey.50',
                      border: '1px solid',
                      borderColor: 'divider',
                      borderRadius: 2,
                      p: 2.5,
                      mt: 1,
                    }}
                  >
                    <Stack spacing={0.75}>
                      <Typography variant="body2" color="text.secondary">
                        📧 Email:{' '}
                        <Link href={`mailto:${STORE.email}`} style={{ color: 'inherit', fontWeight: 600 }}>
                          {STORE.email}
                        </Link>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        📞 Điện thoại:{' '}
                        <Link href={`tel:${STORE.phone}`} style={{ color: 'inherit', fontWeight: 600 }}>
                          {STORE.phone}
                        </Link>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        💬 Zalo:{' '}
                        <Link href={STORE.zalo} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', fontWeight: 600 }}>
                          {STORE.phone}
                        </Link>
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        🕘 Giờ hỗ trợ: {STORE.supportHours}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        📍 Địa chỉ trụ sở: {STORE.address}
                      </Typography>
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
          <Link href="/shipping-policy" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="primary" sx={{ fontWeight: 600 }}>
              Chính sách vận chuyển →
            </Typography>
          </Link>
          <Link href="/payment-methods" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="text.secondary">
              Hình thức thanh toán
            </Typography>
          </Link>
          <Link href="/complaint-policy" style={{ color: 'inherit' }}>
            <Typography variant="body2" color="text.secondary">
              Chính sách giải quyết khiếu nại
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
