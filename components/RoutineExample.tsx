import React from 'react';

const RoutineExample: React.FC = () => (
  <section aria-labelledby="routine-example-title" className="py-14 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
      <h2 id="routine-example-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight">Así se ve un día de tu rutina.</h2>
      <p className="text-lg text-slate-600 leading-relaxed">Este es un día de ejemplo del perfil de sincronización. Cada momento tiene una actividad y un espacio para marcarla en el programa. Tu rutina dura 7, 15 o 30 días, según lo que elijas al empezar.</p>
      <div className="bg-navy-50 p-6 md:p-10 rounded-2xl border border-navy-100">
        <p className="font-bold mb-6">Día de ejemplo · Perfil: sincronización</p>
        <ol className="space-y-6">
          {[
            ['Mañana', 'Luz solar matutina'],
            ['Tarde', 'Hidratación + movimiento suave'],
            ['Noche', 'Preparación para el sueño'],
          ].map(([period, activity]) => <li key={period} className="flex flex-col sm:flex-row sm:gap-8"><span className="font-bold sm:w-24 shrink-0">{period}</span><span className="text-lg text-navy-800">{activity}</span></li>)}
        </ol>
        <p className="text-sm text-slate-600 leading-relaxed mt-8">Muestra de una rutina educativa. Las respuestas al cuestionario orientan el perfil; no constituyen un diagnóstico ni un plan médico individual.</p>
      </div>
    </div>
  </section>
);
export default RoutineExample;
