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
      <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-white">
        <section className="relative hidden lg:block">
          <Image
            src="https://media.telemetro.com/p/f838457ab20cdb27a415abb5b72a6780/adjuntos/311/imagenes/018/280/0018280924/1200x675/smart/logo-mundial-2026.png"
            alt="Logo oficial del Mundial 2026"
            fill
            className="object-cover"
            priority
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
          <div className="relative h-full flex flex-col justify-between p-8">
            <div className="flex items-center gap-2 text-white/90">
              <div className="size-9 grid place-items-center rounded-full bg-white/15 backdrop-blur">
                <Shirt className="size-5" />
              </div>
              <span className="font-semibold tracking-wide">MUNDIAL FIT</span>
            </div>

            <div className="max-w-xl text-white">
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
                El fútbol, a tu estilo.
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-white/90">
                Preventas, colecciones exclusivas y lanzamientos del Mundial 2026.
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

        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-2 lg:hidden">
              <div className="size-9 grid place-items-center rounded-full bg-black text-white">
                <Shirt className="size-5" />
              </div>
              <span className="font-semibold tracking-wide">MUNDIAL FIT</span>
            </div>

            {/* Forzamos color de texto visible en toda la tarjeta */}
            <div className="rounded-2xl border border-zinc-200 shadow-xl p-6 sm:p-8 text-zinc-900">
              <h2 className="text-3xl font-bold">Iniciar sesión</h2>
              <p className="mt-2 text-zinc-600">
                Accede a tu cuenta para comprar y hacer tus pedidos.
              </p>

              <form className="mt-8 space-y-5">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-zinc-700">
                    Correo electrónico
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="tu@email.com"
                    className="mt-2 w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 outline-none ring-0 focus:border-zinc-800
                               text-zinc-900 placeholder:text-zinc-400"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-zinc-700">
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
                      className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 pr-12 outline-none ring-0 focus:border-zinc-800
                                 text-zinc-900 placeholder:text-zinc-400"
                    />
                    {password && (
                      <button
                        type="button"
                        aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                        onClick={() => setShowPass((v) => !v)}
                        className="absolute inset-y-0 right-2 grid place-items-center px-2 text-zinc-500 hover:text-zinc-800"
                      >
                        {showPass ? <Eye className="size-5" /> : <EyeOff className="size-5" />}
                      </button>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <label className="inline-flex items-center gap-2 select-none">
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
                  className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-white font-medium hover:bg-black focus-visible:outline-none"
                >
                  Iniciar sesión
                </button>

                <div className="relative text-center">
                  <span className="px-2 bg-white text-sm text-zinc-500">o</span>
                  <div className="absolute left-0 right-0 top-1/2 -z-10 h-px bg-zinc-200" />
                </div>

                <button
                  type="button"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 font-medium hover:bg-zinc-50"
                >
                  Continuar con Google
                </button>

                <p className="text-sm text-zinc-600">
                  ¿No dispones de una cuenta?{" "}
                  <Link href="#" className="font-medium text-zinc-900 hover:underline">
                    Regístrate
                  </Link>
                </p>
              </form>
            </div>

            <div className="mt-6 flex items-center gap-3 text-sm text-zinc-500">
              <Link href="#" className="hover:underline">
                Términos
              </Link>
              <span>│</span>
              <Link href="#" className="hover:underline">
                Privacidad
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Fix Safari/iOS: asegura color de texto visible dentro de inputs y placeholder */}
      <style jsx global>{`
        input,
        textarea,
        select {
          color: #0a0a0a;
          -webkit-text-fill-color: #0a0a0a; /* iOS/Safari, también cuando hay autofill o zoom */
        }
        input::placeholder {
          color: #9ca3af;
          opacity: 1;
        }
        /* Evita texto blanco con autofill de Safari/Chrome */
        input:-webkit-autofill {
          -webkit-text-fill-color: #0a0a0a !important;
          transition: background-color 9999s ease-in-out 0s;
        }

        /* (opcional) si usas layout global, asegura color base del body */
        /* body { color:#0a0a0a; background:#fff; } */
      `}</style>

      
      <style jsx global>{`
        input[type="password"]::-ms-reveal,
        input[type="password"]::-ms-clear {
          display: none;
        }
      `}</style>
    </>
  );
}
