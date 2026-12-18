import React from 'react';
import RoutinePreview from './RoutinePreview';

interface SimplePricingContent {
    eyebrow?: string;
    title: string;
    subtitle: string;
    stack?: { title: string; text: string }[];
    anchor?: string;
    siSolo?: string[];
    anchorPrice?: string;
    price: string;
    cta: string;
    details: string;
    checkoutUrl: string;
}

interface SimplePricingProps {
    content: SimplePricingContent;
}

// Offer skeleton: highlighted panel with product visual on one side and
// included content + price + CTA + conditions on the other.
const SimplePricing: React.FC<SimplePricingProps> = ({ content }) => {
    return (
        <section id="pricing" className="py-16 md:py-24 bg-navy-900 text-white relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gold-500/10 via-navy-900 to-navy-900 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                <div className="max-w-3xl mx-auto text-center mb-10 md:mb-14">
                    {content.eyebrow && (
                        <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-400 mb-4">{content.eyebrow}</p>
                    )}
                    <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6 leading-tight">
                        {content.title}
                    </h2>
                    <p className="text-lg md:text-xl text-slate-300 font-light leading-relaxed whitespace-pre-line">
                        {content.subtitle}
                    </p>
                </div>

                <div className="grid lg:grid-cols-[0.85fr_1.15fr] bg-white text-navy-900 rounded-3xl overflow-hidden border border-gold-500/40 shadow-2xl">
                    <div className="bg-navy-50 p-8 md:p-10 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-navy-100">
                        <div className="offer-visual" aria-hidden="true">
                            <img className="offer-cover" src="/library/guia-cover.webp" width="835" height="1179" alt="" loading="lazy" decoding="async" />
                            <div className="offer-phone"><RoutinePreview animated={false} /></div>
                        </div>
                    </div>

                    <div className="p-6 md:p-10 space-y-7">
                        <span className="block text-gold-600 font-bold tracking-widest uppercase text-sm">
                            Tu rutina + guía + materiales
                        </span>

                        {content.stack && (
                            <ul className="space-y-3">
                                {content.stack.map((item) => (
                                    <li key={item.title} className="flex items-start space-x-3">
                                        <span className="text-gold-600 font-bold mt-0.5" aria-hidden="true">✓</span>
                                        <span className="text-base md:text-lg text-slate-600 leading-relaxed"><strong className="text-navy-900">{item.title}</strong> — {item.text}</span>
                                    </li>
                                ))}
                            </ul>
                        )}

                        <div className="border-t border-navy-100 pt-6 space-y-5">
                            <div className="space-y-1">
                                {content.anchorPrice && (
                                    <p className="text-base md:text-lg text-slate-500">
                                        De <s className="font-semibold text-slate-400">{content.anchorPrice}</s> por solo
                                    </p>
                                )}
                                <p className="text-5xl md:text-6xl font-serif font-bold text-navy-900">
                                    {!content.anchorPrice && <span className="text-lg md:text-xl font-sans font-semibold text-slate-500 mr-2">por</span>}{content.price}
                                </p>
                            </div>
                            <a
                                href={content.checkoutUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block w-full text-center bg-gradient-to-r from-gold-400 to-gold-600 text-navy-900 font-bold text-lg md:text-xl py-5 px-8 rounded-full hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all transform hover:-translate-y-1"
                            >
                                {content.cta}
                            </a>
                            <p className="text-slate-500 text-xs md:text-sm font-medium tracking-wide uppercase text-center">
                                {content.details}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="max-w-3xl mx-auto text-center mt-12 md:mt-16 space-y-8">
                    {content.anchor && (
                        <p className="text-lg text-slate-300 leading-relaxed">{content.anchor}</p>
                    )}

                    {content.siSolo && (
                        <div className="space-y-3">
                            {content.siSolo.map((line) => (
                                <p key={line} className="text-lg font-serif italic text-slate-200 leading-relaxed">{line}</p>
                            ))}
                        </div>
                    )}

                    <p className="text-lg text-slate-300 leading-relaxed">Tu primer uso: responde el cuestionario y consulta tu rutina. Después, elige una receta del Banco y revisa qué necesitas para prepararla. Empieza por esa comida y una actividad del día; los demás materiales quedan para consultar a tu ritmo.</p>
                </div>

            </div>
        </section>
    );
};

export default SimplePricing;
