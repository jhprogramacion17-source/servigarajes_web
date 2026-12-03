import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';
import { NavLink, Link, useLocation } from 'react-router';

const navItems = [
  { path: '/inicio', label: 'Inicio' },
  { 
    path: '/motores-y-portones', 
    label: 'Productos',
    children: [
      { path: '/motores-para-puerta-batiente', label: 'Motores Batientes' },
      { path: '/motores-para-puerta-corrediza', label: 'Motores Corredizos' },
      { path: '/puertas-automaticas', label: 'Puertas Automáticas' },
      { path: '/motores-para-puertas-enrollables', label: 'Motores Enrollables' },
      { path: '/puertas-residenciales-de-garaje', label: 'Puertas de Garaje' },
      { path: '/puertas-enrollables', label: 'Puertas Enrollables' }
    ]
  },
  { path: '/servicios', label: 'Servicios' },
  { path: '/proyectos', label: 'Proyectos' },
  { path: '/contacto', label: 'Contacto' },
];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileDropdownOpen, setMobileDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/' || location.pathname === '/inicio';
  const isTransparent = isHome && !scrolled && !isOpen;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setMobileDropdownOpen(false);
  }, [location]);

  const getTextColor = (isActive) => {
    if (isActive) return 'text-servi-red';
    if (isTransparent) return 'text-white hover:text-gray-200';
    return 'text-gray-600 hover:text-servi-red';
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isTransparent 
          ? 'bg-transparent border-transparent py-4' 
          : 'bg-white/95 backdrop-blur-md shadow-sm py-2 border-gray-100'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex justify-between items-center">
        <Link to="/inicio" className="flex items-center gap-3 group" aria-label="Servi Garajes - Inicio">
          <motion.img 
            whileHover={{ scale: 1.05 }}
            src="https://horizons-cdn.hostinger.com/23ff6b97-4d1b-47fd-b563-0bf63191158e/8b0993ae1ebe01103e505ebf555c83d6.png" 
            alt="Logo Servi Garajes" 
            className={`h-10 md:h-12 w-auto transition-all duration-300 ${isTransparent ? 'brightness-0 invert' : ''}`}
          />
          <span className={`text-lg font-bold tracking-tight transition-colors duration-300 group-hover:text-servi-red ${
            isTransparent ? 'text-white' : 'text-gray-900'
          }`}>
            SERVI GARAJES
          </span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center space-x-1" aria-label="Navegación principal">
            {navItems.map((item) => {
                const isContact = item.path === '/contacto';
                
                if (item.children) {
                    return (
                        <div 
                            key={item.path}
                            className="relative group h-10 flex items-center"
                            onMouseEnter={() => setDropdownOpen(true)}
                            onMouseLeave={() => setDropdownOpen(false)}
                        >
                            <NavLink 
                                to={item.path}
                                className={({ isActive }) => `
                                    flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-all duration-200
                                    ${getTextColor(isActive)}
                                    ${!isTransparent && !isActive ? 'hover:bg-red-50/50' : ''}
                                `}
                            >
                                {item.label}
                                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                            </NavLink>
                            
                            <AnimatePresence>
                                {dropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                        transition={{ duration: 0.15 }}
                                        className="absolute top-full left-0 w-56 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-1 mt-1"
                                    >
                                        {item.children.map((child) => (
                                            <Link
                                                key={child.path}
                                                to={child.path}
                                                className="block px-4 py-2.5 text-sm text-gray-600 hover:text-servi-red hover:bg-red-50 transition-colors"
                                            >
                                                {child.label}
                                            </Link>
                                        ))}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )
                }

                return (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => `
                            relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300
                            ${isContact 
                                ? 'bg-servi-red text-white hover:bg-red-700 shadow-md hover:shadow-lg ml-4' 
                                : `${getTextColor(isActive)} ${!isTransparent && !isActive ? 'hover:bg-red-50/50' : ''}`
                            }
                        `}
                    >
                        {item.label === 'Contacto' ? 'Contácto' : item.label}
                        {!isContact && (
                            <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 transition-all duration-300 group-hover:w-1/2 ${isTransparent ? 'bg-white' : 'bg-servi-red'}`} />
                        )}
                    </NavLink>
                );
            })}
            </nav>
            
            <a href="tel:3024676645" className="flex flex-col items-end text-right group">
                <span className={`text-xs font-medium transition-colors duration-300 ${isTransparent ? 'text-gray-300' : 'text-gray-500'}`}>Llámanos ahora</span>
                <div className={`flex items-center gap-2 transition-colors duration-300 ${isTransparent ? 'text-white group-hover:text-gray-200' : 'text-gray-900 group-hover:text-servi-red'}`}>
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span className="font-bold text-sm">302 4676645<br />311 6864110</span>
                </div>
            </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden">
             <button 
                onClick={() => setIsOpen(!isOpen)} 
                className={`p-2 rounded-full transition-colors ${
                    isTransparent 
                        ? 'text-white hover:bg-white/10' 
                        : 'text-gray-600 hover:text-servi-red hover:bg-red-50'
                }`}
                aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={isOpen}
            >
                {isOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
            <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
            >
                <nav className="p-4 space-y-2">
                    {navItems.map((item) => (
                        <div key={item.path}>
                            {item.children ? (
                                <div className="space-y-2">
                                    <button 
                                        onClick={() => setMobileDropdownOpen(!mobileDropdownOpen)}
                                        className="flex items-center justify-between w-full px-4 py-3 text-left font-medium text-gray-700 hover:text-servi-red hover:bg-red-50 rounded-lg transition-colors"
                                        aria-expanded={mobileDropdownOpen}
                                    >
                                        {item.label}
                                        <ChevronDown className={`w-4 h-4 transition-transform ${mobileDropdownOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
                                    </button>
                                    <AnimatePresence>
                                        {mobileDropdownOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden pl-4 space-y-1"
                                            >
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.path}
                                                        to={child.path}
                                                        className="block px-4 py-2 text-sm text-gray-500 hover:text-servi-red hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        {child.label}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <NavLink
                                    to={item.path}
                                    className={({ isActive }) => `
                                        block px-4 py-3 font-medium rounded-lg transition-colors
                                        ${isActive 
                                            ? 'bg-red-50 text-servi-red' 
                                            : 'text-gray-700 hover:text-servi-red hover:bg-red-50'
                                        }
                                    `}
                                >
                                    {item.label}
                                </NavLink>
                            )}
                        </div>
                    ))}
                     <div className="pt-4 mt-4 border-t border-gray-100">
                        <a 
                            href="tel:3024676645" 
                            className="flex items-center justify-center gap-2 px-4 py-3 w-full bg-gray-900 text-white rounded-xl font-medium active:scale-95 transition-transform"
                        >
                            <Phone className="h-4 w-4" aria-hidden="true" />
                            302 4676645
                        </a>
                    </div>
                </nav>
            </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;