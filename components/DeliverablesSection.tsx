import React from 'react';
import './DeliverablesSection.css';

// Independent adaptation of the public Hover Reveal Cards interaction by
// lavikatiyar (21st.dev). Registry source requires authentication; not installed.
const materials = [
  { id: 'guia', title: 'Guía digital', text: 'Ideas de alimentación y cuidados para esta etapa.', image: 'guia.webp', alt: 'Portada actual de la guía Menopausia con Claridad', width: 835, height: 1179, cover: true },
  { id: 'alimentacion', title: 'Alimentación', text: 'Recetas e ideas para elegir qué preparar.', image: 'alimentacion.webp', alt: 'Mesa con frutas, aguacate, verduras, huevos y semillas.', width: 770, height: 1088 },
  { id: 'movimiento', title: 'Movimiento', text: 'Contenido sobre fuerza y movimiento para el cuidado diario.', image: 'movimiento.webp', alt: '', width: 770, height: 1088 },
  { id: 'nutrientes', title: 'Nutrientes', text: 'Una introducción educativa a vitaminas y minerales.', image: 'nutrientes.webp', alt: '', width: 770, height: 1088 },
  { id: 'descanso', title: 'Descanso', text: 'Hábitos y ritmo circadiano para revisar tu descanso.', image: 'descanso.webp', alt: '', width: 770, height: 1088 },
];

const CARD_SIZES = '(min-width: 1024px) 352px, (min-width: 640px) calc((100vw - 68px) / 2), calc(100vw - 32px)';

const included = [
  ['La guía Menopausia con Claridad:', 'el mapa para entender qué cambió en esta etapa y cómo ajustar tu rutina sin culpa: sueño, energía y comida práctica, un paso posible a la vez.'],
  ['Banco de Recetas (84 páginas):', 'recetas pensadas para esta etapa, con ingredientes, preparación y opciones de adaptación en las recetas que las incluyen.'],
  ['Los 7 Enemigos de la Menopausia', ''],
  ['Nutrientes Clave en la Menopausia:', 'qué nutrientes merecen atención ahora y dónde encontrarlos en comida de verdad.'],
  ['Reset del Ritmo Circadiano:', 'cómo ordenar tus horarios de luz, comida y descanso para cuidar tu noche desde la tarde.'],
  ['Rutinas de Fuerza:', 'Contenido sobre fuerza y movimiento para el cuidado diario.'],
];

const DeliverablesSection: React.FC = () => (
  <section id="materiales-incluidos" aria-labelledby="materiales-title" className="py-16 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="delivery-heading space-y-6">
        <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">Contenido incluido</p>
        <h2 id="materiales-title" className="text-3xl md:text-5xl font-serif font-bold text-navy-900 leading-tight">Alimentación, movimiento y descanso</h2>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">¿Qué preparo? Consulta el Banco de Recetas. ¿Cómo empiezo con mis hábitos? Apóyate en la guía y en tu rutina. ¿Quiero profundizar en movimiento, nutrientes o descanso? Vuelve al material de ese tema. Cada parte tiene una función; no necesitas leerlo todo de una vez.</p>
      </div>
      <ul className="delivery-cards" aria-label="Materiales incluidos en tu acceso">
        {materials.map(({ id, title, text, image, alt, width, height, cover }) => (
          <li key={id} className="delivery-card bg-navy-900 text-white rounded-2xl" tabIndex={0} aria-labelledby={`material-${id}`} aria-describedby={`benefit-${id}`}>
            <div className={`delivery-card-image${cover ? ' delivery-card-cover' : ''}`}>
              <img src={`/deliverables/${image}`}
                srcSet={[240, 360, 480, 640].map(size => `/deliverables/${id}-${size}.webp ${size}w`).concat(`/deliverables/${image} ${width}w`).join(', ')}
                sizes={CARD_SIZES}
                alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            </div>
            <div className="delivery-card-caption">
              <h3 id={`material-${id}`} className="font-serif font-bold">{title}</h3>
              <p id={`benefit-${id}`}>{text}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-14 md:mt-20 bg-navy-50 rounded-3xl border border-navy-100 p-6 md:p-10 space-y-8">
        <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">Esto es lo que recibes al entrar</h2>
        <ul className="grid md:grid-cols-2 gap-x-10 gap-y-5 text-lg text-slate-600 leading-relaxed">
          {included.map(([bold, text]) => (
            <li key={bold} className="flex items-start gap-3">
              <span className="text-gold-600 font-bold mt-0.5" aria-hidden="true">✓</span>
              <span><strong className="text-navy-900">{bold}</strong>{text ? ` ${text}` : ''}</span>
            </li>
          ))}
        </ul>
        <div className="grid md:grid-cols-2 gap-6 pt-2 border-t border-navy-100">
          <p className="text-lg text-slate-600 leading-relaxed pt-6"><strong className="text-navy-900">Cómo se usa:</strong> entras desde el navegador de tu celular, respondes el cuestionario de hábitos y recibes tu rutina de mañana, tarde y noche según tu perfil. Sin instalar aplicaciones.</p>
          <p className="text-lg font-semibold text-navy-900 pt-6">Herramientas prácticas para tu día a día, incluidas en tu acceso.</p>
        </div>
      </div>
    </div>
  </section>
);

export default DeliverablesSection;
