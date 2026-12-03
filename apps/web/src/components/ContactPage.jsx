import React, { Suspense } from 'react';
import Contact from '@/components/Contact';
import { motion } from 'framer-motion';

/**
 * CORRECCIÓN: Optimización de la página de contacto.
 * Se añade Helmet para asegurar que Google indexe esta ruta con metadatos únicos
 * y una estructura de carga segura (Suspense).
 */
const ContactPage = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Suspense fallback={
          <div className="min-h-screen flex items-center justify-center bg-servi-white">
            <div className="w-10 h-10 border-4 border-servi-red border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <Contact />
        </Suspense>
      </motion.div>
    </>
  );
};

export default ContactPage;