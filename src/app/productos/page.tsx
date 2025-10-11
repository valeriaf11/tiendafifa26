"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  FaInstagram,
  FaYoutube,
  FaLinkedin,
  FaFacebook,
  FaBars,
  FaTimes,
  FaRegHeart,
  FaHeart,
} from "react-icons/fa";
import { Shirt, ShoppingCart } from "lucide-react";

// Interfaces
interface ProductoCardProps {
  img: string;
  nombre: string;
  desc: string;
  precio: number;
  isFav?: boolean;
  onToggleFav?: () => void;
  isNuevo?: boolean;
}

interface SidebarContentProps {
  precio: number;
  setPrecio: React.Dispatch<React.SetStateAction<number>>;
  onApplyPrice: () => void; // <- botón para aplicar el filtro
}

export default function ProductosPage() {
  // valor del slider
  const [precio, setPrecio] = useState(500);
  // valor del filtro aplicado
  const [precioTope, setPrecioTope] = useState(1000);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // estado simple de favoritos por nombre de producto
  const [favs, setFavs] = useState<Record<string, boolean>>({});
  const toggleFav = (key: string) =>
    setFavs((prev) => ({ ...prev, [key]: !prev[key] }));

  // productos centralizados
  const productos: Array<Omit<ProductoCardProps, "isFav" | "onToggleFav">> = [
    {
      img: "https://m.media-amazon.com/images/I/71L56o1+gSL.AC_SX679.jpg",
      nombre: "OPUTWDF Jersey Futbol",
      desc:
        "OPUTWDF Jersey Futbol Personalizado para Niños y Jóvenes Uniformes Futbol Soccer Completo Personalizarte Playeras de Futbol para Hombre",
      precio: 500,
      isNuevo: true,
    },
    {
      img: "https://m.media-amazon.com/images/I/51CCeWseb1L._AC_SX300_SY300_QL70_ML2.jpg",
      nombre: "MEISASION Conjunto Francia",
      desc:
        "MEISASION Conjunto de Ropa Deportiva de fútbol para niños y pantalón Corto para niños #10 Francia, Eurocopa, con calcetines a Juego",
      precio: 1000,
    },
    {
      img: "https://m.media-amazon.com/images/I/81xNZJ6VqNL.AC_SX679.jpg",
      nombre: "MUDJEAN Playera México",
      desc:
        "MUDJEAN - playera unisex de fútbol infantil para niñas, camisetas de fútbol para niños, trajes de fútbol suave, regalo ideal para pequeños atletas de 2 a 14 años",
      precio: 350,
    },
    {
      img: "https://m.media-amazon.com/images/I/61Ub1egxVrL.AC_SX679.jpg",
      nombre: "Gaser Balón Super Nova",
      desc:
        "Balón Gaser Futbol Modelo Super Nova Laminado Charol Color No. 4 Azul Con Dorado",
      precio: 150,
      isNuevo: true,
    },
    {
      img: "https://m.media-amazon.com/images/I/71QAE01HAfL.AC_SX679.jpg",
      nombre: "Calcetas Deportivas",
      desc:
        "Ropa Deportiva Calcetas, 6 PCS Calcetines de Compresion & 6 PCS Calcetines Antideslizantes, Calcetines Hombre con Agarres (39-44), Calcetines Deportivos Cojín",
      precio: 200,
    },
    {
      img: "https://m.media-amazon.com/images/I/814tqO0sktL.AC_SX679.jpg",
      nombre: "YOREPEK Mochila Fútbol",
      desc:
        "YOREPEK Mochila Futbol, Mochilas de Basquetbol y Voleibol, Incluye Compartimento para Pelotas y Zapatos，Bolsas para Equipo de Basquetbol Adecuado para Jugadores de Baloncesto y Adultos",
      precio: 500,
    },
  ];

  const productosFiltrados = productos.filter((p) => p.precio <= precioTope);

  const navItems = [
    { label: "Productos", href: "#" },
    { label: "Favoritos", href: "#favoritos" },
    { label: "Novedades", href: "#novedades" },
    { label: "Precios", href: "#precios" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      {/* Navbar */}
      <header className="w-full bg-emerald-700 text-white flex items-center justify-between px-6 py-3 border-b border-black/5 sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <span className="size-9 grid place-items-center rounded-full bg-white/15 backdrop-blur">
            <Shirt className="size-5 text-white" />
          </span>
        <span className="font-semibold tracking-wide">MUNDIAL FIT</span>
        </div>

        {/* Desktop menu */}
        <nav className="hidden md:flex gap-3">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="bg-white text-emerald-700 px-3 py-1 rounded-md text-sm hover:bg-emerald-700 hover:text-white transition"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setSidebarOpen(true)}
          aria-label="Abrir menú"
        >
          <FaBars />
        </button>
      </header>

      {/* Cinta promo */}
      <div className="bg-slate-50 border-b border-emerald-100 p-3 text-center text-sm text-emerald-700">
        <span className="font-semibold">ENVÍO GRATIS</span> en tu primera compra •{" "}
        <span id="novedades" className="font-medium">Novedades</span> cada semana
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-1 p-6 space-x-6">
        {/* Sidebar - desktop */}
        <aside className="hidden md:block w-64 bg-white p-4 rounded-xl shadow text-sm h-fit border border-slate-200">
          <SidebarContent
            precio={precio}
            setPrecio={setPrecio}
            onApplyPrice={() => setPrecioTope(precio)}
          />
        </aside>

        {/* Sidebar - mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="fixed top-0 left-0 h-full w-64 bg-white p-4 shadow transform transition-transform duration-300 ease-in-out overflow-y-auto border-r border-slate-200">
              <button
                className="absolute top-2 right-2 text-xl"
                onClick={() => setSidebarOpen(false)}
                aria-label="Cerrar menú"
              >
                <FaTimes />
              </button>
              <div className="mb-4">
                <div className="grid grid-cols-1 gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="px-3 py-2 rounded-md bg-slate-100 hover:bg-emerald-700 hover:text-white transition text-sm"
                      onClick={() => setSidebarOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <SidebarContent
                precio={precio}
                setPrecio={setPrecio}
                onApplyPrice={() => setPrecioTope(precio)}
              />
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1">
          {/* Barra de búsqueda + filtros */}
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4 text-sm p-3 rounded-xl shadow-md bg-white border border-slate-200">
            <input
              type="text"
              placeholder="Buscar productos, marcas y más…"
              className="px-3 py-2 rounded-md w-full md:w-1/2 bg-white border border-slate-300 focus:ring-2 focus:ring-lime-500 focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button
                aria-label="Añadir al carrito"
                className="px-3 py-2 rounded-md bg-lime-500 hover:bg-lime-600 text-black transition font-medium flex items-center justify-center"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>
              {["Precio ascendente", "Precio descendente", "Más vendidos"].map(
                (filtro) => (
                  <button
                    key={filtro}
                    className="px-3 py-2 rounded-md bg-slate-100 hover:bg-emerald-600 hover:text-white transition font-medium"
                  >
                    {filtro}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Indicador del filtro aplicado */}
          <p className="text-xs text-slate-600 mb-2">
            Mostrando productos con precio ≤ <span className="font-semibold">$MXN{precioTope}</span>
          </p>

          {/* Productos (filtrados por precioTope) */}
          <section
            id="favoritos"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm"
          >
            {productosFiltrados.map((p) => (
              <ProductoCard
                key={p.nombre}
                img={p.img}
                nombre={p.nombre}
                desc={p.desc}
                precio={p.precio}
                isNuevo={p.isNuevo}
                isFav={!!favs[p.nombre]}
                onToggleFav={() => toggleFav(p.nombre)}
              />
            ))}
            {productosFiltrados.length === 0 && (
              <div className="col-span-full text-center text-slate-500 py-10 border border-dashed rounded-xl">
                No hay productos en ese rango de precio.
              </div>
            )}
          </section>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}

// Sidebar
function SidebarContent({ precio, setPrecio, onApplyPrice }: SidebarContentProps) {
  return (
    <>
      <h2 className="font-bold mb-4">Palabras clave</h2>
      <div className="flex flex-wrap gap-2">
        <span className="bg-slate-200 px-2 py-1 rounded">Balones ✕</span>
        <span className="bg-slate-200 px-2 py-1 rounded">Jersey ✕</span>
        <span className="bg-slate-200 px-2 py-1 rounded">Conjuntos ✕</span>
      </div>

      {["Balones", "Jersey", "Conjuntos", "Calcetas Deportivas"].map((item) => (
        <div key={item} className="mt-6">
          <h3 className="font-semibold flex items-center gap-2">
            <input type="checkbox" defaultChecked /> {item}
          </h3>
          <p className="text-slate-600 text-xs">
            {item === "Balones" &&
              "Balones oficiales, de entrenamiento y de colección. Desde talla 3 hasta 5."}
            {item === "Jersey" &&
              "Camisetas oficiales y réplicas de tus equipos y selecciones favoritas."}
            {item === "Conjuntos" &&
              "Conjuntos deportivos completos con jersey, short y accesorios."}
            {item === "Calcetas Deportivas" &&
              "Calcetas de compresión, antideslizantes y con diseño temático de fútbol."}
          </p>
        </div>
      ))}

      <h3 className="font-semibold mt-6">Rango de Precio</h3>
      <div className="flex justify-between text-xs text-slate-600">
        <span>$MXN0</span>
        <span>$MXN{precio}</span>
      </div>
      <input
        type="range"
        min={30}
        max={1000}
        value={precio}
        onChange={(e) => setPrecio(Number(e.target.value))}
        className="w-full mt-2 accent-emerald-600"
      />
      <button
        onClick={onApplyPrice}
        className="mt-3 w-full rounded-md py-2 text-sm bg-emerald-600 hover:bg-emerald-700 text-white transition"
      >
        Filtrar por precio
      </button>

      <h3 className="font-semibold mt-6">Color</h3>
      <ul className="space-y-1">
        <li>
          <input type="checkbox" className="mr-2 accent-emerald-600" /> 🟢 Verde intenso
        </li>
        <li>
          <input type="checkbox" className="mr-2 accent-emerald-600" /> 🟣 Púrpura
        </li>
        <li>
          <input type="checkbox" className="mr-2 accent-emerald-600" /> 🔵 Azul intenso
        </li>
      </ul>

      <h3 className="font-semibold mt-6">Por Categoría de Usuario</h3>
      <ul className="space-y-1">
        <li>
          <input type="checkbox" defaultChecked className="mr-2 accent-emerald-600" /> Niños (2-14 años)
        </li>
        <li>
          <input type="checkbox" defaultChecked className="mr-2 accent-emerald-600" /> Jóvenes y Adultos
        </li>
        <li>
          <input type="checkbox" className="mr-2 accent-emerald-600" /> Unisex
        </li>
      </ul>
    </>
  );
}

// Producto
function ProductoCard({
  img,
  nombre,
  desc,
  precio,
  isFav,
  onToggleFav,
  isNuevo,
}: ProductoCardProps) {
  const shortDesc = desc.length > 90 ? desc.slice(0, 90) + "…" : desc;

  return (
    <div className="bg-white rounded-2xl shadow p-3 flex flex-col h-[420px] relative group border border-slate-200">
      {isNuevo && (
        <span className="absolute top-3 left-3 text-[11px] px-2 py-1 rounded-full bg-emerald-100 text-emerald-800">
          Nuevo
        </span>
      )}

      <div className="relative w-full h-44 mb-3">
        <Image src={img} alt={nombre} fill className="object-contain" />
      </div>

      <h3 className="font-medium leading-tight line-clamp-2 min-h-[40px]">
        {nombre}
      </h3>
      <p className="text-slate-600 text-xs flex-1 overflow-hidden">{shortDesc}</p>
      <p className="mt-2 font-semibold text-lg">$MXN{precio}</p>

      {/* Botones inferiores */}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button className="w-full rounded-md py-2 text-sm bg-lime-500 hover:bg-lime-600 text-black transition border border-lime-600/60">
          Añadir al carrito
        </button>
        <button
          onClick={onToggleFav}
          className={`w-full rounded-md py-2 text-sm border transition flex items-center justify-center gap-2 ${
            isFav
              ? "bg-red-50 border-red-300 text-red-600"
              : "border-slate-300 hover:bg-emerald-600 hover:text-white"
          }`}
        >
          {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          {isFav ? "En favoritos" : "Añadir a favoritos"}
        </button>
      </div>
    </div>
  );
}

// Footer (igual al que ya tienes)
function Footer() {
  return (
    <footer id="contacto">
      <div className="bg-slate-100 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm text-slate-700">
          <div>
            <h3 className="font-semibold mb-2 text-slate-900">Acerca de</h3>
            <ul className="space-y-1">
              <li><Link href="#">Mundial Fit</Link></li>
              <li><Link href="#">Quiénes somos</Link></li>
              <li><Link href="#">Tendencias</Link></li>
              <li><Link href="#">Sustentabilidad</Link></li>
              <li><Link href="#">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-slate-900">Ayuda</h3>
            <ul className="space-y-1">
              <li><Link href="#">Comprar</Link></li>
              <li><Link href="#">Envíos y devoluciones</Link></li>
              <li><Link href="#">Resolución de problemas</Link></li>
              <li><Link href="#">Centro de seguridad</Link></li>
              <li><Link href="#">Soporte</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-slate-900">Programas</h3>
            <ul className="space-y-1">
              <li><Link href="#">Tarjetas de regalo</Link></li>
              <li><Link href="#">Afiliados</Link></li>
              <li><Link href="#">Promociones</Link></li>
              <li><Link href="#">Tiendas oficiales</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold mb-2 text-slate-900">Temporadas</h3>
            <ul className="space-y-1">
              <li><Link href="#">Buen Fin</Link></li>
              <li><Link href="#">Hot Sale</Link></li>
              <li><Link href="#">Black Friday</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-gray-800 border-t border-gray-900 text-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex gap-2 text-lg text-gray-300">
            <FaFacebook className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
            <FaYoutube className="hover:text-white cursor-pointer" />
            <FaLinkedin className="hover:text-white cursor-pointer" />
          </div>
          <p className="text-xs text-gray-300/80">
            © {new Date().getFullYear()} Mundial Fit. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
