
import React from 'react';
import HandsPreview from './HandsPreview';

interface HeroProps {
  headline: string;
  subheadline: string;
  ctaText: string;
  image: string;
  proof?: string;
}

const Hero: React.FC<HeroProps> = ({ headline, subheadline, ctaText, image, proof }) => {
  return (
    <section className="relative bg-navy-900 pt-4 lg:pt-16 pb-0 overflow-hidden text-white border-b-4 border-gold-metallic">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/20 via-navy-900 to-navy-900"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 pt-0 pb-10 lg:pt-10 lg:pb-16">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          <div className="text-center lg:text-left space-y-5">
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-serif font-bold tracking-tight leading-tight mb-5">
              <span className="block text-slate-100">{headline}</span>
            </h1>

            <div className="text-base md:text-2xl text-slate-300 font-light leading-relaxed max-w-3xl mx-auto lg:mx-0 whitespace-pre-line">
              {subheadline}
            </div>

            <div className="flex flex-col items-center lg:items-start space-y-4 pt-1 md:pt-3">
              <a
                href="#pricing"
                className="inline-flex items-center justify-center w-full sm:w-auto bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 font-bold text-base md:text-xl py-4 px-8 rounded-full shadow-xl hover:shadow-[0_0_30px_rgba(212,175,55,0.35)] transition-all transform hover:-translate-y-1"
              >
                {ctaText}
              </a>
              <p className="text-xs md:text-sm text-slate-400 font-medium uppercase tracking-wide">
                US$19,90 · Pago único · Acceso de por vida · Garantía de 7 días
              </p>

              {proof && (
                <p className="text-sm md:text-base text-gold-400 font-semibold">{proof}</p>
              )}

              <p className="text-sm text-slate-300 max-w-lg">Programa educativo de alimentación, descanso y movimiento. No sustituye a tu médica.</p>
            </div>
          </div>

          <figure className="hero-hands flex flex-col items-center justify-center">
            <HandsPreview />
          </figure>
        </div>
      </div>

      {/* Marquee Strip */}
      <div className="relative z-10 bg-gradient-to-r from-gold-600 to-gold-400 py-3 transform rotate-1 scale-105 origin-left shadow-2xl mt-6 border-y border-white/20">
        <div className="flex space-x-8 overflow-hidden whitespace-nowrap opacity-90">
          <div className="animate-marquee flex space-x-8 text-navy-900 font-bold tracking-[0.2em] uppercase text-sm">
            <span>Rutina por perfil</span> • <span>7, 15 o 30 días</span> • <span>Banco de Recetas</span> • <span>Fuerza en 15 minutos</span> • <span>Sin dietas rígidas</span> •
            <span>Rutina por perfil</span> • <span>7, 15 o 30 días</span> • <span>Banco de Recetas</span> • <span>Fuerza en 15 minutos</span> • <span>Sin dietas rígidas</span> •
            <span>Rutina por perfil</span> • <span>7, 15 o 30 días</span> • <span>Banco de Recetas</span> • <span>Fuerza en 15 minutos</span> • <span>Sin dietas rígidas</span> •
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
