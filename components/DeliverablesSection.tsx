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
        <p className="text-lg text-slate-600 leading-relaxed font-medium">¿Qué preparo? Consulta el Banco de Recetas. ¿Cómo empiezo con mis hábitos? Apóyate en la guía y en tu rutina. ¿Quiero profundizar en movimiento, nutrientes o descanso? Vuelve al material de ese tema. Cada parte tiene una función; no necesitas leerlo todo de una vez.</p>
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
      <div className="mt-12 space-y-8">
        <h2 className="text-3xl md:text-4xl font-serif font-bold leading-tight">Esto es lo que recibes al entrar</h2>
        <ul className="space-y-6 text-lg text-slate-600 leading-relaxed">
          <li><strong className="text-navy-900">La guía Menopausia con Claridad:</strong> el mapa para entender qué cambió en esta etapa y cómo ajustar tu rutina sin culpa: sueño, energía y comida práctica, un paso posible a la vez.</li>
          <li><strong className="text-navy-900">Banco de Recetas (84 páginas):</strong> recetas pensadas para esta etapa, con ingredientes, preparación y opciones de adaptación en las recetas que las incluyen.</li>
          <li><strong className="text-navy-900">Los 7 Enemigos de la Menopausia</strong></li>
          <li><strong className="text-navy-900">Nutrientes Clave en la Menopausia:</strong> qué nutrientes merecen atención ahora y dónde encontrarlos en comida de verdad.</li>
          <li><strong className="text-navy-900">Reset del Ritmo Circadiano:</strong> cómo ordenar tus horarios de luz, comida y descanso para cuidar tu noche desde la tarde.</li>
          <li><strong className="text-navy-900">Rutinas de Fuerza:</strong> Contenido sobre fuerza y movimiento para el cuidado diario.</li>
        </ul>
        <p className="text-lg text-slate-600 leading-relaxed"><strong className="text-navy-900">Cómo se usa:</strong> entras desde el navegador de tu celular, respondes el cuestionario de hábitos y recibes tu rutina de mañana, tarde y noche según tu perfil. Sin instalar aplicaciones.</p>
        <p className="text-lg font-semibold text-navy-900">Herramientas prácticas para tu día a día, incluidas en tu acceso.</p>
      </div>
    </div>
  </section>
);

export default DeliverablesSection;
