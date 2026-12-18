import React from 'react';

interface GuaranteeContent {
    title: string;
    text: string;
    items: string[];
}

interface GuaranteeSectionProps {
    content: GuaranteeContent;
}

// Guarantee skeleton: seal on one side, explanation on the other.
const GuaranteeSection: React.FC<GuaranteeSectionProps> = ({ content }) => {
    return (
        <section id="garantia" aria-labelledby="guarantee-title" className="py-16 md:py-24 bg-white border-b border-navy-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-navy-50 rounded-3xl p-8 md:p-12 border border-navy-100 grid md:grid-cols-[auto_1fr] items-center gap-8 md:gap-12">

                    <div className="flex justify-center">
                        <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-white border-4 border-gold-200 shadow-md flex flex-col items-center justify-center text-gold-500">
                            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                <path d="M9 12l2 2 4-4" />
                            </svg>
                            <span className="mt-1 text-navy-900 font-serif font-bold text-2xl md:text-3xl leading-none">7</span>
                            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-navy-800">días</span>
                        </div>
                    </div>

                    <div className="text-center md:text-left space-y-4">
                        <h2 id="guarantee-title" className="text-2xl md:text-4xl font-serif font-bold text-navy-900">
                            {content.title}
                        </h2>
                        <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">{content.text}</p>
                        <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 pt-2">
                            {content.items.map((item, index) => (
                                <li key={index} className="flex items-center gap-2 text-navy-800 font-medium text-sm md:text-base">
                                    <span className="text-gold-500" aria-hidden="true">•</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default GuaranteeSection;
