
import React from 'react';
import RoutinePreview from './RoutinePreview';

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  image: string;
}

// Hero skeleton: two columns (text + CTA + quick benefits | product visual).
// Product visual = real guide cover as a book + phone with the real routine capture.
// On mobile the product visual comes first, as in the reference layout.
const quickBenefits = ['Rutina por perfil', 'Guía digital', 'Hábitos diarios', 'Materiales de apoyo', 'Decisiones Listas'];

const Hero: React.FC<HeroProps> = ({ headline, subheadline, ctaText }) => {
  return (
    <section className="relative bg-navy-900 text-white overflow-hidden border-b-4 border-gold-metallic">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/20 via-navy-900 to-navy-900"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-6 pb-12 lg:pt-20 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">

          <figure className="order-1 lg:order-2 flex justify-center lg:justify-end m-0">
            <div className="hero-product w-full max-w-[300px] sm:max-w-[400px] lg:max-w-[480px]" role="img" aria-label="La guía Menopausia con Claridad y el webapp con tu rutina de mañana, tarde y noche.">
              <div className="hero-book" aria-hidden="true">
                <img src="/library/guia-cover.webp" width="835" height="1179" alt="" fetchPriority="high" decoding="async" />
              </div>
              <div className="hero-phone" aria-hidden="true">
                <RoutinePreview animated priority />
              </div>
            </div>
          </figure>

          <div className="order-2 lg:order-1 text-center lg:text-left space-y-6">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-serif font-bold tracking-tight leading-tight">
              <span className="block text-slate-100">{headline}</span>
            </h1>

            <p className="text-base md:text-xl text-slate-300 font-light leading-relaxed max-w-2xl mx-auto lg:mx-0 whitespace-pre-line">
              {subheadline}
            </p>

            <div className="flex flex-col items-center lg:items-start space-y-4 pt-1">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 font-bold text-base md:text-xl py-4 px-10 rounded-full shadow-xl hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all transform hover:-translate-y-1"
              >
                {ctaText}
              </a>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wide">
                US$19,90 · Pago único · Acceso de por vida · Garantía de 7 días
              </p>
            </div>

            <ul className="flex flex-wrap justify-center lg:justify-start gap-2 pt-2" aria-label="Qué incluye tu acceso">
              {quickBenefits.map((item) => (
                <li key={item} className="inline-flex items-center gap-2 bg-white/5 border border-gold-400/40 text-slate-100 text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full">
                  <span className="text-gold-400" aria-hidden="true">✓</span>{item}
                </li>
              ))}
            </ul>

            <p className="text-sm text-slate-300 max-w-lg mx-auto lg:mx-0">Alimentación, descanso y movimiento: responde el cuestionario y encuentra tus pasos del día.</p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
