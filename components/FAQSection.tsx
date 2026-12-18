import React, { useState } from 'react';

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSectionContent {
    items: FAQItem[];
    closing: string;
    cta: string;
    checkoutUrl?: string;
}

interface FAQSectionProps {
    content: FAQSectionContent;
}

const FAQSection: React.FC<FAQSectionProps> = ({ content }) => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    return (
        <section className="py-14 md:py-24 bg-white text-navy-900">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">

                <div className="mb-10 md:mb-16">
                    {content.items.map((item, index) => {
                        const open = openIndex === index;
                        return (
                        <div key={index} className="border-b border-slate-100 last:border-0">
                            <h3>
                                <button
                                    type="button"
                                    aria-expanded={open}
                                    aria-controls={`faq-panel-${index}`}
                                    id={`faq-button-${index}`}
                                    onClick={() => setOpenIndex(open ? null : index)}
                                    className="flex w-full items-center justify-between gap-4 py-5 text-left text-xl font-bold text-navy-900"
                                >
                                    <span>{item.question}</span>
                                    <span aria-hidden="true" className={`shrink-0 text-2xl leading-none transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>⌄</span>
                                </button>
                            </h3>
                            {open && (
                                <div id={`faq-panel-${index}`} role="region" aria-labelledby={`faq-button-${index}`} className="pb-6">
                                    <p className="text-lg text-slate-600 leading-relaxed">{item.answer}</p>
                                </div>
                            )}
                        </div>
                        );
                    })}
                </div>

                <div className="text-center bg-navy-50 rounded-2xl p-6 md:p-10 border border-navy-100">
                    <p className="text-xl font-serif text-navy-900 italic mb-8">
                        {content.closing}
                    </p>

                    <a
                        href={content.checkoutUrl || "#pricing"}
                        target={content.checkoutUrl ? "_blank" : "_self"}
                        rel={content.checkoutUrl ? "noopener noreferrer" : ""}
                        className="inline-block bg-navy-900 text-white px-8 py-4 rounded-full font-bold hover:bg-navy-800 transition-colors"
                    >
                        {content.cta}
                    </a>
                </div>

            </div>
        </section>
    );
};

export default FAQSection;
