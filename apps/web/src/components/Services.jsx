import React from 'react';
import { motion } from 'framer-motion';
import AnimatedTitle from '@/components/AnimatedTitle';

const Services = () => {
  const services = [
    {
      title: "Instalación de Automatismos",
      description: "Ofrecemos soluciones integrales en automatización de accesos, incluyendo la instalación de motores para puertas de garaje, talanqueras automáticas y sistemas de control vehicular.",
      imageUrl: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/aeae7ce250cca4e51df1c0b35423430b.jpg",
      alt: "Técnico profesional instalando un motor para garaje en residencia"
    },
    {
      title: "Distribución de Motores",
      description: "Contamos con la distribución autorizada de prestigiosas marcas como BFT, Accesmatic, y Liftmaster, ofreciendo motores y automatismos duraderos y de excelente calidad.",
      imageUrl: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/0430985e83147c931610848f4b15377c.jpg",
      alt: "Almacén de Servi Garajes con inventario de motores BFT y Liftmaster"
    },
    {
      title: "Mantenimiento y Soporte",
      description: "Ofrecemos planes de mantenimiento preventivo y correctivo para garantizar el funcionamiento óptimo y la longevidad de sus motores de garaje y sistemas de automatización.",
      imageUrl: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/3eb6c3ed964283ec8f01549665b67eff.jpg",
      alt: "Servicio técnico realizando mantenimiento preventivo a puerta automática"
    }
  ];

  return (
    <>
      <section id="servicios" className="py-12 md:py-20 bg-white" aria-labelledby="services-title">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <AnimatedTitle>
              {/* CORRECCIÓN: Jerarquía estructural. Uso de H1 para el título principal de la página */}
              <h1 id="services-title" className="text-3xl md:text-5xl font-bold">
                Nuestros <span className="text-servi-red">Servicios</span>
              </h1>
            </AnimatedTitle>
            <p className="text-base md:text-lg text-gray-700 max-w-3xl mx-auto text-center mt-4">
              Descubre nuestros <strong>servicios en automatización</strong> y <strong>control de acceso vehicular</strong>. Soluciones confiables para hogares, empresas y conjuntos residenciales.
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <article
                key={index}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col h-full hover:shadow-xl transition-shadow duration-300"
              >
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex flex-col h-full"
                >
                    <div className="relative h-56 md:h-64 overflow-hidden">
                      <img
                          src={service.imageUrl}
                          alt={service.alt}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                          width="400"
                          height="300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      {/* CORRECCIÓN: Jerarquía estructural. Uso de H2 para los títulos de cada servicio */}
                      <h2 className="absolute bottom-4 left-6 text-xl sm:text-2xl font-bold text-white font-poppins pr-4">
                          {service.title}
                      </h2>
                    </div>
                    <div className="p-6 flex flex-col flex-grow">
                      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
                          {service.description}
                      </p>
                    </div>
                </motion.div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;