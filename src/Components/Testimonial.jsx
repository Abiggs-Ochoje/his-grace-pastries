

const testimonials = [
  {
    name: "Seun A.",
    text: "I have been a customer before I relocated to UK in 2016 myself and my kids love to eat de-meals chinchin. I came back this year and that yummy taste is still there. Your customer satisfaction is top notch.",
  },
  {
    name: "Charles N.",
    text: "I love everything about your company, the bread is so nice and the chinchin is crunchy as ever.",
  },
  {
    name: "Olakunle A.",
    text: "The product is so nice, my wife and kids love it and I tried it too and it wasn't bad at all. It's a meal as it's been branded.",
  },
];

const Testimonial = () => {
  

  return (
    <section className="bg-white py-16 px-6 flex flex-col items-center" id="review">
      <h2 className="text-3xl font-bold text-center mb-10 gabriela-regular text-neutral-800"  data-aos="slide-left"  data-aos-once="false"
            >
        What Our Customers Say
      </h2>

      <div className="flex flex-wrap justify-center gap-6 max-w-6xl mx-auto pt-3">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-gray-50 w-full sm:w-[45%] lg:w-[25%] p-6 rounded-xl shadow-md flex flex-col items-center justify-between text-center"
            data-aos="slide-up"
            data-aos-delay={index * 100}
             data-aos-once="false"
          >
            <p className="italic text-gray-600 mb-3">“{testimonial.text}”</p>
            <h4 className="font-bold">{testimonial.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonial;
