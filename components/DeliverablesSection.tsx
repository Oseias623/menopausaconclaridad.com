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

const DeliverablesSection: React.FC = () => (
  <section id="materiales-incluidos" aria-labelledby="materiales-title" className="py-14 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="delivery-heading space-y-6 md:space-y-8">
        <h2 id="materiales-title" className="text-3xl md:text-5xl font-serif font-bold text-navy-900 leading-tight">Alimentación, movimiento y descanso</h2>
        <p className="text-lg text-slate-600 leading-relaxed font-medium">Un punto de partida para cada tema. Cada contenido aborda una pregunta del cuidado cotidiano durante la menopausia, para consultar a tu ritmo.</p>
      </div>
      <ul className="delivery-cards" aria-label="Materiales incluidos en tu acceso">
        {materials.map(({ id, title, text, image, alt, width, height, cover }) => (
          <li key={id} className="delivery-card bg-navy-900 text-white rounded-2xl" tabIndex={0} aria-labelledby={`material-${id}`} aria-describedby={`benefit-${id}`}>
            <div className={`delivery-card-image${cover ? ' delivery-card-cover' : ''}`}>
              <img src={`/deliverables/${image}`}
                srcSet={[240, 360, 480, 640].map(size => `/deliverables/${id}-${size}.webp ${size}w`).concat(`/deliverables/${image} ${width}w`).join(', ')}
                sizes={cover
                  ? '(min-width: 1280px) 227px, (min-width: 1200px) calc((100vw - 144px) / 5), (min-width: 1024px) 213px, (min-width: 640px) 213px, 234px'
                  : '(min-width: 1280px) 227px, (min-width: 1200px) calc((100vw - 144px) / 5), (min-width: 1024px) calc((100vw - 104px) / 3), (min-width: 640px) calc((100vw - 88px) / 3), calc(100vw - 32px)'}
                alt={alt} width={width} height={height} loading="lazy" decoding="async" />
            </div>
            <div className="delivery-card-caption">
              <h3 id={`material-${id}`} className="font-serif font-bold">{title}</h3>
              <p id={`benefit-${id}`}>{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default DeliverablesSection;
