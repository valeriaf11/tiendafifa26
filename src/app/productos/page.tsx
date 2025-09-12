"use client";

import Link from "next/link";
import { useState } from "react";
import { FaInstagram, FaYoutube, FaLinkedin, FaFacebook, FaBars, FaTimes } from "react-icons/fa";

export default function ProductosPage() {
  const [precio, setPrecio] = useState(500);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-[#D0C5E0] text-black font-sans">
      {/* Navbar */}
      <header className="w-full bg-[#BFF205] flex items-center justify-between px-6 py-3">
        <div className="text-2xl font-bold">⚽</div>

        {/* Desktop menu */}
        <nav className="hidden md:flex gap-3">
          {[
            "Productos",
            "Soluciones",
            "Comunidad",
            "Recursos",
            "Precios",
            "Contacto",
            "Enlace",
          ].map((item, idx) => (
            <Link
              key={idx}
              href="#"
              className="bg-white text-black px-3 py-1 rounded-md text-sm"
            >
              {item}
            </Link>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-black text-2xl"
          onClick={() => setSidebarOpen(true)}
        >
          <FaBars />
        </button>
      </header>

      <div className="flex flex-1 p-6 space-x-6">
        {/* Sidebar - desktop */}
        <aside className="hidden md:block w-64 bg-white p-4 rounded shadow text-sm">
          <SidebarContent precio={precio} setPrecio={setPrecio} />
        </aside>

        {/* Sidebar - mobile */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex">
            <div
              className="fixed inset-0 bg-black opacity-50"
              onClick={() => setSidebarOpen(false)}
            ></div>
            <aside className="relative w-64 bg-white p-4 rounded shadow text-sm animate-slide-in">
              <button
                className="absolute top-2 right-2 text-xl"
                onClick={() => setSidebarOpen(false)}
              >
                <FaTimes />
              </button>
              <SidebarContent precio={precio} setPrecio={setPrecio} />
            </aside>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1">
          {/* Barra de búsqueda + filtros */}
          <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 mb-4 text-sm bg-[#D0C5E0] p-3 rounded shadow-md">
            <input
              type="text"
              placeholder="Buscar"
              className="px-3 py-2 rounded-md w-full md:w-1/3 bg-white focus:bg-white focus:ring-2 focus:ring-[#BFF205] focus:outline-none transition-colors"
            />
            <div className="flex flex-wrap gap-2">
              {["Nuevo", "Precio ascendente", "Precio descendente", "Clasificación"].map(
                (filtro) => (
                  <button
                    key={filtro}
                    className="px-3 py-2 rounded-md bg-white hover:bg-[#BFF205] hover:text-white transition-colors font-medium"
                  >
                    {filtro}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Productos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <ProductoCard
              img="https://m.media-amazon.com/images/I/71L56o1+gSL.AC_SX679.jpg"
              nombre="OPUTWDF Jersey Futbol"
              desc="OPUTWDF Jersey Futbol Personalizado para Niños y Jóvenes Uniformes Futbol Soccer Completo Personalizarte Playeras de Futbol para Hombre"
              precio={349}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/51CCeWseb1L._AC_SX300_SY300_QL70_ML2.jpg"
              nombre="MEISASION Conjunto Francia"
              desc="MEISASION Conjunto de Ropa Deportiva de fútbol para niños y pantalón Corto para niños #10 Francia, Eurocopa, con calcetines a Juego"
              precio={400}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/81xNZJ6VqNL.AC_SX679.jpg"
              nombre="MUDJEAN Playera México"
              desc="MUDJEAN - playera unisex de fútbol infantil para niñas, camisetas de fútbol para niños, trajes de fútbol suave, regalo ideal para pequeños atletas de 2 a 14 años"
              precio={250}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/61Ub1egxVrL.AC_SX679.jpg"
              nombre="Gaser Balón Super Nova"
              desc="Gaser Balón Futbol Super Nova"
              precio={150}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/71QAE01HAfL.AC_SX679.jpg"
              nombre="Calcetas Deportivas"
              desc="Ropa Deportiva Calcetas, 6 PCS Calcetines de Compresion & 6 PCS Calcetines Antideslizantes, Calcetines Hombre con Agarres (39-44), Calcetines Deportivos Cojín"
              precio={180}
            />
            <ProductoCard
              img="https://m.media-amazon.com/images/I/814tqO0sktL.AC_SX679.jpg"
              nombre="YOREPEK Mochila Fútbol"
              desc="YOREPEK Mochila Futbol, Mochilas de Basquetbol y Voleibol, Incluye Compartimento para Pelotas y Zapatos，Bolsas para Equipo de Basquetbol Adecuado para Jugadores de Baloncesto y Adultos"
              precio={550}
            />
          </div>
        </main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Animations para Tailwind */}
      <style jsx>{`
        @keyframes slide-in {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out forwards;
        }
      `}</style>
    </main>
  );
}

// Componente Sidebar
function SidebarContent({ precio, setPrecio }: { precio: number; setPrecio: any }) {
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
            <input type="checkbox" defaultChecked={true} /> {item}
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
        <span>$0</span>
        <span>${precio}</span>
      </div>
      <input
        type="range"
        min="30"
        max="1000"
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
          <input type="checkbox" defaultChecked={true} className="mr-2" /> Niños
          (2-14 años)
        </li>
        <li>
          <input type="checkbox" defaultChecked={true} className="mr-2" /> Jóvenes
          y Adultos
        </li>
        <li>
          <input type="checkbox" className="mr-2" /> Unisex
        </li>
      </ul>
    </>
  );
}

// Componente Producto
function ProductoCard({ img, nombre, desc, precio }: any) {
  return (
    <div className="bg-white rounded shadow p-3 flex flex-col justify-between h-[380px]">
      <img src={img} alt={nombre} className="w-full h-40 object-contain mb-3" />
      <h3 className="font-medium">{nombre}</h3>
      <p className="text-gray-600 text-xs flex-1">{desc}</p>
      <p className="mt-2 font-semibold">${precio}</p>
    </div>
  );
}

// Componente Footer
function Footer() {
  return (
    <footer className="bg-gray-50 border-t px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-gray-600">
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