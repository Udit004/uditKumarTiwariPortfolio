import React from 'react'
import dynamic from 'next/dynamic'
import Navbar from '../components/helperComponents/Navbar'
import Home from '../components/Home'
import LazySection from '../components/helperComponents/LazySection'

export const revalidate = 3600

const About = dynamic(() => import('../components/About'), {
  loading: () => null,
  ssr: true
})

const Skills = dynamic(() => import('../components/Skills'), {
  loading: () => null,
  ssr: true
})

const Experience = dynamic(() => import('../feature/experience/Experience'), {
  loading: () => null,
  ssr: true
})

const Projects = dynamic(() => import('../components/projectSection/Projects'), {
  loading: () => null,
  ssr: true
})

const Certificates = dynamic(() => import('../components/certificateSection/Certificates'), {
  loading: () => null,
  ssr: true
})

const Contact = dynamic(() => import('../components/Contact'), {
  loading: () => null,
  ssr: true
})

const Footer = dynamic(() => import('../components/helperComponents/Footer'), {
  loading: () => null,
  ssr: true
})

const ChatbotWrapper = dynamic(() => import('../components/helperComponents/ChatbotWrapper'), {
  loading: () => null,
  ssr: true
})

const Page = () => {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Home />
        <About />
        <LazySection id="skills" minHeight="900px">
          <Skills />
        </LazySection>
        <LazySection id="experience" minHeight="800px">
          <Experience />
        </LazySection>
        <LazySection id="projects" minHeight="1000px">
          <Projects />
        </LazySection>
        <LazySection id="certificates" minHeight="800px">
          <Certificates />
        </LazySection>
        <LazySection id="contact" minHeight="700px">
          <Contact />
        </LazySection>
      </main>
      <ChatbotWrapper />
      <Footer />
    </>
  )
}

export default Page
