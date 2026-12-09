const Vision = () => {
  return (
    <div className="w-full">
      <section
        className="relative vision-section block md:flex justify-center mt-15 bg-fixed bg-cover bg-center bg-no-repeat text-white px-5 py-16"
        style={{ backgroundImage: "url('/assets/images/breadBg.webp')" }}
      >
        {/* Overlay color */}
        <div className="absolute inset-0 bg-[#d0101b] opacity-80 mix-blend-multiply"></div>

        {/* Content */}
        <div
          className="relative z-10 w-full lg:w-6/12 space-y-4 backdrop-blur-sm bg-black/60 p-6 rounded-xl"
          data-aos="fade-up"  data-aos-once="false"
        >
          <h1 className="font-bold text-4xl">Our Vision</h1>
          <p>
            To become the leading provider of food and snacks in Nigeria and beyond, delivering great taste and real value, so that as we grow, our customers also feel the satisfaction in every bite.
          </p>
        </div>
      </section>
    </div>
  );
};

export default Vision;
