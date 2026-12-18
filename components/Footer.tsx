import React from 'react';

// Footer skeleton: brand, educational notice and in-page links.
// No legal identifiers or placeholders: only sentences already present on the page.
const Footer: React.FC = () => (
  <footer className="bg-navy-900 text-slate-300 border-t-4 border-gold-metallic">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid gap-10 md:grid-cols-3 text-sm leading-relaxed">
      <div className="space-y-3">
        <p className="font-serif font-bold text-white text-2xl">Menopausia con Claridad</p>
        <p>Acceso al programa digital Menopausia con Claridad: una rutina educativa según tu perfil, una guía de alimentación y contenidos de movimiento, nutrientes y descanso.</p>
      </div>
      <div className="space-y-3">
        <p className="font-bold uppercase tracking-widest text-gold-400 text-xs">Aviso</p>
        <p>Es contenido educativo sobre alimentación y organización diaria. No sustituye una consulta médica. Si tienes síntomas intensos, condiciones de salud o usas medicación, consulta a tu médica o nutricionista.</p>
      </div>
      <nav aria-label="Enlaces de la página" className="space-y-3">
        <p className="font-bold uppercase tracking-widest text-gold-400 text-xs">En esta página</p>
        <ul className="space-y-2">
          <li><a className="hover:text-white underline-offset-4 hover:underline" href="#pricing">Ver precio y acceso</a></li>
          <li><a className="hover:text-white underline-offset-4 hover:underline" href="#garantia">Garantía de 7 días con Hotmart</a></li>
          <li><a className="hover:text-white underline-offset-4 hover:underline" href="#faq">Preguntas frecuentes</a></li>
        </ul>
      </nav>
    </div>
    <div className="border-t border-white/10">
      <p className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-xs text-slate-500">© {new Date().getFullYear()} Menopausia con Claridad · Pago único · Garantía de 7 días según las condiciones de compra de Hotmart.</p>
    </div>
  </footer>
);

export default Footer;
