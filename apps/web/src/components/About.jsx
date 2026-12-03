
import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, MapPin, Target, Phone } from 'lucide-react';
import AnimatedTitle from '@/components/AnimatedTitle';
import { Button } from '@/components/ui/button';

const photos = [
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/373626f2f9ad72dff17dcac18cabe730.png',
    alt: 'Técnico de Servi Garajes con su uniforme'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/69f4b2c6168b2934351340c3287fda01.png',
    alt: 'Puerta de garaje residencial blanca'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/4e0c71c9d62e9d746b6a36dbb60bb19a.png',
    alt: 'Técnicos instalando una puerta de garaje'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/dd22dc04b2e2e15da0197274ec638a25.png',
    alt: 'Puerta de garaje de lámina plana'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/f02a0b6f179a3ffb929045a514b0fc64.png',
    alt: 'Puerta de garaje residencial de lámina plana'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/c8074defe7fc64933d814d01dd848899.png',
    alt: 'Puerta de garaje blanca con paneles'
  },
  {
    src: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/20758e2b5479a7ff0276178fa0976fbf.png',
    alt: 'Puerta de garaje doble con paneles'
  }
];

// Duración total del recorrido circular
const animationDuration = 40;

const About = () => {

  const stats = [
    {
      icon: Award,
      number: "10+",
      label: "Años de Experiencia"
    },
    {
      icon: Users,
      number: "1000+",
      label: "Clientes Satisfechos"
    },
    {
      icon: MapPin,
      number: "",
      label: "Servicio en Barranquilla, Santa Marta, Cartagena y a nivel nacional."
    },
    {
      icon: Target,
      number: "99%",
      label: "Tasa de Éxito"
    }
  ];

  const brands = [
    {
      name: "Accessmatic",
      logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/da6a7ccb82bfb017414b914de4bb52cb.jpg"
    },
    {
      name: "BFT",
      logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/9268277d1feb4823df9e18468345d4ba.png"
    },
    {
      name: "LiftMaster",
      logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/46b2bf596b109c1c7dcc8816010d3658.png"
    },
    {
      name: "NAS Gate Operators",
      logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/f6fc202954ddab3371ab04a44ee7f7ab.png"
    },
    {
      name: "Elite",
      logo: "https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/8a0fa75184c2a0a65b4e37e234612c92.png"
    }
  ];

  return (
    <section
      id="quienes-omos"
      className="py-12 md:py-20 bg-white"
      aria-labelledby="about-title"
    >

      <div className="container mx-auto px-4 sm:px-6">

        <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* COLUMNA IZQUIERDA: INFORMACIÓN */}

          <motion.div
            initial={{
              opacity: 0,
              x: -50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8
            }}
            viewport={{
              once: true
            }}
          >

            <AnimatedTitle>
              <h2
                id="about-title"
                className="text-servi-red text-3xl md:text-4xl font-bold"
              >
                ¿Quiénes somos?
              </h2>
            </AnimatedTitle>

            <div className="text-base md:text-lg text-gray-800 mb-8 leading-relaxed">

              <p className="mb-4">
                En <strong>Servi Garajes S.A.S</strong>, somos especialistas en <strong>automatización de accesos</strong> en Colombia. Contamos con más de <strong>10 años de experiencia</strong> en la instalación y mantenimiento de <strong>motores para garajes, puertas automáticas, talanqueras, brazos hidráulicos, puertas enrollables</strong> y <strong>motores de cremallera para rejas</strong>, garantizando seguridad y eficiencia.
              </p>

              <p>
                También ofrecemos <strong>fabricación, suministro y mantenimiento preventivo y correctivo</strong> de <strong>puertas residenciales e industriales</strong>, adaptándonos a las necesidades específicas de cada cliente en <strong>Barranquilla, Santa Marta, Cartagena y a nivel nacional.&nbsp;</strong>
              </p>

            </div>

            {/* TARJETAS DE ESTADÍSTICAS */}

            <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8">

              {stats.map((stat, index) => (

                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  transition={{
                    duration: 0.8,
                    delay: index * 0.1
                  }}
                  viewport={{
                    once: true
                  }}
                  className="text-center bg-gray-50 rounded-xl p-4 border border-gray-200 flex flex-col justify-start hover:shadow-md transition-shadow"
                >

                  <stat.icon
                    className="h-6 w-6 md:h-8 md:w-8 text-servi-red mx-auto mb-2"
                    aria-hidden="true"
                  />

                  <div className="text-lg md:text-2xl font-bold text-gray-800">
                    {stat.number}
                  </div>

                  <div className="text-xs md:text-sm text-gray-500 mt-1 leading-tight">
                    {stat.label}
                  </div>

                </motion.div>

              ))}

            </div>

          </motion.div>

          {/* COLUMNA DERECHA: CARRUSEL ORBITAL */}

          <motion.div
            initial={{
              opacity: 0,
              x: 50
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            transition={{
              duration: 0.8
            }}
            viewport={{
              once: true
            }}
            className="relative w-full min-w-0"
          >

            <style>{`

              /* CONTENEDOR DEL CARRUSEL */

              .about-wheel {
                position: relative;
                isolation: isolate;
                overflow: hidden;
                width: 100%;
                container-type: inline-size;
                height: clamp(320px, 82vw, 600px);
              }

              /* TAMAÑO DE LAS FOTOGRAFÍAS */

              .about-wheel-photo {
                position: absolute;
                top: 50%;
                left: 50%;
                translate: 0 -50%;

                width: 65%;
                max-width: 420px;
                height: auto;
                aspect-ratio: 3 / 4;

                object-fit: cover;
                object-position: center;

                border-radius: 1rem;
                box-shadow: 0 12px 25px rgba(0,0,0,.18);

                animation: about-orbit ${animationDuration}s infinite;

                will-change: transform, opacity;
              }

              /* ENCUADRE DEL TRABAJADOR */

              .about-wheel-photo:first-of-type {
                object-position: 55% center;
              }

              /* ANIMACIÓN CIRCULAR */

              @keyframes about-orbit {

                0%, 10% {
                  transform: translateX(-50%) scale(1);
                  opacity: 1;
                  z-index: 8;
                  animation-timing-function: ease-in-out;
                }

                11.25% {
                  transform: translate(-66%, -2%) scale(.94);
                  opacity: .8;
                  z-index: 7;
                  animation-timing-function: ease-in-out;
                }

                12.5%, 22.5% {
                  transform: translate(-70%, -4%) scale(.88);
                  opacity: .65;
                  z-index: 4;
                  animation-timing-function: ease-in-out;
                }

                25%, 35% {
                  transform: translate(-64%, -6%) scale(.86);
                  opacity: .55;
                  z-index: 3;
                  animation-timing-function: ease-in-out;
                }

                37.5%, 72.5% {
                  transform: translate(-50%, -7%) scale(.85);
                  opacity: .5;
                  z-index: 1;
                  animation-timing-function: ease-in-out;
                }

                75%, 85% {
                  transform: translate(-36%, -6%) scale(.86);
                  opacity: .55;
                  z-index: 2;
                  animation-timing-function: ease-in-out;
                }

                87.5%, 97.5% {
                  transform: translate(-30%, -4%) scale(.88);
                  opacity: .65;
                  z-index: 4;
                  animation-timing-function: ease-in-out;
                }

                98.75% {
                  transform: translate(-34%, -2%) scale(.94);
                  opacity: .8;
                  z-index: 7;
                  animation-timing-function: ease-in-out;
                }

                100% {
                  transform: translateX(-50%) scale(1);
                  opacity: 1;
                  z-index: 8;
                }

              }

              /* ADAPTACIÓN A DISPOSITIVOS MÓVILES */

              @media (max-width: 767px) {

                .about-wheel {
                  height: clamp(280px, 105vw, 520px);
                }

                .about-wheel-photo {
                  width: 68%;
                  max-width: 350px;
                }

              }

              /* ACCESIBILIDAD: MOVIMIENTO REDUCIDO */

              @media (prefers-reduced-motion: reduce) {

                .about-wheel-photo {
                  animation: none;
                  display: none;
                }

                .about-wheel-photo:first-of-type {
                  display: block;
                  transform: translateX(-50%);
                  opacity: 1;
                  z-index: 8;
                }

              }

            `}</style>

            <div className="about-wheel">

              {photos.map((photo, index) => (

                <img
                  key={photo.src}
                  src={photo.src}
                  alt={index === 0 ? photo.alt : ''}
                  aria-hidden={index !== 0}
                  loading={index === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="about-wheel-photo"
                  style={{
                    animationDelay:
                      index === 0
                        ? '0s'
                        : `-${(photos.length - index) * (animationDuration / photos.length)}s`
                  }}
                />

              ))}

            </div>

          </motion.div>

        </div>

        {/* MARCAS COMERCIALES */}

        <motion.div
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}
          viewport={{
            once: true
          }}
          className="mt-12 md:mt-20 text-center"
        >

          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-center text-gray-800 mb-8 md:mb-12">
            Trabajamos con las mejores marcas
          </h3>

          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 mb-12">

            {brands.map((brand, index) => (

              <motion.div
                key={index}
                whileHover={{
                  scale: 1.1
                }}
                transition={{
                  type: 'spring',
                  stiffness: 300
                }}
              >

                <img
                  src={brand.logo}
                  alt={`Logo oficial de ${brand.name} - Distribuidor Autorizado`}
                  className="h-10 md:h-16 object-contain"
                  loading="lazy"
                  width="150"
                  height="80"
                />

              </motion.div>

            ))}

          </div>

          {/* BOTÓN DE LLAMADA */}

          <motion.div
            whileHover={{
              scale: 1.05
            }}
            whileTap={{
              scale: 0.95
            }}
          >

            <a
              href="tel:3024676645"
              className="inline-block w-full sm:w-auto no-underline"
            >

              <Button
                size="lg"
                className="bg-servi-red hover:bg-servi-red-dark text-white rounded-full text-sm md:text-lg font-semibold py-6 px-8 shadow-lg w-full sm:w-auto h-auto flex items-center justify-center"
              >

                <Phone
                  className="mr-3 h-5 w-5"
                  aria-hidden="true"
                />

                Adquiere tu marca favorita, ¡llámanos!

              </Button>

            </a>

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
};

export default About;
