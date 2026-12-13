import React from 'react';
import './LibrarySections.css';

const LibrarySections: React.FC = () => (
  <div className="delivery-library">
    <section id="biblioteca" aria-labelledby="library-title" className="library-main">
      <div className="library-container">
        <header className="library-heading">
          <p className="library-eyebrow">PARA VOLVER CUANDO LO NECESITES</p>
          <h2 id="library-title">Además de tu rutina, tienes una <em>biblioteca para consultar</em></h2>
          <p>La rutina te ayuda a organizar el día. La guía y los materiales digitales te permiten detenerte en un tema, buscar una idea y leer a tu ritmo.</p>
        </header>
        <div className="library-core-grid">
          <article className="library-recipes">
            <figure className="library-recipe-photo">
              <img src="/library/recetas-menopausia.webp" alt="Imagen de alimentos incluida en el banco de recetas actual" width="770" height="1088" loading="lazy" />
              <figcaption>Imagen ilustrativa del material actual</figcaption>
            </figure>
            <div className="library-card-copy">
              <p className="library-eyebrow">Banco de recetas · Partes 1 y 2</p>
              <h3>Una idea para tu próxima comida</h3>
              <p>Consulta ideas de desayunos, ingredientes y preparaciones como huevos con espinaca y aguacate. Un apoyo práctico cuando no sabes por dónde empezar.</p>
              <details className="library-sample">
                <summary>Ver una muestra del banco actual <span aria-hidden="true">＋</span></summary>
                <figure>
                  <img src="/library/receta-excerpt.webp" alt="Fragmento real: ingredientes y preparación de huevos revueltos con espinaca y aguacate" width="672" height="668" loading="lazy" />
                  <figcaption>Fragmento de la página 3, Parte 1. La biblioteca combina preparaciones desarrolladas e ideas breves; las dos partes comparten opciones.</figcaption>
                </figure>
              </details>
            </div>
          </article>
          <article className="library-guide">
            <figure>
              <img src="/library/guia-cover.webp" alt="Portada actual de la guía Menopausia con Claridad" width="834" height="1179" loading="lazy" />
              <figcaption>Portada del PDF actual</figcaption>
            </figure>
            <div className="library-card-copy">
              <p className="library-eyebrow">TU GUÍA PRINCIPAL</p>
              <h3>Entender antes de cambiar</h3>
              <p>Lecturas sobre alimentación, hábitos cotidianos y cuidados en esta etapa. Para conectar lo que lees con pequeños pasos en tu rutina.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
    <section id="materiales-incluidos" aria-labelledby="support-title" className="library-support">
      <div className="library-container">
        <header className="library-heading">
          <p className="library-eyebrow">BONOS DE LA BIBLIOTECA BASE</p>
          <h2 id="support-title">Materiales de apoyo <em>incluidos</em></h2>
          <p>Cuatro temas para consultar según lo que quieras explorar. No tienes que leerlos todos de una vez.</p>
        </header>
        <div className="library-support-grid">
          {[
            { title: 'Hábitos de alimentación', label: 'OBSERVAR LO COTIDIANO', image: 'bonus-enemigos', description: 'Un punto de partida para revisar elecciones habituales y consultar propuestas de sustitución de alimentos.', document: 'Material: Los 7 Enemigos' },
            { title: 'Movimiento y fuerza', label: 'CONOCER LOS EJERCICIOS', image: 'bonus-fuerza', description: 'Rutinas con ejercicios, series y repeticiones para consultar. Adapta la actividad con orientación profesional si la necesitas.', document: 'Material: Rutinas de Fuerza' },
            { title: 'Nutrientes en tus comidas', label: 'APRENDER SOBRE ALIMENTOS', image: 'bonus-nutrientes', description: 'Información sobre nutrientes y sus fuentes alimentarias. Para leer con más contexto, no para automedicarte con suplementos.', document: 'Material: Nutrientes Clave' },
            { title: 'Hábitos de descanso', label: 'OBSERVAR TUS NOCHES', image: 'bonus-ritmo', description: 'Lecturas y registros para observar horarios y hábitos de sueño. Una ayuda para organizarte, sin prometer dormir mejor en un plazo.', document: 'Material: Hábitos de sueño · Ritmo' }
          ].map((item) => (
            <article key={item.image} className="library-support-card">
              <img src={`/library/${item.image}.webp`} alt={`Imagen ilustrativa del material ${item.document.replace('Material: ', '')}`} width="770" height="1088" loading="lazy" />
              <div className="library-card-copy">
                <p className="library-eyebrow">{item.label}</p>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small className="library-document">{item.document}</small>
              </div>
            </article>
          ))}
        </div>
        <p className="library-preview-note">Vista editorial previa: imágenes extraídas de los materiales actuales, no nuevas portadas. Los títulos de tema describen su uso educativo.</p>
        <div className="library-included">
          <strong>Tu webapp de rutina por perfil + 7 PDFs</strong>
          <p>Guía principal, banco de recetas en dos partes y cuatro materiales de apoyo. Todo en formato digital.</p>
          <p>Los productos adicionales de pago se ofrecen por separado y no forman parte de esta biblioteca base.</p>
        </div>
        <p className="library-preview-note">Contenido educativo. No diagnostica, trata síntomas ni sustituye la atención médica, nutricional o de ejercicio individual.</p>
      </div>
    </section>
  </div>
);

export default LibrarySections;
