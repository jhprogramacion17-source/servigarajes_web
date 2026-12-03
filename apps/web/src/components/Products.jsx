import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import AnimatedTitle from '@/components/AnimatedTitle';
import { Link } from 'react-router';

const productsData = {
  'motores-batiente': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/41fc52d323eaf8995e227cfa37373aa0.jpg',
    alt: "Motores para puertas batientes de garaje instalados"
  },
  'motores-corrediza': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/874d7f34a0cd08c280cb1807fe902c85.jpg',
    alt: "Motor para portón corredizo industrial en funcionamiento"
  },
  'motores-automaticas': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/7217e334d788dcd0bed93a84d0dc5d38.jpg',
    alt: "Puertas automáticas de cristal para acceso peatonal en edificio comercial"
  },
  'motores-enrollables': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/4c2fc2830e5ecb99daf45cb0b67b9bf5.jpg',
    alt: "Motor lateral para puerta enrollable metálica comercial"
  },
  'puertas-residenciales': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/3b931e2e4b8292fa188cb4c92630a5ae.jpg',
    alt: "Puerta de garaje seccional residencial moderna color madera"
  },
  'puertas-enrollables': {
    image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/2f4d5ae88b0c568f8352eb49d8e11945.jpg',
    alt: "Puerta enrollable de seguridad para local comercial"
  }
};

const productCategories = [
  { 
    id: 'motores-batiente', 
    name: 'Motores Batientes', 
    path: '/motores-para-puerta-batiente', 
    description: 'Automatización potente y silenciosa para puertas de hojas batientes, ideal para residencias y condominios.' 
  },
  { 
    id: 'motores-corrediza', 
    name: 'Motores para Puertas Corredizas', 
    path: '/motores-para-puerta-corrediza', 
    description: 'Soluciones robustas de alto rendimiento para el deslizamiento suave de portones pesados y de uso intensivo.' 
  },
  { 
    id: 'motores-enrollables', 
    name: 'Motores para Puertas enrollables', 
    path: '/motores-para-puertas-enrollables', 
    description: 'Eficiencia, potencia y seguridad garantizada para la automatización de cortinas metálicas comerciales.' 
  },
  { 
    id: 'motores-automaticas', 
    name: 'Puertas Automáticas', 
    path: '/puertas-automaticas', 
    description: 'Sistemas inteligentes y elegantes para accesos peatonales de alto tráfico en centros comerciales y oficinas.' 
  },
  { 
    id: 'puertas-residenciales', 
    name: 'Puertas de Garaje', 
    path: '/puertas-residenciales-de-garaje', 
    description: 'Estilo moderno y máxima protección para su hogar con nuestra línea exclusiva de puertas residenciales.' 
  },
  { 
    id: 'puertas-enrollables', 
    name: 'Puertas Enrollables', 
    path: '/puertas-enrollables', 
    description: 'Versatilidad y seguridad industrial con opciones en lámina plana, microperforada o tipo malla.' 
  },
];

const Products = () => {
  return (
    <>
      <section id="productos" className="py-12 md:py-20 bg-servi-white" aria-labelledby="products-title">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 md:mb-16">
            <AnimatedTitle>
               {/* CORRECCIÓN: Uso de h1 para el título principal de la sección */}
               <h1 id="products-title" className="text-3xl md:text-5xl font-bold">
                 <span className="text-servi-red">Nuestros Productos</span>
               </h1>
            </AnimatedTitle>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mt-4">
              Encuentre la solución perfecta para su necesidad de automatización y seguridad entre nuestra amplia gama de categorías especializadas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {productCategories.map((category, index) => {
               const productImg = productsData[category.id];
               const imgUrl = productImg?.image || 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?ixlib=rb-4.0.3&auto=format&fit=crop&w=1169&q=80';
               const altText = productImg?.alt || `Categoría ${category.name}`;
               
               return (
                <motion.article
                  key={category.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col group hover:shadow-xl transition-shadow duration-300 border border-gray-100"
                >
                  <div className="relative h-56 md:h-64 overflow-hidden">
                    {/* CORRECCIÓN: Dimensiones explícitas (width/height) para mejorar métricas de rendimiento (CLS) */}
                    <img 
                      src={imgUrl} 
                      alt={altText} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                      decoding="async"
                      width="400"
                      height="256"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80"></div>
                    <div className="absolute bottom-5 left-6 right-6">
                      {/* CORRECCIÓN: Uso de h2 para subencabezados, manteniendo la jerarquía semántica */}
                      <h2 className="text-white text-xl md:text-2xl font-bold font-poppins leading-tight shadow-sm">{category.name}</h2>
                    </div>
                  </div>
                  
                  <div className="p-5 md:p-6 flex flex-col flex-grow">
                    <p className="text-gray-600 mb-6 md:mb-8 flex-grow leading-relaxed text-sm md:text-base">
                      {category.description}
                    </p>
                    
                    <Link to={category.path} className="mt-auto">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ type: "spring", stiffness: 400, damping: 17 }}
                        className="w-full py-3 bg-servi-red text-white rounded-full font-bold tracking-wide shadow-md hover:bg-servi-red-dark hover:shadow-lg transition-all duration-300 text-sm md:text-base"
                      >
                        VER PRODUCTOS
                      </motion.button>
                    </Link>
                  </div>
                </motion.article>
               );
            })}
          </div>
        </div>
      </section>
    </>
  );
};

export default Products;