import React from 'react';

const objections = [
  ['“No tengo tiempo.”', 'Empieza por una comida y consulta la actividad del momento del día. La guía y los demás contenidos quedan disponibles para volver a ellos cuando lo necesites.'],
  ['“Ya probé otras dietas.”', 'La propuesta conecta ideas de alimentación con hábitos de descanso y movimiento. Conoce tu secuencia del día y elige qué llevar a la práctica, sin empezar por cambiarlo todo.'],
  ['“No quiero algo rígido.”', 'Puedes elegir recetas de la guía y consultar los contenidos a tu ritmo. La duración de la rutina se elige al comenzar; tus respuestas orientan su perfil.'],
  ['“No quiero instalar otra app.”', 'Abres el programa desde el navegador de tu celular. No necesitas descargar una aplicación de la tienda para consultar tu acceso.'],
];
const ObjectionsSection: React.FC = () => (
  <section aria-labelledby="objections-title" className="py-14 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 id="objections-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-10">Tu vida ya está llena. Empecemos desde ahí.</h2>
      <div className="grid md:grid-cols-2 gap-8">
        {objections.map(([title, description]) => <article key={title} className="bg-navy-50 p-6 rounded-2xl border border-navy-100"><h3 className="text-xl font-bold mb-3">{title}</h3><p className="text-lg text-slate-600 leading-relaxed">{description}</p></article>)}
      </div>
    </div>
  </section>
);
export default ObjectionsSection;
