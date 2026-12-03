import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import { Check, ArrowRight, ChevronLeft, ChevronRight, Shield, EyeOff, Wind, VolumeX, Warehouse, X, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedTitle from '@/components/AnimatedTitle';

const products = [
  {
    id: 1,
    name: "Puerta Seccional Clásica",
    description: "Elegancia y seguridad para tu hogar con paneles importados de alta resistencia.",
    benefits: ["Aislamiento térmico superior", "Operación silenciosa", "Acabado texturizado duradero"],
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/dcd7e81890fbb12ffc41e4dca202c271.jpg",
    category: "puertas-residenciales",
    delay: 0.1
  },
  {
    id: 2,
    name: "Motor Batiente LA",
    description: "Potencia hidráulica para portones pesados de uso continuo en condominios.",
    benefits: ["Soporta hasta 727KG", "Uso intensivo garantizado", "Tecnología hidráulica confiable"],
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/e8068ebcc08aa98e79c03631f318e6e5.jpg",
    category: "motores-batiente",
    delay: 0.2
  },
  {
    id: 3,
    name: "Motor Corredizo SP3500",
    description: "La solución definitiva para portones industriales de gran envergadura.",
    benefits: ["Arrastre de hasta 3500KG", "Motor trifásico robusto", "Ideal para zonas industriales"],
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/4f246d3d10cebc42feb6be2856605ff6.jpg",
    category: "motores-corrediza",
    delay: 0.3
  },
  {
    id: 4,
    name: "Puerta Enrollable Lámina Plana",
    description: "La fortaleza impenetrable para su negocio. Máxima seguridad y privacidad.",
    benefits: ["Seguridad anti-intrusión", "Privacidad visual total", "Protección polvo/lluvia"],
    image: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/img-20160129-wa0016-4dM2K.jpg",
    category: "puertas-enrollables",
    delay: 0.4,
    specialView: true 
  }
];

const ProductModal = ({ product, onClose }) => {
  const [showSpecs, setShowSpecs] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
       <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />
       
       <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden relative z-10 max-h-[90vh] flex flex-col"
       >
         <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose} 
            className="absolute top-4 right-4 z-30 bg-white/80 hover:bg-white rounded-full shadow-sm backdrop-blur-sm"
         >
            <X className="w-6 h-6 text-gray-800" />
         </Button>

         <div className="overflow-y-auto flex-1 custom-scrollbar">
            <div className="relative h-64 md:h-80 bg-gray-900 flex-shrink-0">
               <img 
                 src={product.image} 
                 alt={product.name} 
                 className="w-full h-full object-cover opacity-60"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
               <div className="absolute bottom-0 left-0 p-6 md:p-8 text-white w-full z-20">
                  <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-2xl md:text-4xl font-bold mb-2 leading-tight"
                  >
                    {product.name}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg md:text-xl font-light text-gray-200"
                  >
                    Calidad y seguridad garantizada
                  </motion.p>
               </div>
            </div>

            <div className="p-6 md:p-10 space-y-10">
               <div className="grid md:grid-cols-3 gap-10">
                  <div className="md:col-span-2 space-y-6">
                     <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                           ¿Por qué elegir este modelo?
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                           {product.description}
                        </p>
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {product.benefits.map((benefit, idx) => (
                           <div key={idx} className="flex items-start p-3 bg-gray-50 rounded-lg">
                              <Shield className="w-6 h-6 text-servi-red mr-3 flex-shrink-0" />
                              <span className="text-gray-700 font-medium">{benefit}</span>
                           </div>
                        ))}
                     </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-fit sticky top-6 shadow-sm">
                     <h4 className="font-bold text-gray-900 mb-4 text-lg">Ideal para:</h4>
                     <ul className="space-y-4 mb-8">
                        <li className="flex items-center text-gray-700">
                           <Warehouse className="w-5 h-5 text-servi-red mr-3" /> Bodegas e Industria
                        </li>
                        <li className="flex items-center text-gray-700">
                           <Check className="w-5 h-5 text-servi-red mr-3" /> Locales y Residencias
                        </li>
                     </ul>
                     <Link to="/contacto" state={{ productInfo: { productName: product.name, categoryId: product.category } }}>
                        <Button className="w-full bg-servi-red hover:bg-red-700 text-white shadow-md text-lg h-12">
                           Cotizar Ahora
                        </Button>
                     </Link>
                  </div>
               </div>
            </div>
         </div>
       </motion.div>
    </div>
  );
};

const FeaturedProducts = () => {
  const scrollContainerRef = useRef(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 340;
      const container = scrollContainerRef.current;
      const targetScroll = container.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      
      container.scrollTo({
        left: targetScroll,
        behavior: 'smooth'
      });
    }
  };

  const handleCardClick = (e, product) => {
    if (e.target.closest('button') || e.target.closest('a')) {
      return;
    }
    if (product.specialView) {
      setSelectedProduct(product);
    }
  };

  return (
    <section className="py-8 md:py-12 bg-white overflow-hidden">
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
        )}
      </AnimatePresence>

      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col md:flex-row justify-between items-end mb-6 md:mb-8 gap-4">
          <div className="text-left max-w-2xl w-full">
            {/* CORRECCIÓN: Se usa "as='h2'" para mantener la jerarquía semántica correcta ante Google */}
            <AnimatedTitle as="h2">
              <span className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Productos <br className="block md:hidden" /> <span className="text-servi-red">Recomendados</span>
              </span>
            </AnimatedTitle>
            <p className="mt-2 md:mt-4 text-gray-600 text-sm md:text-base">
              Descubre nuestra selección de equipos premium para el mercado colombiano.
            </p>
          </div>
          
          <div className="flex gap-4 items-center self-end">
            <div className="hidden md:flex gap-2">
              <Button variant="outline" size="icon" onClick={() => scroll('left')} className="rounded-full w-8 h-8 md:w-10 md:h-10">
                <ChevronLeft className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => scroll('right')} className="rounded-full w-8 h-8 md:w-10 md:h-10">
                <ChevronRight className="h-4 w-4 md:h-5 md:w-5" />
              </Button>
            </div>
            
            <Link to="/motores-y-portones">
              <Button variant="ghost" className="text-servi-red hover:text-red-700 hover:bg-red-50 group text-sm md:text-base px-3 md:px-4">
                Ver todo <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="relative -mx-4 px-4 md:mx-0 md:px-0">
          <div 
            ref={scrollContainerRef}
            className="flex overflow-x-auto gap-4 md:gap-5 pb-6 snap-x snap-mandatory scrollbar-hide"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: product.delay, duration: 0.5 }}
                onClick={(e) => handleCardClick(e, product)}
                className={`min-w-[260px] sm:min-w-[300px] md:min-w-[340px] snap-center bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-300 flex-shrink-0 ${product.specialView ? 'cursor-pointer' : ''}`}
              >
                <div className="relative h-32 xs:h-36 md:h-40 overflow-hidden bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                </div>
                
                <div className="p-3 md:p-4 flex flex-col flex-grow">
                   <h3 className="text-base font-bold text-gray-900 mb-1 hover:text-servi-red transition-colors line-clamp-1">
                     {product.name}
                   </h3>

                  <p className="text-gray-600 text-xs mb-2 line-clamp-2 leading-relaxed">{product.description}</p>
                  
                  <div className="space-y-0.5 mb-2 flex-grow">
                    {product.benefits.map((benefit, idx) => (
                      <div key={idx} className="flex items-start text-xs text-gray-700">
                        <Check className="w-3 h-3 text-green-500 mr-1 mt-0.5 flex-shrink-0" />
                        <span className="line-clamp-1">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <Link 
                    to="/contacto" 
                    state={{ productInfo: { productName: product.name, categoryId: product.category } }}
                    onClick={(e) => e.stopPropagation()} 
                  >
                    <Button className="w-full bg-servi-red hover:bg-red-700 text-white shadow-md transition-all h-8 text-xs">
                      Cotizar ahora
                    </Button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;