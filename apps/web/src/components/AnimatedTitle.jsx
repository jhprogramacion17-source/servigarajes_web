import React from 'react';
import { motion } from 'framer-motion';

const AnimatedTitle = ({ children, as: Tag = "div" }) => {
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <motion.div
      variants={titleVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {/* CORRECCIÓN: Se usa "Tag" dinámico. 
        Mantiene los estilos de clase pero permite ser h1, h2 o h3 según se necesite.
      */}
      <Tag className="text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-4 md:mb-6 text-gray-800 font-poppins">
        {children}
      </Tag>
    </motion.div>
  );
};

export default AnimatedTitle;