import React from 'react';

const rows = [
  ['Qué decides', 'Qué evitar, plato por plato', 'Qué preparar hoy, por gusto, tiempo y tolerancia'],
  ['Por la tarde, hinchada y cansada', 'La pregunta vuelve: “¿qué preparo?”', 'Tu rutina y el Banco ya dejaron el paso listo'],
  ['Tu mesa', 'Prohibiciones que no duran con tu familia', 'El plato familiar se queda; se adapta, no se renuncia'],
  ['Tu día completo', 'Consejos sueltos, sin orden', 'Mañana, tarde y noche organizados según tu perfil'],
  ['El plazo', 'Empiezas el lunes, sin fecha ni final', 'Una rutina de 7, 15 o 30 días, con cada día marcado'],
  ['El costo de seguir', 'Tiempo y culpa, cada día de nuevo', 'Pago único, acceso de por vida, sin suscripción'],
];

const ComparisonSection: React.FC = () => (
  <section aria-labelledby="comparison-title" className="py-14 md:py-24 bg-white text-navy-900 border-t border-navy-100">
    <div className="max-w-5xl mx-auto px-4 sm:px-6">
      <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600 mb-4">La diferencia</p>
      <h2 id="comparison-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-10">
        Consejos sueltos y dietas rígidas, o una rutina para esta etapa
      </h2>
      <div className="overflow-x-auto rounded-3xl border border-navy-100">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-navy-900 text-white">
              <th className="p-5 font-serif">En tu día</th>
              <th className="p-5 font-serif">Consejos sueltos / dieta rígida</th>
              <th className="p-5 font-serif text-gold-400">Tu rutina por perfil</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, before, after]) => (
              <tr key={label} className="border-t border-navy-100 align-top">
                <th className="p-5 font-bold text-navy-900">{label}</th>
                <td className="p-5 text-slate-500 leading-relaxed">✕ {before}</td>
                <td className="p-5 text-slate-700 leading-relaxed">✓ {after}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-slate-500 leading-relaxed mt-6">
        Comparación de formato, no de resultados de salud: la rutina organiza tus decisiones del día; no trata síntomas ni reemplaza una consulta médica.
      </p>
    </div>
  </section>
);

export default ComparisonSection;
