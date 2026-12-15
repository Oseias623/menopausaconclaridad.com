import React from 'react';

// Prévia somente com capturas e capas reais já publicadas no repo (public/).
const screens = [
  { src: '/quiz-premium-screen.webp', alt: 'Cuestionario real: pregunta sobre cómo te sientes al despertar', caption: '1. El cuestionario de hábitos' },
  { src: '/routine-premium-static.webp', alt: 'Rutina real según tu perfil, con pasos de mañana, tarde y noche', caption: '2. Tu rutina según tu perfil' },
  { src: '/recetario-ejemplo-p74.webp', alt: 'Página 74 del Banco de Recetas: huevos rancheros con espinacas', caption: '3. Una página real del Banco (p. 74)' },
  { src: '/library/guia-cover.webp', alt: 'Portada de la guía Menopausia con Claridad', caption: '4. La guía Menopausia con Claridad' },
  { src: '/library/recetas-menopausia.webp', alt: 'Portada del Banco de Recetas', caption: '5. El Banco de Recetas (84 páginas)' },
  { src: '/library/bonus-enemigos.webp', alt: 'Portada de Los 7 Enemigos de la Menopausia', caption: '6. Los 7 Enemigos de la Menopausia' },
  { src: '/library/bonus-nutrientes.webp', alt: 'Portada de Nutrientes Clave en la Menopausia', caption: '7. Nutrientes Clave en la Menopausia' },
  { src: '/library/bonus-ritmo.webp', alt: 'Portada de Reset del Ritmo Circadiano', caption: '8. Reset del Ritmo Circadiano' },
  { src: '/library/bonus-fuerza.webp', alt: 'Portada de Rutinas de Fuerza', caption: '9. Rutinas de Fuerza' },
];

const PreviewSection: React.FC = () => (
  <section aria-labelledby="preview-title" className="py-14 md:py-24 bg-navy-50 text-navy-900 border-t border-navy-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600 mb-4">Por dentro</p>
      <h2 id="preview-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-6">
        Lo que ves es lo que recibes
      </h2>
      <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-3xl">
        Pantallas y portadas reales de tu acceso: el cuestionario, tu rutina, una página del Banco y los materiales incluidos. Sin maquetas inventadas.
      </p>
      <ul className="grid grid-cols-2 md:grid-cols-3 gap-6" aria-label="Vista previa real del programa">
        {screens.map(({ src, alt, caption }) => (
          <li key={src} className="bg-white rounded-2xl border border-navy-100 p-4">
            <img src={src} alt={alt} loading="lazy" decoding="async" className="w-full h-64 object-contain rounded-xl bg-navy-50" />
            <p className="text-base font-medium text-navy-900 mt-4">{caption}</p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default PreviewSection;
