// Lời nhắn trong lá thư mở đầu.
// {name} = tên trong link ?to=...; {you}/{me} = cách xưng hô, tự đổi theo tên:
//   "anh ..."/"chị ..." → you = anh/chị, me = em
//   "em ..."            → you = em,      me = anh
//   còn lại             → you = bạn,     me = mình
const TEMPLATE = `Hi {name}! Chặng đường đại học của {me} tại ĐH Khoa học Tự nhiên sắp khép lại bằng một cột mốc thật đáng nhớ — lễ tốt nghiệp!

{Me} rất vui và trân trọng nếu có sự hiện diện của {you} trong ngày đặc biệt này để cùng chụp ảnh, trò chuyện và lưu giữ khoảnh khắc đáng nhớ.`;

// Muốn viết riêng cho ai thì thêm vào đây: 'Tên trong link': 'Lời nhắn riêng'
const OVERRIDES = {
  'Chun': `Hi Chun - một đứa bạn rấc ít khi đọc tin nhắn - z mà vẫn chơi thân mới tài =))
Không đi mình cạo đầu hihi`,
  'Ngân Hana': `Hi Ngân, một đứa bạn khùng khùng điên điên, xàm xàm nữa chứ, vậy mà cũng ráng chơi chứ hong có quen.
Đang ở quê hong biết đi được không, nhưng nếu được thì sắp xếp tới nhaa`,
  'Tốt Heo': `Hi Tầm và Duyên, hi, z thôi á
Chứ nói nữa t mắc ẻ á
Bữa đó đi sớm nheeee hihi
Sự hiện diện của pạn rấc là important á hihi
Trưa đi en hihi`,
  'Phát L': `Hi thang lon, cảm ơn vì đã đi tốt nghiệp nha
Z đó, thử ko đi t xé nát quần hihi huhu
Nhớ 2 đứa bây đi sớm á, nhiệm vụ rấc quan trọng
Trưa đi en en hihi`,
  'Gia đình cô Ngân chú Giao': `Gửi gia đình cô chú,
Chặng đường đại học của con tại ĐH Khoa học Tự nhiên sắp khép lại bằng một cột mốc thật đáng nhớ — lễ tốt nghiệp!
Con hy vọng sẽ được đón cô chú và Nghi đến chung vui, lưu lại vài bức ảnh kỷ niệm cùng con trong ngày ý nghĩa này.`,
};

const key = (s) => s.normalize('NFC').trim().toLowerCase();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// Xưng hô riêng cho tên không có "anh/chị/em" ở đầu: 'Tên': { you: 'gọi người nhận', me: 'tự xưng' }
const PRONOUN_OVERRIDES = {
  'Khải': { you: 'em', me: 'anh' },
  'Gia đình cô Ngân chú Giao': { you: 'cô chú', me: 'con' },
};

// Tên hiện sau "Thân mời" trên thiệp, nếu khác với tên trong link: 'Tên trong link': 'Tên trên thiệp'
const INVITE_NAMES = {
  'Khải': 'em Khải',
};

// Người lớn (xưng "con") nhận chữ "Kính mời" thay cho "Thân mời"
export function inviteWord(name) {
  return pronouns(name).me === 'con' ? 'Kính mời' : 'Thân mời';
}

export function inviteName(name) {
  return Object.entries(INVITE_NAMES).find(([n]) => key(n) === key(name))?.[1] ?? name;
}

export function pronouns(name) {
  const custom = Object.entries(PRONOUN_OVERRIDES).find(([n]) => key(n) === key(name));
  if (custom) return custom[1];
  const first = key(name).split(/\s+/)[0];
  if (first === 'anh' || first === 'chị') return { you: first, me: 'em' };
  if (first === 'em') return { you: 'em', me: 'anh' };
  return { you: 'bạn', me: 'mình' };
}

// Tên gọi trong lá thư ("Hi ..."), nếu khác tên trong link: 'Tên trong link': 'Tên trong thư'
const LETTER_NAMES = {
  'Quỳnh Thư': 'Thư',
};

export function getMessage(recipient) {
  const override = Object.entries(OVERRIDES).find(([n]) => key(n) === key(recipient));
  if (override) return override[1];
  const { you, me } = pronouns(recipient);
  return TEMPLATE
    .replaceAll('{name}', cap(Object.entries(LETTER_NAMES).find(([n]) => key(n) === key(recipient))?.[1] ?? recipient))
    .replaceAll('{Me}', cap(me))
    .replaceAll('{me}', me)
    .replaceAll('{you}', you);
}
