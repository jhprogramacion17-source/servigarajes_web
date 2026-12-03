import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router';
import { Wrench, Settings, Hammer, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedTitle from '@/components/AnimatedTitle';

const services = [
  {
    id: "instalacion",
    icon: Settings,
    title: "Instalación Profesional",
    description: "Montaje experto de motores y automatismos para todo tipo de puertas.",
    action: "Solicitar Instalación",
    delay: 0.1,
    type: "internal-link",
    path: "/motores-y-portones"
  },
  {
    id: "mantenimiento",
    icon: Wrench,
    title: "Mantenimiento Preventivo",
    description: "Prolonga la vida útil de tus equipos con revisiones periódicas.",
    action: "Solicitar Mantenimiento",
    delay: 0.2,
    type: "contact-link",
    path: "/contacto",
    state: {
      productInfo: {
        categoryId: null,
        productName: "Servicio de Mantenimiento"
      },
      prefilledMessage: "Hola, soy mayor de edad y quiero cotizar un servicio de mantenimiento para mi puerta automática.",
      preselectedService: "Mantenimiento"
    }
  },
  {
    id: "reparacion",
    icon: Hammer,
    title: "Reparación Especializada",
    description: "Diagnóstico y arreglo de fallas en motores y sistemas electrónicos.",
    action: "Solicitar Reparación",
    delay: 0.3,
    type: "external-link",
    url: "tel:3024676645"
  },
  {
    id: "asesoria",
    icon: MessageSquare,
    title: "Asesoría en Automatización",
    description: "Te ayudamos a elegir la mejor solución tecnológica para tu acceso.",
    action: "Consultar Expertos",
    delay: 0.4,
    type: "external-link",
    url: "https://wa.me/573024676645?text=Hola,%20quiero%20asesor%C3%ADa%20profesional%20en%20automatizaci%C3%B3n%20de%20puertas"
  }
];

const ServicePicker = () => {
  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <AnimatedTitle as="h2">
            ¿Qué necesitas <span className="text-servi-red">hoy?</span>
          </AnimatedTitle>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Selecciona el servicio que requieres y nuestro equipo técnico te atenderá a la brevedad.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay }}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group h-full"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-red-50 text-servi-red rounded-full flex items-center justify-center mb-6 group-hover:bg-servi-red group-hover:text-white transition-colors duration-300">
                <service.icon className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" />
              </div>
              
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow text-sm leading-relaxed">
                {service.description}
              </p>
              
              <div className="w-full mt-auto">
                {service.type === "external-link" ? (
                  <a 
                    href={service.url} 
                    // CORRECCIÓN: Seguridad rel="noopener noreferrer" solo para http/https
                    target={service.url.startsWith('http') ? "_blank" : "_self"} 
                    rel={service.url.startsWith('http') ? "noopener noreferrer" : undefined}
                    className="w-full block"
                  >
                    <Button variant="outline" className="w-full border-servi-red text-servi-red hover:bg-servi-red hover:text-white transition-colors text-sm font-semibold">
                      {service.action}
                    </Button>
                  </a>
                ) : (
                  <Link 
                    to={service.path} 
                    state={service.state} 
                    className="w-full block"
                  >
                    <Button variant="outline" className="w-full border-servi-red text-servi-red hover:bg-servi-red hover:text-white transition-colors text-sm font-semibold">
                      {service.action}
                    </Button>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicePicker;