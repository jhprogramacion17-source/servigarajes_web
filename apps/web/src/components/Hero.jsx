import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {

  const handleCTAClick = (e, sectionId) => {
    e.preventDefault();
    const section = document.getElementById(sectionId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gray-900">
      {/* 1. Optimización de Imágenes: Dimensiones explícitas y carga prioritaria */}
      <div className="absolute inset-0 z-0">
        <img 
          alt="Fondo de garaje moderno automatizado por Servi Garajes"
          className="w-full h-full object-cover opacity-50" 
          // Se recomienda descargar y usar ruta local: src="/assets/hero-background.jpg"
          src="https://images.unsplash.com/photo-1678005216513-6f6036562409?auto=format&fit=crop&q=80&w=1920" 
          fetchPriority="high"
          loading="eager"
          width="1920"
          height="1080"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 py-12 md:py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          <div className="text-center lg:text-left">
            {/* 2. Semántica del H1: Estructura simplificada para mejor indexación */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={titleVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 md:mb-6 leading-tight text-white"
            >
              Automatismos <span className="text-servi-red">Inteligentes</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-base sm:text-lg md:text-xl text-gray-200 mb-6 md:mb-8 max-w-2xl mx-auto lg:mx-0"
            >
              Transformamos tu hogar y empresa con tecnología de vanguardia. 
              Soluciones de seguridad profesional en Colombia.
            </motion.p>

            {/* 3. Accesibilidad: Atributos aria-label descriptivos */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start mb-8 md:mb-12"
            >
              <Button
                onClick={(e) => handleCTAClick(e, 'productos')}
                size="lg"
                aria-label="Ver catálogo de productos de automatización"
                className="bg-servi-red hover:bg-servi-red-dark text-white px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg font-bold w-full sm:w-auto"
              >
                Ver Productos
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              
              <Button
                onClick={(e) => handleCTAClick(e, 'contacto')}
                variant="outline"
                size="lg"
                aria-label="Solicitar una cotización personalizada"
                className="border-white/30 text-white hover:bg-white/10 px-6 py-3 md:px-8 md:py-4 rounded-full text-base md:text-lg w-full sm:w-auto"
              >
                Solicitar Cotización
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="grid grid-cols-3 gap-4 text-center max-w-md mx-auto lg:mx-0 border-t border-white/10 pt-6"
            >
              <div className="flex flex-col items-center">
                <Zap className="h-6 w-6 text-servi-red mb-2" />
                <span className="text-xs text-gray-300">Tecnología</span>
              </div>
              <div className="flex flex-col items-center">
                <Shield className="h-6 w-6 text-servi-red mb-2" />
                <span className="text-xs text-gray-300">Seguridad</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="h-6 w-6 text-servi-red mb-2" />
                <span className="text-xs text-gray-300">Garantía</span>
              </div>
            </motion.div>
          </div>

          {/* Imagen lateral optimizada */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <img 
              alt="Motor para portón eléctrico instalado por Servi Garajes"
              className="w-full h-auto rounded-2xl shadow-2xl border border-white/10" 
              // Se recomienda descargar y usar ruta local: src="/assets/hero-product.jpg"
              src="https://images.unsplash.com/photo-1650982941157-f3e98bf80e43" 
              loading="lazy"
              width="600"
              height="400"
            />
            
            <div className="absolute -bottom-6 -left-6 bg-white/90 backdrop-blur-md rounded-2xl p-6 shadow-xl border">
              <div className="text-center">
                <div className="text-3xl font-bold text-servi-red">10+</div>
                <div className="text-xs font-bold text-gray-500 uppercase">Años de Éxito</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;