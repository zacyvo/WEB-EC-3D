export const STORE = {
  name: 'Luxe Glow',
  tagline: 'In 3D Theo Ý Tưởng Của Bạn',
  /** Địa chỉ trụ sở theo Giấy chứng nhận đăng ký hộ kinh doanh (trùng địa chỉ trên hoá đơn điện tử). */
  address: '315/3 Vườn Lài, Phường Phú Thọ Hòa, TP. Hồ Chí Minh',
  phone: '0909064680',
  email: 'support@luxe-glow.vn',
  website: 'https://www.luxe-glow.vn/',
  taxId: '079197022908',
  zalo: 'https://zalo.me/0909064680',
  /** Zalo Official Account (trang OA chính thức của shop). */
  zaloOa: 'https://zalo.me/3847812349808249397',
  facebook: 'https://www.facebook.com/share/1HraFSNqjd/?mibextid=wwXIfr',
  instagram: '',
  shopee: 'https://vn.shp.ee/MoBMsiLT',
  tiktok: 'https://www.tiktok.com/@luxe.glow672?_r=1&_t=ZS-98LqAAMjZDN',
  threads: 'https://www.threads.com/@luxeglow.vn?igshid=NTc4MTIwNjQ2YQ==',
  googleMapsEmbed: '',
  // ── Chủ sở hữu website (công khai theo pháp luật thương mại điện tử) ──
  // Điền đúng theo Giấy chứng nhận đăng ký kinh doanh. Trường để trống sẽ không hiển thị.
  /** Tên hộ kinh doanh / doanh nghiệp, VD: "Hộ kinh doanh Luxe Glow". */
  legalName: 'Hộ kinh doanh Luxe Glow',
  /** Số Giấy chứng nhận đăng ký hộ kinh doanh. */
  businessRegNo: '079197022908',
  /** Ngày cấp, nơi cấp Giấy chứng nhận đăng ký hộ kinh doanh. */
  businessRegIssued: '15/07/2026, Phòng Kinh tế, Hạ tầng và Đô thị, UBND phường Phú Thọ Hòa, TP. Hồ Chí Minh',
  /** Chủ hộ kinh doanh / người đại diện theo pháp luật. */
  representative: 'Quách Phương Thanh Trúc',
  /** Giờ tiếp nhận hỗ trợ / khiếu nại qua điện thoại (khớp trang Liên hệ). */
  supportHours: 'Thứ 2 – Thứ 6: 8:00 – 22:00; Thứ 7 – Chủ nhật: 9:00 – 21:00',
  /**
   * Link "Đã thông báo Bộ Công Thương" lấy từ online.gov.vn sau khi hồ sơ được duyệt
   * (dạng http://online.gov.vn/Home/WebDetails/<id>). Để trống thì footer không hiện logo.
   */
  moitNotifyUrl: '',
} as const;

/** Ảnh logo "Đã thông báo Bộ Công Thương" do online.gov.vn cung cấp. */
export const MOIT_BADGE_IMAGE = 'https://online.gov.vn/Content/EndUser/LogoCCDVSaleNoti/logoSaleNoti.png';

/** Thông tin chủ sở hữu website hiển thị trên các trang pháp lý — chỉ gồm các trường đã điền. */
export const STORE_OWNER_LINES: { label: string; value: string }[] = [
  { label: 'Tên hộ kinh doanh', value: STORE.legalName || STORE.name },
  { label: 'Chủ hộ kinh doanh', value: STORE.representative },
  { label: 'Địa chỉ trụ sở', value: STORE.address },
  { label: 'Mã số thuế', value: STORE.taxId },
  { label: 'Giấy chứng nhận đăng ký hộ kinh doanh số', value: STORE.businessRegNo },
  { label: 'Ngày cấp, nơi cấp', value: STORE.businessRegIssued },
  { label: 'Điện thoại', value: STORE.phone },
  { label: 'Email', value: STORE.email },
  { label: 'Website', value: STORE.website.replace(/\/+$/, '') },
].filter((l) => l.value);
