function About() {
  return (
    <div id='about' className="w-full">
      <section className="">

        <div className="text-center justify-center items-center" data-aos="fade-left"  data-aos-once="false">
          <h1 className="text-3xl font-bold gabriela-regular mt-15 mb-5 text-neutral-800">Why Choose Us?</h1>
        </div>

        <div
          className="card-div flex flex-col md:flex-row flex-wrap justify-center gap-6 px-5 py-10"
          
        >
          {/* Card 1 */}
          <div className="whyusCard w-full lg:w-[25%] bg-red-50 text-[#c72737] rounded-lg shadow-lg p-6 flex flex-col items-center
           text-center hover:scale-105 transition-transform duration-300" data-aos="slide-up"  data-aos-once="false" data-aos-delay="100">
            <img src="assets/images/ChatGPT.webp" alt="Experience" className="w-30 h-30 rounded-full mx-auto mb-4 object-contain" />
            <h1 className="text-xl font-bold text-center mb-2">12 Years of Experience</h1>
            <p className="text-gray-600 text-lg text-center w-5/6 md:w-4/6 lg:w-full gabriela-regular">
              With over 12 years in the industry, we understand the recipe for consistency, flavor, and excellence.
            </p>
          </div>

          {/* Card 2 */}
          <div className="whyusCard w-full lg:w-[25%] bg-red-50 text-[#c72737] rounded-lg shadow-lg p-6 
          flex flex-col items-center text-center hover:scale-105 transition-transform duration-300" 
          data-aos="slide-up"  data-aos-once="false" data-aos-delay="200">
            <img src="assets/images/ChatGPT (1).webp" alt="Customer Quality" className="w-30 h-30 rounded-full mx-auto mb-4 object-contain" />
            <h1 className="text-xl font-bold text-center mb-2">Customer-Focused Quality</h1>
            <p className="text-gray-600 text-lg text-center w-6/6 md:w-4/6 lg:w-full gabriela-regular">
              Every snack we produce is made with care and attention to taste, texture, and satisfaction; because our customers deserve the best.
            </p>
          </div>

          {/* Card 3 */}
          <div className="whyusCard w-full lg:w-[25%] bg-red-50 text-[#c72737] rounded-lg shadow-lg
           p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
            data-aos="slide-up"  data-aos-once="false" data-aos-delay="300">
            <img src="assets/images/How.webp" alt="Value & Freshness" className="w-30 h-30 rounded-full mx-auto mb-4 object-contain" />
            <h1 className="text-xl font-bold text-center mb-2">Freshness, Great Value</h1>
            <p className="text-gray-600 text-lg text-center w-6/6 md:w-4/6 lg:w-full gabriela-regular">
              We keep our prices affordable without compromising quality. We bake daily using only the best ingredients to ensure every product is fresh.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About;
