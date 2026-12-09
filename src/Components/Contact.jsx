import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faLocationDot, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import Map from './Map';

const Contact = () => {
  return (
    <div
      className="relative mt-15 bg-fixed bg-cover bg-center bg-no-repeat text-white px-5 py-16"
      id="contact"
      style={{
        backgroundImage: "url('/assets/images/unsplash.webp')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#110002] opacity-80 mix-blend-multiply"></div>

      {/* Content */}
      <div className="relative z-10">
        <h1
          className="text-3xl font-bold gabriela-regular text-center mb-10 "
          data-aos="fade-down"  data-aos-once="false"
        >
          Get In Touch
        </h1>

        <section className="contact-info flex flex-col md:flex-row gap-6 justify-center items-center md:items-start">
          <div
            className="contact-cards grid grid-cols-1 md:grid-cols-2 gap-3 max-w-4/6 md:max-w-6/6"
            
          >
            <div className="p-6 text-white border-0 rounded-2xl shadow-2xl flex flex-col items-center font-semibold backdrop-blur-sm bg-[#d0101b]/20" data-aos="slide-up"  data-aos-once="false"
            data-aos-delay="100">
              <FontAwesomeIcon icon={faPhone} />
              <p className="pb-1">Phone</p>
              <p>07032438483</p>
              <p>08030418134</p>
              <p>08055115226</p>
            </div>

            <div className="text-white border-0 rounded-2xl p-6 shadow-2xl backdrop-blur-sm bg-[#d0101b]/20 flex flex-col items-center font-semibold" data-aos="slide-up"  data-aos-once="false"
            data-aos-delay="100">
              <FontAwesomeIcon icon={faWhatsapp} />
              <p className="pb-1">Whatsapp</p>
              <img
                src="assets/images/scancode.png"
                alt="scancode"
                className="w-[50%]"
              />
            </div>

            <div className="backdrop-blur-sm bg-[#d0101b]/20 text-white border-0 rounded-2xl p-6 shadow-2xl flex flex-col items-center font-semibold" data-aos="slide-up"  data-aos-once="false"
            data-aos-delay="100">
              <FontAwesomeIcon icon={faEnvelope} />
              <p className="pb-1">Email</p>
              <p className="text-wrap pb-10 pt-2 md:pb-0.5 md:pt-0.5">
                Hisgracepastries@gmail.com
              </p>
            </div>

            <div className="backdrop-blur-sm bg-[#d0101b]/20 text-white border-0 rounded-2xl p-6 shadow-2xl flex flex-col items-center font-semibold" data-aos="slide-up"  data-aos-once="false"
            data-aos-delay="100">
              <FontAwesomeIcon icon={faLocationDot} />
              <p className="pb-1">Location</p>
              <p className="w-full md:w-40">
                11-12, Adewusi street, off brown hotel, Oke osa, iyana ilogbo,
                sango ota, Ogun state.
              </p>
            </div>
          </div>

          <div className="contact-map mt-8 md:mt-0" data-aos="slide-left"  data-aos-once="false">
            <Map />
          </div>
        </section>
      </div>
    </div>
  );
};

export default Contact;
