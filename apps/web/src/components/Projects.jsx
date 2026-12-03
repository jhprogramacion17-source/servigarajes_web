import React from 'react';
import { motion } from "framer-motion";
import ReactPlayer from 'react-player/youtube';
import AnimatedTitle from '@/components/AnimatedTitle';

const projects = [
  {
    title: "Puerta Enrollable - Centro Comercial Viva",
    youtubeUrl: "https://www.youtube.com/watch?v=7bTxuupuH6Q"
  },
  {
    title: "Brazos hidráulicos BFT - Olimpica",
    youtubeUrl: "https://www.youtube.com/watch?v=Z_GD5s_uPYA"
  },
  {
    title: "Motor Cremallera Icaro BFT - Entrada Parqueadero",
    youtubeUrl: "https://www.youtube.com/watch?v=YEMW0_4KUoc"
  },
  {
    title: "Portónes De Garaje Seccional - viviendas",
    youtubeUrl: "https://www.youtube.com/watch?v=gqZ3g6SZY2k"
  }
];

const trustedBrands = [
  { name: "Amarilo", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/c5b298d14ed7279d5b080e9e01c91a0e.png" },
  { name: "C.I. Energia Solar ESWindows", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/80e52235aa22a649e11d69ec84375c8d.png" },
  { name: "Devinorte", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/cdedb2bd5819f5c919a10b5d2c0576db.png" },
  { name: "Comarrico", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/3c273e2d4ee1d96ad7bef7e450af6274.png" },
  { name: "Marval", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/3b010228543bcbc33491dcccd0367f72.jpg" },
  { name: "Relianz CAT", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/fd381088e7fa601e3d9a881e89ca16f9.jpg" },
  { name: "Tebsa", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/20a5a2a5601574f4fa5347ddecf697d3.png" },
  { name: "Tecnoglass", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/7decbccbd5607a9dd14bad6deb27650b.png" },
  { name: "Centro Comercial Buenavista Barranquilla", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/d0bb6b131a51248191e604091bec8a78.png", logoClass: "scale-[2.2] group-hover:scale-[2.3]" },
  { name: "Grupo Jacur", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/e6b99c0736f3f1a406aef279f3387816.png" },
  { name: "Relax Colchones & Muebles", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/61e9bc70f347c4e066b91341b550f9e3.png", logoClass: "scale-[1.8] group-hover:scale-[1.9]" },
  { name: "HVR S.A.S. Promotora Inmobiliaria", logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/bd6fdfed7a604ee55e3a2b7caa2875ec.png" },
];

const BrandCarousel = () => {
  const duplicatedBrands = [...trustedBrands, ...trustedBrands];
  const gap = 64; 
  const brandWidth = 150;
  const totalWidth = trustedBrands.length * (brandWidth + gap);

  return (
    <motion.div
      className="flex"
      style={{ gap: `${gap}px` }}
      animate={{ x: [0, -totalWidth] }}
      transition={{
        ease: 'linear',
        duration: 40,
        repeat: Infinity,
      }}
      role="list"
      aria-label="Lista rotativa de clientes"
    >
      {duplicatedBrands.map((brand, index) => (
        <div key={index} className="flex-shrink-0 group" style={{ width: `${brandWidth}px` }} role="listitem">
          <img
            src={brand.logo}
            alt={`Logo de cliente ${brand.name}`}
            className={`h-12 sm:h-16 object-contain transition-transform duration-300 mx-auto ${brand.logoClass || 'group-hover:scale-110'}`}
            loading="lazy"
            draggable="false"
          />
        </div>
      ))}
    </motion.div>
  );
};

const Projects = () => {
  return (
    <>
      <section className="py-12 md:py-20 bg-servi-white" aria-labelledby="projects-title">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 md:mb-16">
            <AnimatedTitle>
              {/* CORRECCIÓN: Uso de h1 para el título principal de la página de proyectos */}
              <h1 id="projects-title" className="text-3xl md:text-5xl font-bold">
                <span className="text-servi-red">Instalaciones Recientes</span>
              </h1>
            </AnimatedTitle>
            <p className="text-base md:text-lg text-gray-600 max-w-3xl mx-auto mt-4 leading-relaxed"> 
                Descubre la calidad y precisión en cada uno de nuestros trabajos. Soluciones reales para clientes satisfechos en toda la Costa Colombiana. 
            </p>
          </div>

          <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                className="group rounded-2xl overflow-hidden shadow-lg bg-black"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="aspect-video relative">
                  <ReactPlayer
                    url={project.youtubeUrl}
                    width="100%"
                    height="100%"
                    controls={true}
                    light={true}
                    playing={false}
                    config={{
                      youtube: {
                        playerVars: { showinfo: 1 }
                      }
                    }}
                  />
                </div>
                <div className="p-4 bg-white">
                  {/* CORRECCIÓN: Uso de h2 para los títulos de cada proyecto individual */}
                  <h2 className="text-base sm:text-lg font-bold text-gray-800 font-poppins truncate">
                    {project.title}
                  </h2>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-gray-50" aria-labelledby="trusted-brands-heading">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          {/* CORRECCIÓN: Uso de h2 para el encabezado de la sección de marcas */}
          <h2 id="trusted-brands-heading" className="text-xl sm:text-3xl font-bold text-gray-800 mb-8 md:mb-12 font-poppins">
            Marcas que <span className="text-servi-red">Confían</span> en Nosotros
          </h2>
        </div>
        <div className="relative w-full overflow-hidden group">
          <div className="flex" onMouseEnter={(e) => e.currentTarget.style.animationPlayState = 'paused'} onMouseLeave={(e) => e.currentTarget.style.animationPlayState = 'running'}>
            <BrandCarousel />
          </div>
          <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-gray-50 to-transparent pointer-events-none" aria-hidden="true"></div>
          <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-gray-50 to-transparent pointer-events-none" aria-hidden="true"></div>
        </div>
      </section>
    </>
  );
};

export default Projects;