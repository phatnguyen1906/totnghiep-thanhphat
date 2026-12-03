import { useMemo } from 'react';
import './snow.css';

// Lớp tuyết rơi phủ toàn trang, không chặn thao tác bấm.
export default function Snow({ count = 45 }) {
  const flakes = useMemo(() => Array.from({ length: count }, () => {
    const size = 3 + Math.random() * 6;
    return {
      left: `${Math.random() * 100}%`,
      size: `${size}px`,
      opacity: 0.45 + Math.random() * 0.5,
      duration: `${9 + Math.random() * 10}s`,
      delay: `${-Math.random() * 18}s`,
      drift: `${(Math.random() - 0.5) * 120}px`,
      blur: size < 5 ? '0.6px' : '0px',
    };
  }), [count]);

  return (
    <div className="snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{ left: f.left, width: f.size, height: f.size, opacity: f.opacity, filter: `blur(${f.blur})`,
            animationDuration: `${f.duration}, 3.5s`, animationDelay: `${f.delay}, ${f.delay}`, '--drift': f.drift }}
        />
      ))}
    </div>
  );
}
