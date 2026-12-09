

const Products = () => {


  return (
    <div id="products" className="w-full">
      <div className="text-center mt-15 mb-10" data-aos="fade-up">
        <h1 className="text-3xl font-bold gabriela-regular text-neutral-800">What We Produce</h1>
      </div>

      <div className="block md:flex">
        <div className="pl-5 md:pl-17 lg:pl-30 text-center md:text-start pr-5" data-aos="fade-right"  data-aos-once="false">
          <p className="py-5 -mb-3 text-xl">
            <span className="font-bold text-3xl text-neutral-800">His Grace Pasteries and Confectionaries</span>
          </p>
          <p className="w-6/6 lg:w-4/6">
            The proud producer of <b className="text-[#d0101b]">De-meals Bread, De-meals Chin-chin, De-meals Peanut, De-meals Cookies, De-meals Popcorn & De-meals Chips</b>.
          </p>
          <button className="border-0 bg-[#d0101b] hover:bg-red-500 text-white font-semibold py-1 px-2 rounded mt-6 md:mt-2 lg:mt-6">
            <a href="https://wa.me/message/YVCJJ6KY5O4OE1" target="_blank" rel="noopener noreferrer">Place Order</a>
          </button>
        </div>

        <div data-aos="fade-left"  data-aos-once="false">
          <img
            src="assets/images/Untitled (1).webp"
            alt="product image"
            className="max-w-[100%] -mt-15 md:-mt-6 lg:-mt-20"
          />
        </div>
      </div>

      {/* Product Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 justify-items-center pb-8 ">
        {/* Chin-Chin */}
        <div
          data-aos="fade-up"
          data-aos-delay="100"
           data-aos-once="false"
          className="w-[80%] h-[100%] bg-white shadow-lg flex flex-col items-center justify-center p-4 text-center"
        >
          <img src="assets/images/headerimg.webp" alt="Chin-Chin" className="w-30 h-40 object-cover mb-3 rounded-full" />
          <p className="font-semibold text-lg text-[#d0101b]">De-meals Chin-Chin</p>
        </div>

        {/* Bread */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
           data-aos-once="false"
          className="w-[80%] h-[100%] bg-white shadow-lg flex flex-col items-center justify-center p-4 text-center "
        >
          <img src="assets/images/ddeddebre.webp" alt="Bread" className="w-30 h-40 object-cover mb-3 rounded-full" />
          <p className="font-semibold text-lg text-[#d0101b]">De-meals Bread</p>
        </div>

        {/* Chips */}
        <div
          data-aos="fade-up"
          data-aos-delay="300"
           data-aos-once="false"
          className="w-[80%] h-[100%] bg-white shadow-lg flex flex-col items-center justify-center p-4 text-center"
        >
          <img src="assets/images/ChatGPT (4).webp" alt="Chips" className="w-30 h-40 object-cover mb-3 rounded-full" />
          <p className="font-semibold text-lg text-[#d0101b]">De-meals Chips</p>
        </div>

        {/* Popcorn */}
        <div
          data-aos="fade-up"
          data-aos-delay="400"
           data-aos-once="false"
          className="w-[80%] h-[100%] bg-white shadow-lg flex flex-col items-center justify-center p-4 text-center"
        >
          <img src="assets/images/ChatGPT (3).webp" alt="Popcorn" className="w-30 h-40 object-cover mb-3 rounded-full" />
          <p className="font-semibold text-lg text-[#d0101b] ">De-meals Popcorn</p>
        </div>
      </div>
    </div>
  );
};

export default Products;
