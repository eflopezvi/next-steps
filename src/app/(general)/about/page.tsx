import React from 'react'

export default function about() {
    return (
        <div className="mx-auto max-w-3xl px-4 py-10">
            <h1 className="text-3xl font-semibold text-center" >Misión</h1>
            <p className="mt-2 text-sm text-slate-600">
                Producir y comercializar bloques de alta calidad
                elaborados con jalcreto, garantizando resistencia,
                durabilidad y confianza para cada obra. Buscamos
                satisfacer las necesidades de nuestros clientes
                mediante un servicio puntual, responsable y
                accesible, promoviendo al mismo tiempo el bienestar
                de nuestro personal y el desarrollo de la comunidad
                de Zacualpan, Nayarit.
            </p>
            <h1 className="text-3xl font-semibold text-center mt-6" >Visión</h1>
            <p className="mt-2 text-sm text-slate-600">
                Consolidarnos como la bloquera líder en la región
                sur de Nayarit, reconocida por la calidad de bloques,
                la mejora continua de procesos y la relación cercana
                con nuestros clientes. Aspiramos a expandir
                nuestras operaciones hacia nuevos mercados locales
                y turísticos, integrando innovación, sostenibilidad y
                eficiencia en toda nuestra cadena de producción.
            </p>
            <h1 className="text-3xl font-semibold text-center mt-6" >Valores</h1>



            <ul className="mt-2 text-sm text-slate-600">
                <li>- Calidad</li>
                <li>- Trabajo en equipo</li>
                <li>- Responsabilidad</li>
                <li>- Honestidad</li>
                <li>- Compromiso con la comunidad</li>
                <li>- Innovación</li>
                <li>- Sustentabilidad</li>
                <li>- Lealtad</li>
                <li>- Eficiencia</li>
                <li>- Seguridad</li>
            </ul>


            <main className="min-h-screen px-4 py-10 text-center">
                <h1 className="text-2xl font-semibold mb-4">¿Dónde encontrarnos?</h1>

                <div className="aspect-[4/3] w-full max-w-3xl mx-auto overflow-hidden rounded-xl shadow-lg">
                    <iframe
                        src="https://www.google.com/maps?q=21.248528,-105.141972&z=17&output=embed"
                        className="w-full h-full"
                        style={{ border: 0 }}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
            </main>



        </div>
    )
}
