import React from 'react';

// Example of use: text column + example card column (stacked on mobile).
const RoutineExample: React.FC = () => (
  <section aria-labelledby="routine-example-title" className="py-16 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div className="space-y-6">
        <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">Ejemplo de uso</p>
        <h2 id="routine-example-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight">Así se ve una rutina. Con acciones concretas.</h2>
        <p className="text-lg text-slate-600 leading-relaxed">Este es un día de ejemplo del perfil de sincronización. Cada momento tiene una actividad y un espacio para marcarla en el programa.</p>
      </div>
      <div className="bg-navy-50 p-6 md:p-10 rounded-3xl border border-navy-100 shadow-sm">
        <p className="font-bold mb-6">Día de ejemplo · Perfil: sincronización</p>
        <ol className="space-y-5">
          {[
            ['Mañana', 'Luz solar matutina'],
            ['Tarde', 'Hidratación + movimiento suave'],
            ['Noche', 'Preparación para el sueño'],
          ].map(([period, activity]) => (
            <li key={period} className="flex items-start gap-4 bg-white rounded-2xl border border-navy-100 p-4">
              <span className="font-bold text-gold-600 uppercase tracking-wide text-xs sm:text-sm w-16 shrink-0 pt-1">{period}</span>
              <span className="text-lg text-navy-800">{activity}</span>
            </li>
          ))}
        </ol>
        <p className="text-sm text-slate-600 leading-relaxed mt-8">Muestra de una rutina educativa. Las respuestas al cuestionario orientan el perfil; no constituyen un diagnóstico ni un plan médico individual.</p>
      </div>
    </div>
  </section>
);
export default RoutineExample;
