import React, { useState } from 'react';

interface TestimonialItem {
    quote: string;
    author: string;
    image?: string;
}

interface RealTestimonialsContent {
    title: string;
    subtitle?: string;
    items: TestimonialItem[];
    closing: string;
}

interface RealTestimonialsProps {
    content: RealTestimonialsContent;
}

// Testimonial band (reference skeleton: carousel after the hero).
// CSS marquee, paused on hover/focus or with the button; reduced motion → plain scroll row.
const RealTestimonials: React.FC<RealTestimonialsProps> = ({ content }) => {
    const [paused, setPaused] = useState(false);
    if (!content.items.length) return null;
    const track = [...content.items, ...content.items];

    return (
        <section aria-labelledby="testimonials-title" className="py-16 md:py-24 bg-navy-50 text-navy-900 border-b border-navy-100 overflow-hidden">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-10 md:mb-12 text-center space-y-4">
                <p className="text-sm font-bold tracking-[0.25em] uppercase text-gold-600">Testimonios</p>
                <h2 id="testimonials-title" className="text-3xl md:text-5xl font-serif font-bold leading-tight">{content.title}</h2>
                {content.subtitle && <p className="text-lg text-slate-600 font-medium italic">{content.subtitle}</p>}
            </div>

            <div className="testimonial-viewport" data-paused={paused ? 'true' : undefined}>
                <ul className="testimonial-track" aria-label="Testimonios de usuarias">
                    {track.map((item, index) => (
                        <li
                            key={`${item.author}-${index}`}
                            aria-hidden={index >= content.items.length ? 'true' : undefined}
                            className="testimonial-card bg-white rounded-2xl border border-navy-100 shadow-sm p-7 flex flex-col"
                        >
                            <p className="text-gold-500 font-serif text-4xl leading-none mb-3" aria-hidden="true">“</p>
                            <blockquote className="flex-grow text-lg text-slate-700 leading-relaxed italic">{item.quote}</blockquote>
                            <p className="pt-4 mt-5 border-t border-navy-100 font-bold text-navy-900 text-sm uppercase tracking-wide">— {item.author}</p>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="max-w-3xl mx-auto px-4 mt-10 text-center space-y-6">
                <button
                    type="button"
                    onClick={() => setPaused((p) => !p)}
                    aria-pressed={paused}
                    className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-navy-100 bg-white text-sm font-semibold text-navy-800 hover:border-gold-500"
                >
                    {paused ? 'Reanudar' : 'Pausar'}
                </button>
                <p className="text-xl md:text-2xl font-serif font-bold text-navy-900 opacity-80 leading-tight">{content.closing}</p>
            </div>
        </section>
    );
};

export default RealTestimonials;
