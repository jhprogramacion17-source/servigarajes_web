import React from 'react';
import { motion } from 'framer-motion';
import { KeyRound as UserRound, Target, Gavel, LockKeyhole, Share2, Edit, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router';

const PrivacyPolicy = () => {
  const sections = [
    {
      icon: UserRound,
      title: "Responsable del Tratamiento de Datos",
      content: [
        "De conformidad con la Ley 1581 de 2012 y el Decreto 1377 de 2013, el responsable del tratamiento de sus datos personales es <strong>Servi Garajes S.A.S</strong>, identificado con NIT 901.229.979-1, con domicilio principal en la Carrera 36e N° 123c-07, Barranquilla, Colombia. Correo electrónico de contacto: <strong>servigarajes@gmail.com</strong>.",
      ],
    },
    {
      icon: ShieldAlert,
      title: "Restricción de Edad y Protección de Menores",
      content: [
        "Nuestros servicios de automatización y el uso de este sitio web están dirigidos exclusivamente a <strong>personas mayores de 18 años</strong>. Servi Garajes S.A.S no recolecta ni trata datos de menores de edad de forma intencionada. Al utilizar nuestros formularios, usted declara bajo gravedad de juramento que es mayor de edad según la legislación colombiana.",
      ],
    },
    {
      icon: Target,
      title: "Finalidad del Tratamiento de Datos",
      content: [
        "Los datos personales que usted nos proporciona serán utilizados para:",
        "<strong>1. Gestión de Solicitudes:</strong> Procesar cotizaciones y consultas técnicas sobre motores y portones.",
        "<strong>2. Cumplimiento de Google Ads:</strong> Los datos recolectados a través de campañas publicitarias se tratan bajo estrictos estándares de confidencialidad para mejorar la relevancia de nuestros servicios.",
        "<strong>3. Soporte Post-venta:</strong> Coordinar servicios de mantenimiento y garantías de los equipos instalados.",
      ],
    },
     {
      icon: Gavel,
      title: "Derechos del Titular (Derechos ARCO)",
      content: [
        "Usted tiene derecho a conocer, actualizar y rectificar sus datos personales frente a los Responsables del Tratamiento o Encargados del Tratamiento. Puede ejercer sus derechos enviando una comunicación al correo <strong>servigarajes@gmail.com</strong>.",
      ],
    },
    {
      icon: LockKeyhole,
      title: "Medidas de Seguridad",
      content: [
        "Implementamos protocolos de cifrado <strong>SSL/HTTPS</strong> para asegurar que la información transmitida entre su navegador y nuestro servidor sea privada e íntegra, mitigando riesgos de suplantación o robo de identidad.",
      ],
    },
  ];

  return (
    <>
      <div className="bg-servi-white min-h-screen font-sans">
        <header className="bg-white shadow-sm sticky top-0 z-50 border-b">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2">
                     
                     <img src="https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/7b94c9b26fffc2960a83dff3822f7fad.png" alt="Servi Garajes" className="h-10 w-auto" />
                     <span className="font-bold text-gray-900 hidden sm:inline">SERVI GARAJES</span>
                </Link>
                <Link to="/" className="text-sm bg-gray-900 text-white font-medium px-5 py-2 rounded-full hover:bg-servi-red transition-all">
                    Volver al Inicio
                </Link>
            </div>
        </header>

        <main className="container mx-auto px-6 py-12 md:py-20">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-3xl md:text-5xl font-black text-gray-900 mb-4">
                Política de <span className="text-servi-red">Privacidad</span>
              </h1>
              <p className="text-gray-500 font-medium">
                Última actualización: Enero 08 de 2026.
              </p>
            </motion.div>

            <div className="grid gap-8">
              {sections.map((section, index) => (
                <motion.section 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-gray-100"
                >
                  <div className="flex items-center mb-6">
                    <div className="p-3 bg-red-50 rounded-2xl mr-4">
                      <section.icon className="h-6 w-6 text-servi-red" />
                    </div>
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800">{section.title}</h2>
                  </div>
                  <div className="space-y-4">
                    {section.content.map((paragraph, pIndex) => (
                      <p 
                        key={pIndex} 
                        className="text-gray-600 leading-relaxed text-base md:text-lg"
                        dangerouslySetInnerHTML={{ __html: paragraph }} 
                      />
                    ))}
                  </div>
                </motion.section>
              ))}
            </div>
          </div>
        </main>

        <footer className="bg-gray-900 text-white py-10">
            <div className="container mx-auto px-6 text-center">
                <p className="text-gray-500 text-sm">© 2026 Servi Garajes S.A.S. - Especialistas en automatización de accesos.</p>
            </div>
        </footer>
      </div>
    </>
  );
};

export default PrivacyPolicy;