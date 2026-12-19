import { Great_Vibes, Oooh_Baby, Whisper, WindSong } from 'next/font/google';

/**
 * Font chữ viết tay cho cách ký "Nhập tên" — chỉ chọn font có đủ dấu tiếng Việt.
 * `preload: false`: chỉ tải khi khách thực sự mở phần nhập tên.
 */
const windSong = WindSong({ weight: '500', preload: false, display: 'swap', adjustFontFallback: false });
const whisper = Whisper({ weight: '400', preload: false, display: 'swap', adjustFontFallback: false });
const ooohBaby = Oooh_Baby({ weight: '400', preload: false, display: 'swap', adjustFontFallback: false });
const greatVibes = Great_Vibes({ weight: '400', preload: false, display: 'swap', adjustFontFallback: false });

export interface SignatureFont {
  id: string;
  label: string;
  family: string;
  weight: number;
}

export const SIGNATURE_FONTS: SignatureFont[] = [
  { id: 'windsong', label: 'Phóng khoáng', family: windSong.style.fontFamily, weight: 500 },
  { id: 'whisper', label: 'Mềm mại', family: whisper.style.fontFamily, weight: 400 },
  { id: 'oooh-baby', label: 'Tự nhiên', family: ooohBaby.style.fontFamily, weight: 400 },
  { id: 'great-vibes', label: 'Trang trọng', family: greatVibes.style.fontFamily, weight: 400 },
];
