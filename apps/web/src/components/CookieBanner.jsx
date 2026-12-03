
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

import {
  hasConsentDecision,
  acceptAllCookies,
  rejectOptionalCookies,
  onCookiePreferencesRequested
} from '@/lib/consentManager';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Mostrar el aviso si el visitante no ha tomado una decisión
  useEffect(() => {
    if (!hasConsentDecision()) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, []);

  // Permitir reabrir las preferencias de cookies
  useEffect(() => {
    return onCookiePreferencesRequested(() => {
      setIsVisible(true);
    });
  }, []);

  // Aceptar todas las cookies
  const handleAccept = () => {
    acceptAllCookies();
    setIsVisible(false);
  };

  // Rechazar las cookies opcionales
  const handleReject = () => {
    rejectOptionalCookies();
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          role="region"
          aria-label="Preferencias de cookies"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
          className="fixed bottom-0 left-0 right-0 z-50 bg-[#111827] text-white p-4 sm:p-5 shadow-[0_-10px_35px_rgba(0,0,0,0.6)] border-t border-gray-800"
        >
          <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4 md:gap-6">

            <div className="flex items-start md:items-center gap-4">

              <div className="bg-servi-red/20 p-2.5 rounded-xl border border-servi-red/30 hidden sm:flex items-center justify-center">
                <Cookie
                  className="h-6 w-6 text-servi-red flex-shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-1">

                <p className="text-sm font-bold text-white">
                  Uso de cookies
                </p>

                <p className="text-sm text-gray-200 leading-relaxed">
                  Utilizamos cookies necesarias para el
                  funcionamiento de nuestro sitio web y,
                  con tu autorización, cookies opcionales
                  para analizar el tráfico, mejorar nuestros
                  servicios y medir nuestras campañas
                  publicitarias. Puedes aceptar o rechazar
                  las cookies opcionales. Consulta nuestra{' '}

                  <Link
                    to="/politica-de-privacidad"
                    className="text-servi-red hover:underline font-semibold"
                  >
                    Política de Privacidad
                  </Link>.
                </p>

              </div>
            </div>

            <div className="flex items-center gap-3 w-full md:w-auto justify-end">

              <button
                type="button"
                onClick={handleReject}
                className="w-full sm:w-auto bg-gray-800 hover:bg-gray-700 text-gray-200 hover:text-white border border-gray-600 font-semibold py-2.5 px-5 rounded-full transition-all text-sm"
              >
                Rechazar
              </button>

              <button
                type="button"
                onClick={handleAccept}
                className="w-full sm:w-auto bg-servi-red text-white font-bold py-2.5 px-6 rounded-full hover:bg-servi-red-dark transition-all transform hover:scale-105 active:scale-95 text-sm shadow-lg shadow-servi-red/30"
              >
                Aceptar
              </button>

              <button
                type="button"
                onClick={handleReject}
                className="p-2 text-gray-400 hover:text-white hover:bg-gray-800 rounded-full transition-colors flex-shrink-0"
                aria-label="Cerrar aviso y rechazar cookies opcionales"
              >
                <X size={20} aria-hidden="true" />
              </button>

            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
