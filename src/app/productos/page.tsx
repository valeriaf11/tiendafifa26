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
}

export default function ProductosPage() {
  const [precio, setPrecio] = useState(500);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [favs, setFavs] = useState<Record<string, boolean>>({});

  const toggleFav = (key: string) =>
    setFavs((prev) => ({ ...prev, [key]: !prev[key] }));

  const navItems = [
    { label: "Productos", href: "#" },
    { label: "Favoritos", href: "#favoritos" },
    { label: "Novedades", href: "#novedades" },
    { label: "Precios", href: "#precios" },
    { label: "Contacto", href: "#contacto" },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#F5F6F7] text-black font-sans">
      {/* Navbar */}
      <header className="w-full bg-green-600 text-white flex items-center justify-between px-6 py-3 border-b border-black/5 sticky top-0 z-30">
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
              className="bg-white text-green-700 px-3 py-1 rounded-md text-sm hover:bg-green-700 hover:text-white transition"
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

      {/* Cinta promo simple (estilo ML) */}
      <div className="bg-white border-b p-3 text-center text-sm">
        <span className="font-semibold">ENVÍO GRATIS</span> en tu primera compra •{" "}
        <span id="novedades">Novedades</span> cada semana
      </div>

      {/* Contenedor principal */}
      <div className="flex flex-1 p-6 space-x-6">
        {/* Sidebar - desktop */}
        <aside className="hidden md:block w-64 bg-white p-4 rounded shadow text-sm h-fit">
          <SidebarContent precio={precio} setPrecio={setPrecio} />
        </aside>

        {/* Sidebar - mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            {/* Fondo oscuro */}
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar deslizable con scroll */}
            <aside className="fixed top-0 left-0 h-full w-64 bg-white p-4 shadow transform transition-transform duration-300 ease-in-out overflow-y-auto">
              <button
                className="absolute top-2 right-2 text-xl"
                onClick={() => setSidebarOpen(false)}
                aria-label="Cerrar menú"
              >
                <FaTimes />
              </button>
              <div className="mb-4">
                {/* Nav simplificado también en móvil */}
                <div className="grid grid-cols-1 gap-2">
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="px-3 py-2 rounded-md bg-[#F5F6F7] hover:bg-black hover:text-white transition text-sm"
                      onClick={() => setSidebarOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <SidebarContent precio={precio} setPrecio={setPrecio} />
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1">
          {/* Barra de búsqueda + filtros */}
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4 text-sm p-3 rounded shadow-md bg-white">
            <input
              type="text"
              placeholder="Buscar productos, marcas y más…"
              className="px-3 py-2 rounded-md w-full md:w-1/2 bg-white border border-black/10 focus:ring-2 focus:ring-[#FFE600] focus:outline-none"
            />
            <div className="flex flex-wrap gap-2">
              <button
                aria-label="Añadir al carrito"
                className="px-3 py-2 rounded-md bg-[#F5F6F7] hover:bg-black hover:text-white transition font-medium flex items-center justify-center"
              >
                <ShoppingCart className="w-4 h-4" />
              </button>

              {[
                "Precio ascendente",
                "Precio descendente",
                "Más vendidos",
              ].map((filtro) => (
                <button
                  key={filtro}
                  className="px-3 py-2 rounded-md bg-[#F5F6F7] hover:bg-black hover:text-white transition font-medium"
                >
                  {filtro}
                </button>
              ))}
            </div>
          </div>

          {/* Productos */}
          <section
            id="favoritos"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm"
          >
            <ProductoCard
              img="https://m.media-amazon.com/images/I/71L56o1+gSL.AC_SX679.jpg"
              nombre="OPUTWDF Jersey Futbol"
              desc="OPUTWDF Jersey Futbol Personalizado para Niños y Jóvenes Uniformes Futbol Soccer Completo Personalizarte Playeras de Futbol para Hombre"
              precio={500}
              isNuevo
              isFav={!!favs["OPUTWDF Jersey Futbol"]}
              onToggleFav={() => toggleFav("OPUTWDF Jersey Futbol")}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/51CCeWseb1L._AC_SX300_SY300_QL70_ML2.jpg"
              nombre="MEISASION Conjunto Francia"
              desc="MEISASION Conjunto de Ropa Deportiva de fútbol para niños y pantalón Corto para niños #10 Francia, Eurocopa, con calcetines a Juego"
              precio={1000}
              isFav={!!favs["MEISASION Conjunto Francia"]}
              onToggleFav={() => toggleFav("MEISASION Conjunto Francia")}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/81xNZJ6VqNL.AC_SX679.jpg"
              nombre="MUDJEAN Playera México"
              desc="MUDJEAN - playera unisex de fútbol infantil para niñas, camisetas de fútbol para niños, trajes de fútbol suave, regalo ideal para pequeños atletas de 2 a 14 años"
              precio={350}
              isFav={!!favs["MUDJEAN Playera México"]}
              onToggleFav={() => toggleFav("MUDJEAN Playera México")}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/61Ub1egxVrL.AC_SX679.jpg"
              nombre="Gaser Balón Super Nova"
              desc="Balón Gaser Futbol Modelo Super Nova Laminado Charol Color No. 4 Azul Con Dorado"
              precio={150}
              isNuevo
              isFav={!!favs["Gaser Balón Super Nova"]}
              onToggleFav={() => toggleFav("Gaser Balón Super Nova")}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/71QAE01HAfL.AC_SX679.jpg"
              nombre="Calcetas Deportivas"
              desc="Ropa Deportiva Calcetas, 6 PCS Calcetines de Compresion & 6 PCS Calcetines Antideslizantes, Calcetines Hombre con Agarres (39-44), Calcetines Deportivos Cojín"
              precio={200}
              isFav={!!favs["Calcetas Deportivas"]}
              onToggleFav={() => toggleFav("Calcetas Deportivas")}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/814tqO0sktL.AC_SX679.jpg"
              nombre="YOREPEK Mochila Fútbol"
              desc="YOREPEK Mochila Futbol, Mochilas de Basquetbol y Voleibol, Incluye Compartimento para Pelotas y Zapatos，Bolsas para Equipo de Basquetbol Adecuado para Jugadores de Baloncesto y Adultos"
              precio={500}
              isFav={!!favs["YOREPEK Mochila Fútbol"]}
              onToggleFav={() => toggleFav("YOREPEK Mochila Fútbol")}
            />
          </section>
        </main>
      </div>

      {/* Footer */}
      <Footer />
    </main>
  );
}

// Sidebar
function SidebarContent({ precio, setPrecio }: SidebarContentProps) {
  return (
    <>
      <h2 className="font-bold mb-4">Palabras clave</h2>
      <div className="flex flex-wrap gap-2">
        <span className="bg-gray-200 px-2 py-1 rounded">Balones ✕</span>
        <span className="bg-gray-200 px-2 py-1 rounded">Jersey ✕</span>
        <span className="bg-gray-200 px-2 py-1 rounded">Conjuntos ✕</span>
      </div>

      {["Balones", "Jersey", "Conjuntos", "Calcetas Deportivas"].map((item) => (
        <div key={item} className="mt-6">
          <h3 className="font-semibold flex items-center gap-2">
            <input type="checkbox" defaultChecked /> {item}
          </h3>
          <p className="text-gray-600 text-xs">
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
      <div className="flex justify-between text-xs text-gray-600">
        <span>$MXN0</span>
        <span>$MXN{precio}</span>
      </div>
      <input
        type="range"
        min={30}
        max={1000}
        value={precio}
        onChange={(e) => setPrecio(Number(e.target.value))}
        className="w-full mt-2"
      />

      <h3 className="font-semibold mt-6">Color</h3>
      <ul className="space-y-1">
        <li>
          <input type="checkbox" className="mr-2" /> 🟢 Verde intenso
        </li>
        <li>
          <input type="checkbox" className="mr-2" /> 🟣 Púrpura
        </li>
        <li>
          <input type="checkbox" className="mr-2" /> 🔵 Azul intenso
        </li>
      </ul>

      <h3 className="font-semibold mt-6">Por Categoría de Usuario</h3>
      <ul className="space-y-1">
        <li>
          <input type="checkbox" defaultChecked className="mr-2" /> Niños (2-14 años)
        </li>
        <li>
          <input type="checkbox" defaultChecked className="mr-2" /> Jóvenes y Adultos
        </li>
        <li>
          <input type="checkbox" className="mr-2" /> Unisex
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
    <div className="bg-white rounded-2xl shadow p-3 flex flex-col h-[420px] relative group">
      {isNuevo && (
        <span className="absolute top-3 left-3 text-[11px] px-2 py-1 rounded-full bg-black text-white">
          Nuevo
        </span>
      )}

      <div className="relative w-full h-44 mb-3">
        <Image src={img} alt={nombre} fill className="object-contain" />
      </div>

      <h3 className="font-medium leading-tight line-clamp-2 min-h-[40px]">
        {nombre}
      </h3>
      <p className="text-gray-600 text-xs flex-1 overflow-hidden">{shortDesc}</p>
      <p className="mt-2 font-semibold text-lg">$MXN{precio}</p>

      {/* Botones inferiores */}
      <div className="mt-2 grid grid-cols-2 gap-2">
        <button className="w-full border border-black/10 rounded-md py-2 text-sm hover:bg-black hover:text-white transition">
          Añadir al carrito
        </button>
        <button
          onClick={onToggleFav}
          className={`w-full rounded-md py-2 text-sm border transition flex items-center justify-center gap-2 ${
            isFav
              ? "bg-red-50 border-red-300 text-red-600"
              : "border-black/10 hover:bg-black hover:text-white"
          }`}
        >
          {isFav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          {isFav ? "En favoritos" : "Añadir a favoritos"}
        </button>
      </div>
    </div>
  );
}

// Footer
function Footer() {
  return (
    <footer
      className="bg-gray-50 border-t px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600"
      id="contacto"
    >
      <div className="flex flex-col gap-2">
        <div className="flex gap-3 text-xl">
          <FaFacebook className="hover:text-black cursor-pointer" />
          <FaInstagram className="hover:text-black cursor-pointer" />
          <FaYoutube className="hover:text-black cursor-pointer" />
          <FaLinkedin className="hover:text-black cursor-pointer" />
        </div>
      </div>

      <div>
        <h3 className="font-bold mb-2">Casos de uso</h3>
        <ul className="space-y-1">
          <li>Diseño de interfaz de usuario</li>
          <li>Diseño de experiencia de usuario</li>
          <li>Wireframing</li>
          <li>Diagramas</li>
          <li>Lluvia de ideas</li>
          <li>Pizarrón en línea</li>
          <li>Colaboración en equipo</li>
        </ul>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div>
          <h3 className="font-bold mb-2">Explorar</h3>
          <ul className="space-y-1">
            <li>Diseño</li>
            <li>Prototipado</li>
            <li>Características de desarrollo</li>
            <li>Sistemas de diseño</li>
            <li>Características de diseño</li>
            <li>Proceso de diseño</li>
            <li>FigJam</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-2">Recursos</h3>
          <ul className="space-y-1">
            <li>Blog</li>
            <li>Mejores prácticas</li>
            <li>Colores</li>
            <li>Rueda de colores</li>
            <li>Apoyo</li>
            <li>Desarrolladores</li>
            <li>Biblioteca de recursos</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
