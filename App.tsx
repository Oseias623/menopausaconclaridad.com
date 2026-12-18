
import React, { useState } from 'react';
import { LandingPageContent } from './types';
import Hero from './components/Hero';
import RealTestimonials from './components/RealTestimonials';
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
import Footer from './components/Footer';
import { withTrackingParams } from './services/tracking';

const CHECKOUT_URL = withTrackingParams(
  'https://pay.hotmart.com/A103597268E?checkoutMode=10'
);

const INITIAL_CONTENT: LandingPageContent = {
  businessName: "Cuidado e Clareza",
  headline: "Cuando la ropa aprieta y ya no sabes qué comer, empieza con claridad.",
  subheadline: "Deja de llegar a la cena con tantos consejos y ninguna decisión. Con Decisiones Listas, tu rutina de mañana, tarde y noche y tus recetas quedan organizadas según tu perfil, sin culpa.",
  problemStatement: {
    title: "El malestar ocupa espacio.",
    subtitle: "Las dudas, también.",
    text: "No es solo que la ropa apriete. Es llegar a la cocina con hambre, consejos guardados y ninguna idea clara sobre qué preparar.",
    text2: "Buscas respuestas. Guardas consejos. Pero llega la hora de comer y vuelve la misma pregunta: “¿Por dónde empiezo hoy?”",
    highlight: "Lo que buscas es saber qué llevar a la práctica hoy.",
    closing: "Quieres sentarte a comer sin convertir cada plato en otra preocupación. Para empezar, necesitas una receta que puedas elegir por gusto, tiempo y tolerancia, y un hábito que quepa en tu día.",
    cta: "Quiero dejar de improvisar",
    checkoutUrl: CHECKOUT_URL
  },
  identification: {
    title: "ESTO ES PARA TI SI HOY:",
    items: [
      "Quieres saber qué comer sin vivir a dieta",
      "Te sientes confundida con tantos consejos sobre menopausia",
      "Buscas una forma simple de organizar tus comidas",
      "Prefieres pasos posibles en vez de reglas extremas",
      "Quieres cuidarte mejor, pero sin presión por hacerlo perfecto"
    ],
    cta: "No necesitas cambiar toda tu vida de un día para otro.\nNecesitas un primer paso claro y posible."
  },
  productShowcase: {
    eyebrow: "EL MECANISMO",
    title: "Decisiones Listas: tu día en 3 momentos, sin culpa.",
    description: "No te faltan consejos. Te faltan decisiones tomadas antes de que llegue el hambre, el cansancio o la noche. Por eso Menopausia con Claridad organiza tu cuidado en tres momentos —mañana, tarde y noche— y te deja la decisión de cada uno lista para consultar, según tu perfil.",
    moments: [
      { title: "Mañana — empezar sin improvisar", text: "Tu rutina te muestra el primer paso del día y el Banco de Recetas te ayuda a elegir qué preparar por gusto, tiempo y tolerancia." },
      { title: "Tarde — no llegar vacía a la cena", text: "Un paso posible en la tarde para que la pregunta de las 19h no te encuentre sin plan." },
      { title: "Noche — cerrar el día con orden", text: "Actividades de noche organizadas en tu rutina y materiales de descanso para revisar tus horarios con calma." }
    ],
    steps: [
      "Respondes el cuestionario de hábitos.",
      "Recibes tu rutina de mañana, tarde y noche según tu perfil.",
      "Eliges una receta del Banco y un paso del día. Empiezas por ahí, sin cambiarlo todo de una vez."
    ],
    items: [
      "Consulta tu rutina desde el celular, sin instalar nada.",
      "Elige una receta del Banco por gusto y tiempo disponible; consulta sus ingredientes, preparación y las adaptaciones que incluya."
    ],
    closing: "No es otra lista de prohibiciones. Es tu día ordenado en tres momentos, con la decisión lista antes de que la necesites. No sustituye una consulta médica: es una herramienta práctica para ayudarte a salir de la confusión y empezar con más claridad.",
    image: "/app-mockup.webp"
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
  realTestimonials: {
    title: "Lo que dicen mujeres que ya usan el webapp",
    subtitle: "Experiencias reales. Sin exageros. Sin promesas.",
    items: [
      { quote: "No me solucionó todo de un día para otro, pero hoy me siento mucho más organizada. Antes comía sin saber si me ayudaba o no.", author: "María, 49 años" },
      { quote: "Lo que más me gustó es que no te exige perfección. Estoy cansada y esta guía entiende eso.", author: "Claudia, 52 años" },
      { quote: "Me dio claridad. Y eso, en esta etapa, ya es muchísimo.", author: "Laura, 47 años" },
      { quote: "No es milagro, pero es real. Hoy me siento menos perdida con mi alimentación.", author: "Patricia, 50 años" },
      { quote: "Es simple, posible y sin presión. Justo lo que necesitaba.", author: "Ana, 46 años" },
      { quote: "Me gustó que no promete cosas imposibles. Es una guía para mujeres reales.", author: "Verónica, 54 años" },
      { quote: "Ahora sé qué comer y qué evitar. Antes era pura confusión.", author: "Isabel, 48 años" },
      { quote: "Las recetas son fáciles y no me estresan. Incluso en días de poco ánimo, consigo hacerlas.", author: "Marta, 51 años" },
      { quote: "Me sentí capaz. No perfecta, capaz.", author: "Daniela, 45 años" },
      { quote: "Ingredientes normales, comida real. Eso hace toda la diferencia.", author: "Rosa, 56 años" },
      { quote: "Me ayudó a organizar mis comidas sin drama.", author: "Silvia, 49 años" },
      { quote: "Pensé que era solo otro ebook, pero me sorprendió por lo claro que es.", author: "Carmen, 53 años" },
      { quote: "Voy despacio, pero me siento acompañada.", author: "Natalia, 48 años" },
      { quote: "No me juzga. Eso ya me ganó.", author: "Teresa, 55 años" },
      { quote: "Es como tener una guía tranquila en casa.", author: "Paula, 46 años" }
    ],
    closing: "Cada cuerpo es diferente. Pero tener orientación clara hace toda la diferencia."
  },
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
    eyebrow: "TODO EN UN SOLO ACCESO",
    title: "Menos dudas frente al refrigerador. Más claridad para cuidarte cada día.",
    subtitle: "Esto es lo que reúne Menopausia con Claridad en un solo acceso: del consejo a una decisión que puedes llevar a tu mesa y a tu día.",
    stack: [
      { title: "Tu rutina según tu perfil", text: "mañana, tarde y noche, a partir de tus respuestas al cuestionario. Decisiones Listas para consultar en cada momento del día." },
      { title: "Banco de Recetas (84 páginas)", text: "ingredientes, preparación y opciones de adaptación en las recetas que las incluyen, para elegir por gusto, tiempo y tolerancia." },
      { title: "La guía Menopausia con Claridad", text: "el mapa para entender qué cambió en esta etapa y ajustar tu rutina sin culpa." },
      { title: "Los 7 Enemigos de la Menopausia", text: "los hábitos que suelen pesar más en esta etapa y cómo reconocerlos en tu día." },
      { title: "Nutrientes Clave en la Menopausia", text: "qué nutrientes merecen atención ahora y dónde encontrarlos en comida de verdad." },
      { title: "Reset del Ritmo Circadiano", text: "cómo ordenar tus horarios de luz, comida y descanso desde la tarde." },
      { title: "Rutinas de Fuerza", text: "contenido de fuerza y movimiento para tu cuidado diario." }
    ],
    anchor: "Todo esto en un solo acceso, desde el navegador de tu celular, sin instalar aplicaciones. Y sin suscripción: no es un pago que se renueva cada mes mientras decides. Es un pago único, y el acceso es de por vida, para volver a tus materiales cuando los necesites. Menos que una cena fuera de casa, una sola vez.",
    siSolo: [
      "Si solo te ahorrara la pregunta de las 19h —“¿qué preparo hoy?”—, ¿valdría US$ 19,90?",
      "Si solo te ordenara la mañana, la tarde y la noche en tres momentos claros, ¿valdría US$ 19,90?",
      "Si solo te ayudara a sentarte a tu mesa sin convertir cada plato en una lista de prohibiciones, ¿valdría US$ 19,90?"
    ],
    anchorPrice: "US$ 39,90",
    price: "US$ 19,90",
    cta: "Quiero dejar de improvisar",
    details: "Pago único · Acceso de por vida · Acceso digital inmediato · Garantía de 7 días",
    checkoutUrl: CHECKOUT_URL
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
    forYou: {
      title: "Es para ti si:",
      items: [
        "Quieres saber qué comer sin vivir a dieta ni prohibirte la mesa familiar",
        "Llegas a las 19h con hambre, consejos guardados y ninguna decisión",
        "Prefieres pasos posibles y decisiones listas en vez de reglas extremas",
        "Buscas organizar mañana, tarde y noche según tu perfil, sin culpa"
      ]
    },
    notForYou: {
      title: "No es para ti si:",
      items: [
        "Buscas una cura, un tratamiento o resultados garantizados",
        "Esperas bajar de peso o eliminar síntomas en un plazo prometido",
        "Quieres un plan médico individual o reemplazar a tu profesional de salud",
        "Prefieres una dieta rígida de prohibiciones en vez de adaptar tu plato"
      ]
    }
  },
  faq: {
    items: [
      {
            "question": "¿Qué estoy comprando?",
            "answer": "Acceso al programa digital Menopausia con Claridad: una rutina educativa según tu perfil, una guía de alimentación y contenidos de movimiento, nutrientes y descanso. Todo lo incluido está detallado en esta página."
      },
      {
            "question": "¿Necesito instalar una aplicación?",
            "answer": "No. El programa se abre desde el navegador de tu celular. Puedes consultar tu rutina y tus materiales desde tu acceso digital."
      },
      {
            "question": "¿Cómo se adapta la rutina a mi perfil?",
            "answer": "Tus respuestas al cuestionario orientan el perfil y puedes elegir la duración de la rutina. A partir de eso, consultas pasos educativos organizados para el día. No es un diagnóstico ni un plan médico individual."
      },
      {
            "question": "¿Por qué elegirlo si puedo encontrar recetas gratis?",
            "answer": "Las recetas gratuitas pueden ser útiles. La diferencia aquí es cómo se acompañan: el Banco te da ingredientes y preparación; la guía explica cómo elegir por gusto, tiempo y tolerancia; y la rutina según tu perfil organiza actividades de mañana, tarde y noche. No necesitas leerlo todo para empezar por una comida y una actividad."
      },
      {
            "question": "¿Sirve si estoy empezando a notar cambios?",
            "answer": "El contenido también está dirigido a mujeres que empiezan a notar cambios en esta etapa y buscan organizar sus cuidados con más claridad."
      },
      {
            "question": "¿Cómo me ayuda si me preocupa la hinchazón?",
            "answer": "Si ese malestar te ha llevado a preguntarte qué comer o por dónde empezar, el programa te ofrece recetas para elegir comidas y una secuencia educativa de hábitos para el día. No trata la hinchazón ni garantiza eliminarla. Las molestias persistentes y las necesidades individuales deben valorarse con un profesional de salud."
      },
      {
            "question": "¿Qué puedo empezar a hacer después de acceder?",
            "answer": "Puedes responder el cuestionario, conocer tu rutina y elegir una receta del Banco. Empieza por una comida y una actividad del día. Comenzar a usar el programa es distinto de obtener un resultado de salud. No se garantiza un plazo para cambios en síntomas o apariencia."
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
    closing: "Que la próxima vez que abras el refrigerador, sepas por dónde empezar. Conoce tu rutina y encuentra un primer paso para integrar alimentación, descanso y movimiento en tu día.",
    cta: "Quiero dejar de improvisar",
    checkoutUrl: CHECKOUT_URL
  },
  heroImage: "/app-rutina-real.webp",
  features: [
    { id: '1', title: 'Alívio Natural', description: 'Entenda quais alimentos ajudam a suavizar os picos de calor e o suor noturno.', icon: 'Heart' },
    { id: '2', title: 'Mente Serena', description: 'Como a nutrição pode ajudar a dissipar o nevoeiro mental e a irritabilidade.', icon: 'Brain' },
    { id: '3', title: 'Energia Real', description: 'Recupere o vigor diário sem precisar de estimulantes ou dietas restritivas.', icon: 'Zap' }
  ],
  pricing: [],
  testimonials: [],
  ctaText: "Quiero dejar de improvisar"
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
        {/* 1. Hero: headline + CTA + visual real */}
        <Hero
          headline={content.headline}
          subheadline={content.subheadline}
          ctaText={content.ctaText}
          image={content.heroImage}
        />

        {/* Faixa de depoimentos (autorizados pelo dono em 2026-12-18) */}
        <RealTestimonials content={content.realTestimonials} />

        {/* Apoio: problema, identificação e caminho errado */}
        <ProblemSection content={content.problemStatement} />
        <IdentificationSection content={content.identification} />
        <WrongPathSection />

        {/* 2. Demonstração: mecanismo, por dentro e exemplo de rotina */}
        <ProductShowcase content={content.productShowcase} />
        <PreviewSection />
        <RoutineExample />

        {/* 3. Conteúdo incluído: materiais + exemplo real do Banco */}
        <DeliverablesSection />
        <RecipeExample />

        {/* Apoio: comparação, objeções e para quem é */}
        <ComparisonSection />
        <ObjectionsSection />
        <AudienceSection content={content.audience} />

        {/* 4. Oferta · 5. Garantia · 6. FAQ */}
        <SimplePricing content={content.simplePricing} />
        <GuaranteeSection content={content.guarantee} />
        <FAQSection content={content.faq} />
      </main>
      <Footer />




    </div >
  );
};

export default App;
