import React from 'react';

interface SimplePricingContent {
    eyebrow?: string;
    title: string;
    subtitle: string;
    stack?: { title: string; text: string }[];
    anchor?: string;
    siSolo?: string[];
    price: string;
    cta: string;
    details: string;
    checkoutUrl: string;
}

interface SimplePricingProps {
    content: SimplePricingContent;
}

const SimplePricing: React.FC<SimplePricingProps> = ({ content }) => {
    return (
        <section id="pricing" className="py-14 md:py-24 bg-navy-900 text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-navy-900 to-navy-900 pointer-events-none"></div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">

                {content.eyebrow && (
                    <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-400 mb-4">{content.eyebrow}</p>
                )}
                <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                    {content.title}
                </h2>

                <p className="text-xl text-slate-300 mb-8 md:mb-12 font-light leading-relaxed whitespace-pre-line">
                    {content.subtitle}
                </p>

                {content.stack && (
                    <ul className="text-left space-y-4 mb-10">
                        {content.stack.map((item) => (
                            <li key={item.title} className="flex items-start space-x-3 bg-white/5 border border-white/10 rounded-2xl p-5">
                                <span className="text-gold-400 font-bold mt-0.5">✓</span>
                                <span className="text-lg text-slate-200 leading-relaxed"><strong className="text-white">{item.title}</strong> — {item.text}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {content.anchor && (
                    <p className="text-lg text-slate-300 leading-relaxed mb-10">{content.anchor}</p>
                )}

                {content.siSolo && (
                    <div className="space-y-3 mb-10">
                        {content.siSolo.map((line) => (
                            <p key={line} className="text-lg font-serif italic text-slate-200 leading-relaxed">{line}</p>
                        ))}
                    </div>
                )}

                <div className="bg-white/5 backdrop-blur-sm border border-gold-500/30 rounded-3xl p-6 md:p-14 mb-10 transform hover:scale-[1.01] transition-transform duration-500 shadow-2xl">
                    <div className="flex flex-col items-center space-y-6">
                        <span className="text-gold-400 font-bold tracking-widest uppercase text-sm">
                            Tu rutina + guía + materiales
                        </span>
                        <div className="flex flex-col items-center justify-center space-y-2">
                            <span className="text-5xl md:text-7xl font-serif font-bold text-white">
                                por {content.price}
                            </span>
                        </div>
                        <div className="w-full pt-4">
                            <a
                                href={content.checkoutUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 font-bold text-lg md:text-xl py-5 px-8 rounded-full hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-1"
                            >
                                {content.cta}
                            </a>
                        </div>
                    </div>
                </div>

                <p className="text-lg text-slate-300 leading-relaxed mb-8">Tu primer uso: responde el cuestionario y consulta tu rutina. Después, elige una receta del Banco y revisa qué necesitas para prepararla. Empieza por esa comida y una actividad del día; los demás materiales quedan para consultar a tu ritmo.</p>

                <p className="text-slate-400 text-sm md:text-base font-medium tracking-wide uppercase">
                    {content.details}
                </p>

            </div>
        </section>
    );
};

export default SimplePricing;
