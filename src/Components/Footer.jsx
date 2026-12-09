import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faFacebookF } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { Link as ScrollLink } from 'react-scroll';


const Footer = () => {





    return (
        <div
            className="relative mt-15 bg-fixed bg-cover bg-center bg-no-repeat text-white px-5 py-1 bg-white "
            style={{
                backgroundImage: "url('/assets/images/sectionbg.webp')",
            }}
        >
            {/* Overlay div */}
            <div
                className="absolute inset-0 bg-[#ef0000] opacity-80 mix-blend-multiply"
            ></div>
            <div className="block md:flex justify-around relative z-10 ">
                <div className="py-10 flex md:block flex-col items-center">
                    <img
                        src="Logo1.webp"
                        alt="Logo"
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                        className="w-35 pb-5 rounded-2xl cursor-pointer"
                        data-aos="slide-down"
                    />

                    <p className="w-5/6  md:w-2/6 gabriela-regular" data-aos="slide-up">Thank you for choosing His Grace Pastries.
                        It’s our joy to make your day a touch sweeter.</p>
                </div>

                <div className="py-10 " >
                    <ul className="flex gap-6 justify-center md:justify-start mb-4" data-aos="slide-down">
                        <ScrollLink
                            to="home"
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-80}
                            activeClass="text-black"
                            className="cursor-pointer gabriela-regular text-white font-semibold hover:-translate-y-2 hover:text-black duration-200 transition-all"
                        >
                            Home
                        </ScrollLink>
                        <ScrollLink
                            to="career"
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-80}
                            activeClass="text-black"
                            className="cursor-pointer gabriela-regular text-white font-semibold hover:-translate-y-2 hover:text-black duration-200 transition-all"
                        >
                            Career
                        </ScrollLink>

                        <ScrollLink
                            to="products"
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-80}
                            activeClass="text-black"
                            className="cursor-pointer gabriela-regular text-white font-semibold hover:-translate-y-2 hover:text-black duration-200 transition-all"
                        >
                            Product
                        </ScrollLink>

                        <ScrollLink
                            to="contact"
                            smooth={true}
                            duration={500}
                            spy={true}
                            offset={-80}
                            activeClass="text-black"
                            className="cursor-pointer gabriela-regular text-white font-semibold hover:-translate-y-2 hover:text-black duration-200 transition-all"
                        >
                            Contact
                        </ScrollLink>

                    </ul>

                    <ul className="flex gap-4 gabriela-regular justify-center " data-aos="slide-up">

                        <li className=""> <a href="https://wa.me/message/YVCJJ6KY5O4OE1" target="_blank" rel="noopener noreferrer" className="hover:text-green-600 hover:font-bold  transition-all duration-200 "> <FontAwesomeIcon icon={faWhatsapp} className='text-green-600 font-extrabold shadow' /> Whatsapp </a> </li>
                        <li className=""> <a href="https://www.facebook.com/share/15ieY1pPU7/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:font-bold transition-colors duration-200 "> <FontAwesomeIcon icon={faFacebookF} className='text-blue-600 font-bold shadow' /> Facebook </a>  </li>
                        <li className=""> <a href="mailto:Hisgracepastries@gmail.com" rel="noopener noreferrer" className="hover:text-black hover:font-bold transition-colors duration-200 "> <FontAwesomeIcon icon={faEnvelope} className='text-black font-bold shadow'/> E-mail </a> </li>

                    </ul>
                </div>



            </div>

            <hr />


            <div className='relative z-10'>
                <p className="p-5 text-end" data-aos="slide-up"> © 2025 His Grace Pastries & Confectionaries.<br></br> All rights reserved.</p>
            </div>

        </div>
    )
}

export default Footer;