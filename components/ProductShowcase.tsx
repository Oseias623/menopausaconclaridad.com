import React from 'react';
import RoutinePreview from './RoutinePreview';

interface ProductShowcaseContent {
    eyebrow?: string;
    title: string;
    description: string;
    moments?: { title: string; text: string }[];
    steps?: string[];
    items: string[];
    closing: string;
    image: string;
}

interface ProductShowcaseProps {
    content: ProductShowcaseContent;
}

const ProductShowcase: React.FC<ProductShowcaseProps> = ({ content }) => {
    return (
        <section className="py-16 md:py-24 bg-white text-navy-900 border-t border-navy-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">

                    {/* Mockup Column */}
                    <div className="order-2 lg:order-1 device-stage">
                        <div className="device-pair">
                            <figure className="quiz-figure">
                                <div className="quiz-device device-shell"><div className="device-glass">
                                    <div className="device-viewport"><img src="/quiz-premium-screen.webp" srcSet="/quiz-premium-screen-240.webp 240w, /quiz-premium-screen-400.webp 400w, /quiz-premium-screen.webp 660w" sizes="(min-width: 640px) 195px, calc((100vw - 64px) * 0.45)" width="660" height="1305" alt="Cuestionario real: pregunta sobre cómo te sientes al despertar" loading="lazy" /></div>
                                    <span className="device-island" aria-hidden="true" /><span className="device-home" aria-hidden="true" />
                                </div></div>

                            </figure>
                            <figure className="routine-figure"><RoutinePreview animated={false} /></figure>
                            <div className="device-pair-labels"><span>2. Consulta tus pasos diarios</span><span>1. Responde sobre tus hábitos</span></div>
                        </div>

                    </div>

                    {/* Content Column */}
                    <div className="order-1 lg:order-2 space-y-6 md:space-y-8">
                        {content.eyebrow && (
                            <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">{content.eyebrow}</p>
                        )}
                        <h2 className="text-3xl md:text-5xl font-serif font-bold text-navy-900 leading-tight">
                            {content.title}
                        </h2>

                        <p className="text-lg text-slate-600 leading-relaxed font-medium">
                            {content.description}
                        </p>

                        {content.moments && (
                            <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                                {content.moments.map((moment) => (
                                    <article key={moment.title} className="bg-navy-50 p-5 rounded-2xl border border-navy-100">
                                        <h3 className="font-serif font-bold text-navy-900 mb-2">{moment.title}</h3>
                                        <p className="text-slate-600 leading-relaxed">{moment.text}</p>
                                    </article>
                                ))}
                            </div>
                        )}

                        {content.steps && (
                            <ol className="space-y-3">
                                {content.steps.map((step, index) => (
                                    <li key={step} className="flex items-start space-x-3">
                                        <span className="mt-0.5 w-6 h-6 rounded-full bg-gold-500 text-navy-900 font-bold text-sm flex items-center justify-center shrink-0">{index + 1}</span>
                                        <span className="text-navy-800 text-lg">{step}</span>
                                    </li>
                                ))}
                            </ol>
                        )}

                        <ul className="space-y-4">
                            {content.items.map((item, index) => (
                                <li key={index} className="flex items-start space-x-3">
                                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gold-500 shrink-0"></div>
                                    <span className="text-navy-800 text-lg">{item}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="bg-navy-50 p-6 rounded-2xl border border-navy-100 mt-8">
                            <p className="text-lg font-serif font-medium text-navy-900 italic">
                                {content.closing}
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ProductShowcase;
