import React from 'react';

const paths = [
  ['La dieta que te prohíbe las tortillas y el pan', 'Puede durar unos días. No dura en tu mesa, con tu familia, en tu vida real.'],
  ['Los consejos guardados en el celular', 'Tienes decenas. Ninguno te dice qué hacer hoy, a tu hora, con lo que hay en tu cocina.'],
  ['Comer cada vez menos', 'Aguantas hambre unos días y te sientes igual de pesada. Cuidarte en esta etapa no se resume a quitar y quitar: necesitas saber qué preparar, no solo qué evitar.'],
  ['El producto de moda del momento', 'Puede prometer mucho, pero no organiza tu desayuno, tu tarde ni tu noche.'],
];

const WrongPathSection: React.FC = () => (
  <section aria-labelledby="wrong-path-title" className="py-14 md:py-24 bg-navy-50 text-navy-900 border-t border-navy-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600 mb-4">Si ya lo intentaste</p>
      <h2 id="wrong-path-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-6">
        Lo que ya probaste no era el problema. Era el camino.
      </h2>
      <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-3xl">
        Si llegaste hasta aquí, probablemente no es tu primer intento. Y si esos intentos no duraron, no fue por falta de voluntad. Mira por qué:
      </p>
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {paths.map(([title, text]) => (
          <article key={title} className="bg-white p-6 rounded-2xl border border-navy-100">
            <h3 className="text-xl font-bold text-navy-900 mb-2">{title}</h3>
            <p className="text-lg text-slate-600 leading-relaxed">{text}</p>
          </article>
        ))}
      </div>
      <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
        No te faltó voluntad. Te faltó una rutina pensada para esta etapa y para tu día real: tu comida, tus horarios, tu mesa.
      </p>
      <p className="text-lg font-serif italic font-medium text-navy-900 mt-4">
        Eso es lo que recibes aquí: tu rutina antiinflamatoria según tu perfil.
      </p>
    </div>
  </section>
);

export default WrongPathSection;
