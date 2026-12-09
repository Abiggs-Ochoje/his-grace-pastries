import 'aos/dist/aos.css';

const Hero = () => {
  const phoneNumber = '+2347032438483';

  

  return (
    <div
      id="home"
      className="hero w-full relative vision-section mt-20 md:mt-0.5 h-165 md:h-150 lg:h-150 block md:flex justify-between bg-fixed bg-cover bg-center bg-no-repeat text-white px-5 py-16"
      style={{ backgroundImage: "url('/assets/images/Premium.webp')" }}
    >
      <div className="flex flex-col md:flex-row justify-between pt-10 hero-content absolute inset-0 bg-[#d0101b] opacity-90 items-center pl-5">
        
        {/* Left Text Content */}
        <div className="ml-10" data-aos="slide-right" data-aos-delay="50" >
          <div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold pb-2 text-white">
              Delight in Every Bite!
            </h1>
            <h3 className="text-2xl font-semibold text-white">
              A melody of sweetness, baked to perfection.
            </h3>
            <p className="text-white">You will Definitely Ask for More.</p>
          </div>

          <div className="space-x-6 pt-10 flex gap-4">
            <button>
              <a
                href="https://wa.me/message/YVCJJ6KY5O4OE1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white font-semibold transition-all duration-200 text-red-700 border-0 hover:bg-red-500 hover:text-white px-6 py-3 rounded"
              >
                Order Now
              </a>
            </button>

            <button
              className="border-0 font-semibold rounded px-6 py-2 text-red-700 hover:text-white hover:bg-red-500 bg-white shadow-2xl"
              onClick={() => (window.location.href = `tel:${phoneNumber}`)}
            >
              Call Us
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div data-aos="slide-left" data-aos-delay="200">
          <img
            src="/assets/images/headerrealimg.webp"
            alt="hero-img"
            className="lg:max-w-150 max-w-100"
          />
        </div>

        {/* Animated SVG Curve */}
        <svg className="hero-wave" viewBox="0 0 1440 150" preserveAspectRatio="none">
          <path fill="#ffffff">
            <animate
              attributeName="d"
              dur="3s"
              repeatCount="indefinite"
              values="
                M0,100 C480,0 960,200 1440,100 L1440,150 L0,150 Z;
                M0,100 C480,40 960,160 1440,100 L1440,150 L0,150 Z;
                M0,100 C480,60 960,140 1440,100 L1440,150 L0,150 Z;
                M0,100 C480,0 960,200 1440,100 L1440,150 L0,150 Z
              "
            />
          </path>
        </svg>
      </div>
    </div>
  );
};

export default Hero;
