import React from 'react';
// Keep the original gold offer strip, without a fabricated deadline.
// The whole bar links to pricing so taps never land on inert text.
const CountdownTimer: React.FC = () => (
  <a href="#pricing" aria-label="Ver precio y acceso" className="fixed top-0 left-0 right-0 z-[60] block bg-gold-500 text-center py-2 px-4 shadow-md">
    <span className="text-white font-bold text-xs sm:text-sm"><span className="hidden sm:inline">Tu rutina + guías · </span>De <s className="font-medium opacity-80">US$39,90</s> por solo US$19,90 · Pago único</span>
  </a>
);
export default CountdownTimer;
