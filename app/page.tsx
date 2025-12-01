import Hero from "../components/Hero"
import About from "../components/About"
import Contact from "../components/Contact"
import CTA from "../components/CTA"
import WhyUs from "../components/WhyUs"
import OurProcess from "@/components/OurProcess"
import FeaturedProjects from "@/components/FeaturedProjects"
import Services from "@/components/Services"
export default function Home(){
  return(
    <div className="min-h-screen relative w-full">
      <Hero/>
      <About/>
      <WhyUs/>
      <Services/>
      <OurProcess/>
      <FeaturedProjects/>
      <CTA/>
      <Contact/>
      
    </div>
  )
}