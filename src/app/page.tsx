// app/page.tsx
import Image from "next/image"; // <-- NUEVO: para la imagen del hero

export default function Home() {
  return (
    <>
      {/* HERO – azul corporativo, elegante */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
        {/* halos suaves */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-blue-400/20 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 relative">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200">
                Construyendo confianza, bloque a bloque
              </p>

              <h1 className="font-serif text-3xl font-semibold leading-tight text-white md:text-5xl">
                Tu Bloquera de confianza
              </h1>

              <p className="mt-5 max-w-xl text-indigo-200 md:text-lg">
                Realiza una cotización sin compromiso, conoce la gran variedad de nuestros productos
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                {/* primario claro sobre fondo oscuro */}
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-md bg-white px-5 py-3 text-sm font-medium text-indigo-900 hover:bg-indigo-50 transition"
                >
                  Agenda una cita
                </a>

                {/* secundario outline blanco */}
                <a
                  href="/services"
                  className="inline-flex items-center justify-center rounded-md border border-white/40 px-5 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
                >
                  Ver servicios
                </a>
              </div>

              <div className="mt-6 flex items-center gap-6 text-xs text-indigo-200">
                <span className="inline-flex items-center gap-2">
                  <div className="text-white" /> Ubicados en Zacualpan, Nayarit
                </span>
                <span className="inline-flex items-center gap-2">
                  <div className="text-white" />Productos de calidad
                </span>
              </div>
            </div>


            <div className="relative">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-3 shadow-xl backdrop-blur flex justify-center">
                <Image
                  src="/bloque1.jpg"
                  alt="Asistente notarial con IA"
                  width={420}
                  height={420}
                  className="rounded-xl object-contain max-h-[420px]"
                  priority
                />
              </div>

              <div className="pointer-events-none absolute -bottom-6 -right-6 hidden rounded-xl border border-white/20 bg-white/90 p-3 shadow-md md:block">
                <p className="text-xs font-medium text-indigo-900">Generación de cotización</p>
              </div>
            </div>

          </div>
        </div>

        {/* Sellos de confianza – invertidos para dark hero */}
        <div className="border-t border-white/10 bg-white/5 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-8 px-4 py-6 opacity-90">
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-100">
              <div className="h-6 w-6 rounded-md bg-white/15" />
              CEMENTO CRUZ AZUL
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-indigo-100">
              <div className="h-6 w-6 rounded-md bg-white/15" />
              ARMAMPET
            </div>
          </div>
        </div>
      </section>


      {/* CÓMO FUNCIONA (fondo claro + mejor contraste) */}


      {/* SERVICIOS NOTARIALES */}
      <section className="mx-auto max-w-6xl px-4 pb-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-slate-900 mt-5">¿Qué ofrecemos?</h3>
            <p className="mt-2 text-slate-600">
              Bloques de 14x20x40 cm y bloques de 12x10x28 cm
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <Image src={"/bloque2.jpg"} width={320} height={420} alt={"bloque"}/>
          <Image src={"/bloque3.jpg"} width={320} height={120} alt={"bloque"}/>
          <Image src={"/bloque4.jpg"} width={320} height={420} alt={"bloque"}/>
         
        </div>
      </section>

      {/* BENEFICIOS / DIFERENCIADORES */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-900">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-12 md:grid-cols-4">
          <Benefit title="Confiabilidad" desc="Cada bloque refleja nuestro compromiso con la solidez y precisión" />
          <Benefit title="Rapidez" desc="Cumplimos rigurosamente con los plazos de suministro establecidos con cada cliente" />
          <Benefit title="Atención" desc="Nuestra prioridad es la satisfacción del cliente" />
          <Benefit title="Seriedad" desc="Actuamos con transparencia y responsabilidad en cada acuerdo comercial" />
        </div>
      </section>


      {/* CTA FINAL */}
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border bg-white p-6 md:flex-row md:items-center">
          <div>
            <h4 className="font-serif text-xl font-semibold text-slate-900">
              ¿Listo para conocer mas detalles?
            </h4>
            <p className="mt-1 text-slate-600">
              Puedes comunicarte a los numeros 01-8000
            </p>
          </div>
          <a
            href="/contact"
            className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
          >
            Solicitar Cotizacion
          </a>
        </div>
      </section>
    </>
  );
}

/* --------- Subcomponentes (sin dependencias) --------- */

function Logo({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
      <div className="h-6 w-6 rounded-md bg-slate-200" />
      <span>{text}</span>
    </div>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="text-emerald-600">
      <path fill="currentColor" d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z" />
    </svg>
  );
}

function Shield() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" className="mt-0.5 text-slate-700">
      <path fill="currentColor" d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" />
    </svg>
  );
}

function Step({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-white p-5 hover:shadow-md transition"> {/* <-- mejor contraste */}
      <div className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white">
        {num}
      </div>
      <h3 className="mt-3 font-medium text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function ServiceCard({
  title,
  desc,
  bullets,
}: {
  title: string;
  desc: string;
  bullets: string[];
}) {
  return (
    <div className="rounded-xl border p-5">
      <h4 className="text-lg font-semibold text-slate-900">{title}</h4>
      <p className="mt-2 text-slate-600">{desc}</p>
      <ul className="mt-3 space-y-2 text-sm text-slate-700">
        {bullets.map((b) => (
          <li key={b} className="flex items-center gap-2">
            <Check />
            {b}
          </li>
        ))}
      </ul>
      <a href="/services" className="mt-4 inline-block text-sm font-medium text-slate-800 hover:underline">
        Detalles →
      </a>
    </div>
  );
}

function Benefit({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border bg-white p-6">
      <h5 className="font-medium text-slate-900">{title}</h5>
      <p className="mt-1 text-sm text-slate-600">{desc}</p>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center justify-center rounded-md border px-2 py-1 text-xs">
      {children}
    </span>
  );
}

function Quote({ text, author, role }: { text: string; author: string; role: string }) {
  return (
    <figure className="rounded-xl border bg-white p-5">
      <blockquote className="text-slate-700">“{text}”</blockquote>
      <figcaption className="mt-3 text-sm text-slate-600">
        <span className="font-medium text-slate-800">{author}</span> • {role}
      </figcaption>
    </figure>
  );
}
