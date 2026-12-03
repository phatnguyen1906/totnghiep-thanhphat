import { useEffect, useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { getMessage } from './messages.js';
import './envelope.css';

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// phase: flying → opening → letter → leaving → done
export default function Envelope({ recipient, sender }) {
  const [phase, setPhase] = useState('flying');
  const message = getMessage(recipient);

  useEffect(() => {
    document.documentElement.style.overflow = phase === 'done' ? '' : 'hidden';
    return () => { document.documentElement.style.overflow = ''; };
  }, [phase]);

  function open() {
    if (phase !== 'flying') return;
    setPhase('opening');
    window.setTimeout(() => setPhase('letter'), 1250);
  }

  function enter() {
    setPhase('leaving');
    window.setTimeout(() => setPhase('done'), 700);
  }

  if (phase === 'done') return null;

  return (
    <div className={`intro intro-${phase}${phase !== 'flying' ? ' is-open' : ''}`} role="dialog" aria-label="Thư mời">
      <div className="intro-stars" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => <span key={i} style={{ '--i': i, left: `${(i * 53 + 7) % 100}%`, top: `${(i * 37 + 11) % 100}%` }} />)}
      </div>

      <div className="intro-stage">
        <p className="intro-to">Gửi {recipient}</p>
        <button type="button" className="env-fly" onClick={open} aria-label="Mở thư">
          <div className="env-float">
            <div className="env">
              <div className="env-back" />
              <div className="env-paper"><span>Lời mời</span><b>Lễ Tốt Nghiệp</b></div>
              <div className="env-pocket" />
              <div className="env-flap" />
              <div className="env-seal"><GraduationCap size={22} strokeWidth={1.8} /></div>
            </div>
          </div>
        </button>
        <p className="intro-hint">Chạm vào lá thư để mở ✉</p>
      </div>

      {(phase === 'letter' || phase === 'leaving') && (
        <article className="letter">
          <p className="letter-greet">Gửi {capitalize(recipient)},</p>
          <p className="letter-body">{message}</p>
          <p className="letter-sign">— {sender}</p>
          <button type="button" className="letter-button" onClick={enter}>Mở thiệp mời →</button>
        </article>
      )}
    </div>
  );
}
