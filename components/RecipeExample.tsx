import React from 'react';

const RecipeExample: React.FC = () => (
  <section aria-labelledby="recipe-example-title" className="py-14 md:py-24 bg-navy-50 text-navy-900 border-t border-navy-100">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-6">
        <h2 id="recipe-example-title" className="text-3xl md:text-4xl font-serif font-bold leading-tight">Un ejemplo real, de adentro del Banco</h2>
        <p className="text-lg text-slate-600 leading-relaxed">Huevos rancheros con espinacas: dos tortillas, dos huevos y salsa con espinaca. El plato de siempre, pensado para esta etapa.</p>
        <p className="text-lg text-slate-600 leading-relaxed">¿Y si el picante te incomoda? La receta lo dice claro: el chile es opcional. Si notas que el picante te incomoda, omítelo o usa pimiento morrón. Sabor sin picor.</p>
        <p className="text-lg font-semibold leading-relaxed">En esta receta, el plato familiar se queda y el picante se puede ajustar. Así, «adaptar tu alimentación» se convierte en una decisión concreta: conservar el plato y elegir cómo prepararlo.</p>
      </div>
      <figure className="max-w-sm mx-auto">
        <img src="/recetario-ejemplo-p74.webp" width="585" height="1266" loading="lazy" decoding="async" className="w-full h-auto rounded-2xl shadow-xl" alt="Página 74 del Banco de Recetas: huevos rancheros con espinacas, dos tortillas y dos huevos por porción." />
        <figcaption className="text-sm text-slate-600 mt-4 text-center">Banco de Recetas, página 74. Adaptación del picante: página 78.</figcaption>
      </figure>
    </div>
  </section>
);

export default RecipeExample;
