import React, { useEffect, useRef, useState } from 'react';

/** Private supplied photograph. Only the genuine app capture scrolls.
 * Calibrated in the photograph's original 630 × 431 coordinate system.
 * The cutout retains the original rounded bezel and wide physical notch.
 */
export default function HandsPreview() {
  const stage = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const node=stage.current;
    if (!node) return;
    const resize = new ResizeObserver(() => setScale(node.clientWidth / 450));
    resize.observe(node);
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: 0.15});
    intersection.observe(node);
    return () => { resize.disconnect(); intersection.disconnect(); };
  }, []);
  return <div className="hands-stage" ref={stage} role="img" aria-label="Vista de demostración: manos sosteniendo un teléfono con una captura real de la rutina.">
    <div className="hands-composition" style={{transform:`scale(${scale})`}}>
      <img className="hands-photo" src="/hands-private-reference.webp" width="630" height="431" alt="" fetchPriority="high" />
      <div className="hands-screen">
        <div className="hands-screen-content">
          <img className="hands-scroll" src="/routine-premium-long.webp" width="660" height="1922" alt="" fetchPriority="high" style={{animationPlayState:visible ? 'running':'paused'}} />
        </div>
      </div>
    </div>
  </div>;
}
