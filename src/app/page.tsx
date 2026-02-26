import ContactForm from './components/ContactForm'
import Hero from './components/Home/Hero'
import Project from './components/Home/Project'
import Records from './components/Home/Records'
import Review from './components/Home/Review'
import Specialize from './components/Home/Specialize'
import AboutMe from './components/Home/AboutMe'
import TechStack from './components/Home/TechStack'
import BlogSection from './components/Home/BlogSection'

export default function Home() {
  return (
    <main>
      <Hero />
      <Records />
      <AboutMe />
      <Specialize />
      <Project />
      <Review />
      <TechStack />
      <BlogSection />
      <ContactForm />
    </main>
  )
}
