import { 
  Shield, EyeOff, Wind, VolumeX, Warehouse, Check, Eye, Store, Zap, Power, 
  Settings, Ruler, Unlock, Hammer, Lock, Activity, Bluetooth, Factory, 
  Gauge, Anchor, CheckCircle2, Users, Timer, ArrowLeftRight 
} from 'lucide-react';

export const categoryData = {
  'motores-batiente': {
    title: 'Motores para Puertas Batientes',
    subtitle: 'Potencia y suavidad para puertas abatibles',
    description: 'Sistemas diseñados para puertas de una o dos hojas que se abren girando sobre un eje vertical. Ideales para uso residencial y condominios.',
    heroImage: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/a1b262537ef0a780fa18b7d2ac0b4566.jpg',
    products: [
      { 
        id: 'bat-1', 
        name: 'LA', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/e8068ebcc08aa98e79c03631f318e6e5.jpg', 
        desc: 'Reversible up to 727KG and 5.4MTS, Continuous Use' 
      },
      { 
        id: 'bat-2', 
        name: 'MAGNO 200', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/5583a54fd7a4522b82118680638ada6e.jpg', 
        desc: 'Reversible up to 200KG and 2.5MTS, Semi Intensive Use',
        specialView: true
      },
      { 
        id: 'bat-3', 
        name: 'VIRGO', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/0e86dfdeaf03e2b701c9e89b6c92a593.jpg', 
        desc: 'Available in 110V/24V, up to 200KG and 2.5M, Semi Intensive Use',
        specialView: true
      },
      { 
        id: 'bat-4', 
        name: 'PHOBOS AC', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/b2ab170dc19f8f3f6604451185f46a65.jpg', 
        desc: 'Reversible up to 500KG and 5MTS, Semi Intensive Use',
        specialView: true
      },
      { 
        id: 'bat-5', 
        name: 'POTENZA 400', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/6ffa438026ffb2f87812a00b1a1353b4.jpg', 
        desc: 'Reversible up to 350KG and 4MTS, Semi Intensive Use',
        specialView: true
      },
      { 
        id: 'bat-6', 
        name: 'PHOBOS BT A', 
        image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/82f3b9a24ba1e935cbc040596c969173.jpg', 
        desc: 'Reversible up to 350KG and 4MTS, Semi Intensive Use',
        specialView: true
      },
    ]
  },
  'motores-corrediza': {
    title: 'Motores para Puertas Corredizas',
    subtitle: 'Seguridad y confort en movimiento',
    description: 'Automatización para portones que se deslizan lateralmente. Contamos con equipos para todo tipo de peso y frecuencia de uso.',
    heroImage: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/0054660237e8333ab537ef0080b9bd34.jpg',
    products: [
        { 
            id: 'corr-1', 
            name: 'SP3500', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/4f246d3d10cebc42feb6be2856605ff6.jpg', 
            desc: 'Para puertas corredizas de 3500kg. Tensión Trifásico. Frecuencia de uso Continuo',
            specialView: true 
        },
        { 
            id: 'corr-2', 
            name: 'ARES BTA', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/f82c810f78ad4bbc3b6aaeea07f3b6e5.jpg', 
            desc: 'Para puertas corredizas de 1000kg a 1500kg. Tensión 220V/24V. Frecuencia de uso Intensivo',
            specialView: true
        },
        { 
            id: 'corr-3', 
            name: 'SL', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/205729beb0e42eec3d61d5d2312c2b14.jpg', 
            desc: 'Para puertas corredizas de 600kg a 1000kg. Tensión de doble voltaje 110V/24V o 220V/24V. Frecuencia de uso Intensivo',
            specialView: true
        },
        { 
            id: 'corr-4', 
            name: 'OBERON CE', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/a3d61e7044ecd5d842dd23adfb59d22a.jpg', 
            desc: 'Para puertas corredizas de 2000kg. Tensión 220V. Frecuencia de uso Continuo',
            specialView: true
        },
        { 
            id: 'corr-5', 
            name: 'DEIMOS AC A', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/96a3bf85c1ccad0d14d989c8930366d7.jpg', 
            desc: 'Para puertas corredizas de 1000kg a 1500kg. Tensión 220V/24V. Frecuencia de uso Intensivo',
            specialView: true
        },
        { 
            id: 'corr-6', 
            name: 'FORZA 500', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/d8b4994b382094042d9187a52a406328.jpg', 
            desc: 'Para puertas corredizas de 500kg. Tensión 110V/24V y 220V/24V. Frecuencia de uso Semi Intensivo',
            specialView: true
        },
    ]
  },
  'motores-automaticas': {
    title: 'Motores para Puertas Automáticas Peatonales',
    subtitle: 'Elegancia y tecnología para accesos peatonales',
    description: 'Sistemas inteligentes con sensores de movimiento para entradas de centros comerciales, hospitales, oficinas y aeropuertos.',
    heroImage: 'https://images.unsplash.com/photo-1581083315628-9c93423adc1f?auto=format&fit=crop&q=80&w=1920',
    products: [
        { 
          id: 'auto-1', 
          name: 'VISTA SW', 
          image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/dc497f0db089a1b1ece12ac21ef243e9.jpg', 
          desc: 'Para puertas seccionales batientes de hasta 250 kg',
          specialView: true 
        },
        { 
          id: 'auto-2', 
          name: 'VISTA SL E', 
          image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/28a3ab81b87e70d4e961423d94748a37.jpg', 
          desc: 'Para puertas peatonales corredizas de 1 hoja de hasta 100 kg o 2 hojas de hasta 80 kg cada una',
          specialView: true
        },
        { 
          id: 'auto-3', 
          name: 'MBS90', 
          image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/82a4457a71a4e77261ae6ed9a287b76d.jpg', 
          desc: 'Para puertas de 2 hojas de hasta 100 kg cada una o solo una de 130 kg máximo',
          specialView: true
        },
        { 
          id: 'auto-4', 
          name: 'VISTA SL', 
          image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/2172f341741380ef32b5a370fae5bbb3.jpg', 
          desc: 'Para puertas peatonales corredizas de 1 hoja de hasta 150 kg o 2 hojas de hasta 120 kg cada una',
          specialView: true
        },
        { 
          id: 'auto-5', 
          name: 'VISTA TL', 
          image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/ddeb648ef650b1eca69fd21647ea7fe9.jpg', 
          desc: 'Para puertas de 2 hojas de hasta 100 kg cada una o solo una de 130 kg máximo',
          specialView: true
        },
    ]
  },
  'motores-enrollables': {
    title: 'Motores para Puertas Enrollables',
    subtitle: 'Potencia vertical para comercio e industria',
    description: 'Motores centrales y laterales diseñados para levantar cortinas metálicas de todos los tamaños con facilidad y seguridad.',
    heroImage: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/8ea159771d3e3f7a568db9b1db2c7ebe.jpg',
    products: [
        { 
            id: 'enr-1', 
            name: 'LM-1600/2000', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/bd93086e59df6c55a8336e6c20aeb96e.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Desde 150Kg. Par máximo desde 150NM',
            specialView: true 
        },
        { 
            id: 'enr-2', 
            name: 'WIND RMC 235B', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/b62eca7a1ff16e17f8c4a392b2754ed5.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Par máximo 235NM. Potencia de 0.8 HP',
            specialView: true
        },
        { 
            id: 'enr-3', 
            name: 'WIND RMB 130B', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/1aeadc9c2993d6a528bf52e8913801c5.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Par máximo 130NM. Potencia de 0.54 HP',
            specialView: true
        },
        { 
            id: 'enr-4', 
            name: 'LM-2800/3600', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/44b80e291ef6b11a2d6a92aa70ebc330.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Desde 280Kg. Par máximo desde 380NM',
            specialView: true
        },
        { 
            id: 'enr-5', 
            name: 'WIND RMC 445B', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/81cdfc1253d9e85cb41af1d8fd7850f8.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Par máximo 445NM. Potencia de 1.61 HP',
            specialView: true
        },
        { 
            id: 'enr-6', 
            name: 'WIND RMB 170B', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/1aeadc9c2993d6a528bf52e8913801c5.jpg', 
            desc: 'Para cortinas enrollables equilibradas. Par máximo 170NM. Potencia de 0.8 HP',
            specialView: true 
        },
    ]
  },
  'puertas-residenciales': {
    title: 'Puertas de Garaje Residenciales',
    subtitle: 'Diseño que realza su fachada',
    description: 'Puertas seccionadas y levadizas importadas con aislamiento térmico y acabados modernos tipo madera o liso.',
    heroImage: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/14df4b7332a23b531e8cebc1509da4e4.jpg',
    products: [
        { 
            id: 'res-1', 
            name: 'Puerta seccional (cuadrados)', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/aa6fa217304a8993981ee88cd7ed3d2c.jpg', 
            desc: 'Elegante diseño clásico con paneles cuadrados y apertura vertical silenciosa.' 
        },
        { 
            id: 'res-2', 
            name: 'Puerta seccional (lisa)', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/bf9299fe81f9f79ed9cd184e2acdf4fb.jpg', 
            desc: 'Estilo minimalista moderno con acabado liso y aislamiento térmico superior.' 
        }
    ]
  },
  'puertas-enrollables': {
    title: 'Puertas Enrollables',
    subtitle: 'Soluciones versátiles para todo tipo de acceso',
    description: 'Fabricación a medida en diferentes materiales y acabados. Perfectas para locales comerciales, garajes y bodegas industriales.',
    heroImage: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/7f989664a632ce5599616bb5c3cd8914.jpg',
    products: [
        { 
            id: 'enroll-1', 
            name: 'Lámina Plana', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/5b50bd3332524e4c791e155d0f64c7cd.jpg', 
            desc: 'Seguridad robusta y privacidad total. Ideal para bodegas y locales exteriores.',
            specialView: true
        },
        { 
            id: 'enroll-2', 
            name: 'Microperforada', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/07ad75ba40e9f0adb7100b3ef9cb2eff.jpg', 
            desc: 'Permite visibilidad interior y ventilación manteniendo la seguridad. Perfecta para vitrinas.',
            specialView: true
        },
        { 
            id: 'enroll-3', 
            name: 'Malla o Grilla', 
            image: 'https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/b0e49d938b456e5aa391c4818fe12798.jpg', 
            desc: 'Máxima visibilidad y flujo de aire. Ideal para accesos a parqueaderos y zonas comunes.',
            specialView: true
        },
    ]
  }
};

export const modalData = {
   'bat-2': {
      title: "Motor Puerta Batiente MAGNO 200",
      subtitle: "Automatización silenciosa y compacta para portones residenciales",
      description: "El modelo MAGNO 200 es la elección inteligente para la automatización de portones batientes residenciales. Su diseño <strong>compacto y silencioso</strong> se integra perfectamente en entornos domésticos, ofreciendo una operación suave y segura. Diseñado para un uso semi-intensivo, este motor combina eficiencia energética con la robustez necesaria para mover puertas de hasta 200kg por hoja.",
      benefits: [
         { icon: Power, text: "Soporta puertas de hasta 200 kg por hoja" },
         { icon: Warehouse, text: "Ideal para casas, fincas y pequeños condominios" },
         { icon: Zap, text: "Funciona a 110V/24V con bajo consumo" },
         { icon: Shield, text: "Operación segura y silenciosa" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Residencias Unifamiliares" },
         { icon: Check, text: "Fincas de Recreo" },
         { icon: Check, text: "Pequeños Condominios" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Electromecánico Batiente" },
         { label: "Capacidad por hoja", value: "Hasta 200 kg" },
         { label: "Longitud máxima de hoja", value: "Hasta 2.5 metros" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Voltaje de alimentación", value: "110V (motor interno 24V)" },
         { label: "Velocidad de hoja", value: "Aproximadamente 12 m/min" },
         { label: "Configuración del kit", value: "2 brazos + central electrónica + receptora" },
         { label: "Desbloqueo manual", value: "Llave personalizada para apertura en falla" }
      ]
   },
   'bat-3': {
      title: "Motor Puerta Batiente VIRGO",
      subtitle: "Brazo articulado para instalación en pilares anchos",
      description: "El operador VIRGO es la solución ideal para automatizar puertas batientes en situaciones donde los pilares son anchos o profundos. Gracias a su robusto <strong>brazo articulado</strong>, permite un movimiento suave y preciso incluso en geometrías de instalación complejas. Este sistema está diseñado para ofrecer un funcionamiento silencioso y seguro, perfecto para entornos residenciales exigentes.",
      benefits: [
         { icon: Power, text: "Soporta puertas de hasta 200 kg y 2.5 m" },
         { icon: Warehouse, text: "Uso semi-intensivo para casas y condominios" },
         { icon: Zap, text: "Disponible en 110V/24V con bajo consumo" },
         { icon: Settings, text: "Brazo articulado para instalación flexible" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Residencias con pilares anchos" },
         { icon: Check, text: "Pequeños Condominios" },
         { icon: Check, text: "Accesos de geometría compleja" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brazo electromecánico articulado" },
         { label: "Capacidad por hoja", value: "Hasta 200 kg" },
         { label: "Longitud máxima de hoja", value: "Hasta 2.5 m" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Alimentación", value: "110V/24V" },
         { label: "Tecnología", value: "Operador electromecánico autobloqueante 24V" },
         { label: "Ángulo de apertura", value: "Hasta 120°" },
         { label: "Aplicación típica", value: "Ideal para pilares anchos" }
      ]
   },
   'bat-4': {
      title: "Motor Puerta Batiente PHOBOS AC",
      subtitle: "Fuerza y recorrido para portones grandes residenciales y comerciales",
      description: "El modelo PHOBOS AC es sinónimo de robustez y fiabilidad. Disponible en versiones A50 y B50, este motor electromecánico de brazo largo está diseñado para gestionar hojas grandes y pesadas con total soltura. Su capacidad para mover puertas de hasta 5 metros y 500 kg lo hace perfecto para fincas, casas grandes o accesos comerciales ligeros. Garantiza un cierre seguro y firme gracias a su sistema irreversible.",
      benefits: [
         { icon: Ruler, text: "Automatiza puertas muy largas (hasta 5m)" },
         { icon: Hammer, text: "Soporta cargas pesadas de hasta 500 kg" },
         { icon: Power, text: "Motor AC potente para uso semi-intensivo" },
         { icon: Unlock, text: "Desbloqueo manual seguro con llave" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Fincas y Casas de Campo" },
         { icon: Check, text: "Entradas Principales Amplias" },
         { icon: Store, text: "Pequeños Negocios" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brazo electromecánico irreversible" },
         { label: "Capacidad por hoja", value: "Hasta 500 kg" },
         { label: "Longitud máxima de hoja", value: "Hasta 5 metros" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Alimentación", value: "110V o 230V AC" },
         { label: "Carrera útil del vástago", value: "Aprox. 470 mm" },
         { label: "Fuerza máxima", value: "Hasta 2000 N" },
         { label: "Ángulo de apertura", value: "Hasta 110°–130°" },
         { label: "Ciclos por hora", value: "Aprox. 30 ciclos/hora" },
         { label: "Desbloqueo manual", value: "Llave personal o triangular" }
      ]
   },
   'bat-5': {
      title: "Motor Puerta Batiente POTENZA 400",
      subtitle: "Potencia y seguridad irreversible para portones de tamaño medio-grande",
      description: "El modelo POTENZA 400 ofrece el equilibrio ideal entre potencia y versatilidad. Diseñado para soportar hojas de hasta 350 kg y 4 metros, este motor cuenta con un sistema irreversible que garantiza el bloqueo mecánico de la puerta sin necesidad de cerraduras adicionales. Funciona eficientemente a 110V, lo que facilita su instalación en entornos residenciales colombianos, proporcionando seguridad perimetral automática.",
      benefits: [
         { icon: Hammer, text: "Maneja puertas robustas de hasta 350 kg y 4 m" },
         { icon: Warehouse, text: "Uso semi-intensivo para conjuntos y fincas" },
         { icon: Lock, text: "Sistema irreversible para seguridad perimetral" },
         { icon: Zap, text: "Instalación sencilla a 110V monofásico" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Conjuntos Residenciales" },
         { icon: Check, text: "Fincas de Recreo" },
         { icon: Store, text: "Pequeñas Empresas" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brazo electromecánico irreversible" },
         { label: "Capacidad por hoja", value: "Hasta 350 kg" },
         { label: "Longitud máxima de hoja", value: "Hasta 4 metros" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Alimentación", value: "110V monofásico" },
         { label: "Sistema de bloqueo", value: "Irreversible" },
         { label: "Desbloqueo manual", value: "Llave de seguridad" },
         { label: "Configuración típica", value: "Kit 2 brazos + central + receptora" }
      ]
   },
   'bat-6': {
      title: "Motor Puerta Batiente PHOBOS BT A",
      subtitle: "Tecnología 24V ultra suave con detección de obstáculos automática",
      description: "La gama PHOBOS BT A40 representa la vanguardia tecnológica en automatismos para puertas batientes. Su motor de <strong>24V ofrece movimientos ultra suaves</strong> con control de desaceleración en apertura y cierre. Incorpora detección inteligente de obstáculos para máxima seguridad y un diseño compacto con sistema irreversible. Ideal para residencias exigentes y condominios que buscan fiabilidad y tecnología avanzada.",
      benefits: [
         { icon: Power, text: "Soporta puertas robustas de hasta 500 kg y 4 m" },
         { icon: Shield, text: "Seguridad anti-aplastamiento D-Track" },
         { icon: Zap, text: "Tecnología 24V con bajo mantenimiento" },
         { icon: Bluetooth, text: "Compatible con app Easy Set para ajustes" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Condominios Exigentes" },
         { icon: Check, text: "Residencias de Lujo" },
         { icon: Store, text: "Accesos Comerciales" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brazo electromecánico irreversible 24V" },
         { label: "Capacidad por hoja", value: "Hasta 500 kg (Modelo A40)" },
         { label: "Longitud máxima de hoja", value: "Hasta 4 metros" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Alimentación", value: "110V/230V externa (motor 24V)" },
         { label: "Carrera del vástago", value: "360–470 mm" },
         { label: "Seguridad", value: "Sistema D-Track con fines de carrera magnéticos" },
         { label: "Ángulo de apertura", value: "Hasta 116°–130°" }
      ]
   },
   'corr-1': {
      title: "Motor Puerta Corrediza SP3500",
      subtitle: "Potencia industrial para portones corredizos gigantescos sin límite de ciclos",
      description: "El modelo SP3500 es la máxima expresión de potencia en automatización de puertas corredizas. Diseñado para soportar hojas colosales de hasta <strong>3500 kg</strong>, este motor trifásico opera de manera continua las 24 horas del día sin fatiga. Su freno electromecánico garantiza paradas precisas, mientras que su acoplamiento hidrodinámico proporciona arranques suaves, protegiendo la estructura de portones muy pesados. Controlado por la avanzada tarjeta SIRIO, permite una gestión eficiente de accesos de alto tráfico.",
      benefits: [
         { icon: Factory, text: "Mueve gigantes de acero de hasta 3500 kg" },
         { icon: Activity, text: "Operación trifásica continua sin descanso" },
         { icon: Gauge, text: "Velocidad constante de 10 m/min" },
         { icon: Anchor, text: "Base de anclaje sólida y desbloqueo manual" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Zonas Francas y Parques Industriales" },
         { icon: Factory, text: "Fábricas de Gran Envergadura" },
         { icon: Store, text: "Centros Logísticos" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor electromecánico irreversible" },
         { label: "Capacidad máxima", value: "Hasta 3500 kg" },
         { label: "Velocidad", value: "10–10.5 m/min" },
         { label: "Tipo de uso", value: "Uso continuo / industrial intensivo" },
         { label: "Alimentación", value: "Trifásica 220V/230V/380V/400V/440V" },
         { label: "Control", value: "Tarjeta SIRIO TEL/CBB (Receptor 433 MHz)" },
         { label: "Cremallera recomendada", value: "CFZ6 mod 6, 30x30 mm" },
         { label: "Sistema de frenado", value: "Electromecánico" }
      ]
   },
   'corr-2': {
      title: "Motor Puerta Corrediza ARES BTA",
      subtitle: "Tecnología 24V con seguridad anti-aplastamiento para portones industriales medianos",
      description: "El motor ARES BTA fusiona potencia y seguridad inteligente para accesos industriales de tráfico medio. Su tecnología de <strong>24V permite un uso intensivo</strong> sin sobrecalentamientos, ofreciendo características avanzadas como detección automática de obstáculos (anti-aplastamiento) y arranque/parada suave. Programable fácilmente gracias a la interfaz U-Link y su tarjeta HAMAL, es la opción perfecta para complejos residenciales grandes y bodegas que requieren fiabilidad constante y bajo mantenimiento.",
      benefits: [
         { icon: Factory, text: "Mueve puertas de 1000 a 1500 kg sin esfuerzo" },
         { icon: Shield, text: "Seguridad total con detección de obstáculos" },
         { icon: Zap, text: "Uso intensivo gracias a tecnología 24V" },
         { icon: Settings, text: "Tarjeta HAMAL para gestión avanzada (63 controles)" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Bodegas y Parques Logísticos" },
         { icon: Warehouse, text: "Conjuntos Residenciales Grandes" },
         { icon: Store, text: "Centros Comerciales" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor electromecánico irreversible" },
         { label: "Capacidad máxima", value: "1000–1500 kg" },
         { label: "Velocidad", value: "9 m/min" },
         { label: "Tipo de uso", value: "Intensivo" },
         { label: "Alimentación", value: "220V externa / motor interno 24V" },
         { label: "Control", value: "Tarjeta electrónica HAMAL (Receptor 433 MHz)" },
         { label: "Seguridad", value: "Detección de obstáculos, encoder, ralentización" },
         { label: "Cremallera recomendada", value: "Módulo 4 estándar Z13 o Z14" }
      ]
   },
   'corr-3': {
      title: "Motor Puerta Corrediza SL",
      subtitle: "Doble voltaje automático con seguridad anti-aplastamiento para accesos intensivos",
      description: "El modelo SL destaca por su <strong>total versatilidad eléctrica</strong>, adaptándose automáticamente a redes de 110V o 220V comunes en Colombia. Diseñado para mover puertas de 600 a 1000 kg, ofrece seguridad anti-aplastamiento automática y un funcionamiento suave y silencioso, ideal para zonas residenciales de alto tráfico o comercios que operan 24/7 sin complicaciones técnicas.",
      benefits: [
         { icon: Zap, text: "Doble voltaje automático (110V/220V) sin errores" },
         { icon: Shield, text: "Seguridad total con encoder y anti-aplastamiento" },
         { icon: Settings, text: "Pantalla LCD para programación precisa" },
         { icon: Activity, text: "Uso intensivo confiable para tráfico constante" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Conjuntos Residenciales Grandes" },
         { icon: Warehouse, text: "Parqueaderos Subterráneos" },
         { icon: Store, text: "Centros Comerciales" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor electromecánico irreversible" },
         { label: "Capacidad máxima", value: "600–1000 kg" },
         { label: "Velocidad", value: "9.6 m/min" },
         { label: "Tipo de uso", value: "Intensivo" },
         { label: "Alimentación", value: "Doble voltaje 110V/220V externa → motor interno 24V" },
         { label: "Control", value: "Tarjeta electrónica Landrex con display LCD" },
         { label: "Seguridad", value: "Encoder, detección de obstáculos, fotocélulas" },
         { label: "Cremallera recomendada", value: "Módulo 4 Z13/Z14 estándar" }
      ]
   },
   'corr-4': {
      title: "Motor Puerta Corrediza OBERON CE",
      subtitle: "Potencia hidráulica para portones corredizos de 2000 kg sin mantenimiento",
      description: "El OBERON CE es la respuesta definitiva para entornos industriales exigentes. Su sistema oleodinámico sellado de por vida garantiza una <strong>potencia hidráulica inigualable</strong> para mover puertas de hasta 2000 kg sin requerir mantenimiento de engranajes. Diseñado para resistir condiciones extremas y tráfico ininterrumpido, ofrece una velocidad constante y una durabilidad superior, convirtiéndolo en la opción más fiable para centros logísticos y fábricas donde un fallo no es una opción.",
      benefits: [
         { icon: Factory, text: "Mueve puertas masivas de 2000 kg sin esfuerzo" },
         { icon: Activity, text: "Velocidad constante de 12 m/min sin fatiga" },
         { icon: Shield, text: "Sistema hidráulico sellado: cero mantenimiento" },
         { icon: Settings, text: "Programación sencilla y seguridad perimetral" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Centros Logísticos" },
         { icon: Factory, text: "Fábricas y Plantas Industriales" },
         { icon: Anchor, text: "Accesos Pesados de Alto Tráfico" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor hidráulico irreversible" },
         { label: "Capacidad máxima", value: "2000 kg" },
         { label: "Velocidad", value: "12 m/min" },
         { label: "Tipo de uso", value: "Continuo / industrial intensivo 24/7" },
         { label: "Alimentación", value: "220V monofásico" },
         { label: "Seguridad", value: "Parada suave hidráulica, encoder, fotocélulas" },
         { label: "Cremallera recomendada", value: "Módulo 6 robusta para cargas pesadas" }
      ]
   },
   'corr-5': {
      title: "Motor Puerta Corrediza DEIMOS AC A",
      subtitle: "Potencia AC confiable con central SHYRA para portones corredizos grandes",
      description: "El DEIMOS AC A es sinónimo de <strong>potencia y fiabilidad italiana</strong>. Diseñado específicamente para mover portones corredizos pesados en entornos de alto tráfico, este motor garantiza un rendimiento constante gracias a su robusta construcción y tecnología de alimentación directa AC. Su central de mando SHYRA simplifica la programación y gestión de múltiples controles remotos, haciendo de este equipo la solución ideal para grandes complejos residenciales y bodegas comerciales que requieren durabilidad sin complicaciones técnicas.",
      benefits: [
         { icon: Hammer, text: "Soporta cargas pesadas de 1000 a 1500 kg" },
         { icon: Activity, text: "Velocidad constante de 9 m/min sin fatiga" },
         { icon: Zap, text: "Tecnología AC para arranques potentes" },
         { icon: Settings, text: "Central SHYRA de fácil programación" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Complejos Residenciales Grandes" },
         { icon: Store, text: "Bodegas Comerciales" },
         { icon: Factory, text: "Accesos Vehiculares Intensivos" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor electromecánico 220V" },
         { label: "Capacidad máxima", value: "1000–1500 kg (A1000/A1500)" },
         { label: "Velocidad", value: "9 m/min" },
         { label: "Tipo de uso", value: "Intensivo" },
         { label: "Alimentación", value: "220V AC" },
         { label: "Control", value: "Tarjeta electrónica SHYRA con receptor 433 MHz" },
         { label: "Seguridad", value: "Sensores de obstáculos, fines de carrera electromecánicos" },
         { label: "Cremallera recomendada", value: "Módulo 4 estándar Z13/Z14" }
      ]
   },
   'corr-6': {
      title: "Motor Puerta Corrediza FORZA 500",
      subtitle: "Doble voltaje accesible para portones residenciales y condominios pequeños",
      description: "El modelo FORZA 500 ofrece la potencia justa para automatizar portones corredizos residenciales y de pequeños condominios. Su característica estrella es su <strong>versatilidad de doble voltaje</strong>, adaptándose sin problemas a las redes eléctricas de 110V o 220V comunes en Colombia. Con un diseño robusto pero accesible, garantiza una operación fiable varias veces al día sin llegar a ser de uso industrial, combinando un precio competitivo con la seguridad básica y una programación sencilla.",
      benefits: [
         { icon: Zap, text: "Doble voltaje (110V/220V → 24V) sin complicaciones" },
         { icon: Activity, text: "Uso semi-intensivo ideal para tráfico moderado" },
         { icon: Bluetooth, text: "Receptor integrado para múltiples controles remotos" },
         { icon: Unlock, text: "Desbloqueo manual rápido para emergencias" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Casas y Residencias" },
         { icon: Check, text: "Fincas de Recreo" },
         { icon: Warehouse, text: "Pequeños Condominios" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Motoreductor electromecánico para puerta corrediza de cremallera" },
         { label: "Capacidad máxima", value: "Hasta 500 kg" },
         { label: "Velocidad", value: "14 m/min" },
         { label: "Tipo de uso", value: "Semi intensivo" },
         { label: "Alimentación", value: "Doble voltaje 110V/24V o 220V/24V" },
         { label: "Control", value: "Receptor 433 MHz integrado" },
         { label: "Seguridad", value: "Finales de carrera magnéticos, desbloqueo por llave" },
         { label: "Cremallera recomendada", value: "Módulo 4 estándar" }
      ]
   },
   'auto-1': {
      title: "Motor Puerta Peatonal VISTA SW",
      subtitle: "Motor brushless para puertas peatonales automáticas con cumplimiento EN 16005",
      description: "El operador VISTA SW transforma cualquier puerta peatonal existente en un acceso automático elegante y seguro. Ideal para oficinas, locales comerciales y edificios donde se requiere un flujo constante de personas, este sistema cuenta con un <strong>motor brushless de última generación</strong> que garantiza millones de ciclos sin mantenimiento. Diseñado para cumplir con la normativa europea EN 16005, prioriza la seguridad peatonal mediante el uso obligatorio de sensores y sistemas inteligentes de control de movimiento.",
      benefits: [
         { icon: CheckCircle2, text: "Se instala en puertas existentes sin obras complejas" },
         { icon: Activity, text: "Uso continuo 100% gracias a motor brushless" },
         { icon: Wind, text: "Cierre automático por resorte incluso sin luz" },
         { icon: Shield, text: "Cumple norma de seguridad EN 16005" }
      ],
      idealFor: [
         { icon: Store, text: "Locales Comerciales y Oficinas" },
         { icon: Users, text: "Hospitales y Clínicas" },
         { icon: Factory, text: "Edificios Corporativos" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brushless 24V con reductor y cierre por resorte" },
         { label: "Capacidad por hoja", value: "Hasta 250 kg x 0.8 m (Modelo SW260)" },
         { label: "Tiempo de maniobra", value: "2–6 segundos (90° en ~15 s total)" },
         { label: "Tipo de uso", value: "Continuo 100%" },
         { label: "Alimentación", value: "220V/24V (40W consumo nominal)" },
         { label: "Seguridad", value: "Cumple EN 16005, sensores obligatorios, anti-aplastamiento" },
         { label: "Control", value: "Display LCD, salidas 12Vcc para cerraduras y accesorios" },
         { label: "Funcionamiento sin luz", value: "Cierre mecánico por resorte (opcional baterías)" }
      ]
   },
   'auto-2': {
      title: "Motor Puerta Corrediza Peatonal VISTA SL E",
      subtitle: "Motor brushless sobre riel para puertas corredizas peatonales con velocidad ajustable",
      description: "El VISTA SL E automatiza puertas corredizas peatonales existentes sin requerir grandes obras civiles. Su diseño compacto sobre riel lo hace prácticamente invisible, integrándose estéticamente en cualquier fachada. Gracias a su motor brushless y control inteligente, permite ajustar la velocidad y el cierre automático para gestionar flujos constantes de personas, garantizando higiene y comodidad sin contacto manual. Cumple con estrictos estándares de seguridad con detección de obstáculos y funciones manos libres.",
      benefits: [
         { icon: CheckCircle2, text: "Instalación sencilla en puertas corredizas estándar" },
         { icon: Timer, text: "Velocidad variable para acceso fluido" },
         { icon: Shield, text: "Higiene y seguridad con cierre automático" },
         { icon: Activity, text: "Ideal para alto tráfico peatonal" }
      ],
      idealFor: [
         { icon: Store, text: "Tiendas y Farmacias" },
         { icon: Factory, text: "Entradas de Oficinas" },
         { icon: Users, text: "Clínicas y Consultorios" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brushless 24V sobre riel para puerta corrediza peatonal" },
         { label: "Capacidad", value: "1 hoja hasta 100 kg o 2 hojas hasta 80 kg c/u" },
         { label: "Velocidad", value: "Ajustable 0.5–1.2 m/s" },
         { label: "Tipo de uso", value: "Intensivo/continuo" },
         { label: "Alimentación", value: "220V/24V" },
         { label: "Seguridad", value: "Encoder, anti-aplastamiento, sensores obligatorios EN 16005" },
         { label: "Control", value: "Display LCD, modos: auto, manual, cierre total" },
         { label: "Accesorios compatibles", value: "Radares de movimiento, selectores de funciones, fotocélulas" }
      ]
   },
   'auto-3': {
      title: "Motor Puerta Batiente Automática MBS90",
      subtitle: "Motor electromecánico para puertas batientes automáticas con radares microondas incluidos",
      description: "El MBS90 es la solución perfecta para automatizar entradas de vidrio o metal en comercios y oficinas. Ofrece una apertura rápida y sin contacto, mejorando la experiencia del cliente y manteniendo la climatización interior. Su diseño compacto con travesaño reducido se integra estéticamente en cualquier entorno, mientras que sus radares de movimiento incluidos garantizan un acceso fluido y seguro, incluso en espacios reducidos donde cada centímetro cuenta.",
      benefits: [
         { icon: Timer, text: "Abre puertas de hasta 100 kg en segundos" },
         { icon: Zap, text: "Doble voltaje automático para instalación fácil" },
         { icon: Wind, text: "Reduce costos de aire acondicionado" },
         { icon: Shield, text: "Sensores microondas evitan falsas aperturas" }
      ],
      idealFor: [
         { icon: Store, text: "Entradas de Centros Comerciales" },
         { icon: Factory, text: "Oficinas Corporativas" },
         { icon: Users, text: "Accesos Públicos de Alto Tráfico" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Electromecánico para puertas batientes automáticas" },
         { label: "Capacidad", value: "2 hojas × 100 kg c/u o 1 hoja × 130 kg máximo" },
         { label: "Paso libre", value: "Hasta 2.1 metros" },
         { label: "Voltaje", value: "Doble 110V/220V automático" },
         { label: "Sensores", value: "Radares microondas incluidos" },
         { label: "Tiempo de apertura", value: "Ajustable 1–10 segundos" },
         { label: "Modos de funcionamiento", value: "Automático, cierre total, solo salida, parcial, vacío" },
         { label: "Travesaño", value: "15 cm estética minimalista" }
      ]
   },
   'auto-4': {
      title: "Motor Puerta Corrediza Peatonal VISTA SL",
      subtitle: "Motor brushless sobre riel para puertas corredizas peatonales con velocidad ajustable",
      description: "El operador VISTA SL es la solución ideal para automatizar puertas peatonales corredizas aprovechando rieles existentes. Su tecnología permite una apertura higiénica sin contacto y un cierre automático programable, perfecto para mantener la climatización en locales con <strong>alto tráfico peatonal</strong>. Su diseño compacto se integra discretamente en la arquitectura, mientras que su sistema inteligente con sensores garantiza la seguridad total de los usuarios según normativas internacionales.",
      benefits: [
         { icon: CheckCircle2, text: "Instalación en puertas estándar sin obra civil" },
         { icon: Timer, text: "Velocidad ajustable para optimizar flujo de personas" },
         { icon: Wind, text: "Conserva aire acondicionado con cierre automático" },
         { icon: Shield, text: "Cumple norma EN 16005 con detección de obstáculos" }
      ],
      idealFor: [
         { icon: Store, text: "Supermercados y Tiendas" },
         { icon: Factory, text: "Edificios de Oficinas" },
         { icon: Users, text: "Centros de Salud" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brushless 24V sobre riel para puerta corrediza peatonal" },
         { label: "Capacidad", value: "1 hoja hasta 150 kg o 2 hojas hasta 120 kg c/u" },
         { label: "Velocidad", value: "Ajustable 0.6–1.5 m/s" },
         { label: "Tipo de uso", value: "Intensivo/continuo" },
         { label: "Alimentación", value: "220V/24V" },
         { label: "Seguridad", value: "Encoder, anti-aplastamiento, radares obligatorios" },
         { label: "Control", value: "Display LCD, modos: auto, manual, cierre total, parcial" }
      ]
   },
   'auto-5': {
      title: "Motor Puerta Batiente Telescópica VISTA TL",
      subtitle: "Motor brushless para puertas batientes telescópicas dobles con movimiento sincronizado",
      description: "El operador VISTA TL es una maravilla de la ingeniería diseñada para maximizar el paso libre en espacios reducidos. Ideal para boutiques, farmacias y oficinas con pilares estrechos, este sistema automatiza puertas batientes telescópicas dobles, logrando un movimiento perfectamente sincronizado de las hojas. Su diseño compacto permite una apertura amplia sin sacrificar la estética ni modificar la arquitectura existente, garantizando un acceso fluido y elegante donde cada centímetro cuenta.",
      benefits: [
         { icon: ArrowLeftRight, text: "Maximiza el paso libre hasta 2.1 m en espacios estrechos" },
         { icon: Timer, text: "Movimiento sincronizado de hojas telescópicas" },
         { icon: Zap, text: "Tecnología brushless 24V para millones de ciclos" },
         { icon: Shield, text: "Cierre simultáneo preciso y seguro" }
      ],
      idealFor: [
         { icon: Store, text: "Boutiques y Farmacias" },
         { icon: Factory, text: "Oficinas con Entradas Estrechas" },
         { icon: Check, text: "Locales con Espacio Limitado" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Brushless 24V para puertas batientes telescópicas 2 hojas sincronizadas" },
         { label: "Capacidad", value: "2 hojas × 100 kg c/u o 1 hoja × 130 kg máximo" },
         { label: "Paso libre", value: "Hasta 2.1 metros telescópico" },
         { label: "Voltaje", value: "220V/24V" },
         { label: "Tiempo de apertura", value: "Ajustable 2–8 segundos 90°" },
         { label: "Seguridad", value: "EN 16005, encoder, anti-aplastamiento, radares incluidos" },
         { label: "Modos de funcionamiento", value: "Automático, cierre total, solo salida, parcial" },
         { label: "Control", value: "Display LCD, salidas para cerraduras eléctricas" }
      ]
   },
   'enr-1': {
      title: "Motor Cortina Enrollable LM-1600/2000",
      subtitle: "Motor tubular interno para cortinas enrollables con torque potente y bloqueo mecánico automático",
      description: "El motor LM-1600/2000 se instala completamente oculto dentro del eje de la cortina enrollable, ofreciendo una <strong>operación silenciosa y protección total</strong> contra manipulaciones externas. Es la solución perfecta para locales comerciales, bodegas y garajes donde se requiere un acceso rápido combinado con un bloqueo mecánico automático. Su sistema compensado por resortes reduce significativamente el esfuerzo del motor, extendiendo su vida útil y garantizando un rendimiento duradero.",
      benefits: [
         { icon: EyeOff, text: "Instalación invisible dentro de tubo de 60 mm" },
         { icon: Hammer, text: "Torque potente de 150–200 Nm para cargas pesadas" },
         { icon: Settings, text: "Fácil programación de límites y receptor integrado" },
         { icon: Lock, text: "Bloqueo mecánico automático al cerrar" }
      ],
      idealFor: [
         { icon: Store, text: "Locales Comerciales" },
         { icon: Warehouse, text: "Bodegas Pequeñas y Medianas" },
         { icon: Check, text: "Garajes con Espacio Limitado" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Tubular interno para cortinas enrollables equilibradas" },
         { label: "Capacidad mínima", value: "Desde 150 kg" },
         { label: "Torque máximo", value: "150 Nm (LM-1600) / 200 Nm (LM-2000)" },
         { label: "Recorrido máximo", value: "3.5 metros de altura" },
         { label: "Voltaje", value: "110V/220V doble voltaje" },
         { label: "Corona/Polea", value: "Aluminio eje 60 mm, poleas 200–220 mm" },
         { label: "Seguridad", value: "Freno mecánico, límites electrónicos programables" },
         { label: "Uso recomendado", value: "Comercial semi-intensivo" }
      ]
   },
   'enr-2': {
      title: "Motor Cortina Enrollable WIND RMC 235B",
      subtitle: "Motor central electromecánico para cortinas enrollables pesadas con torque de 235 Nm",
      description: "Ofreciendo un torque de <strong>235 Nm</strong> para mover cortinas enrollables pesadas, este motor es ideal para locales comerciales y bodegas donde el acceso debe ser rápido y seguro. Su diseño central electromecánico se integra perfectamente en cortinas equilibradas, mientras que la versión EF (External Fast) añade un sistema de desbloqueo externo rápido mediante cable de acero. Además, su freno mecánico irreversible protege eficazmente contra intentos de apertura manual no autorizados.",
      benefits: [
         { icon: Hammer, text: "Potencia de 0.8 HP (600 W) para mover grandes cortinas sin esfuerzo" },
         { icon: Ruler, text: "Recorrido máximo de 6 metros ideal para fachadas de doble altura" },
         { icon: Unlock, text: "Desbloqueo externo rápido (EF) para operar en emergencias" },
         { icon: Lock, text: "Freno mecánico irreversible para mayor seguridad" }
      ],
      idealFor: [
         { icon: Store, text: "Locales Comerciales Amplios" },
         { icon: Warehouse, text: "Bodegas y Almacenes" },
         { icon: Factory, text: "Accesos de Doble Altura" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Central electromecánico para cortinas enrollables equilibradas" },
         { label: "Torque máximo", value: "235 Nm" },
         { label: "Potencia", value: "0.8 HP / 600 W" },
         { label: "Recorrido máximo", value: "6 metros de altura" },
         { label: "Voltaje", value: "220–240 V, 50 Hz" },
         { label: "Velocidad", value: "8 RPM al árbol de salida" },
         { label: "Protección", value: "Térmica integrada + condensador 20 µF" },
         { label: "Desbloqueo", value: "Cable de acero + pomo versión EF" }
      ]
   },
   'enr-3': {
      title: "Motor Cortina Enrollable WIND RMB 130B",
      subtitle: "Motor central electromecánico para cortinas enrollables medianas con torque de 130 Nm",
      description: "El modelo WIND RMB 130B es la solución perfecta para automatizar cortinas enrollables de tamaño medio en comercios y bodegas. Con un torque de <strong>130 Nm</strong>, ofrece la fuerza necesaria para operar cortinas equilibradas con total fluidez y estabilidad. Su motor de 0.54 HP garantiza movimientos suaves sin sobrecargas, mientras que su corona de aluminio facilita el montaje en ejes estándar. Incorpora un sistema irreversible que bloquea automáticamente la cortina al cerrar, brindando seguridad adicional contra intentos de apertura manual.",
      benefits: [
         { icon: Hammer, text: "Potencia eficiente de 0.54 HP (400 W) sin vibraciones" },
         { icon: Ruler, text: "Recorrido máximo de 5 metros para fachadas estándar" },
         { icon: Unlock, text: "Desbloqueo externo rápido (Versión B) para emergencias" },
         { icon: Settings, text: "Fácil montaje en ejes con poleas de 200–240 mm" }
      ],
      idealFor: [
         { icon: Store, text: "Locales Comerciales Estándar" },
         { icon: Warehouse, text: "Pequeñas Bodegas" },
         { icon: Check, text: "Accesos de Altura Media" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Central electromecánico para cortinas enrollables equilibradas" },
         { label: "Torque máximo", value: "130 Nm" },
         { label: "Potencia", value: "0.54 HP / 400 W" },
         { label: "Recorrido máximo", value: "5 metros de altura" },
         { label: "Voltaje", value: "220–240 V, 50 Hz" },
         { label: "Velocidad", value: "12 RPM al árbol de salida" },
         { label: "Protección", value: "Térmica + condensador permanente" },
         { label: "Corona/Polea", value: "Aluminio 70 mm, poleas 200–240 mm" }
      ]
   },
   'enr-4': {
      title: "Motor Cortina Enrollable LM-2800/3600",
      subtitle: "Motor tubular interno pesado para cortinas enrollables industriales con torque hasta 450+ Nm",
      description: "El modelo LM-2800/3600 es un <strong>motor tubular interno de alto rendimiento</strong> diseñado específicamente para cortinas enrollables industriales de gran formato. Ofrece un torque extremo que alcanza los 450+ Nm, permitiendo levantar cargas desde 280 kg con total solvencia. Su instalación oculta dentro del eje preserva la estética exterior y mejora la seguridad contra manipulaciones, mientras que su construcción robusta garantiza una operación intensiva en grandes bodegas y centros comerciales donde la fiabilidad es crítica.",
      benefits: [
         { icon: Hammer, text: "Torque extremo de 380–450+ Nm mueve cargas pesadas sin esfuerzo" },
         { icon: Ruler, text: "Capacidad desde 280 kg ideal para cierres industriales" },
         { icon: EyeOff, text: "Instalación oculta protege contra vandalismo y mejora estética" },
         { icon: Shield, text: "Sistema equilibrado con freno y límites electrónicos reduce desgaste" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Bodegas Industriales Grandes" },
         { icon: Store, text: "Centros Comerciales" },
         { icon: Factory, text: "Accesos de Alto Tránsito" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Tubular interno para cortinas enrollables equilibradas" },
         { label: "Capacidad mínima", value: "Desde 280 kg" },
         { label: "Torque máximo", value: "380 Nm (LM-2800) / 450+ Nm (LM-3600)" },
         { label: "Recorrido máximo", value: "5–6 metros de altura" },
         { label: "Voltaje", value: "220 V industrial" },
         { label: "Corona/Polea", value: "Aluminio para ejes de 76 mm, poleas 280–320 mm" },
         { label: "Seguridad", value: "Freno electromagnético, límites electrónicos" },
         { label: "Uso recomendado", value: "Industrial intensivo bodegas grandes, accesos de alto tránsito" }
      ]
   },
   'enr-5': {
      title: "Motor Cortina Enrollable WIND RMC 445B",
      subtitle: "Motor central electromecánico industrial con torque de 445 Nm y potencia de 1.61 HP",
      description: "El modelo WIND RMC 445B representa la máxima expresión de potencia en su categoría. Con un torque masivo de <strong>445 Nm y 1.61 HP</strong>, está diseñado para mover cortinas enrollables de grandes dimensiones en naves industriales y centros logísticos donde cada segundo cuenta. La versión B incorpora un sistema de desbloqueo externo rápido mediante cable de acero, mientras que su freno mecánico irreversible garantiza un bloqueo total, protegiendo eficazmente contra intentos de intrusión manual.",
      benefits: [
         { icon: Hammer, text: "Potencia monstruosa de 1.61 HP (1200 W) para operación sin esfuerzo" },
         { icon: Ruler, text: "Recorrido máximo de 8 metros para fachadas industriales de gran altura" },
         { icon: Settings, text: "Corona de aluminio de 89 mm para ejes pesados y robustos" },
         { icon: Unlock, text: "Desbloqueo rápido externo (versión B) para emergencias" }
      ],
      idealFor: [
         { icon: Factory, text: "Naves Industriales" },
         { icon: Warehouse, text: "Centros Logísticos" },
         { icon: Check, text: "Accesos de Gran Altura" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Central electromecánico para cortinas enrollables equilibradas" },
         { label: "Torque máximo", value: "445 Nm" },
         { label: "Potencia", value: "1.61 HP / 1200 W" },
         { label: "Recorrido máximo", value: "8 metros de altura" },
         { label: "Voltaje", value: "220–240 V, 50 Hz" },
         { label: "Velocidad", value: "6–8 RPM al árbol de salida" },
         { label: "Protección", value: "Térmica reforzada + condensador 35 µF" },
         { label: "Desbloqueo", value: "Cable de acero externo rápido versión B" }
      ]
   },
   'enr-6': {
      title: "Motor Cortina Enrollable WIND RMB 170B",
      subtitle: "Motor central electromecánico para cortinas enrollables medianas–grandes con torque de 170 Nm",
      description: "El WIND RMB 170B es la opción ideal para automatizar cortinas enrollables medianas y grandes en entornos comerciales e industriales. Ofreciendo un torque de <strong>170 Nm y 0.8 HP</strong>, este motor garantiza un movimiento fluido y constante para cargas significativas. La versión B incluye un sistema de desbloqueo externo rápido mediante cable de acero, vital para emergencias, mientras que su freno mecánico irreversible asegura que la cortina permanezca bloqueada y segura contra intrusiones cuando está cerrada.",
      benefits: [
         { icon: Hammer, text: "Potencia de 0.8 HP (600 W) ideal para entornos comerciales exigentes" },
         { icon: Ruler, text: "Recorrido máximo de 6 metros perfecto para fachadas de tiendas" },
         { icon: Settings, text: "Corona de aluminio de 76 mm compatible con ejes industriales estándar" },
         { icon: Unlock, text: "Desbloqueo externo rápido (versión B) para acceso manual inmediato" }
      ],
      idealFor: [
         { icon: Store, text: "Fachadas Comerciales" },
         { icon: Warehouse, text: "Bodegas Medianas" },
         { icon: Check, text: "Accesos de Alto Tránsito" }
      ],
      gallery: [],
      specs: [
         { label: "Tipo de motor", value: "Central electromecánico para cortinas enrollables equilibradas" },
         { label: "Torque máximo", value: "170 Nm" },
         { label: "Potencia", value: "0.8 HP / 600 W" },
         { label: "Recorrido máximo", value: "6 metros de altura" },
         { label: "Voltaje", value: "220–240 V, 50 Hz" },
         { label: "Velocidad", value: "10 RPM al árbol de salida" },
         { label: "Protección", value: "Térmica integrada + condensador 25 µF" },
         { label: "Desbloqueo", value: "Cable de acero externo rápido versión B" }
      ]
   },
   'enroll-1': {
      title: "Puerta Enrollable Lámina Plana",
      subtitle: "La fortaleza impenetrable para su negocio",
      description: "La puerta enrollable de lámina plana es la solución definitiva para quienes buscan <strong>máxima seguridad y privacidad</strong>. Su diseño robusto y sin perforaciones crea una barrera física y visual completa, ideal para proteger mercancía valiosa o restringir totalmente la visión hacia el interior de su propiedad.",
      benefits: [
         { icon: Shield, text: "Seguridad anti-intrusión superior" },
         { icon: EyeOff, text: "Privacidad visual total (100% ciega)" },
         { icon: Wind, text: "Protección contra polvo y lluvia" },
         { icon: VolumeX, text: "Aislamiento de ruido exterior" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Bodegas Industriales" },
         { icon: Check, text: "Locales Comerciales" },
         { icon: Check, text: "Garajes Residenciales" }
      ],
      gallery: [],
      specs: [
         { label: "Material", value: "Acero Galvanizado / Aluminio" },
         { label: "Calibres", value: "20 (Ind.), 22 (Com.), 24 (Lig.)" },
         { label: "Acabado", value: "Galvanizado / Pintura Electrostática" },
         { label: "Motorización", value: "Central o Lateral" },
         { label: "Tamaños Disponibles", value: "A medida (Hasta 6m de ancho)" }
      ]
   },
   'enroll-2': {
      title: "Puerta Enrollable Microperforada",
      subtitle: "Seguridad que deja respirar a su marca",
      description: "La solución híbrida perfecta que combina la seguridad del acero con la visibilidad estratégica. Sus miles de micro-perforaciones permiten la circulación de aire, previenen la humedad y hongos, y convierten su local en un escaparate publicitario activo las 24 horas del día, incluso con el negocio cerrado.",
      benefits: [
         { icon: Shield, text: "Seguridad con visibilidad controlada" },
         { icon: Wind, text: "Ventilación continua (30-40% flujo)" },
         { icon: Zap, text: "Publicidad 24/7 (Vitrinas iluminadas)" },
         { icon: Check, text: "Prevención de humedad y hongos" }
      ],
      idealFor: [
         { icon: Store, text: "Centros Comerciales" },
         { icon: Eye, text: "Vitrinas y Showrooms" },
         { icon: Check, text: "Locales a pie de calle" }
      ],
      gallery: [],
      specs: [
         { label: "Material", value: "Acero Galvanizado con micro-perforaciones de 3–5 mm" },
         { label: "Visibilidad", value: "Translucidez media con iluminación interior" },
         { label: "Ventilación", value: "30–40% de flujo de aire" },
         { label: "Estética", value: "Moderna, permite ver vitrinas iluminadas de noche" },
         { label: "Calibre", value: "Calibre 22" },
         { label: "Accesorios", value: "Topes laterales Windlock" }
      ]
   },
   'enroll-3': {
      title: "Puerta Enrollable Tipo Malla o Grilla",
      subtitle: "Máxima visión y flujo de aire sin barreras",
      description: "La opción definitiva para espacios que requieren <strong>máxima ventilación y visibilidad</strong> sin renunciar a la seguridad. Su diseño abierto tipo red permite un flujo de aire constante, ideal para estacionamientos subterráneos y locales comerciales que necesitan exhibir sus productos incluso cerrados.",
      benefits: [
         { icon: Eye, text: "Visibilidad superior al 85%" },
         { icon: Wind, text: "Ventilación máxima constante" },
         { icon: Shield, text: "Barrera física robusta" },
         { icon: Check, text: "Bajo mantenimiento" }
      ],
      idealFor: [
         { icon: Warehouse, text: "Parqueaderos Subterráneos" },
         { icon: Store, text: "Centros Comerciales" },
         { icon: Check, text: "Accesos Vehiculares" }
      ],
      gallery: [],
      specs: [
         { label: "Estructura", value: "Varillas de acero de 7–8 mm recubiertas con tubos de aluminio" },
         { label: "Diseño", value: 'Retícula rectangular o de "ladrillo" con conectores de aluminio' },
         { label: "Visibilidad", value: "Superior al 85%" },
         { label: "Ventilación", value: "Máxima" },
         { label: "Seguridad", value: "Barrera física robusta" },
         { label: "Operación", value: "Recomendada con motor" }
      ]
   }
};