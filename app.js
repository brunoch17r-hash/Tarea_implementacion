const { useState, useMemo, useEffect } = React;

const PROBLEMATICAS = [
  {
    id: 1,
    titulo: "Scroll Infinito y Dopamina Rápida",
    ambito: "Psicológico",
    riesgo: "Alto",
    datoClave: "+4.5 hrs/día promedio en videos cortos",
    resumen: "Los algoritmos de recompensa variable mantienen el cerebro en búsqueda constante de estímulos inmediatos.",
    explicacion:
      "Las plataformas de videos cortos y redes sociales utilizan sistemas de recompensa impredecible similares a las máquinas tragamonedas. Cada deslizamiento libera microdosis de dopamina, reduciendo la tolerancia al aburrimiento y dificultando tareas que requieren concentración prolongada.",
    senales: [
      "Revisar el teléfono automáticamente sin un motivo claro",
      "Dificultad para leer textos largos o ver una película sin mirar el móvil",
      "Irritabilidad cuando no hay conexión a internet",
    ],
    acciones: [
      "Desactivar notificaciones no esenciales",
      "Establecer límites diarios por aplicación desde ajustes del sistema",
    ],
  },
  {
    id: 2,
    titulo: "FOMO (Miedo a Quedarse Fuera)",
    ambito: "Social",
    riesgo: "Alto",
    datoClave: "68% siente presión por responder al instante",
    resumen: "La necesidad de estar conectado todo el tiempo para no perder eventos, tendencias o validación social.",
    explicacion:
      "En la adolescencia y juventud temprana, la pertenencia al grupo es clave. Las redes amplifican la comparación constante al mostrar versiones editadas de la vida de los demás, generando ansiedad social y dependencia de los 'me gusta' o comentarios.",
    senales: [
      "Ansiedad si un mensaje no recibe respuesta rápida",
      "Comparación constante de apariencia o estilo de vida con influencers",
      "Necesidad de publicar cada actividad para sentir validación",
    ],
    acciones: [
      "Silenciar cuentas que generan comparación negativa",
      "Practicar bloques de desconexión en reuniones presenciales",
    ],
  },
  {
    id: 3,
    titulo: "Alteración del Sueño y Fatiga Crónica",
    ambito: "Salud Física",
    riesgo: "Alto",
    datoClave: "Retraso de hasta 90 min en el ciclo de sueño",
    resumen: "El uso nocturno de pantallas inhibe la melatonina y fragmenta el descanso profundo.",
    explicacion:
      "La luz azul emitida por celulares y tabletas engaña al reloj biológico haciéndole creer que aún es de día. Sumado a la estimulación emocional de chats o videojuegos antes de dormir, provoca insomnio, somnolencia diurna y bajo estado de ánimo.",
    senales: [
      "Quedarse despierto de madrugada navegando sin noción del tiempo",
      "Dificultad extrema para despertar por la mañana",
      "Dolores de cabeza y fatiga visual frecuente",
    ],
    acciones: [
      "Dejar el teléfono cargando fuera de la cama 45 minutos antes de dormir",
      "Activar el filtro de luz cálida a partir de las 8:00 PM",
    ],
  },
  {
    id: 4,
    titulo: "Fragmentación de la Atención Académica",
    ambito: "Académico",
    riesgo: "Medio",
    datoClave: "Toma hasta 23 min recuperar el foco tras una alerta",
    resumen: "La multitarea digital entre estudio, mensajes y redes disminuye la retención de información.",
    explicacion:
      "El cerebro joven no realiza multitarea real, sino cambios rápidos de atención que consumen energía cognitiva. Estudiar con el celular al lado reduce la memoria de trabajo y aumenta el tiempo necesario para completar tareas escolares.",
    senales: [
      "Interrumpir tareas cada 3 o 5 minutos para revisar notificaciones",
      "Procrastinación prolongada antes de iniciar deberes",
      "Sensación de haber estudiado horas sin haber avanzado",
    ],
    acciones: [
      "Aplicar bloques de estudio de 25 minutos con el móvil en modo avión",
      "Usar espacios de estudio libres de pantallas secundarias",
    ],
  },
  {
    id: 5,
    titulo: "Aislamiento y Sustitución del Vínculo Presencial",
    ambito: "Social",
    riesgo: "Medio",
    datoClave: "Menor práctica de habilidades de comunicación cara a cara",
    resumen: "Preferir la interacción mediada por pantallas frente a conversaciones presenciales.",
    explicacion:
      "Aunque la tecnología conecta a distancia, el exceso puede reemplazar la convivencia física con familia y amigos, debilitando la empatía, la lectura del lenguaje no verbal y la resolución saludable de conflictos en persona.",
    senales: [
      "Evitar reuniones familiares o salidas por quedarse en línea",
      "Incomodidad o inseguridad al conversar sin un dispositivo de por medio",
      "Pérdida de interés en deportes o pasatiempos fuera de casa",
    ],
    acciones: [
      "Acordar comidas libres de celulares en casa",
      "Retomar actividades grupales presenciales (deporte, arte, talleres)",
    ],
  },
  {
    id: 6,
    titulo: "Videojuegos Compulsivos y Microtransacciones",
    ambito: "Psicológico",
    riesgo: "Medio",
    datoClave: "Sistemas de rachas y recompensas diarias",
    resumen: "Mecánicas diseñadas para prolongar partidas y castigar la ausencia con pérdida de progreso.",
    explicacion:
      "Muchos juegos actuales integran misiones diarias, pases de batalla y cajas de botín que convierten el entretenimiento en una obligación diaria, desplazando responsabilidades, descanso y convivencia.",
    senales: [
      "Jugar por obligación para 'no perder la racha' aunque ya no divierta",
      "Enojo intenso al ser interrumpido durante una partida",
      "Gasto impulsivo en artículos virtuales",
    ],
    acciones: [
      "Definir horarios fijos de juego después de cumplir responsabilidades",
      "Desactivar compras dentro de aplicaciones",
    ],
  },
];

const AMBITOS = ["Todos", "Psicológico", "Social", "Salud Física", "Académico"];

const PREGUNTAS_TEST = [
  "¿Lo primero que haces al despertar y lo último antes de dormir es revisar el celular?",
  "¿Sientes ansiedad, aburrimiento intenso o irritabilidad si olvidas tu teléfono o no tienes internet?",
  "¿Has perdido horas de sueño por quedarte viendo videos, redes sociales o jugando?",
  "¿Interrumpes tus tareas escolares o conversaciones presenciales por revisar notificaciones?",
  "¿Has intentado reducir tu tiempo en pantalla sin lograr mantenerlo más de unos días?",
];

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [ambitoActivo, setAmbitoActivo] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [detalleActivo, setDetalleActivo] = useState(null);
  const [respuestasTest, setRespuestasTest] = useState({});

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add("dark");
    else html.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") setDetalleActivo(null);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  const itemsFiltrados = useMemo(() => {
    return PROBLEMATICAS.filter((item) => {
      const okAmbito = ambitoActivo === "Todos" || item.ambito === ambitoActivo;
      const q = busqueda.toLowerCase().trim();
      const okBusqueda =
        !q ||
        item.titulo.toLowerCase().includes(q) ||
        item.resumen.toLowerCase().includes(q) ||
        item.ambito.toLowerCase().includes(q);
      return okAmbito && okBusqueda;
    });
  }, [ambitoActivo, busqueda]);

  const puntosSi = Object.values(respuestasTest).filter((v) => v === "si").length;
  const totalRespondidas = Object.keys(respuestasTest).length;

  const obtenerDiagnostico = () => {
    if (puntosSi <= 1) {
      return {
        nivel: "Uso Equilibrado",
        color: "text-emerald-600 dark:text-emerald-400",
        mensaje: "Mantienes un buen control sobre tus hábitos digitales. Sigue conservando espacios libres de pantallas.",
      };
    }
    if (puntosSi <= 3) {
      return {
        nivel: "Alerta Moderada",
        color: "text-amber-600 dark:text-amber-400",
        mensaje: "Existen señales tempranas de dependencia. Te conviene aplicar límites horarios y silenciar notificaciones no urgentes.",
      };
    }
    return {
      nivel: "Dependencia Alta",
      color: "text-rose-600 dark:text-rose-400",
      mensaje: "El uso digital está afectando tu descanso, atención o bienestar. Inicia un plan gradual de desconexión y apóyate en familia o especialistas.",
    };
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300">
      {/* Navegación */}
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-950/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-extrabold text-lg sm:text-xl tracking-tight">
            <span className="w-8 h-8 rounded-lg bg-teal-600 text-white flex items-center justify-center text-sm font-bold">
              DM
            </span>
            <span>
              Desconecta<span className="text-teal-600 dark:text-teal-400">Mente</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#problematica" className="hover:text-teal-600 dark:hover:text-teal-400">
              Problemática
            </a>
            <a href="#factores" className="hover:text-teal-600 dark:hover:text-teal-400">
              Factores y Efectos
            </a>
            <a href="#autoevaluacion" className="hover:text-teal-600 dark:hover:text-teal-400">
              Autoevaluación
            </a>
          </nav>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
          >
            {darkMode ? "☀️ Claro" : "🌙 Oscuro"}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-semibold bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 border border-teal-200/70 dark:border-teal-800/60 mb-5">
          Observatorio de Bienestar Digital Juvenil
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
          Dependencia tecnológica en las y los jóvenes:{" "}
          <span className="text-teal-600 dark:text-teal-400">comprender para equilibrar</span>
        </h1>
        <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Hoy las pantallas forman parte del estudio y la convivencia, pero el diseño persuasivo de
          redes y plataformas está generando ansiedad, falta de sueño y pérdida de concentración.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#factores"
            className="px-6 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm shadow-sm transition-colors"
          >
            Explorar impactos
          </a>
          <a
            href="#autoevaluacion"
            className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-900 font-semibold text-sm transition-colors"
          >
            Hacer test rápido
          </a>
        </div>
      </section>

      {/* Cifras Clave */}
      <section id="problematica" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid sm:grid-cols-3 gap-5">
          {[
            {
              cifra: "7 de cada 10",
              titulo: "Jóvenes revisan el móvil al despertar",
              detalle: "Antes de levantarse de la cama o hablar con alguien en casa.",
            },
            {
              cifra: "+5 horas",
              titulo: "Tiempo recreativo diario en pantalla",
              detalle: "Adicionales a las horas dedicadas a clases o tareas escolares.",
            },
            {
              cifra: "1 de cada 2",
              titulo: "Reporta dificultad para concentrarse",
              detalle: "Debido a notificaciones constantes y consumo rápido de contenido.",
            },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-teal-600 dark:text-teal-400">
                {stat.cifra}
              </p>
              <h2 className="mt-2 font-bold text-base">{stat.titulo}</h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{stat.detalle}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Explorador Interactivo de Factores */}
      <section id="factores" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Factores y Consecuencias</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Filtra por área afectada o haz clic en cualquier tarjeta para ver señales de alerta y soluciones.
          </p>
        </div>

        {/* Filtros y Buscador */}
        <div className="flex flex-col lg:flex-row gap-4 justify-between mb-8">
          <div className="flex flex-wrap gap-2">
            {AMBITOS.map((amb) => (
              <button
                key={amb}
                onClick={() => setAmbitoActivo(amb)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  ambitoActivo === amb
                    ? "bg-teal-600 text-white"
                    : "bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {amb}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar (ej. sueño, dopamina, FOMO)..."
            className="w-full lg:w-80 px-4 py-2 rounded-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>

        {/* Grid de Tarjetas */}
        {itemsFiltrados.length === 0 ? (
          <div className="text-center py-12 rounded-2xl border border-dashed border-slate-300 dark:border-slate-800">
            <p className="text-slate-500">No hay resultados para esa búsqueda.</p>
            <button
              onClick={() => {
                setAmbitoActivo("Todos");
                setBusqueda("");
              }}
              className="mt-2 text-sm font-semibold text-teal-600 hover:underline"
            >
              Ver todos los factores
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {itemsFiltrados.map((item) => (
              <article
                key={item.id}
                onClick={() => setDetalleActivo(item)}
                className="group cursor-pointer p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                      {item.ambito}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                        item.riesgo === "Alto"
                          ? "bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300"
                          : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                      }`}
                    >
                      Impacto {item.riesgo}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold group-hover:text-teal-600 dark:group-hover:text-teal-400 transition-colors">
                    {item.titulo}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {item.resumen}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-500 dark:text-slate-400">{item.datoClave}</span>
                  <span className="text-teal-600 dark:text-teal-400">Ver guía →</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Autoevaluación Interactiva */}
      <section id="autoevaluacion" className="max-w-3xl mx-auto px-4 sm:px-6 py-16 border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold">Autoevaluación de Hábitos Digitales</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Responde con sinceridad estas 5 preguntas para identificar tu nivel actual de dependencia.
          </p>
        </div>

        <div className="p-6 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5">
          {PREGUNTAS_TEST.map((pregunta, index) => (
            <div
              key={index}
              className="pb-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                {index + 1}. {pregunta}
              </p>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setRespuestasTest({ ...respuestasTest, [index]: "si" })}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    respuestasTest[index] === "si"
                      ? "bg-teal-600 text-white"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  Sí
                </button>
                <button
                  onClick={() => setRespuestasTest({ ...respuestasTest, [index]: "no" })}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                    respuestasTest[index] === "no"
                      ? "bg-slate-800 dark:bg-slate-200 text-white dark:text-slate-900"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  No
                </button>
              </div>
            </div>
          ))}

          {totalRespondidas === PREGUNTAS_TEST.length && (
            <div className="mt-6 p-5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Resultado ({puntosSi} de {PREGUNTAS_TEST.length} indicadores)
              </p>
              <h3 className={`mt-1 text-xl font-extrabold ${obtenerDiagnostico().color}`}>
                {obtenerDiagnostico().nivel}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {obtenerDiagnostico().mensaje}
              </p>
              <button
                onClick={() => setRespuestasTest({})}
                className="mt-4 text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
              >
                Reiniciar test
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 py-8 text-center text-sm text-slate-500 dark:text-slate-400 px-4">
        DesconectaMente · Proyecto informativo sobre bienestar digital en jóvenes · Construido con React y Tailwind CSS
      </footer>

      {/* Modal de Detalle */}
      {detalleActivo && (
        <div
          onClick={() => setDetalleActivo(null)}
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="modal-enter max-w-lg w-full rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">
                Ámbito {detalleActivo.ambito}
              </span>
              <button
                onClick={() => setDetalleActivo(null)}
                className="w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-500"
              >
                ✕
              </button>
            </div>

            <h3 className="mt-2 text-2xl font-bold">{detalleActivo.titulo}</h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {detalleActivo.explicacion}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-2">
                Señales de alerta
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {detalleActivo.senales.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="mt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
                Acciones recomendadas
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-300 list-disc pl-5">
                {detalleActivo.acciones.map((a, i) => (
                  <li key={i}>{a}</li>
                ))}
              </ul>
            </div>

            <button
              onClick={() => setDetalleActivo(null)}
              className="mt-6 w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
