"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Eye, EyeOff, Shirt } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MundialStoreAuthPage() {
  const [showPass, setShowPass] = useState(false);
  const [password, setPassword] = useState("");
  const router = useRouter();

  return (
    <>
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white text-zinc-900">
      
        <section className="relative lg:hidden h-44 sm:h-56 md:h-64">
         
          <Image
            src="https://media.telemetro.com/p/f838457ab20cdb27a415abb5b72a6780/adjuntos/311/imagenes/018/280/0018280924/1200x675/smart/logo-mundial-2026.png"
            alt="Logo oficial del Mundial 2026"
            fill
            className="object-cover z-0"
            priority
            unoptimized
          />
        
          <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
      
          <div className="relative z-[2] h-full flex flex-col justify-between p-4 sm:p-6">
            <div className="flex items-center gap-2 text-white/90">
              <div className="size-8 sm:size-9 grid place-items-center rounded-full bg-white/15 backdrop-blur">
                <Shirt className="size-4 sm:size-5" />
              </div>
              <span className="font-semibold tracking-wide text-sm sm:text-base">
                MUNDIAL FIT
              </span>
            </div>
            <div className="text-white">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold leading-snug drop-shadow">
                El fútbol, a tu estilo.
              </h1>
              <p className="mt-2 text-xs sm:text-sm text-white/90">
                Preventas, colecciones exclusivas y lanzamientos del Mundial 2026.
              </p>
            </div>
          </div>
        </section>

        <section className="relative hidden lg:block">
        
          <Image
            src="https://media.telemetro.com/p/f838457ab20cdb27a415abb5b72a6780/adjuntos/311/imagenes/018/280/0018280924/1200x675/smart/logo-mundial-2026.png"
            alt="Logo oficial del Mundial 2026"
            fill
            className="object-cover z-0"
            priority
            unoptimized
          />
        
          <div className="absolute inset-0 z-[1] pointer-events-none bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
          
          <div className="relative z-[2] h-full flex flex-col justify-between p-8 xl:p-10 text-white">
            <div className="flex items-center gap-2 text-white/90">
              <div className="size-9 grid place-items-center rounded-full bg-white/15 backdrop-blur">
                <Shirt className="size-5" />
              </div>
              <span className="font-semibold tracking-wide">MUNDIAL FIT</span>
            </div>

            <div className="max-w-xl">
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight drop-shadow">
                El fútbol, a tu estilo.
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/90">
                Regístrate para acceder a <span className="font-semibold">preventas</span>,
                colecciones exclusivas y seguir los lanzamientos de la tienda oficial del
                Mundial 2026.
              </p>
              <ul className="mt-6 space-y-2 text-white/90">
                <li className="flex gap-2">
                  <span>•</span> Camisetas oficiales de selecciones
                </li>
                <li className="flex gap-2">
                  <span>•</span> Ediciones limitadas y personalización
                </li>
                <li className="flex gap-2">
                  <span>•</span> Ofertas en los productos y más
                </li>
              </ul>
            </div>

            <div className="text-white/80 text-sm">
              © {new Date().getFullYear()} Mundial Fit. Todos los derechos reservados.
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center px-4 py-6 sm:px-6 sm:py-10">
          <div className="w-full max-w-md md:max-w-lg">
     
            <div className="mb-5 sm:mb-8 flex items-center gap-2 lg:hidden sm:hidden">
              <div className="size-9 grid place-items-center rounded-full bg-black text-white">
                <Shirt className="size-5" />
              </div>
              <span className="font-semibold tracking-wide">MUNDIAL FIT</span>
            </div>

            <div className="rounded-2xl border border-zinc-200 shadow-xl p-5 sm:p-8 bg-white">
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900">Iniciar sesión</h2>
              <p className="mt-2 text-zinc-600">
                Accede a tu cuenta para comprar y hacer tus pedidos.
              </p>

              <form className="mt-6 sm:mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-zinc-700"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm sm:text-base outline-none focus:ring-2 focus:ring-zinc-800 text-zinc-900 placeholder:text-zinc-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="block text-sm font-medium text-zinc-700"
                  >
                    Contraseña
                  </label>
                  <div className="mt-2 relative">
                    <input
                      id="password"
                      type={showPass ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 pr-12 text-sm sm:text-base outline-none focus:ring-2 focus:ring-zinc-800 text-zinc-900 placeholder:text-zinc-400"
                    />
                    {password && (
                      <button
                        type="button"
                        aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute inset-y-0 right-2 grid place-items-center px-2 text-zinc-500 hover:text-zinc-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-800 rounded"
                      >
                        {showPass ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-2 text-sm">
                  <label className="inline-flex items-center gap-2 select-none text-zinc-700">
                    <input type="checkbox" className="size-4 rounded border-zinc-300" />
                    Recuérdame
                  </label>
                  <Link href="#" className="text-zinc-700 hover:underline">
                    ¿Has olvidado tu contraseña?
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => router.push("/productos")}
                  className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-white font-medium hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-800"
                >
                  Iniciar sesión
                </button>

                <div className="relative text-center">
                  <span className="px-2 bg-white text-sm text-zinc-500">o</span>
                  <div className="absolute left-0 right-0 top-1/2 -z-10 h-px bg-zinc-200" />
                </div>

                <button
                  type="button"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 font-medium hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-zinc-800 text-zinc-900"
                >
                  Continuar con Google
                </button>

                <p className="text-sm text-zinc-600 text-center sm:text-left">
                  ¿No dispones de una cuenta?{" "}
                  <Link href="#" className="font-medium text-zinc-900 hover:underline">
                    Regístrate
                  </Link>
                </p>
              </form>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-zinc-500 justify-center sm:justify-start">
              <Link href="#" className="hover:underline">
                Términos
              </Link>
              <span className="hidden sm:inline">│</span>
              <Link href="#" className="hover:underline">
                Privacidad
              </Link>
            </div>
          </div>
        </section>
      </main>

      <style jsx global>{`
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none;
        }
        /* Pequeño refuerzo visual para títulos sobre imagen */
        .drop-shadow {
          filter: drop-shadow(0 2px 4px rgba(0,0,0,0.5));
        }
      `}</style>
    </>
  );
}