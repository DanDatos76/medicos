import React, { useState } from 'react';
import '../styles/Faq.css';

const faqs = [
  {
    question: '¿Qué es una consulta médica virtual?',
    answer: 'Es una atención médica realizada a través de videollamada o chat, sin necesidad de asistir físicamente a un consultorio.'
  },
  {
    question: '¿Los médicos virtuales están certificados?',
    answer: 'Sí, todos los profesionales que atienden virtualmente están matriculados y habilitados legalmente para ejercer la medicina.'
  },
  {
    question: '¿Puedo recibir una receta médica en una consulta virtual?',
    answer: 'Sí, los médicos pueden emitir recetas electrónicas válidas para ser presentadas en farmacias habilitadas.'
  },
  {
    question: '¿Qué especialidades están disponibles en la atención virtual?',
    answer: 'Hay múltiples especialidades disponibles como clínica médica, pediatría, dermatología, psicología, entre otras.'
  },
  {
    question: '¿Es segura la información que comparto en la consulta?',
    answer: 'Absolutamente. Toda la información está protegida bajo estrictas normas de confidencialidad y protección de datos.'
  },
  {
    question: '¿Puedo pedir un certificado médico en una consulta virtual?',
    answer: 'Sí, siempre que el profesional lo considere clínicamente justificado, podrá emitir un certificado digital.'
  },
  {
    question: '¿Cómo reservo un turno para una consulta virtual?',
    answer: 'Solo tenés que ingresar al sistema, elegir especialidad, médico disponible y horario. Confirmás y listo.'
  }
];

const Faq = () => {
  const [openIndex, setOpenIndex] = useState(0); // La primera pregunta está abierta por defecto

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2>Frequently asked questions</h2>
      <div className="faq-list">
        {faqs.map((item, index) => (
          <div key={index} className="faq-item">
            <div className="faq-question" onClick={() => toggle(index)}>
              <span className={openIndex === index ? 'bold' : ''}>{item.question}</span>
              <span className="icon">{openIndex === index ? '−' : '+'}</span>
            </div>
            {openIndex === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faq;
