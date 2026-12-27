import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// A section counts as current once its top passes this line, just under the nav.
const ACTIVE_LINE = 160;
// Furthest the bar travels from rest while scrolling, in pixels.
const MAX_BOB = 3;

// Floating "liquid glass" tab bar: a highlight bubble slides to the current
// section, and the whole bar bobs on a spring while the page scrolls.
function LiquidNav({ items, onSelect }) {
  const barRef = useRef(null);
  const buttons = useRef({});
  const [active, setActive] = useState(null);
  const [bubble, setBubble] = useState(null);

  useEffect(() => {
    const onScroll = () => {
      const atEnd =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const passed = items.filter(({ ref }) => ref.current?.getBoundingClientRect().top <= ACTIVE_LINE);
      setActive((atEnd ? items.at(-1) : passed.at(-1))?.label ?? null);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [items]);

  useLayoutEffect(() => {
    const measure = () => {
      const button = buttons.current[active];
      setBubble(button ? { left: button.offsetLeft, width: button.offsetWidth } : null);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined;
    let last = window.scrollY;
    let offset = 0;
    let speed = 0;
    let frame = 0;

    const step = () => {
      speed = (speed - offset * 0.12) * 0.86;
      offset = Math.max(-MAX_BOB, Math.min(MAX_BOB, offset + speed));
      const settled = Math.abs(offset) < 0.05 && Math.abs(speed) < 0.05;
      const stretch = Math.abs(offset) / MAX_BOB;
      if (barRef.current) {
        barRef.current.style.transform = settled
          ? ''
          : `translateY(${offset}px) scale(${1 + stretch * 0.008}, ${1 - stretch * 0.015})`;
      }
      frame = settled ? 0 : requestAnimationFrame(step);
    };
    const onScroll = () => {
      speed += Math.max(-0.6, Math.min(0.6, (window.scrollY - last) * 0.015));
      last = window.scrollY;
      if (!frame) frame = requestAnimationFrame(step);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-20 flex justify-center px-4">
      <nav ref={barRef} aria-label="Main" className="liquid-glass pointer-events-auto rounded-full p-1.5">
        <div className="relative flex gap-1">
          {bubble && (
            <span
              aria-hidden="true"
              className="liquid-bubble absolute inset-y-0 left-0 rounded-full"
              style={{ width: bubble.width, transform: `translateX(${bubble.left}px)` }}
            />
          )}
          {items.map((item) => (
            <button
              key={item.label}
              type="button"
              ref={(node) => { buttons.current[item.label] = node; }}
              aria-current={active === item.label ? 'location' : undefined}
              onClick={() => onSelect(item)}
              className="relative cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-foreground/80 outline-none transition hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/60 active:scale-[0.98] aria-[current]:text-foreground"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}

export default LiquidNav;
