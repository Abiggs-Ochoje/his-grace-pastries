
import Hero from './Hero'
import Navbar from './Navbar'
import About from './About'
import Vision from './Vision'
import Products from './Products'
import Contact from './Contact'
import Career from './Career'
import Testimonial from './Testimonial'
import Footer from './Footer'

const AllComponents = () => {
  return (
    <div>
      <header>
        <section>
 <Navbar/>
        </section>
       <section>
<Hero/>
       </section>
      </header>

      <main>

               <section>
        <About/>
       </section>

       <section>
        <Vision/>
       </section>

       <section>
        <Products/>
       </section>

       <section>
        <Contact/>
       </section>

        <section>
        <Career/>
       </section>

       <section>
        <Testimonial/>
       </section>

        <section>
        <Footer/>
       </section>

      </main>



    </div>
  )
}

export default AllComponents