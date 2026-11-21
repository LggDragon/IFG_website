// Complete list of Vietnamese characters
const lowerVn = [
  // a
  'a', 'à', 'á', 'ả', 'ã', 'ạ',
  'ă', 'ằ', 'ắ', 'ẳ', 'ẵ', 'ặ',
  'â', 'ầ', 'ấ', 'ẩ', 'ẫ', 'ậ',
  // e
  'e', 'è', 'é', 'ẻ', 'ẽ', 'ẹ',
  'ê', 'ề', 'ế', 'ể', 'ễ', 'ệ',
  // i
  'i', 'ì', 'í', 'ỉ', 'ĩ', 'ị',
  // o
  'o', 'ò', 'ó', 'ỏ', 'õ', 'ọ',
  'ô', 'ồ', 'ố', 'ổ', 'ỗ', 'ộ',
  'ơ', 'ờ', 'ớ', 'ở', 'ỡ', 'ợ',
  // u
  'u', 'ù', 'ú', 'ủ', 'ũ', 'ụ',
  'ư', 'ừ', 'ứ', 'ử', 'ữ', 'ự',
  // y
  'y', 'ỳ', 'ý', 'ỷ', 'ỹ', 'ỵ',
  // d
  'đ'
];

const upperVn = lowerVn.map(c => {
  if (c === 'đ') return 'Đ';
  return c.toUpperCase();
});

export const ALL_VIETNAMESE_CHARS = [...new Set([...lowerVn, ...upperVn])];
console.log('Total Vietnamese chars to support:', ALL_VIETNAMESE_CHARS.length);
