import React, { useState, useEffect, forwardRef } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import AnimatedTitle from '@/components/AnimatedTitle';
import { useLocation, Link } from 'react-router';

const Contact = forwardRef((props, ref) => {
  const location = useLocation();
  const selectedProductInfo = location.state?.productInfo;
  const prefilledMessage = location.state?.prefilledMessage;
  const preselectedService = location.state?.preselectedService;

  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    service: '',
    message: ''
  });

  const categoryToServiceMap = {
    'motores-batiente': 'Motores batientes',
    'motores-corrediza': 'Motores para puertas corredizas',
    'motores-automaticas': 'Motores para puertas automáticas peatonales',
    'motores-enrollables': 'Motores para puertas enrollables',
    'puertas-residenciales': 'Puertas de garaje residenciales',
    'puertas-enrollables': 'Motores para puertas enrollables'
  };

  const serviceOptions = [
    "Motores batientes",
    "Motores para puertas corredizas",
    "Motores para puertas automáticas peatonales",
    "Motores para puertas enrollables",
    "Puertas de garaje residenciales",
    "Mantenimiento"
  ];
  
  useEffect(() => {
    let message = '';
    let serviceValue = '';

    if (selectedProductInfo?.productName) {
      message = `Me gustaría recibir información sobre ${selectedProductInfo.productName}`;
    }

    if (selectedProductInfo?.categoryId) {
      serviceValue = categoryToServiceMap[selectedProductInfo.categoryId] || '';
    }

    if (prefilledMessage) {
      message = prefilledMessage;
    }
    if (preselectedService) {
      serviceValue = preselectedService;
    }

    setFormData(prev => ({ 
      ...prev, 
      service: serviceValue,
      message: message
    }));
  }, [selectedProductInfo, prefilledMessage, preselectedService]);


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const numericValue = value.replace(/[^0-9]/g, '');
      setFormData({ ...formData, [name]: numericValue });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'whatsapp_click',
      contact_location: 'contact_form',
      service: formData.service
    });

    const phoneNumber = "573024676645";
    let text = `Hola, estoy interesado en una cotización. Servicio: ${formData.service}. Mensaje: ${formData.message}.`;
    text += `\n\n----------------\nDatos de contacto:\nNombre: ${formData.name}\nDirección: ${formData.address}\nTeléfono: ${formData.phone}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedText}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Teléfono",
      info: "311 6864110 / 302 4676645",
      description: "Lunes a Viernes 7:30am - 5:00pm",
      link: "tel:3024676645"
    },
    {
      icon: Mail,
      title: "Email",
      info: "servigarajes@gmail.com",
      description: "Respuesta en 24 horas",
      link: "mailto:servigarajes@gmail.com"
    },
    {
      icon: MapPin,
      title: "Ubicación",
      info: "Carrera 36e N° 123c-07, Barranquilla",
      description: "¡Visítanos para una consulta!",
      link: "https://share.google/JkSDkjqvZpU0acxVa"
    }
  ];
  
  const mapUrl = "https://share.google/JkSDkjqvZpU0acxVa";

  return (
    <>
    <section ref={ref} id="contacto" className="py-12 md:py-20 bg-servi-white" aria-labelledby="contact-title">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 md:mb-16">
          <AnimatedTitle>
             <h1 id="contact-title" className="text-3xl md:text-5xl font-bold">
              Ponte en <span className="text-servi-red">Contacto</span>
             </h1>
          </AnimatedTitle>
          <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mt-4">
            ¿Listo para automatizar tu espacio? Contáctanos para una consulta gratuita y una cotización personalizada.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 md:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 bg-white p-6 md:p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-6">Información de Contacto</h2>
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-servi-red/10 rounded-full flex items-center justify-center mr-4">
                    <item.icon className="h-5 w-5 md:h-6 md:w-6 text-servi-red" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base md:text-lg font-semibold text-gray-800">{item.title}</h3>
                    <a href={item.link} className="block text-sm md:text-base text-gray-600 hover:text-servi-red transition-colors">
                        {item.info}
                    </a>
                    <p className="text-xs md:text-sm text-gray-500">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8">
              <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-4">Nuestra Ubicación</h2>
               <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full"
                    aria-label="Abrir ubicación en Google Maps"
                  >
                    <Button
                      className="w-full bg-servi-red hover:bg-servi-red-dark text-white py-3 rounded-full text-base md:text-lg font-medium"
                      size="lg"
                    >
                      <MapPin className="h-5 w-5 mr-2" aria-hidden="true" />
                      Ver en Google Maps
                    </Button>
                  </a>
                </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white p-6 md:p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 mb-6">Solicita tu Cotización</h2>
            
            <form
              onSubmit={handleSubmit}
              className="space-y-4"
              >
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre Completo
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-servi-red text-sm md:text-base"
                    placeholder="Tu nombre"
                    required
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-1">
                    Dirección
                  </label>
                  <input
                    id="address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-servi-red text-sm md:text-base"
                    placeholder="Tu dirección completa"
                    required
                    autoComplete="street-address"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                    Teléfono
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-servi-red text-sm md:text-base"
                    placeholder="311 6864110"
                    required
                    pattern="[0-9]*"
                    autoComplete="tel"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-1">
                    Servicio de Interés
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-servi-red text-sm md:text-base"
                    required
                  >
                    <option value="">Selecciona un servicio</option>
                    {serviceOptions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                  Mensaje
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-servi-red text-sm md:text-base"
                  placeholder="Cuéntanos sobre tu proyecto..."
                  required
                ></textarea>
              </div>

              <Button
                type="submit"
                className="w-full bg-servi-red hover:bg-servi-red-dark text-white py-3 md:py-4 rounded-full text-base md:text-lg font-medium shadow-md hover:shadow-lg transition-all"
              >
                <Send className="h-5 w-5 mr-2" aria-hidden="true" />
                Cotizar ahora
              </Button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Al enviar este formulario, aceptas nuestros{' '}
                <Link to="/terminos-y-condiciones" className="underline hover:text-servi-red">
                  términos y condiciones
                </Link>.
                </p>
            </form>
          </motion.div>
        </div>
      </div>
      </section>
    </>
  );
});

export default Contact;