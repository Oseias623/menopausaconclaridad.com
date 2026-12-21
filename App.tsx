
import React, { useState } from 'react';
import { LandingPageContent } from './types';
import Hero from './components/Hero';
import ProblemSection from './components/ProblemSection';
import IdentificationSection from './components/IdentificationSection';
import ProductShowcase from './components/ProductShowcase';
import DeliverablesSection from './components/DeliverablesSection';
import RecipeExample from './components/RecipeExample';
import SimplePricing from './components/SimplePricing';
import GuaranteeSection from './components/GuaranteeSection';
import FAQSection from './components/FAQSection';
import CountdownTimer from './components/CountdownTimer';
import RoutineExample from './components/RoutineExample';
import ObjectionsSection from './components/ObjectionsSection';
import WrongPathSection from './components/WrongPathSection';
import ComparisonSection from './components/ComparisonSection';
import PreviewSection from './components/PreviewSection';
import AudienceSection from './components/AudienceSection';
import { withTrackingParams } from './services/tracking';

const CHECKOUT_URL = withTrackingParams(
  'https://pay.hotmart.com/A103597268E?checkoutMode=10'
);

// Prova social: preencher SOMENTE com o número real de compradoras (relatório da Hotmart).
// Vazio = a linha não aparece na página. Não usar número estimado.
const BUYERS_COUNT = '';
const BUYERS_PROOF = BUYERS_COUNT ? `${BUYERS_COUNT} mujeres ya compraron su acceso` : '';

const INITIAL_CONTENT: LandingPageContent = {
  businessName: "Cuidado e Clareza",
  headline: "En la menopausia, la barriga hinchada no es falta de voluntad. Es falta de un plan para esta etapa.",
  subheadline: "Responde un cuestionario corto y recibe tu rutina antiinflamatoria de 7, 15 o 30 días según tu perfil: qué comer, a qué hora y qué hacer en la mañana, la tarde y la noche. Sin dietas rígidas y sin dejar la comida de tu casa.",
  problemStatement: {
    "title": "No es falta de voluntad.",
    "subtitle": "Tu cuerpo cambió las reglas.",
    "text": "Hago lo mismo de siempre, pero ya no funciona.",
    "text2": "En la perimenopausia y la menopausia bajan los estrógenos. Muchas mujeres notan que la digestión se vuelve más lenta, que el sueño se corta y que la barriga se hincha con comidas que antes caían bien. Comer menos o quitar alimentos al azar no ordena nada de eso.",
    "highlight": "Lo que sí puedes cambiar es el orden de tu día: qué va al plato, a qué hora y qué haces por la mañana, la tarde y la noche.",
    "closing": "Eso es lo que organiza Menopausia con Claridad: una rutina antiinflamatoria armada según tu perfil, con un paso claro para cada momento del día.",
    "cta": "Quiero mi rutina antiinflamatoria",
    "checkoutUrl": CHECKOUT_URL
  },
  identification: {
    "title": "¿TE PASA ESTO?",
    "items": [
      "Amaneces ligera y por la tarde el pantalón ya te aprieta",
      "Comes lo mismo que antes y te sientes más hinchada que nunca",
      "Empiezas el lunes con ganas y el miércoles ya no sabes qué preparar",
      "Duermes mal y al día siguiente todo se te antoja",
      "Tienes decenas de consejos guardados y ninguno te dice por dónde empezar hoy"
    ],
    "cta": "Si te reconociste en dos o más, no es falta de voluntad.\nTu cuerpo cambió, y tu rutina también puede cambiar."
  },
  productShowcase: {
    "eyebrow": "CÓMO FUNCIONA",
    "title": "Tu rutina antiinflamatoria, armada según tu perfil.",
    "description": "No recibes un PDF para leer algún día. Respondes un cuestionario de hábitos, el programa identifica tu perfil —Desinflamación, Sincronización o Vitalidad— y arma tu rutina con un paso para cada momento del día. Las decisiones ya vienen listas.",
    "moments": [
      {
        "title": "Mañana — empezar sin improvisar",
        "text": "El primer paso del día y una receta del Banco para elegir por gusto, tiempo y tolerancia."
      },
      {
        "title": "Tarde — llegar a la cena con plan",
        "text": "Un paso posible en la tarde, la hora en que más aprietan el cansancio y el antojo."
      },
      {
        "title": "Noche — cerrar el día con orden",
        "text": "Actividades de noche y materiales de descanso para cuidar tu sueño desde la tarde."
      }
    ],
    "steps": [
      "Respondes el cuestionario de hábitos.",
      "Eliges cuánto dura tu rutina: 7, 15 o 30 días.",
      "Cada día consultas tus pasos de mañana, tarde y noche y los marcas al cumplirlos."
    ],
    "items": [
      "Lo abres desde el navegador de tu celular, sin instalar nada.",
      "La rutina avanza por etapas: empieza por tus horarios de luz y descanso y va sumando alimentación y movimiento."
    ],
    "closing": "No es una dieta ni un tratamiento. Es tu día ordenado, con el paso de cada momento ya decidido. No sustituye una consulta médica.",
    "image": "/app-mockup.webp"
  },
  whyItWorks: {
    title: "Porque en esta etapa, seguir haciendo lo mismo ya no alcanza",
    description: "Durante años, tu cuerpo respondió a ciertos hábitos. Pero la menopausia marca un cambio. Y cuando el cuerpo cambia, la forma de cuidarlo también necesita cambiar.",
    items: [
      "Comprender qué alimentos apoyar hoy",
      "Identificar combinaciones que te hacen sentir más estable",
      "Reducir excesos sin prohibiciones",
      "Crear una rutina posible, sin agotamiento"
    ],
    closing: "No se trata de hacerlo perfecto. Se trata de hacerlo más consciente y más amable. Pequeños ajustes. Más claridad. Más sensación de control."
  },
  dailyRoutine: {
    title: "Una app que simplifica tu día a día",
    subtitle: "TU ALIADA DE BOLSILLO",
    description: "Olvídate de las listas interminables y la confusión. Con la App Menopausia Con Claridad, transformamos grandes cambios en pequeños pasos diarios.",
    items: [
      "Checklist diario de autocuidado",
      "Recordatorios amables de hidratación",
      "Sugerencias de comidas antiinflamatorias",
      "Pausas de respiración guiadas",
      "Organización sin estrés"
    ],
    closing: "Porque cuando tu rutina se ordena, tu mente se calma.",
    image: "/app-mockup.webp"
  },
  guideContents: {
    title: "Qué vas a encontrar dentro de la guía",
    items: [
      { bold: "Guía de alimentación antiinflamatoria,", text: "pensada específicamente para esta etapa de la vida" },
      { bold: "Recetas simples y accesibles,", text: "para el día a día, sin ingredientes difíciles" },
      { bold: "Orientación clara sobre combinaciones de alimentos,", text: "para facilitar tus comidas" },
      { bold: "Ideas prácticas para organizar tu rutina,", text: "incluso en días de cansancio" },
      { bold: "Enfoque realista,", text: "sin dietas estrictas ni exigencias imposibles" },
      { bold: "Acceso digital inmediato,", text: "para leer a tu ritmo, cuando lo necesites" }
    ],
    closing: "Todo fue creado pensando en mujeres reales, con poco tiempo, poco descanso y muchas responsabilidades.\n\nNada de extremos. Nada de presión.\nSolo claridad y apoyo para atravesar esta etapa con más tranquilidad."
  },
  recipes: {
    title: "Recetas pensadas para el día a día",
    cards: [
      {
        image: "/recipe-bowl.webp", // Healthy bowl/simple meal
        text: "Opciones simples, nutritivas y fáciles."
      },
      {
        image: "/recipe-salad.webp", // Fresh salad components
        text: "Ingredientes accesibles para el día a día."
      },
      {
        image: "/recipe-breakfast.webp", // Simple nutritious breakfast/snack
        text: "Preparaciones posibles, incluso en días de poco ánimo."
      }
    ],
    items: [
      "Comidas que no exigen perfección.",
      "Ingredientes fáciles de encontrar.",
      "Preparaciones simples, incluso en días de poco ánimo.",
      "La idea no es cambiar tu vida de un día para otro. Es hacer más fácil cuidarte cuando el cuerpo pide apoyo."
    ]
  },
  realTestimonials: { title: "", subtitle: "", items: [], closing: "" },
  bonuses: {
    title: "Bonos exclusivos para complementar tu guía",
    items: [
      {
        title: "Bono 1 — Los 7 Enemigos de la Menopausia",
        description: "Descubre qué alimentos y hábitos ocultos están empeorando tus síntomas sin que te des cuenta."
      },
      {
        title: "Bono 2 — Nutrientes Clave en la Menopausia",
        description: "Una guía directa sobre qué vitaminas y minerales necesita tu cuerpo ahora para proteger tus huesos y energía."
      },
      {
        title: "Bono 3 — Reset del Ritmo Circadiano",
        description: "Estrategias simples para volver a regular tu reloj biológico y recuperar el sueño profundo."
      },
      {
        title: "Bono 4 — Rutinas de Fuerza (15 Minutos)",
        description: "Ejercicios breves y seguros para activar tu metabolismo y cuidar tu masa muscular, sin gimnasio."
      }
    ],
    closing: "Herramientas prácticas para tu día a día, incluidas en tu acceso."
  },
  simplePricing: {
    "eyebrow": "TODO EN UN SOLO ACCESO",
    "title": "Tu rutina antiinflamatoria y todo lo que la acompaña.",
    "subtitle": "Un solo acceso, desde tu celular: la rutina según tu perfil y los materiales para llevarla a tu mesa y a tu día.",
    "stack": [
      {
        "title": "Tu rutina de 7, 15 o 30 días según tu perfil",
        "text": "pasos de mañana, tarde y noche a partir de tus respuestas al cuestionario, con seguimiento de lo que vas cumpliendo."
      },
      {
        "title": "Banco de Recetas (84 páginas)",
        "text": "recetas antiinflamatorias con ingredientes, preparación y opciones de adaptación en las recetas que las incluyen, para elegir por gusto, tiempo y tolerancia."
      },
      {
        "title": "La guía Menopausia con Claridad",
        "text": "qué cambió en esta etapa y cómo ajustar comida, sueño y energía sin culpa."
      },
      {
        "title": "Los 7 Enemigos de la Menopausia",
        "text": "los alimentos y hábitos que suelen pesar más en esta etapa y cómo reconocerlos en tu día."
      },
      {
        "title": "Nutrientes Clave en la Menopausia",
        "text": "qué nutrientes merecen atención ahora y dónde encontrarlos en comida de verdad."
      },
      {
        "title": "Reset del Ritmo Circadiano",
        "text": "cómo ordenar tus horarios de luz, comida y descanso desde la tarde."
      },
      {
        "title": "Rutinas de Fuerza de 15 minutos",
        "text": "ejercicios breves para hacer en casa, sin gimnasio."
      }
    ],
    "anchor": "Todo esto en un solo acceso, desde el navegador de tu celular, sin instalar aplicaciones. Sin suscripción: un pago único y acceso de por vida, para volver a tu rutina y a tus materiales cuando los necesites. Menos que una cena fuera de casa, una sola vez.",
    "siSolo": [
      "Si solo te dijera qué preparar hoy sin prohibirte la comida de tu casa, ¿valdría US$ 19,90?",
      "Si solo te ordenara la mañana, la tarde y la noche durante los próximos 30 días, ¿valdría US$ 19,90?",
      "Si solo te diera un lugar por dónde empezar mañana, ¿valdría US$ 19,90?"
    ],
    "price": "US$ 19,90",
    "cta": "Quiero mi rutina antiinflamatoria",
    "details": "Pago único · Acceso de por vida · Acceso digital inmediato · Garantía de 7 días",
    "checkoutUrl": CHECKOUT_URL
  },
  guarantee: {
    title: "Garantía de 7 días con Hotmart",
    text: "Revisa tu rutina, la guía y los materiales con calma. Si no es lo que necesitas, puedes solicitar la devolución dentro de los 7 días de garantía, según las condiciones de compra de Hotmart.",
    items: [
      "Acceso inmediato",
      "Acceso de por vida",
      "Pago seguro",
      "Sin suscripciones"
    ]
  },
  audience: {
    "forYou": {
      "title": "Es para ti si:",
      "items": [
        "Te sientes hinchada o pesada y quieres ordenar lo que comes sin vivir a dieta",
        "Buscas un plan con principio y fin: 7, 15 o 30 días",
        "Prefieres pasos posibles en vez de reglas extremas",
        "Quieres seguir comiendo en la mesa de tu familia"
      ]
    },
    "notForYou": {
      "title": "No es para ti si:",
      "items": [
        "Buscas una cura, un tratamiento o resultados garantizados",
        "Esperas bajar de peso o eliminar síntomas en un plazo prometido",
        "Quieres un plan médico individual o reemplazar a tu profesional de salud",
        "Prefieres una dieta rígida de prohibiciones en vez de adaptar tu plato"
      ]
    }
  },
  faq: {
    "items": [
      {
        "question": "¿Qué estoy comprando?",
        "answer": "Acceso al programa digital Menopausia con Claridad: una rutina antiinflamatoria educativa según tu perfil, el Banco de Recetas, la guía y contenidos de nutrientes, descanso y fuerza. Todo lo incluido está detallado en esta página."
      },
      {
        "question": "¿Cuánto dura la rutina?",
        "answer": "Tú eliges al empezar: 7, 15 o 30 días. Cada día tiene sus pasos de mañana, tarde y noche, y puedes marcar lo que vas cumpliendo."
      },
      {
        "question": "¿Me va a quitar la hinchazón?",
        "answer": "El programa te da recetas y una secuencia educativa de hábitos pensada para esta etapa. No trata la hinchazón ni garantiza eliminarla, y no promete un plazo para cambios en síntomas o apariencia. Las molestias persistentes deben valorarse con un profesional de salud."
      },
      {
        "question": "¿Cómo se adapta la rutina a mi perfil?",
        "answer": "Tus respuestas al cuestionario orientan el perfil (Desinflamación, Sincronización o Vitalidad) y a partir de eso consultas pasos organizados para el día. No es un diagnóstico ni un plan médico individual."
      },
      {
        "question": "¿Tengo que dejar las tortillas, el pan o la comida de mi casa?",
        "answer": "No. Las recetas del Banco usan ingredientes de todos los días y varias incluyen opciones de adaptación, para ajustar el plato que ya conoces en vez de renunciar a él."
      },
      {
        "question": "¿Necesito instalar una aplicación?",
        "answer": "No. El programa se abre desde el navegador de tu celular. Consultas tu rutina y tus materiales desde tu acceso digital."
      },
      {
        "question": "¿Por qué elegirlo si puedo encontrar recetas gratis?",
        "answer": "Las recetas gratuitas pueden ser útiles. La diferencia aquí es el orden: una rutina según tu perfil que organiza mañana, tarde y noche, y un Banco de Recetas que acompaña esa rutina. No necesitas leerlo todo para empezar por una comida y una actividad."
      },
      {
        "question": "¿Sirve si apenas estoy empezando a notar cambios?",
        "answer": "Sí. El contenido también está dirigido a mujeres en perimenopausia que empiezan a notar cambios y quieren organizar sus cuidados con más claridad."
      },
      {
        "question": "¿El pago es mensual? ¿Hay productos adicionales?",
        "answer": "El precio es US$ 19,90 en un único pago, con acceso de por vida y sin suscripción. Los productos adicionales que se ofrezcan por separado en el checkout son opcionales y tienen su propio precio; no forman parte de esta oferta."
      },
      {
        "question": "¿Cómo funciona la garantía?",
        "answer": "Tienes 7 días para conocer el programa y solicitar la devolución conforme a las condiciones de compra de Hotmart."
      },
      {
        "question": "¿Esto reemplaza una consulta médica?",
        "answer": "No. Es contenido educativo sobre alimentación y organización diaria. Si tienes síntomas intensos, condiciones de salud o usas medicación, consulta a tu médica o nutricionista."
      }
    ],
    "closing": "Que mañana, cuando el pantalón empiece a apretar, ya sepas qué paso sigue. Responde el cuestionario y empieza por una comida y una actividad.",
    "cta": "Quiero mi rutina antiinflamatoria",
    "checkoutUrl": CHECKOUT_URL
  },
  heroImage: "/app-rutina-real.webp",
  features: [
    { id: '1', title: 'Alívio Natural', description: 'Entenda quais alimentos ajudam a suavizar os picos de calor e o suor noturno.', icon: 'Heart' },
    { id: '2', title: 'Mente Serena', description: 'Como a nutrição pode ajudar a dissipar o nevoeiro mental e a irritabilidade.', icon: 'Brain' },
    { id: '3', title: 'Energia Real', description: 'Recupere o vigor diário sem precisar de estimulantes ou dietas restritivas.', icon: 'Zap' }
  ],
  pricing: [],
  testimonials: [],
  ctaText: "Quiero mi rutina antiinflamatoria"

};

const App: React.FC = () => {
  const [content, setContent] = useState<LandingPageContent>(INITIAL_CONTENT);
  const [isGenerating, setIsGenerating] = useState(false);

  return (
    <div className="min-h-screen relative bg-white selection:bg-amber-100 selection:text-amber-900">
      {isGenerating && (
        <div className="fixed inset-0 z-[100] bg-[#0f1115]/98 backdrop-blur-xl flex flex-col items-center justify-center text-center p-8">
          <div className="w-16 h-16 border-4 border-amber-500/10 border-t-amber-500 rounded-full animate-spin mb-6"></div>
          <h2 className="text-xl font-bold text-white uppercase tracking-[0.2em]">Sincronizando...</h2>
        </div>
      )}



      <CountdownTimer />
      <div className="h-10" />
      <main>
        <Hero
          headline={content.headline}
          subheadline={content.subheadline}
          ctaText={content.ctaText}
          image={content.heroImage}
          proof={BUYERS_PROOF}
        />

        <IdentificationSection
          content={content.identification}
        />

        <ProblemSection
          content={content.problemStatement}
        />

        <ProductShowcase
          content={content.productShowcase}
        />

        <RoutineExample />

        <SimplePricing
          content={content.simplePricing}
        />

        <GuaranteeSection
          content={content.guarantee}
        />

        <WrongPathSection />

        <PreviewSection />

        <DeliverablesSection />
        <RecipeExample />

        <ComparisonSection />

        <ObjectionsSection />

        <AudienceSection
          content={content.audience}
        />

        <FAQSection
          content={content.faq}
        />

        {/* 
        <section className="py-24 bg-[#0f1115] text-white relative border-y-4 border-amber-500">
           ... (removed old quote section) ...
        </section>
        <Testimonials testimonials={content.testimonials} />
        <Pricing pricing={content.pricing} />
        <section className="py-16 bg-slate-50 text-center border-t border-slate-100">
           ... (removed old trust badges, simple pricing component handles trust if needed or we can re-add) ...
        </section>
        */}
      </main>




    </div >
  );
};

export default App;
