const { useState, useMemo } = React;

// Cambia este número por el WhatsApp real del restaurante (código de país + número sin espacios)
const TELEFONO_WHATSAPP = "528112345678";

const PLATILLOS = [
  {
    id: 1,
    nombre: "Guacamole Tradicional en Molcajete",
    categoria: "Entradas",
    precio: 145,
    descripcion: "Aguacate Hass machacado al momento con pico de gallo, cilantro fresco, limón y totopos de maíz azul.",
    etiquetas: ["Vegetariano", "Sin Gluten"],
    popular: true,
    imagen: "https://images.unsplash.com/photo-1600335895229-6e75511892c8?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    nombre: "Tostadas de Atún Sellado",
    categoria: "Entradas",
    precio: 195,
    descripcion: "Láminas de atún aleta amarilla sellado con ajonjolí, mayonesa de chipotle, poro frito y aguacate.",
    etiquetas: ["Picante"],
    popular: true,
    imagen: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    nombre: "Tacos de Rib Eye a las Brasas (3 pzas)",
    categoria: "Platos Fuertes",
    precio: 280,
    descripcion: "Cortes de Rib Eye prime sobre tortilla hecha a mano, costra de queso asadero y salsa tatemada.",
    etiquetas: ["Sin Gluten", "Picante"],
    popular: true,
    imagen: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    nombre: "Enchiladas Suizas Gratinadas",
    categoria: "Platos Fuertes",
    precio: 210,
    descripcion: "Rellenas de pechuga de pollo orgánica, bañadas en salsa cremosa de tomatillo y queso manchego.",
    etiquetas: ["Sin Gluten"],
    popular: false,
    imagen: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    nombre: "Risotto de Hongos Silvestres",
    categoria: "Platos Fuertes",
    precio: 245,
    descripcion: "Arroz arborio cocinado a fuego lento con mezcla de setas, aceite de trufa blanca y parmesano.",
    etiquetas: ["Vegetariano", "Sin Gluten"],
    popular: false,
    imagen: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    nombre: "Pastel de Tres Leches con Cajeta",
    categoria: "Postres",
    precio: 130,
    descripcion: "Bizcocho esponjoso bañado en tres leches de la casa, coronado con crema batida y nuez caramelizada.",
    etiquetas: ["Vegetariano"],
    popular: true,
    imagen: "https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    nombre: "Churros Rellenos de Chocolate",
    categoria: "Postres",
    precio: 115,
    descripcion: "Crujientes por fuera, espolvoreados con azúcar y canela, acompañados de salsa tibia de cacao.",
    etiquetas: ["Vegetariano"],
    popular: false,
    imagen: "https://images.unsplash.com/photo-1624371414361-e670edf4898a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    nombre: "Agua Fresca de Jamaica con Romero",
    categoria: "Bebidas",
    precio: 65,
    descripcion: "Infusión natural de flor de jamaica con un toque aromático de romero fresco y limón.",
    etiquetas: ["Vegetariano", "Sin Gluten"],
    popular: false,
    imagen: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    nombre: "Limonada de Hierbabuena Frappé",
    categoria: "Bebidas",
    precio: 70,
    descripcion: "Jugo de limón recién exprimido licuado con hielo y hojas de hierbabuena de nuestro huerto.",
    etiquetas: ["Vegetariano", "Sin Gluten"],
    popular: true,
    imagen: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80",
  },
];

const CATEGORIAS = ["Todos", "Entradas", "Platos Fuertes", "Postres", "Bebidas"];
const FILTROS_DIETA = ["Todos", "Vegetariano", "Sin Gluten", "Picante"];

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");
  const [filtroDieta, setFiltroDieta] = useState("Todos");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [carritoAbierto, setCarritoAbierto] = useState(false);
  const [mesaONombre, setMesaONombre] = useState("");
  const [notasPedido, setNotasPedido] = useState("");

  // Filtrado de platillos
  const platillosFiltrados = useMemo(() => {
    return PLATILLOS.filter((item) => {
      const okCategoria = categoriaActiva === "Todos" || item.categoria === categoriaActiva;
      const okDieta = filtroDieta === "Todos" || item.etiquetas.includes(filtroDieta);
      const q = busqueda.toLowerCase().trim();
      const okBusqueda =
        !q ||
        item.nombre.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q);
      return okCategoria && okDieta && okBusqueda;
    });
  }, [categoriaActiva, filtroDieta, busqueda]);

  // Funciones del carrito
  const agregarAlCarrito = (platillo) => {
    setCarrito((prev) => {
      const existe = prev.find((i) => i.id === platillo.id);
      if (existe) {
        return prev.map((i) =>
          i.id === platillo.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...prev, { ...platillo, cantidad: 1 }];
    });
  };

  const actualizarCantidad = (id, delta) => {
    setCarrito((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, cantidad: item.cantidad + delta } : item
        )
        .filter((item) => item.cantidad > 0)
    );
  };

  const totalArticulos = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const subtotal = carrito.reduce((acc, item) => acc + item.precio * item.cantidad, 0);

  // Generar enlace de pedido por WhatsApp
  const enviarPedidoWhatsApp = () => {
    if (carrito.length === 0) return;

    const lineasProductos = carrito
      .map((item) => `• ${item.cantidad}x ${item.nombre} ($${item.precio * item.cantidad} MXN)`)
      .join("\n");

    const clienteInfo = mesaONombre.trim()
      ? `*Mesa / Cliente:* ${mesaONombre.trim()}\n`
      : "";
    const notasInfo = notasPedido.trim()
      ? `\n*Notas:* ${notasPedido.trim()}`
      : "";

    const mensaje = `Hola *Sabores de Origen*, me gustaría realizar el siguiente pedido:\n\n${clienteInfo}${lineasProductos}\n\n*Total:* $${subtotal} MXN${notasInfo}`;

    const url = `https://wa.me/${TELEFONO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Encabezado */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div>
            <span className="font-display text-xl sm:text-2xl font-bold tracking-tight text-stone-900">
              Sabores <span className="text-amber-700">de Origen</span>
            </span>
          </div>

          <button
            onClick={() => setCarritoAbierto(true)}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-700 hover:bg-amber-800 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <span>🛒 Tu Orden</span>
            {totalArticulos > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-white text-amber-800">
                {totalArticulos}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Banner Principal */}
      <section className="relative bg-stone-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1600&q=80"
          alt="Ambiente del restaurante"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase bg-amber-500/20 text-amber-300 border border-amber-400/30 mb-4">
            Cocina Mexicana Contemporánea
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold max-w-2xl mx-auto leading-tight">
            Ingredientes frescos, recetas con historia
          </h1>
          <p className="mt-4 text-stone-200 text-sm sm:text-base max-w-xl mx-auto">
            Explora nuestro menú digital, personaliza tu orden y envíala directamente a cocina o a tu mesa.
          </p>
        </div>
      </section>

      {/* Controles de Búsqueda y Filtros */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-6">
          {/* Categorías */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIAS.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoriaActiva(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                  categoriaActiva === cat
                    ? "bg-stone-900 text-white"
                    : "bg-white text-stone-700 border border-stone-200 hover:bg-stone-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Buscador */}
          <input
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Buscar platillo o ingrediente..."
            className="w-full md:w-72 px-4 py-2 rounded-full bg-white border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
          />
        </div>

        {/* Filtros de Dieta */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 mr-1">
            Preferencias:
          </span>
          {FILTROS_DIETA.map((filtro) => (
            <button
              key={filtro}
              onClick={() => setFiltroDieta(filtro)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${
                filtroDieta === filtro
                  ? "bg-amber-100 text-amber-900 border border-amber-300"
                  : "bg-white text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              {filtro}
            </button>
          ))}
        </div>

        {/* Lista de Platillos */}
        {platillosFiltrados.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-500">No encontramos platillos con esos filtros.</p>
            <button
              onClick={() => {
                setCategoriaActiva("Todos");
                setFiltroDieta("Todos");
                setBusqueda("");
              }}
              className="mt-3 text-sm font-semibold text-amber-700 hover:underline"
            >
              Mostrar todo el menú
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {platillosFiltrados.map((platillo) => {
              const enCarrito = carrito.find((i) => i.id === platillo.id);
              return (
                <article
                  key={platillo.id}
                  className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
                >
                  <div className="relative h-48 bg-stone-200">
                    <img
                      src={platillo.imagen}
                      alt={platillo.nombre}
                      className="w-full h-full object-cover"
                    />
                    {platillo.popular && (
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-bold bg-amber-500 text-stone-950 shadow">
                        ★ Favorito
                      </span>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-bold text-lg text-stone-900 leading-snug">
                          {platillo.nombre}
                        </h2>
                        <span className="font-bold text-amber-800 whitespace-nowrap">
                          ${platillo.precio}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                        {platillo.descripcion}
                      </p>

                      {platillo.etiquetas.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {platillo.etiquetas.map((tag) => (
                            <span
                              key={tag}
                              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-stone-100 text-stone-700"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-5 pt-4 border-t border-stone-100">
                      {enCarrito ? (
                        <div className="flex items-center justify-between bg-amber-50 border border-amber-200 rounded-xl px-3 py-1.5">
                          <button
                            onClick={() => actualizarCantidad(platillo.id, -1)}
                            className="w-8 h-8 rounded-lg bg-white text-stone-800 font-bold shadow-sm hover:bg-stone-100"
                          >
                            −
                          </button>
                          <span className="font-bold text-sm text-amber-950">
                            {enCarrito.cantidad} en tu orden
                          </span>
                          <button
                            onClick={() => actualizarCantidad(platillo.id, 1)}
                            className="w-8 h-8 rounded-lg bg-amber-700 text-white font-bold shadow-sm hover:bg-amber-800"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => agregarAlCarrito(platillo)}
                          className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-amber-700 text-white text-sm font-semibold transition-colors"
                        >
                          + Agregar a la orden
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Pie de página */}
      <footer className="bg-white border-t border-stone-200 py-8 px-4 text-center text-sm text-stone-500">
        <p className="font-semibold text-stone-800">Sabores de Origen</p>
        <p className="mt-1">Martes a Domingo · 1:00 PM – 11:00 PM · Monterrey, N.L.</p>
      </footer>

      {/* Panel Lateral del Carrito */}
      {carritoAbierto && (
        <div
          onClick={() => setCarritoAbierto(false)}
          className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="drawer-enter w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            <div className="p-5 border-b border-stone-200 flex items-center justify-between">
              <h2 className="font-display text-xl font-bold">Tu Pedido</h2>
              <button
                onClick={() => setCarritoAbierto(false)}
                className="w-8 h-8 rounded-full hover:bg-stone-100 flex items-center justify-center text-stone-600"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {carrito.length === 0 ? (
                <div className="text-center py-16 text-stone-500">
                  <p className="text-4xl mb-3">🍽️</p>
                  <p className="font-medium">Aún no has agregado platillos.</p>
                  <p className="text-xs mt-1">Selecciona tus favoritos del menú para comenzar.</p>
                </div>
              ) : (
                <>
                  {carrito.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-xl bg-stone-50 border border-stone-200"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-sm text-stone-900">{item.nombre}</h3>
                        <p className="text-xs text-amber-800 font-semibold mt-0.5">
                          ${item.precio * item.cantidad} MXN
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => actualizarCantidad(item.id, -1)}
                          className="w-7 h-7 rounded-lg bg-white border border-stone-300 text-sm font-bold"
                        >
                          −
                        </button>
                        <span className="w-5 text-center text-sm font-bold">{item.cantidad}</span>
                        <button
                          onClick={() => actualizarCantidad(item.id, 1)}
                          className="w-7 h-7 rounded-lg bg-stone-900 text-white text-sm font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-stone-200 space-y-3">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-500 mb-1">
                        Número de mesa o nombre
                      </label>
                      <input
                        type="text"
                        value={mesaONombre}
                        onChange={(e) => setMesaONombre(e.target.value)}
                        placeholder="Ej. Mesa 4 o Pedido para recoger"
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-500 mb-1">
                        Instrucciones especiales (opcional)
                      </label>
                      <textarea
                        rows="2"
                        value={notasPedido}
                        onChange={(e) => setNotasPedido(e.target.value)}
                        placeholder="Ej. Sin cebolla, salsa aparte..."
                        className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm focus:outline-none focus:ring-2 focus:ring-amber-600"
                      ></textarea>
                    </div>
                  </div>
                </>
              )}
            </div>

            {carrito.length > 0 && (
              <div className="p-5 border-t border-stone-200 bg-stone-50 space-y-3">
                <div className="flex justify-between items-center text-base font-bold">
                  <span>Total estimado</span>
                  <span className="text-xl text-amber-800">${subtotal} MXN</span>
                </div>
                <button
                  onClick={enviarPedidoWhatsApp}
                  className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors"
                >
                  Enviar pedido por WhatsApp
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
