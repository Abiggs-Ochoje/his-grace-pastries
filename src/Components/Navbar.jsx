import { useState, useEffect, useRef } from "react";
import {Menu, X} from 'lucide-react';
import {Link as RouterLink} from 'react-router-dom';
import { Link as ScrollLink } from "react-scroll";
import { motion, AnimatePresence } from 'framer-motion';


const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const navRef = useRef(null);

    

    const [isOpen, setIsopen] = useState(false);
    const toggleMenu = () => setIsopen(!isOpen);
    const handleLinkClick = () => setIsopen(false); // Close menu on click (mobile)
  
  const navLinks = [
    {name:'Home', to:'home', type:'scroll'},
    {name:'About', to:'about', type:'scroll' },
    {name:'Products', to:'products', type:'scroll'},
    {name:'Contact', to:'contact', type:'scroll'},
    {name:'Career', to:'career', type:'scroll'},
    {name:'Reviews', to:'review', type:'scroll'},

  ];

  
useEffect(() => {
  const handleScroll = () => {
    if (window.scrollY > 80) {
      setScrolled(true);
    } else {
      setScrolled(false);
    }
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []); 
  
  
  
    return (
    <nav
    ref={navRef} 
    data-aos="slide-down"
      className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
    scrolled ? "bg-white py-2" : "bg-[#d0101b] py-4"
  }`} >
      <div className={`flex justify-between items-center transition-all duration-300 px-8 md:px-10 ${
      scrolled ? "flex-row gap-2" : ""
    }`}>
        {/* logo */}
        <ScrollLink
  to="home"
  smooth={true}
  offset={-100}
  duration={500}
  onClick={handleLinkClick}
  className="cursor-pointer"
>
  <img src="Logo1.webp" alt="Logo" className={`transition-all duration-300 ${
    scrolled ? "w-20" : "w-30"
  } rounded-2xl cursor-pointer`}
 />
</ScrollLink>


        {/* desktop nav */}
        <div className="hidden md:flex gap-4">
            {navLinks.map((link)=>
            link.type === 'scroll' ? (
              <ScrollLink
              key={link.name}
              to={link.to}
              spy={true}
              smooth={true}
              offset={-100}
              duration={400}
              activeClass="text-yellow-300"
              className={` cursor-pointer text-md font-bold relative 
                hover:text-neutral-800 transition-colors duration-200 gabriela-regular
                ${scrolled? "text-[#d0101b]" : "text-white"}`} 
              >
                {link.name}
              </ScrollLink>
            ):(<RouterLink 
            key={link.name}
            to={link.to}
            className="text-neutral-800 cursor-pointer text-md font-bold relative">
                {link.name}
            </RouterLink>)
            )}
        </div>

        {/* Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu}>
            {isOpen ? <X className="w-6 h-6"/> : <Menu className= {`w-8 h-8  ${scrolled? "text-black" : "text-white"}` }/>}
          </button>
        </div>

        {/* moble dropdown */}
<AnimatePresence>
  {isOpen && (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -50, opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="md:hidden absolute top-full left-0 right-0 mx-auto w-10/12 bg-neutral-800 shadow-lg rounded-2xl space-y-2 p-4 mt-2 z-40"
    >
      {navLinks.map((link) =>
        link.type === 'scroll' ? (
          <ScrollLink
            key={link.name}
            to={link.to}
            spy={true}
            smooth={true}
            offset={-100}
            duration={400}
            onClick={handleLinkClick}
            activeClass="text-yellow-300"
            className="block text-white font-semibold py-2 px-4 hover:bg-white hover:text-[#d0101b] rounded-xl transition-all duration-300"
          >
            {link.name}
          </ScrollLink>
        ) : (
          <RouterLink
            key={link.name}
            to={link.to}
            onClick={handleLinkClick}
            className="block text-white font-semibold py-2 px-4 hover:bg-white hover:text-[#d0101b] rounded-xl transition-all duration-300"
          >
            {link.name}
          </RouterLink>
        )
      )}
    </motion.div>
  )}
</AnimatePresence>


      </div>
    </nav>
  )
}

export default Navbar;