import Link from "next/link";
import { FaInstagram, FaYoutube, FaLinkedin, FaFacebook } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col bg-white text-black">
     
      <header className="w-full bg-[#BFF205] flex items-center justify-between px-6 py-3">
        
        <div className="text-2xl font-bold">⚽</div>

       
        <nav className="flex gap-3">
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Productos
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Soluciones
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Comunidad
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Recursos
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Precios
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Contacto
          </Link>
          <Link href="#" className="bg-white text-black px-3 py-1 rounded-md text-sm border border-black">
            Enlace
          </Link>
        </nav>

      
        <div className="flex gap-2 items-center">
          <Link
            href="#"
            className="bg-white text-black px-4 py-2 rounded-md border border-black text-sm"
          >
            Iniciar sesión
          </Link>
          <Link
            href="#"
            className="bg-black text-white px-4 py-2 rounded-md text-sm border border-black"
          >
            Registrarse
          </Link>
        </div>
      </header>

    
      <section className="flex flex-col items-center justify-center flex-1 py-12 px-4">
        <h1 className="text-5xl font-bold">Copa Mundial de la FIFA 2026</h1>
        <p className="text-xl text-black mt-2 font-extrabold">
         Artículos de fútbol
        </p>

  
        <form className="bg-white border rounded-md p-6 mt-8 w-full max-w-sm shadow-md flex flex-col gap-4">
          <div>
            <label className="block text-sm mb-1">Nombre</label>
            <input
              type="text"
              className="w-full border rounded-md px-3 py-2"
              placeholder="Juan"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Apellido</label>
            <input
              type="text"
              className="w-full border rounded-md px-3 py-2"
              placeholder="Pérez"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Correo electrónico</label>
            <input
              type="email"
              className="w-full border rounded-md px-3 py-2"
              placeholder="correo@ejemplo.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1">Mensaje</label>
            <textarea
              className="w-full border rounded-md px-3 py-2"
              placeholder="Escribe tu mensaje..."
              rows={4}
            />
          </div>

          
          <Link
            href="/gracias"
            className="bg-black text-white w-full text-center py-2 rounded-md font-semibold"
          >
            Enviar
          </Link>
        </form>
      </section>

      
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
    </main>
  );
}