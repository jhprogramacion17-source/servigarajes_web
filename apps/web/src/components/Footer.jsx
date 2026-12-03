import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { Link } from 'react-router';
import { openCookiePreferences } from '@/lib/consentManager';

const Footer = () => {

  const handleExternalLink = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const socialLinks = [
    { icon: Facebook, action: () => handleExternalLink("https://web.facebook.com/servi.garaje.3/about?locale=es_LA&_rdc=1&_rdr#"), label: "Facebook" },
    { icon: Linkedin, action: () => handleExternalLink("https://www.linkedin.com/in/servi-garajes-s-a-s-80968a2b7/?originalSubdomain=co"), label: "LinkedIn" },
    { icon: Instagram, action: () => handleExternalLink("https://www.instagram.com/servigarajes/"), label: "Instagram" },
    { icon: Youtube, action: () => handleExternalLink("https://youtube.com/@servigarajesas?si=3jgLLfjxo2GDdimk"), label: "YouTube" }
  ];

  const quickLinks = [
    { name: "Inicio", path: "/inicio" },
    { name: "Productos", path: "/motores-y-portones" },
    { name: "Servicios", path: "/servicios" },
    { name: "Proyectos", path: "/proyectos" },
    { name: "Contacto", path: "/contacto" }
  ];

  const services = [
    { name: "Motores Batientes", path: "/motores-para-puerta-batiente" },
    { name: "Motores Corredizos", path: "/motores-para-puerta-corrediza" },
    { name: "Puertas Automáticas", path: "/puertas-automaticas" },
    { name: "Motores Enrollables", path: "/motores-para-puertas-enrollables" },
    { name: "Puertas de Garaje", path: "/puertas-residenciales-de-garaje" },
    { name: "Mantenimiento", path: "/contacto" }
  ];

  return (
    <footer className="bg-gray-800 text-white">
      <div className="container mx-auto px-4 sm:px-6 py-10 md:py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="space-y-6">
            <Link to="/inicio" className="flex items-center space-x-2 cursor-pointer" aria-label="Ir a la página de inicio de Servi Garajes">
              <img
                src="https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/ee5fdf26afe72c4d3cfc21557084535e.jpg"
                alt="Servi Garajes Logo"
                className="h-16 w-auto"
                width="64"
                height="64"
                loading="lazy"
                decoding="async"
              />
            </Link>
            <p className="text-gray-300 leading-relaxed text-sm">
              Profesionales en automatismos. Transformamos espacios con tecnología innovadora y soluciones personalizadas.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.button key={index} onClick={social.action} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className="w-10 h-10 bg-servi-red rounded-full flex items-center justify-center hover:bg-servi-red-dark transition-colors" aria-label={`Visita nuestro perfil de ${social.label}`}>
                  <social.icon className="h-5 w-5" aria-hidden="true" />
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} viewport={{ once: true }}>
            <h3 className="text-lg font-bold mb-4 md:mb-6 text-white">Enlaces Rápidos</h3>
            <nav className="space-y-2 md:space-y-3" aria-label="Navegación rápida del pie de página">
              {quickLinks.map((link, index) => (
                <Link key={index} to={link.path} className="block text-gray-300 hover:text-servi-red transition-colors text-sm md:text-base">
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} viewport={{ once: true }}>
            <h3 className="text-lg font-bold mb-4 md:mb-6 text-white">Instalaciones</h3>
            <nav className="space-y-2 md:space-y-3" aria-label="Enlaces a servicios de instalación">
              {services.map((service, index) => (
                <Link key={index} to={service.path} className="block text-gray-300 hover:text-servi-red transition-colors text-sm md:text-base">
                  {service.name}
                </Link>
              ))}
            </nav>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} viewport={{ once: true }}>
            <h3 className="text-lg font-bold mb-4 md:mb-6 text-white">Contacto</h3>
            <address className="space-y-3 md:space-y-4 not-italic">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-servi-red flex-shrink-0 mt-1" aria-hidden="true" />
                <a href="tel:3116864110" className="text-gray-300 hover:text-servi-red transition-colors text-sm md:text-base">311 6864110 / 302 4676645</a>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-servi-red flex-shrink-0 mt-1" aria-hidden="true" />
                <a href="mailto:servigarajes@gmail.com" className="text-gray-300 hover:text-servi-red transition-colors text-sm md:text-base">servigarajes@gmail.com</a>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-servi-red flex-shrink-0 mt-1" aria-hidden="true" />
                <span className="text-gray-300 text-sm md:text-base">Carrera 36e N° 123c-07, Barranquilla</span>
              </div>
            </address>

            <a href="tel:3024676645" className="mt-6 p-4 bg-servi-red/20 rounded-lg border border-servi-red/30 block hover:bg-servi-red/30 transition-colors">
              <p className="text-sm text-gray-300">
                <span className="font-semibold text-servi-red">Consulta Gratuita:</span>
                Contáctanos para una evaluación sin costo.
              </p>
            </a>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.4 }} viewport={{ once: true }} className="border-t border-gray-700 mt-8 md:mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
              © {new Date().getFullYear()} Servi Garajes. Todos los derechos reservados.
            </p>

            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-6 text-xs md:text-sm items-center">

              <Link
                to="/terminos-y-condiciones"
                className="text-gray-400 hover:text-servi-red transition-colors"
              >
                Términos y Condiciones
              </Link>

              <Link
                to="/politica-de-privacidad"
                className="text-gray-400 hover:text-servi-red transition-colors"
              >
                Política de Privacidad
              </Link>

              <button
                type="button"
                onClick={openCookiePreferences}
                className="text-gray-400 hover:text-servi-red transition-colors"
              >
                Configurar cookies
              </button>

            </div>

          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;