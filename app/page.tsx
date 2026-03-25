"use client";

import { useState } from "react";

const questions = [
  {
    question: "Es sábado por la mañana. ¿Qué estás haciendo?",
    options: [
      { emoji: "🏃", text: "Yendo al gym o corriendo — soy muy disciplinado/a", profile: "urgente" },
      { emoji: "☕", text: "Tomando café mientras reviso mis inversiones", profile: "inversionista" },
      { emoji: "📦", text: "Desempacando cajas en mi nuevo apartamento", profile: "reubicado" },
      { emoji: "📱", text: "Scrolleando Zillow sin ningún plan concreto", profile: "indeciso" },
      { emoji: "🏠", text: "Soñando con cómo decoraría mi propia casa", profile: "primerizo" },
    ],
  },
  {
    question: "¿Cuál es tu mayor preocupación al comprar?",
    options: [
      { emoji: "⏰", text: "No encontrar algo a tiempo", profile: "urgente" },
      { emoji: "📉", text: "Que la propiedad no suba de valor", profile: "inversionista" },
      { emoji: "🗺️", text: "No conocer bien la zona", profile: "reubicado" },
      { emoji: "😰", text: "No saber si estoy tomando la decisión correcta", profile: "indeciso" },
      { emoji: "💸", text: "Entender todo el proceso y los costos", profile: "primerizo" },
    ],
  },
  {
    question: "¿Cómo describes tu situación financiera hoy?",
    options: [
      { emoji: "💪", text: "Lista para actuar, tengo pre-aprobación", profile: "urgente" },
      { emoji: "📊", text: "Analizo números constantemente", profile: "inversionista" },
      { emoji: "🌎", text: "Estable pero en transición por el cambio de ciudad", profile: "reubicado" },
      { emoji: "🤔", text: "Todavía evaluando si es el momento correcto", profile: "indeciso" },
      { emoji: "🌱", text: "Estoy ahorrando y construyendo mi crédito", profile: "primerizo" },
    ],
  },
  {
    question: "¿Qué tipo de contenido consumes sobre real estate?",
    options: [
      { emoji: "🔥", text: 'Videos de "cómo cerrar rápido"', profile: "urgente" },
      { emoji: "📈", text: "Análisis de mercado y cap rates", profile: "inversionista" },
      { emoji: "🏙️", text: "Guías de vecindarios y ciudades nuevas", profile: "reubicado" },
      { emoji: "💭", text: '"¿Debo comprar o rentar?" — siempre ese dilema', profile: "indeciso" },
      { emoji: "📚", text: "Guías para compradores primerizos", profile: "primerizo" },
    ],
  },
  {
    question: "¿En qué plazo quieres tener las llaves en la mano?",
    options: [
      { emoji: "🚀", text: "Ya. Ayer si pudiera", profile: "urgente" },
      { emoji: "🗓️", text: "En 3-6 meses, cuando salga la oportunidad correcta", profile: "inversionista" },
      { emoji: "📅", text: "En 2-3 meses, cuando termine mi reubicación", profile: "reubicado" },
      { emoji: "❓", text: "No sé, cuando me sienta listo/a", profile: "indeciso" },
      { emoji: "🎯", text: "En 6-12 meses, quiero hacerlo bien", profile: "primerizo" },
    ],
  },
];

const results: Record<string, { title: string; description: string; cta: string; image: string; color: string }> = {
  primerizo: {
    title: "El Comprador Primerizo",
    description: "Estás dando uno de los pasos más importantes de tu vida. La buena noticia: no tienes que hacerlo solo/a. Te guiamos paso a paso desde la pre-aprobación hasta el cierre, con paciencia y claridad en cada etapa.",
    cta: "Empieza tu camino hacia tu primera casa con nosotros",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600&q=80",
    color: "#8B7355",
  },
  inversionista: {
    title: "El Inversionista",
    description: "Piensas en números, ROI y cap rate antes que en decoración. Eso nos encanta. Te conectamos con propiedades de inversión con potencial real en el mercado actual.",
    cta: "Hablemos de oportunidades de inversión hoy",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
    color: "#5C6B4E",
  },
  reubicado: {
    title: "El Reubicado",
    description: "Mudarse a una ciudad nueva puede ser emocionante y abrumador al mismo tiempo. Somos tu guía local — te ayudamos a encontrar el vecindario perfecto para tu nuevo capítulo.",
    cta: "Cuéntanos a dónde te mudas y empecemos",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
    color: "#4A7B9D",
  },
  urgente: {
    title: "El Comprador Urgente",
    description: "Tienes una fecha límite y necesitas resultados. Sabemos cómo movernos rápido sin sacrificar calidad. Estamos listos para actuar contigo desde el primer día.",
    cta: "Contáctanos hoy — el tiempo es clave",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
    color: "#B85C38",
  },
  indeciso: {
    title: "El Explorador",
    description: "No estás seguro/a si es el momento correcto, y eso está perfectamente bien. Te ayudamos a explorar tus opciones sin presión, para que cuando decidas, lo hagas con confianza total.",
    cta: "Agenda una conversación sin compromiso",
    image: "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=600&q=80",
    color: "#7B6B8D",
  },
};

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({
    primerizo: 0, inversionista: 0, reubicado: 0, urgente: 0, indeciso: 0,
  });
  const [selected, setSelected] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [pendingResult, setPendingResult] = useState<string | null>(null);

  const handleSelect = (profile: string) => {
    setSelected(profile);
  };

  const handleNext = () => {
    if (!selected) return;
    const newScores = { ...scores, [selected]: scores[selected] + 1 };
    setScores(newScores);
    setSelected(null);

    if (current + 1 >= questions.length) {
      const winner = Object.entries(newScores).sort((a, b) => b[1] - a[1])[0][0];
      setPendingResult(winner);
      setShowForm(true);
    } else {
      setCurrent(current + 1);
    }
  };

  const handleFormSubmit = () => {
    setShowForm(false);
    setResult(pendingResult);
  };

  const handleRestart = () => {
    setCurrent(0);
    setScores({ primerizo: 0, inversionista: 0, reubicado: 0, urgente: 0, indeciso: 0 });
    setSelected(null);
    setResult(null);
    setShowForm(false);
    setPendingResult(null);
  };

  if (showForm) {
    return (
      <div style={{ minHeight: "100vh", background: "#f7f3ee", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif" }}>
        <div style={{ maxWidth: "600px", width: "100%", background: "white", borderRadius: "20px", padding: "2.5rem", boxShadow: "0 8px 40px rgba(0,0,0,0.10)" }}>
          <p style={{ color: "#999", fontSize: "0.8rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.5rem", textAlign: "center" }}>Jessica & David Real Estate Agents</p>
          <h2 style={{ fontSize: "1.5rem", color: "#3d2b1f", fontWeight: "bold", marginBottom: "0.5rem", textAlign: "center" }}>¡Ya casi tienes tu resultado!</h2>
          <p style={{ color: "#666", textAlign: "center", marginBottom: "1.5rem", maxWidth: "420px", margin: "0 auto 1.5rem auto", lineHeight: "1.6" }}>Déjanos tus datos para enviarte<br />información personalizada según tu perfil.</p>
          <iframe
            src="https://links.metodoclick.com/widget/form/QlVKCyoSx0ATlFSe6bbf"
            style={{ width: "100%", height: "534px", border: "none", borderRadius: "4px" }}
            id="inline-QlVKCyoSx0ATlFSe6bbf"
            title="Quiz Form"
          />
          <button
            onClick={handleFormSubmit}
            style={{ width: "100%", marginTop: "1rem", padding: "0.75rem", borderRadius: "10px", border: "none", background: "#8B7355", color: "white", fontSize: "0.95rem", cursor: "pointer" }}
          >
            Ver mi resultado →
          </button>
        </div>
      </div>
    );
  }

  if (result) {
    const r = results[result];
    return (
      <div style={{ minHeight: "100vh", background: "#f7f3ee", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif" }}>
        <div style={{ maxWidth: "600px", width: "100%", background: "white", borderRadius: "20px", overflow: "hidden", boxShadow: "0 8px 40px rgba(0,0,0,0.12)" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.image} alt={r.title} style={{ width: "100%", height: "280px", objectFit: "cover" }} />
          <div style={{ padding: "2.5rem" }}>
            <p style={{ color: "#999", fontSize: "0.85rem", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "0.5rem" }}>Tu perfil</p>
            <h2 style={{ fontSize: "2rem", color: r.color, marginBottom: "1rem", fontWeight: "bold" }}>{r.title}</h2>
            <p style={{ color: "#555", lineHeight: "1.8", marginBottom: "2rem", fontSize: "1.05rem" }}>{r.description}</p>
            <div style={{ background: "#f7f3ee", borderRadius: "12px", padding: "1.5rem", marginBottom: "1.5rem" }}>
              <p style={{ color: "#8B7355", fontWeight: "bold", marginBottom: "0.5rem" }}>Jessica & David Real Estate Agents</p>
              <p style={{ color: "#666", fontSize: "0.95rem" }}>{r.cta}</p>
            </div>
            <button
              onClick={() => { setResult(null); setShowForm(true); setPendingResult(result); }}
              style={{ display: "block", width: "100%", background: r.color, color: "white", textAlign: "center", padding: "1rem", borderRadius: "10px", border: "none", fontWeight: "bold", fontSize: "1rem", marginBottom: "1rem", cursor: "pointer" }}
            >
              Contactar ahora
            </button>
            <button
              onClick={handleRestart}
              style={{ width: "100%", background: "transparent", border: `2px solid ${r.color}`, color: r.color, padding: "0.75rem", borderRadius: "10px", cursor: "pointer", fontSize: "0.95rem" }}
            >
              Hacer el quiz de nuevo
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];

  return (
    <div style={{ minHeight: "100vh", background: "#f7f3ee", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "2rem", fontFamily: "Georgia, serif" }}>
      <div style={{ textAlign: "center", marginBottom: "2rem" }}>
        <p style={{ color: "#999", fontSize: "0.8rem", letterSpacing: "3px", textTransform: "uppercase", marginBottom: "0.5rem" }}>Jessica & David Real Estate Agents</p>
        <h1 style={{ fontSize: "1.8rem", color: "#3d2b1f", fontWeight: "bold" }}>¿Qué tipo de comprador eres?</h1>
      </div>

      <div style={{ maxWidth: "600px", width: "100%", background: "white", borderRadius: "20px", padding: "2.5rem", boxShadow: "0 8px 40px rgba(0,0,0,0.10)" }}>
        <div style={{ marginBottom: "2rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.5rem" }}>
            <span style={{ color: "#999", fontSize: "0.85rem" }}>Pregunta {current + 1} de {questions.length}</span>
            <span style={{ color: "#8B7355", fontSize: "0.85rem" }}>{Math.round(((current + 1) / questions.length) * 100)}%</span>
          </div>
          <div style={{ height: "6px", background: "#f0ebe4", borderRadius: "99px" }}>
            <div style={{ height: "100%", width: `${((current + 1) / questions.length) * 100}%`, background: "#8B7355", borderRadius: "99px", transition: "width 0.3s ease" }} />
          </div>
        </div>

        <h2 style={{ fontSize: "1.3rem", color: "#3d2b1f", marginBottom: "1.5rem", lineHeight: "1.5", fontWeight: "bold" }}>{q.question}</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "2rem" }}>
          {q.options.map((opt) => (
            <button
              key={opt.profile}
              onClick={() => handleSelect(opt.profile)}
              style={{
                display: "flex", alignItems: "center", gap: "1rem",
                padding: "1rem 1.25rem", borderRadius: "12px", cursor: "pointer",
                border: selected === opt.profile ? "2px solid #8B7355" : "2px solid #f0ebe4",
                background: selected === opt.profile ? "#fdf6ee" : "white",
                textAlign: "left", fontSize: "0.95rem", color: "#3d2b1f",
                transition: "all 0.2s ease"
              }}
            >
              <span style={{ fontSize: "1.5rem" }}>{opt.emoji}</span>
              <span>{opt.text}</span>
            </button>
          ))}
        </div>

        <button
          onClick={handleNext}
          disabled={!selected}
          style={{
            width: "100%", padding: "1rem", borderRadius: "12px", border: "none",
            background: selected ? "#8B7355" : "#d4c5b5", color: "white",
            fontSize: "1rem", fontWeight: "bold", cursor: selected ? "pointer" : "not-allowed",
            transition: "background 0.2s ease"
          }}
        >
          {current + 1 === questions.length ? "Ver mi resultado →" : "Siguiente →"}
        </button>
      </div>
    </div>
  );
}
