import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, EyeOff, Wind, VolumeX, Warehouse, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedTitle from '@/components/AnimatedTitle';
import { Link } from 'react-router';

const ProductLaminaPlana = () => {
    const [showSpecs, setShowSpecs] = useState(false);

    const toggleSpecs = () => {
        setShowSpecs(!showSpecs);
        if (!showSpecs) {
            setTimeout(() => {
                document.getElementById('tech-specs')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }
    };

    return (
        <>
            <div className="bg-gray-50 min-h-screen">
                {/* Hero */}
                <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-gray-900 text-white">
                     <div className="absolute inset-0 z-0 opacity-60">
                        <img alt="Puerta enrollable de lámina plana cerrada en bodega industrial" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1587169088657-273c72f13690" />
                     </div>
                     <div className="absolute inset-0 bg-black/40 z-0"></div>
                     <div className="relative z-10 text-center container mx-auto px-4">
                        <AnimatedTitle>
                            <span className="text-white drop-shadow-lg">Puerta Enrollable Lámina Plana</span>
                        </AnimatedTitle>
                        <p className="text-xl md:text-2xl text-gray-100 mt-4 font-light max-w-2xl mx-auto drop-shadow-md">
                            La fortaleza impenetrable para su negocio
                        </p>
                     </div>
                </section>

                <div className="container mx-auto px-4 py-12 md:py-20">
                    {/* Why Choose Section */}
                    <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-6">¿Por qué elegir este modelo?</h2>
                            <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                                La puerta enrollable de lámina plana es la solución definitiva para quienes buscan <strong>máxima seguridad y privacidad</strong>. Su diseño robusto y sin perforaciones crea una barrera física y visual completa, ideal para proteger mercancía valiosa o restringir totalmente la visión hacia el interior de su propiedad.
                            </p>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                                <div className="flex items-start">
                                    <Shield className="w-5 h-5 text-servi-red mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">Seguridad anti-intrusión superior</span>
                                </div>
                                <div className="flex items-start">
                                    <EyeOff className="w-5 h-5 text-servi-red mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">Privacidad visual total (100% ciega)</span>
                                </div>
                                <div className="flex items-start">
                                    <Wind className="w-5 h-5 text-servi-red mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">Protección contra polvo y lluvia</span>
                                </div>
                                <div className="flex items-start">
                                    <VolumeX className="w-5 h-5 text-servi-red mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">Aislamiento de ruido exterior</span>
                                </div>
                                <div className="flex items-start">
                                    <Warehouse className="w-5 h-5 text-servi-red mr-3 mt-1 flex-shrink-0" />
                                    <span className="text-gray-700 text-sm font-medium">Ideal para bodegas y locales</span>
                                </div>
                            </div>

                            <Button 
                                onClick={toggleSpecs} 
                                size="lg" 
                                className="bg-servi-red hover:bg-red-700 text-white shadow-lg group w-full sm:w-auto"
                            >
                                Ver ficha técnica
                                {showSpecs ? <ChevronUp className="ml-2 h-4 w-4" /> : <ChevronDown className="ml-2 h-4 w-4" />}
                            </Button>
                        </div>
                        <div className="relative rounded-2xl overflow-hidden shadow-xl h-[300px] md:h-[400px]">
                            <img alt="Detalle de puerta enrollable lámina plana acabado galvanizado" className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1653308248460-dd16d6a25f55" />
                        </div>
                    </div>

                    {/* Collapsible Tech Specs Section */}
                    <AnimatePresence>
                        {showSpecs && (
                            <motion.div
                                id="tech-specs"
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.5 }}
                                className="overflow-hidden"
                            >
                                <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 md:p-12 mb-12">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Especificaciones Técnicas</h3>
                                    
                                    {/* Removed Gallery Section */}

                                    {/* Specs Table */}
                                    <div className="overflow-x-auto rounded-lg border border-gray-200 mb-8">
                                        <table className="w-full text-left border-collapse">
                                            <tbody className="divide-y divide-gray-200">
                                                <tr className="bg-gray-50/50 hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900 w-1/3">Material</td>
                                                    <td className="py-4 px-6 text-gray-600">Acero Galvanizado (estándar) o Aluminio Extruido (premium)</td>
                                                </tr>
                                                <tr className="bg-white hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900">Calibres Disponibles</td>
                                                    <td className="py-4 px-6 text-gray-600">Calibre 20 (Industrial), 22 (Comercial Pesado), 24 (Comercial Ligero)</td>
                                                </tr>
                                                <tr className="bg-gray-50/50 hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900">Acabados</td>
                                                    <td className="py-4 px-6 text-gray-600">Galvanizado natural, Pintura electrostática (Blanco, Gris, Negro, Madera)</td>
                                                </tr>
                                                <tr className="bg-white hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900">Tipo de Motorización</td>
                                                    <td className="py-4 px-6 text-gray-600">Motor Central (hasta 180kg) o Motor Lateral (uso intensivo/industrial)</td>
                                                </tr>
                                                <tr className="bg-gray-50/50 hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900">Accesorios Opcionales</td>
                                                    <td className="py-4 px-6 text-gray-600">Cofre cubre rollo, sistema de desbloqueo manual, sensores de seguridad, control WiFi</td>
                                                </tr>
                                                <tr className="bg-white hover:bg-gray-50">
                                                    <td className="py-4 px-6 font-semibold text-gray-900">Garantía</td>
                                                    <td className="py-4 px-6 text-gray-600">2 años en motor, 1 año en instalación y estructura</td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                    
                                    <div className="text-center">
                                        <Link to="/contacto" state={{ productInfo: { productName: "Puerta Enrollable Lámina Plana", categoryId: "puertas-enrollables" } }}>
                                            <Button size="lg" className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-6 text-lg rounded-full shadow-lg">
                                                Solicitar Cotización de este modelo
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </>
    );
};

export default ProductLaminaPlana;