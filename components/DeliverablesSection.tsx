import React from 'react';
import RoutinePreview from './RoutinePreview';
import './DeliverablesSection.css';

// "What you receive": the 7 real items of the offer, each with a real visual.
// Titles and descriptions mirror simplePricing.stack (same approved copy).
const materials = [
  { n: '02', tag: 'PDF · 84 páginas', title: 'Banco de Recetas (84 páginas)', text: 'ingredientes, preparación y opciones de adaptación en las recetas que las incluyen, para elegir por gusto, tiempo y tolerancia.', image: '/recetario-ejemplo-p74.webp', alt: 'Página 74 del Banco de Recetas: huevos rancheros con espinacas', kind: 'page' as const },
  { n: '03', tag: 'Guía · PDF', title: 'La guía Menopausia con Claridad', text: 'el mapa para entender qué cambió en esta etapa y ajustar tu rutina sin culpa.', image: '/library/guia-cover.webp', alt: 'Portada de la guía Menopausia con Claridad', kind: 'cover' as const },
  { n: '04', tag: 'Material de apoyo · PDF', title: 'Los 7 Enemigos de la Menopausia', text: 'los hábitos que suelen pesar más en esta etapa y cómo reconocerlos en tu día.', image: '/library/bonus-enemigos.webp', alt: '', kind: 'plate' as const },
  { n: '05', tag: 'Material de apoyo · PDF', title: 'Nutrientes Clave en la Menopausia', text: 'qué nutrientes merecen atención ahora y dónde encontrarlos en comida de verdad.', image: '/library/bonus-nutrientes.webp', alt: '', kind: 'plate' as const },
  { n: '06', tag: 'Material de apoyo · PDF', title: 'Reset del Ritmo Circadiano', text: 'cómo ordenar tus horarios de luz, comida y descanso desde la tarde.', image: '/library/bonus-ritmo.webp', alt: '', kind: 'plate' as const },
  { n: '07', tag: 'Material de apoyo · PDF', title: 'Rutinas de Fuerza', text: 'contenido de fuerza y movimiento para tu cuidado diario.', image: '/library/bonus-fuerza.webp', alt: '', kind: 'plate' as const },
];

const DeliverablesSection: React.FC = () => (
  <section id="materiales-incluidos" aria-labelledby="materiales-title" className="py-16 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

      <div className="max-w-3xl space-y-5 mb-10 md:mb-14">
        <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">Contenido incluido</p>
        <h2 id="materiales-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight">Esto es lo que recibes al entrar</h2>
        <p className="text-lg text-slate-600 leading-relaxed">¿Qué preparo? Consulta el Banco de Recetas. ¿Cómo empiezo con mis hábitos? Apóyate en la guía y en tu rutina. ¿Quiero profundizar en movimiento, nutrientes o descanso? Vuelve al material de ese tema. Cada parte tiene una función; no necesitas leerlo todo de una vez.</p>
      </div>

      {/* 01 · Webapp (featured) */}
      <article className="deliver-feature bg-navy-900 text-white rounded-3xl overflow-hidden grid lg:grid-cols-[1.2fr_0.8fr] border border-gold-500/30 shadow-xl">
        <div className="p-7 md:p-10 lg:p-12 space-y-6 flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="deliver-num bg-gold-500 text-navy-900">01</span>
            <span className="text-xs font-bold uppercase tracking-widest text-gold-400">Webapp · desde el navegador de tu celular</span>
          </div>
          <h3 className="text-2xl md:text-4xl font-serif font-bold leading-tight">Tu rutina según tu perfil</h3>
          <p className="text-lg text-slate-300 leading-relaxed">mañana, tarde y noche, a partir de tus respuestas al cuestionario. Decisiones Listas para consultar en cada momento del día.</p>
          <ul className="flex flex-wrap gap-2" aria-label="Momentos del día">
            {['Mañana', 'Tarde', 'Noche'].map((m) => (
              <li key={m} className="px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-sm font-semibold">{m}</li>
            ))}
          </ul>
          <p className="text-base text-slate-300 leading-relaxed"><strong className="text-white">Cómo se usa:</strong> entras desde el navegador de tu celular, respondes el cuestionario de hábitos y recibes tu rutina de mañana, tarde y noche según tu perfil. Sin instalar aplicaciones.</p>
        </div>
        <div className="deliver-feature-visual bg-navy-800 flex items-end justify-center px-8 pt-8 lg:pt-10">
          <div className="deliver-phone"><RoutinePreview animated={false} /></div>
        </div>
      </article>

      {/* 02–07 · Materials */}
      <ul className="grid md:grid-cols-2 gap-5 md:gap-6 mt-6" aria-label="Materiales incluidos en tu acceso">
        {materials.map((m) => (
          <li key={m.n} className="deliver-tile bg-navy-50 border border-navy-100 rounded-3xl p-4 sm:p-5 flex gap-4 sm:gap-6 items-stretch">
            <figure className={`deliver-cover deliver-cover-${m.kind}`}>
              <img src={m.image} alt={m.alt} loading="lazy" decoding="async" />
              {m.kind === 'plate' && <figcaption aria-hidden="true">{m.title}</figcaption>}
            </figure>
            <div className="flex flex-col justify-center min-w-0 py-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="deliver-num bg-navy-900 text-white">{m.n}</span>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-600">{m.tag}</span>
              </div>
              <h3 className="text-lg md:text-xl font-serif font-bold leading-snug text-navy-900">{m.title}</h3>
              <p className="text-base text-slate-600 leading-relaxed mt-1.5">{m.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-10 md:mt-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6 bg-white border border-navy-100 rounded-3xl p-6 md:p-8">
        <p className="text-lg md:text-xl font-serif font-bold text-navy-900 leading-snug">Herramientas prácticas para tu día a día, incluidas en tu acceso.</p>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:gap-5 shrink-0">
          <p className="text-sm text-slate-600 text-center sm:text-left">Todo en un solo acceso · De <s className="text-slate-400">US$ 39,90</s> por solo <strong className="text-navy-900">US$ 19,90</strong></p>
          <a href="#pricing" className="inline-flex items-center justify-center bg-gold-500 hover:bg-gold-600 text-white font-bold px-7 py-3.5 rounded-full transition-colors">Quiero dejar de improvisar</a>
        </div>
      </div>

    </div>
  </section>
);

export default DeliverablesSection;
