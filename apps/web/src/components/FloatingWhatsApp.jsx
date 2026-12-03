import React from 'react';
import { motion } from 'framer-motion';

const FloatingWhatsApp = () => {
  // Número de Servi Garajes S.A.S
  const phoneNumber = "573024676645";
  const message = "Hola, estoy interesado en una cotización para automatizar mi garaje.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const handleClick = () => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'whatsapp_click',
      contact_location: 'floating_button',
      destination_number: phoneNumber
    });
  };

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 shadow-2xl rounded-full"
      initial={{ scale: 0, y: 100 }}
      animate={{ scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1.5 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      aria-label="Contactar por WhatsApp a Servi Garajes"
    >
      <div className="relative group">
        {/* Efecto de pulso para llamar la atención de forma sutil */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
        
        {/* CORRECCIÓN: Se recomienda descargar este ícono y ponerlo en /public/whatsapp.png */}
        <img 
          src="https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/e0b840eb752c65c46c8cb062b816e555.png" 
          alt="WhatsApp Servi Garajes" 
          className="h-14 w-14 md:h-16 md:w-16 rounded-full object-cover relative z-10"
          loading="lazy"
        />
      </div>
    </motion.a>
  );
};

export default FloatingWhatsApp;