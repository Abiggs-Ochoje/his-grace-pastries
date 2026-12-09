



const Career = () => {
  

  const jobs = [
    {
      title: 'Pastry Chef',
      location: 'Sango-Ota, Ogun State',
      type: 'Full-Time',
      description: 'Join our baking team to create premium pastries and confectionaries for our customers.',
    },
    {
      title: 'Sales Rep',
      location: 'Ogun State / Remote',
      type: 'Part-Time',
      description: 'Drive sales and maintain relationships with our growing customer base.',
    },
    {
      title: 'Delivery Rider',
      location: 'Sango-Ota',
      type: 'Contract',
      description: 'Ensure timely and safe delivery of products to our valued customers.',
    },
    {
      title: 'Supervisor',
      location: 'Sango-Ota',
      type: 'Contract',
      description: 'Ensure timely and safe delivery of products to our valued customers.',
    },
  ];

  return (
   <section className="text-neutral-800 mb-6" id="career">

       <div data-aos="slide-right" data-aos-once="false" className="flex flex-col justify-center items-center px-3 text-center">
          <h1 className="text-3xl md:text-4xl font-bold mt-20 mb-4 text-neutral-800">Build Your Future with His Grace Pastries</h1>
          <p className="text-lg md:text-xl max-w-3xl mb-6 text-neutral-800">
            We’re always looking for passionate individuals who want to make every bite delightful. Explore opportunities below and join our team.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-6 max-w-[80%] justify-self-center mt-10">
            {jobs.map((job, index) => (
                <div key={index}
                 data-aos="zoom-in" 
                 data-aos-once="false"
                data-aos-delay={`${index * 100}`}
                className="bg-red-800 text-white rounded-lg shadow-xl p-6 flex flex-col justify-between ">
                    
                        <div className="">
                                <h2 className="text-xl font-bold "> {job.title} </h2>
                                <p className="text-white mt-2"> {job.location} </p>
                                 <p className="text-sm text-white italic"> {job.type} </p>
                                  
                        </div>

                         <a className="hover:font-bold text-center transition-all duration-200" 
                         href="mailto:Hisgracepastries@gmail.com" rel="noopener noreferrer"> Apply Now </a> 
                    
                     </div>
             
            ))}

             </div>

                {/* Call to Action */}

                <div className="text-center mt-10" data-aos="slide-right" data-aos-once="false">
                        <p className=" mb-4">Didn't find a suitable role?</p>
                        <a href="mailto:Hisgracepastries@gmail.com" 
                        rel="noopener noreferrer" className="bg-white text-[#d0101b] border-[#d0101b] border-2 font-bold px-3 py-2 rounded
                         shadow-lg hover:bg-[#d0101b] hover:text-white transition-all duration-300">Send us your CV</a>
                </div>


                
       

   </section>
  );
};

export default Career;
