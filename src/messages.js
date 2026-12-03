// Lời nhắn riêng cho từng khách. Key là đúng tên trong link ?to=... (không phân biệt hoa/thường).
// Thêm khách mới: thêm một dòng 'Tên': 'Lời nhắn', rồi gửi link ?to=Tên.
const PLACE = 'ĐH KHTN (227 Nguyễn Văn Cừ, Q.5)';

export const MESSAGES = {
  'Linca': `Linca ơi! Chủ Nhật 06/12 này mình tốt nghiệp rồi nè 🎓 Bạn ghé chung vui và chụp với mình vài tấm nha, thiếu Linca là buổi đó kém vui hẳn đó! 9:00 sáng ở ${PLACE} nha.`,
  'Chun': `Chun ơi, cuối cùng mình cũng ra trường rồi 😆 Sáng Chủ Nhật 06/12, 9:00 tại ${PLACE}, qua chụp hình với mình nha. Mình để dành một chỗ trong album cho Chun đó!`,
  'Cloud Lee': `Hi Cloud Lee! Mình gửi bạn thiệp mời lễ tốt nghiệp nè 🎓 Chủ Nhật 06/12, từ 9:00 đến 11:00 sáng ở ĐH KHTN cơ sở 1. Bạn ghé được thì mình vui lắm luôn!`,
  'Duy Chính': `Chính ơi, Chủ Nhật này (06/12) mình tốt nghiệp. Bạn tranh thủ ghé ĐH KHTN lúc 9:00 sáng chung vui và chụp ảnh với mình nha. Có bạn tới là đủ vui rồi 😄`,
  'Khánh Trang': `Khánh Trang ơi! Mình sắp tốt nghiệp rồi, muốn mời bạn tới chung vui một chút 🌸 Sáng Chủ Nhật 06/12, 9:00 tại ${PLACE}. Bạn sắp xếp ghé được thì mình cảm ơn nhiều nha!`,
  'Văn Quý': `Quý ơi, mình ra trường rồi nè 🎓 Chủ Nhật 06/12 lúc 9:00 sáng ghé ĐH KHTN chụp với mình vài tấm làm kỷ niệm nha. Hẹn gặp Quý ở đó!`,
  'Minh Thiên': `Minh Thiên ơi, mình gửi bạn thiệp tốt nghiệp nè ✨ Sáng Chủ Nhật 06/12, 9:00 đến 11:00 tại ĐH KHTN cơ sở 1. Bạn ghé được thì tốt quá, không thì nhắn mình một câu chúc mừng cũng vui rồi 😄`,
  'Ngân Hana': `Ngân Hana ơi! Chủ Nhật 06/12 này mình tốt nghiệp nè 🎓 Ghé ĐH KHTN lúc 9:00 sáng chung vui với mình nha, có Hana thì ảnh mới xinh!`,
  'Tốt Heo': `Tốt Heo ơi, tao ra trường rồi nè 🐷🎓 Sáng Chủ Nhật 06/12, 9:00 có mặt ở KHTN 227 Nguyễn Văn Cừ chụp hình với tao nha. Vắng mặt là nghỉ chơi đó!`,
  'Phát Điên': `Phát Điên ơi, Phát này tốt nghiệp rồi 😆 Chủ Nhật 06/12, 9:00 sáng qua KHTN quẩy với tao một bữa nha. Hai thằng Phát chung khung hình mới đủ bộ!`,
  'Xuân Ha': `Xuân Ha ơi! Mình gửi bạn thiệp tốt nghiệp nè ✨ Chủ Nhật 06/12, 9:00 đến 11:00 sáng tại ĐH KHTN cơ sở 1. Bạn ghé được thì mình vui lắm luôn!`,
  'Tiêu Trâm': `Trâm ơi, mình sắp tốt nghiệp rồi nè 🌸 Sáng Chủ Nhật 06/12, 9:00 ở ${PLACE}. Ghé chụp với mình vài tấm làm kỷ niệm nha!`,
  'Bích Hảo': `Bích Hảo ơi! Chủ Nhật này (06/12) mình tốt nghiệp nè 🎓 Bạn tranh thủ ghé KHTN lúc 9:00 sáng chung vui với mình nha. Hẹn gặp Hảo ở đó!`,
  'Ngọc Lên': `Ngọc Lên ơi, mình ra trường rồi nè 😄 Sáng Chủ Nhật 06/12, 9:00 ghé ĐH KHTN chụp hình với mình nha. Có bạn tới là buổi đó vui hẳn!`,
  'Trung Trường': `Trường ơi, Chủ Nhật 06/12 mình tốt nghiệp. Ông ghé KHTN lúc 9:00 sáng chung vui với mình nha, chụp vài tấm làm kỷ niệm 🎓`,
  'Gia Hân': `Gia Hân ơi! Mình gửi bạn thiệp tốt nghiệp nè 🌷 Chủ Nhật 06/12, 9:00 đến 11:00 sáng tại ĐH KHTN cơ sở 1. Bạn ghé được thì mình cảm ơn nhiều nha!`,
  'Minh Du': `Minh Du ơi! Chủ Nhật 06/12 này mình tốt nghiệp nè 🎓 Ghé ${PLACE} lúc 9:00 sáng chung vui và chụp với mình vài tấm nha!`,
  'Trà My': `Trà My ơi, mình gửi bạn thiệp tốt nghiệp nè 🌸 Sáng Chủ Nhật 06/12, từ 9:00 đến 11:00 tại ĐH KHTN cơ sở 1. Bạn ghé được thì mình vui lắm luôn!`,
  'Ngọc Thạch': `Ngọc Thạch ơi! Chủ Nhật 06/12 này mình tốt nghiệp rồi nè 🎓 Ghé ĐH KHTN lúc 9:00 sáng chung vui với mình nha, chụp vài tấm làm kỷ niệm cho đẹp!`,
  'Chị Tuyến': `Chị Tuyến ơi! Chủ Nhật 06/12 này em tốt nghiệp rồi ạ 🎓 Chị sắp xếp được thì ghé ${PLACE} lúc 9:00 sáng chung vui và chụp với em vài tấm nha chị. Em cảm ơn chị nhiều!`,
  'em Khải': `Khải ơi! Chủ Nhật 06/12 này anh tốt nghiệp nè 🎓 Em rảnh thì ghé ${PLACE} lúc 9:00 sáng chung vui và chụp với anh vài tấm nha. Hẹn gặp em!`,
  'anh Chiến': `Anh Chiến ơi! Chủ Nhật 06/12 này em tốt nghiệp rồi ạ 🎓 Anh sắp xếp được thì ghé ${PLACE} lúc 9:00 sáng chung vui và chụp với em vài tấm nha anh. Em cảm ơn anh nhiều!`,
  'anh Long': `Ông già Long ơi 😆 Chủ Nhật 06/12 này em tốt nghiệp rồi nè 🎓 Anh ghé ĐH KHTN lúc 9:00 sáng chung vui và chụp với em vài tấm nha. Thiếu anh là không trọn vẹn đâu!`,
  'anh Minh': `Anh Minh ơi! Chủ Nhật 06/12 này em tốt nghiệp ạ 🎓 Anh sắp xếp được thì ghé ${PLACE} lúc 9:00 sáng chung vui với em nha anh. Em cảm ơn anh nhiều!`,
  'Minh beo': `Minh beo ơi, tao ra trường rồi nè 🐻🎓 Sáng Chủ Nhật 06/12, 9:00 có mặt ở KHTN chụp hình với tao nha, vắng là giận đó!`,
  'CallMeYuki': `Yuki ơi! Mình gửi bạn thiệp tốt nghiệp nè ✨ Chủ Nhật 06/12, từ 9:00 đến 11:00 sáng tại ĐH KHTN cơ sở 1. Bạn ghé chụp với mình vài tấm nha!`,
  'anh An': `Anh An ơi! Chủ Nhật 06/12 này em tốt nghiệp rồi ạ 🎓 Anh rảnh thì ghé ĐH KHTN lúc 9:00 sáng chung vui với em nha anh. Hẹn gặp anh!`,
  'anh Thuận': `Anh Thuận ơi! Em gửi anh thiệp tốt nghiệp ạ 🎓 Sáng Chủ Nhật 06/12, 9:00 tại ${PLACE}. Anh ghé được thì em vui lắm, em cảm ơn anh!`,
  'eBAO': `eBAO ơi! Chủ Nhật 06/12 này mình tốt nghiệp nè 🎓 Ghé ĐH KHTN lúc 9:00 sáng chung vui và chụp hình với mình nha!`,
  'chị Mai': `Chị Mai ơi! Chủ Nhật 06/12 này em tốt nghiệp rồi ạ 🌸 Chị sắp xếp được thì ghé ĐH KHTN lúc 9:00 sáng chung vui và chụp với em vài tấm nha chị. Em cảm ơn chị nhiều!`,
};

const key = (name) => name.normalize('NFC').trim().toLowerCase();
const LOOKUP = Object.fromEntries(Object.entries(MESSAGES).map(([name, msg]) => [key(name), msg]));

export function getMessage(recipient) {
  return LOOKUP[key(recipient)]
    || `${recipient.charAt(0).toUpperCase() + recipient.slice(1)} ơi! Chủ Nhật 06/12 này mình tốt nghiệp rồi nè 🎓 Ghé ${PLACE} lúc 9:00 sáng chung vui và chụp với mình vài tấm làm kỷ niệm nha!`;
}
