import React from 'react';
import About from '@/components/About';
import ServicePicker from '@/components/ServicePicker';
import FeaturedProducts from '@/components/FeaturedProducts';

const HomePage = () => {
  return (
    <>
      {/* CORRECCIÓN: Jerarquía Semántica (SEO)
          El h1 con 'sr-only' es una excelente práctica de accesibilidad. 
          Se mantiene para que Google entienda el contexto global sin afectar el diseño visual. */}
      <h1 className="sr-only">Servi Garajes - Instalación de Motores para Garajes y Puertas Automáticas en Colombia</h1>
      
      <About />
      <ServicePicker />
      <FeaturedProducts />
    </>
  );
};

export default HomePage;