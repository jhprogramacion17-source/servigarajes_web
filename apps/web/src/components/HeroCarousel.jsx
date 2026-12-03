import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ShieldCheck, Globe2, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router';

const slides = [
  {
    id: 1,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/36561e96c1b593087cf0abb3d57c345a.jpg",
    title: "Automatización Inteligente",
    subtitle: "Transforma tu acceso con la última tecnología en motores para garajes residenciales.",
    cta: "Ver Productos",
    link: "/motores-y-portones"
  },
  {
    id: 2,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/8ec6ba7a8bebc4eca351eb315c44148d.jpg",
    title: "Mantenimiento Profesional",
    subtitle: "Servicio técnico experto y preventivo para garantizar la durabilidad de tus equipos.",
    cta: "Nuestros Servicios",
    link: "/servicios"
  },
  {
    id: 3,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/cab0f0ab42705d6bf3a4a5bd4b25799b.jpg",
    title: "Grandes Proyectos",
    subtitle: "Soluciones integrales de acceso para centros comerciales y grandes superficies.",
    cta: "Ver Portafolio",
    link: "/proyectos"
  },
  {
    id: 4,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/229cdc2e5c9a9050fdee83527650f76a.jpg",
    title: "Diseño y Seguridad",
    subtitle: "Combina la elegancia estética con la potencia de nuestros sistemas automáticos.",
    cta: "Contáctanos",
    link: "/contacto"
  },
  {
    id: 5,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/4a09a70d0ad9d35e4b3930fdea64e20c.jpg",
    title: "Soluciones Industriales",
    subtitle: "Automatismos robustos de alto tráfico diseñados para la eficiencia logística.",
    cta: "Más Información",
    link: "/motores-y-portones"
  },
  {
    id: 6,
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/cab0f0ab42705d6bf3a4a5bd4b25799b.jpg",
    title: "Confort Residencial",
    subtitle: "Puertas automáticas silenciosas y seguras que valorizan tu propiedad.",
    cta: "Ver Catálogo",
    link: "/puertas-residenciales-de-garaje"
  }
];

const HeroCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-[90vh] min-h-[500px] w-full overflow-hidden bg-gray-900" aria-label="Carrusel de destacados">
      <AnimatePresence mode="popLayout">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <div className="absolute inset-0 bg-black/40 z-10" aria-hidden="true" />
          
          {/* CORRECCIÓN 1: Métricas de Carga (LCP) */}
          <img
            src={slides[current].image}
            alt="" 
            className="w-full h-full object-cover object-center will-change-transform"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          
          <div className="absolute inset-0 z-20 flex items-center justify-center">
            <div className="container mx-auto px-4 sm:px-6 text-center text-white">
              <motion.h2
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="text-3xl md:text-5xl lg:text-7xl font-bold mb-4 md:mb-6 tracking-tight drop-shadow-lg"
              >
                {slides[current].title}
              </motion.h2>
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.8 }}
                className="text-base md:text-2xl text-gray-100 mb-8 md:mb-10 max-w-2xl mx-auto font-light drop-shadow-md px-4"
              >
                {slides[current].subtitle}
              </motion.p>
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
              >
                <Link to={slides[current].link}>
                  <Button 
                    size="lg" 
                    className="bg-servi-red hover:bg-red-700 text-white px-8 py-6 text-lg rounded-full shadow-xl transition-all duration-300 group w-full sm:w-auto font-bold"
                  >
                    {slides[current].cta}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Indicadores */}
      <div className="absolute bottom-40 left-0 right-0 z-30 flex justify-center gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 rounded-full transition-all duration-500 ease-out shadow-sm ${
              index === current ? 'bg-servi-red w-10' : 'bg-white/60 hover:bg-white w-3'
            }`}
            aria-label={`Ir a diapositiva ${index + 1}`}
          />
        ))}
      </div>

      {/* CORRECCIÓN 2: Estabilidad Visual y Diseño Seguro 2026 */}
      <div className="absolute bottom-0 left-0 right-0 z-30 bg-black/30 backdrop-blur-xl border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="py-6 px-4 flex items-center justify-center gap-4 text-white group hover:bg-white/5 transition-colors">
              <div className="p-2 bg-servi-red/90 rounded-full shadow-lg flex-shrink-0">
                <Globe2 className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-base md:text-lg">Ventas nacionales</h3>
                <p className="text-xs text-gray-200">Envíos seguros a todo Colombia</p>
              </div>
            </div>
            
            <div className="py-6 px-4 flex items-center justify-center gap-4 text-white group hover:bg-white/5 transition-colors">
              <div className="p-2 bg-servi-red/90 rounded-full shadow-lg flex-shrink-0">
                <Award className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-base md:text-lg">Calidad garantizada</h3>
                <p className="text-xs text-gray-200">Productos certificados y duraderos</p>
              </div>
            </div>

            <div className="py-6 px-4 flex items-center justify-center gap-4 text-white group hover:bg-white/5 transition-colors">
               <div className="p-2 bg-servi-red/90 rounded-full shadow-lg flex-shrink-0">
                <ShieldCheck className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <div className="text-left">
                <h3 className="font-bold text-base md:text-lg">Soporte Especializado</h3>
                <p className="text-xs text-gray-200">Asesoría para mayores de 18 años</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;