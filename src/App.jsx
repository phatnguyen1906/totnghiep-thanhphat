import { useEffect, useRef, useState } from 'react';
import Envelope from './Envelope.jsx';
import Snow from './Snow.jsx';
import { ArrowDown, ArrowUpRight, GraduationCap, MapPin, Phone } from 'lucide-react';

const GRADUATE_NAME = 'Nguyễn Thành Phát';
const DEFAULT_RECIPIENT = 'bạn';
const EVENT_TIME = new Date('2026-12-06T09:00:00+07:00').getTime();

function getCountdown() {
  const remaining = Math.max(0, EVENT_TIME - Date.now());
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining % 86_400_000) / 3_600_000),
    minutes: Math.floor((remaining % 3_600_000) / 60_000),
    seconds: Math.floor((remaining % 60_000) / 1_000),
  };
}

function readRecipient() {
  return new URLSearchParams(window.location.search).get('to')?.trim() || DEFAULT_RECIPIENT;
}

export default function App() {
  const recipient = readRecipient();
  const [countdown, setCountdown] = useState(getCountdown);
  const musicRef = useRef(null);

  async function startMusic() {
    const audio = musicRef.current;
    if (!audio) return false;
    audio.volume = 0.35;
    try {
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  useEffect(() => {
    let disposed = false;
    const gestureEvents = ['pointerdown', 'keydown', 'touchstart'];
    const removeGestureListeners = () => gestureEvents.forEach((event) => window.removeEventListener(event, resumeMusic));
    const resumeMusic = async () => {
      if (await startMusic()) removeGestureListeners();
    };
    void startMusic().then((playing) => {
      if (!playing && !disposed) gestureEvents.forEach((event) => window.addEventListener(event, resumeMusic));
    });
    return () => {
      disposed = true;
      removeGestureListeners();
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const items = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    let previousScrollY = window.scrollY;
    let scrollDirection = 'down';
    const trackScrollDirection = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY !== previousScrollY) scrollDirection = currentScrollY > previousScrollY ? 'down' : 'up';
      previousScrollY = currentScrollY;
    };
    window.addEventListener('scroll', trackScrollDirection, { passive: true });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (scrollDirection === 'up') {
            entry.target.classList.add('reveal-no-motion', 'is-visible');
          } else {
            entry.target.classList.remove('reveal-no-motion', 'is-visible');
            void entry.target.offsetWidth;
            window.requestAnimationFrame(() => entry.target.classList.add('is-visible'));
          }
        } else {
          if (scrollDirection === 'up') entry.target.classList.add('reveal-no-motion');
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -4% 0px' });
    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', trackScrollDirection);
    };
  }, []);

  return (
    <main>
      <Snow />
      <Envelope recipient={recipient} sender="Thành Phát" />
      <audio ref={musicRef} src="/music/graduation-music.mp3" autoPlay loop preload="auto" />
      <section className="welcome-page" id="home">
        <div className="graduation-decor" aria-hidden="true">
          <span className="firework firework-left" />
          <span className="firework firework-right" />
          <span className="firework firework-middle-left" />
          <span className="firework firework-middle-right" />
          <span className="firework firework-low-left" />
          <span className="firework firework-low-right" />
          <span className="confetti confetti-one" />
          <span className="confetti confetti-two" />
          <span className="confetti confetti-three" />
          <GraduationCap className="floating-cap" strokeWidth={1.2} />
          <svg className="floating-diploma" viewBox="0 0 120 100" fill="none">
            <path d="M23 18c18-9 52-11 74-1l-4 59c-21-9-51-7-70 4V18Z" fill="#f9fcff" stroke="#b9d7f4" strokeWidth="2.5" />
            <path d="M23 18c-9 2-15 12-15 31s6 29 15 31c8-2 12-11 12-31S31 20 23 18Z" fill="#eaf4ff" stroke="#b9d7f4" strokeWidth="2.5" />
            <path d="M96 17c8 4 13 15 13 31s-5 25-16 28" fill="#fff" stroke="#b9d7f4" strokeWidth="2.5" />
            <path d="M44 31c13-3 27-3 39 0M43 40c12-2 26-2 38 0" stroke="#9bb7d7" strokeWidth="2" strokeLinecap="round" />
            <path d="M60 20c-10-13-22-10-18-2 2 5 10 7 18 7-8 3-12 10-7 12 7 3 11-6 11-12 7 6 16 7 17 1 1-6-8-9-17-7 6-8 4-16-2-15-7 1-7 10-2 16Z" fill="#4382c4" />
            <path d="M57 29 48 51l12-6 8 9 4-25" fill="#3472b5" />
            <circle cx="61" cy="24" r="5" fill="#74a9df" />
          </svg>
        </div>
        <div className="welcome-content">
          <p className="greeting welcome-enter"><span className="greeting-invite">Thân mời</span><span className="greeting-recipient">{recipient}</span></p>
          <p className="welcome-kicker welcome-enter">TRÂN TRỌNG KÍNH MỜI THAM DỰ</p>
          <h1 className="welcome-title"><span className="title-from-left">Lễ Tốt</span>{' '}<span className="title-from-right">Nghiệp</span></h1>
          <div className="welcome-rule"><span /></div>
          <p className="graduate-name welcome-enter">{GRADUATE_NAME}</p>
          <p className="graduate-program welcome-enter">K22 · CÔNG NGHỆ THÔNG TIN – KỸ THUẬT PHẦN MỀM</p>
          <p className="graduate-school welcome-enter">Trường Đại học Khoa học Tự nhiên · ĐHQG-HCM</p>
        </div>
        <a className="scroll-cue" href="#details" aria-label="Xem thời gian và địa điểm"><span>THỜI GIAN & ĐỊA ĐIỂM</span><ArrowDown size={16} /></a>
      </section>

      <section className="details-page" id="details">
        <article className="details-card">
          <p className="details-heading" data-reveal style={{ '--reveal-delay': '0ms' }}>THƯƠNG MỜI</p>
          <div className="event-time" data-reveal style={{ '--reveal-delay': '100ms' }}><span>09:00 – 11:00</span><i /> <span>CHỦ NHẬT</span></div>
          <div className="date-display" data-reveal style={{ '--reveal-delay': '180ms' }} aria-label="Ngày 6 tháng 12 năm 2026">
            <div className="date-side"><span>THÁNG</span><b>12</b></div>
            <strong className="date-day">06</strong>
            <div className="date-side"><span>NĂM</span><b>2026</b></div>
          </div>
          <div className="place-block" data-reveal style={{ '--reveal-delay': '260ms' }}>
            <span className="place-label">TẠI ĐỊA ĐIỂM</span>
            <h2>ĐẠI HỌC KHOA HỌC TỰ NHIÊN</h2>
            <p>Cơ sở 1 · 227 Nguyễn Văn Cừ, Q.5, TP.HCM</p>
            <p className="place-meet">📍 Điểm hẹn: cột cờ (đi thẳng từ cổng chính)</p>
            <p className="place-honor">Đến chung vui và chụp ảnh cùng mình</p>
            <MapPin className="place-pin" size={23} fill="currentColor" />
          </div>
          <div className="details-actions" data-reveal style={{ '--reveal-delay': '340ms' }}>
            <a className="map-button" href="https://maps.google.com/?q=227+Nguyen+Van+Cu+District+5+Ho+Chi+Minh+City" target="_blank" rel="noreferrer"><MapPin size={16} /> XEM CHỈ ĐƯỜNG <ArrowUpRight size={15} /></a>
            <a className="phone-button" href="tel:0344688919"><Phone size={15} /> 0344 688 919</a>
          </div>
        </article>
        <a className="back-to-top" href="#countdown">ĐẾM NGƯỢC NGÀY VUI ↓</a>
      </section>

      <section className="campus-map-page" id="campus-map">
        <article className="campus-map-card" data-reveal>
          <p className="campus-map-kicker">ĐẠI HỌC KHOA HỌC TỰ NHIÊN · ĐHQG-HCM</p>
          <h2>Sơ đồ trường</h2>
          <div className="map-frame">
            <img src="/images/486236996_1075028167994579_5503779028502409464_n.jpg" alt="Sơ đồ khuôn viên trường Đại học Khoa học Tự nhiên, điểm hẹn ở cột cờ" />
            <div className="map-meet" style={{ left: '60.6%', top: '44.6%' }} aria-hidden="true">
              <span className="map-meet-pulse" />
              <MapPin className="map-meet-pin" size={34} fill="currentColor" strokeWidth={1.5} />
              <span className="map-meet-label">Điểm hẹn · Cột cờ</span>
            </div>
          </div>
          <p className="map-note"><MapPin size={15} /><span>Điểm hẹn: <b>cột cờ</b> giữa sân, đi thẳng từ <b>Cổng chính</b> vào là thấy.</span></p>
        </article>
        <a className="back-to-top" href="#home">QUAY LẠI LỜI MỜI ↑</a>
      </section>
      <section className="countdown-page" id="countdown">
        <div className="countdown-card" data-reveal>
          <p className="countdown-kicker">CLASS OF 2026 · 06.12.2026</p>
          <h2>Cùng đếm ngược<br /><em>đến ngày vui.</em></h2>
          <p className="countdown-subtitle">Hẹn gặp bạn lúc 9:00, Chủ Nhật ngày 6 tháng 12</p>
          <div className="countdown-grid" aria-label="Thời gian còn lại đến lễ tốt nghiệp">
            <div className="countdown-unit"><strong>{String(countdown.days).padStart(2, '0')}</strong><span>NGÀY</span></div>
            <div className="countdown-unit"><strong>{String(countdown.hours).padStart(2, '0')}</strong><span>GIỜ</span></div>
            <div className="countdown-unit"><strong>{String(countdown.minutes).padStart(2, '0')}</strong><span>PHÚT</span></div>
            <div className="countdown-unit"><strong>{String(countdown.seconds).padStart(2, '0')}</strong><span>GIÂY</span></div>
          </div>
          <p className="countdown-signoff">Thân mời {recipient} · {GRADUATE_NAME}</p>
        </div>
        <a className="back-to-top" href="#home">QUAY LẠI LỜI MỜI ↑</a>
      </section>
      <section className="thank-you-page" id="thank-you">
        <div className="graduation-decor thank-you-decor" aria-hidden="true">
          <span className="firework firework-left" />
          <span className="firework firework-right" />
          <span className="firework firework-middle-left" />
          <span className="firework firework-middle-right" />
          <span className="firework firework-low-left" />
          <span className="firework firework-low-right" />
          <span className="confetti confetti-one" />
          <span className="confetti confetti-two" />
          <span className="confetti confetti-three" />
          <GraduationCap className="floating-cap" strokeWidth={1.2} />
        </div>
        <div className="thank-you-card" data-reveal>
          <p className="thank-you-kicker">NGUYỄN THÀNH PHÁT · K22 CNTT – KTPM</p>
          <h2>Thank You</h2>
          <span className="thank-you-flourish" aria-hidden="true">✦</span>
          <p>Cảm ơn bạn đã cùng mình lưu giữ khoảnh khắc đặc biệt này.</p>
          <p className="thank-you-signoff">Hẹn gặp bạn tại lễ tốt nghiệp!</p>
        </div>
        <a className="back-to-top" href="#home">QUAY LẠI LỜI MỜI ↑</a>
      </section>
    </main>
  );
}
