import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router';
import { ArrowLeft, CheckCircle2, Phone, X, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { categoryData, modalData } from '@/data/productCategoryData';

const ProductModal = ({ product, onClose }) => {
  const [showSpecs, setShowSpecs] = useState(false);
  const content = modalData[product.id] || modalData['enroll-1']; // Fallback safe

  // Lock body scroll when modal is open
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
         {/* Close Button */}
         <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose} 
            className="absolute top-4 right-4 z-30 bg-white/80 hover:bg-white rounded-full shadow-sm backdrop-blur-sm"
         >
           <X className="w-6 h-6 text-gray-800" />
         </Button>

         {/* Scrollable Content */}
         <div className="overflow-y-auto flex-1 custom-scrollbar">
            {/* Hero Section of Modal */}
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
                    {content.title}
                  </motion.h2>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-lg md:text-xl font-light text-gray-200"
                  >
                    {content.subtitle}
                  </motion.p>
               </div>
            </div>

            <div className="p-6 md:p-10 space-y-10">
               {/* Main Description */}
               <div className="grid md:grid-cols-3 gap-10">
                  <div className="md:col-span-2 space-y-6">
                     <div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                           ¿Por qué elegir este modelo?
                        </h3>
                        <p 
                           className="text-gray-600 leading-relaxed text-lg"
                           dangerouslySetInnerHTML={{ __html: content.description }}
                        />
                     </div>
                     
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {content.benefits.map((benefit, idx) => (
                           <div key={idx} className="flex items-start p-3 bg-gray-50 rounded-lg">
                              <benefit.icon className="w-6 h-6 text-servi-red mr-3 flex-shrink-0" />
                              <span className="text-gray-700 font-medium">{benefit.text}</span>
                           </div>
                        ))}
                     </div>
                  </div>
                  
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 h-fit sticky top-6 shadow-sm">
                     <h4 className="font-bold text-gray-900 mb-4 text-lg">Ideal para:</h4>
                     <ul className="space-y-4 mb-8">
                        {content.idealFor.map((item, idx) => (
                           <li key={idx} className="flex items-center text-gray-700">
                              <item.icon className="w-5 h-5 text-servi-red mr-3" /> {item.text}
                           </li>
                        ))}
                     </ul>
                     <Link to="/contacto" state={{ productInfo: { productName: product.name, categoryId: product.category || 'puertas-enrollables' } }}>
                        <Button className="w-full bg-servi-red hover:bg-red-700 text-white shadow-md text-lg h-12">
                           Cotizar Ahora
                        </Button>
                     </Link>
                  </div>
               </div>

               {/* Toggle Specs Button */}
               <div className="border-t border-gray-100 pt-6">
                 <Button 
                    onClick={() => setShowSpecs(!showSpecs)} 
                    variant="ghost"
                    className="w-full flex justify-between items-center py-8 px-4 hover:bg-gray-50 text-gray-900 border border-gray-200 rounded-xl"
                 >
                    <span className="font-bold text-xl">Ver ficha técnica</span>
                    <div className="bg-gray-100 p-2 rounded-full">
                       {showSpecs ? <ChevronUp className="w-6 h-6" /> : <ChevronDown className="w-6 h-6" />}
                    </div>
                 </Button>

                 {/* Collapsible Specs */}
                 <AnimatePresence>
                    {showSpecs && (
                       <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="overflow-hidden"
                       >
                          <div className="pt-8">
                             <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                                <h4 className="font-bold text-gray-900 mb-6 text-xl">Especificaciones Técnicas</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6 text-sm md:text-base">
                                   {content.specs.map((spec, idx) => (
                                      <div key={idx} className="flex justify-between border-b border-gray-200 pb-3">
                                         <span className="font-semibold text-gray-700">{spec.label}</span>
                                         <span className="text-gray-600 text-right">{spec.value}</span>
                                      </div>
                                   ))}
                                </div>
                             </div>
                          </div>
                       </motion.div>
                    )}
                 </AnimatePresence>
               </div>
            </div>
         </div>
       </motion.div>
    </div>
  );
};

const ProductCategoryPage = ({ categoryId }) => {
  const data = categoryData[categoryId];
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [categoryId]);

  const handleCardClick = (e, product) => {
    // Check if the product is special and open modal
    if (product.specialView) {
      e.preventDefault(); // Prevent default link behavior if any wrapper is a link
      setSelectedProduct(product);
    }
  };

  if (!data) {
    return (
        <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">Categoría no encontrada</h2>
            <p className="text-gray-600 mb-8">Lo sentimos, no pudimos encontrar la categoría que buscas.</p>
            <Link to="/motores-y-portones">
                <Button className="bg-servi-red text-white">Volver al Catálogo</Button>
            </Link>
        </div>
    );
  }

  return (
    <>
        <AnimatePresence>
           {selectedProduct && (
              <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
           )}
        </AnimatePresence>

        <div className="bg-gray-50 min-h-screen pb-12 md:pb-20">
            {/* Hero Header */}
            <div className="relative bg-gray-900 text-white py-12 md:py-24 overflow-hidden h-[400px] md:h-[500px] flex items-center">
                
                <motion.div 
                    key={categoryId}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 z-0 w-full h-full"
                    style={{ y }}
                >
                    <img 
                        src={data.heroImage}
                        alt={data.title}
                        className="absolute inset-0 w-full h-full object-cover object-center"
                        fetchPriority="high"
                        loading="eager"
                        decoding="async"
                    />
                </motion.div>
                 
                <div className="absolute inset-0 z-[-1] bg-gray-800" />
                <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none"></div>

                <div className="container mx-auto px-4 relative z-10">
                    <Link to="/motores-y-portones" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors text-sm md:text-base">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Volver a Productos
                    </Link>
                    <motion.h1 
                        key={`title-${categoryId}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 drop-shadow-md"
                    >
                        {data.title}
                    </motion.h1>
                    <motion.p 
                        key={`subtitle-${categoryId}`}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-base sm:text-lg md:text-xl text-gray-100 max-w-2xl font-medium drop-shadow-sm"
                    >
                        {data.subtitle}
                    </motion.p>
                </div>
            </div>

            <div className="container mx-auto px-4 -mt-10 relative z-20">
                 <div className="bg-white p-6 md:p-8 rounded-xl shadow-lg mb-10 md:mb-12 border border-gray-100">
                    <h3 className="text-xl font-semibold mb-4 text-gray-800">Descripción General</h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base">{data.description}</p>
                 </div>

                 <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 md:mb-12 text-gray-800">Modelos Disponibles</h2>

                 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                    {data.products.map((product, index) => (
                        <motion.div 
                            key={product.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            onClick={(e) => handleCardClick(e, product)}
                            className={`bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100 flex flex-col ${product.specialView ? 'cursor-pointer' : ''}`}
                        >
                            <div className="h-56 md:h-64 overflow-hidden relative bg-white flex items-center justify-center p-4">
                                <img 
                                    src={product.image} 
                                    alt={product.name} 
                                    className="max-h-full w-auto object-contain transition-transform duration-700 group-hover:scale-110"
                                    loading="lazy" 
                                    decoding="async"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                                    <span className="text-white font-medium flex items-center">
                                        <CheckCircle2 className="w-5 h-5 mr-2 text-servi-red" />
                                        Calidad Garantizada
                                    </span>
                                </div>
                            </div>
                            <div className="p-6 flex flex-col flex-grow border-t border-gray-100">
                                <h3 className="text-xl font-bold mb-3 text-gray-800">{product.name}</h3>
                                <p className="text-gray-600 mb-6 text-sm leading-relaxed flex-grow">{product.desc}</p>
                                
                                <div onClick={(e) => e.stopPropagation()} className="mt-auto w-full">
                                   <Link 
                                      to="/contacto" 
                                      state={{ productInfo: { productName: product.name, categoryId: categoryId } }}
                                   >
                                       <Button className="w-full bg-gray-900 hover:bg-servi-red text-white transition-colors group-hover:bg-servi-red text-sm md:text-base">
                                           Cotizar Ahora
                                       </Button>
                                   </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                 </div>

                 {/* CTA Section */}
                 <div className="mt-12 md:mt-20 bg-servi-red rounded-2xl p-8 md:p-12 text-center text-white shadow-xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-2xl md:text-3xl font-bold mb-4">¿Necesita asesoría personalizada?</h2>
                        <p className="text-red-100 mb-8 max-w-2xl mx-auto text-sm md:text-base">Nuestros expertos están listos para ayudarle a elegir la mejor opción para su proyecto.</p>
                        <a href="tel:3024676645" className="inline-flex items-center justify-center bg-white text-servi-red px-6 py-3 md:px-8 md:py-4 rounded-full font-bold text-base md:text-lg hover:bg-gray-100 transition-colors shadow-md w-full sm:w-auto">
                            <Phone className="w-4 h-4 md:w-5 md:h-5 mr-2" />
                            Llamar al 302 4676645
                        </a>
                    </div>
                    <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>
                 </div>
            </div>
        </div>
    </>
  );
};

export default ProductCategoryPage;