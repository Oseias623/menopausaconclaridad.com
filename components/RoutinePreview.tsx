import React, { useEffect, useRef, useState } from 'react';

/** Real offline premium capture; the device chrome never scrolls. */
export default function RoutinePreview({ animated = true, priority = false }: { animated?: boolean; priority?: boolean }) {

  const [failed, setFailed] = useState(false);
  const [visible, setVisible] = useState(false);
  const viewport = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (!animated) return;
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    if (viewport.current) observer.observe(viewport.current);
    return () => observer.disconnect();
  }, [animated]);
  useEffect(() => {
    if (!animated) return;
    const measure = () => {
      if (viewport.current && image.current) image.current.style.setProperty('--travel', `${Math.min(0, viewport.current.clientHeight - image.current.clientHeight)}px`);
    };
    const observer = new ResizeObserver(measure);
    if (viewport.current) observer.observe(viewport.current);
    if (image.current) observer.observe(image.current);
    measure(); return () => observer.disconnect();
  }, [animated]);
  return <><div className="routine-device device-shell">
    <div className="device-glass">
      <div className="device-viewport" ref={viewport}>
        {failed || !animated ? <img className={failed ? 'routine-static-fallback' : 'routine-static-image'} src="/routine-premium-static.webp" srcSet="/routine-premium-static-240.webp 240w, /routine-premium-static-400.webp 400w, /routine-premium-static.webp 660w" sizes="(min-width: 640px) 215px, calc((100vw - 64px) * 0.495)" width="660" height="1305" loading={priority ? 'eager' : 'lazy'} alt="Vista estática de la rutina de demostración: pasos diarios de autocuidado." /> : <img ref={image} className="routine-scroll-image" onError={() => setFailed(true)} style={{animationPlayState: !visible ? 'paused' : 'running'}} src="/routine-premium-long.webp" width="660" height="1922" loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} alt="Ejemplo de rutina: mañana, tarde y noche, con pasos para marcar. Captura de demostración." />}
      </div>
      <span className="device-island" aria-hidden="true" />
      <span className="device-home" aria-hidden="true" />
    </div>
  </div></>;
}
