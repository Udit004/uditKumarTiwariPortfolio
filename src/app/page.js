import React from 'react'
import dynamic from 'next/dynamic'
import Navbar from '../components/helperComponents/Navbar'
import Home from '../components/Home'
import LazySection from '../components/helperComponents/LazySection'
import SectionTransition from '../components/helperComponents/SectionTransition'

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
      <main id="main-content" className="bg-[#05020d]">
        <SectionTransition variant="hero" zIndex={1}>
          <Home />
        </SectionTransition>

        <SectionTransition
          variant="center-bottom"
          chapter="01"
          title="About"
          accent="via-purple-400/80"
          zIndex={2}
        >
          <About />
        </SectionTransition>

        <SectionTransition
          variant="corner-left"
          chapter="02"
          title="Skills"
          accent="via-cyan-400/80"
          zIndex={3}
        >
          <LazySection id="skills" minHeight="900px">
            <Skills />
          </LazySection>
        </SectionTransition>

        <SectionTransition
          variant="corner-right"
          chapter="03"
          title="Experience"
          accent="via-indigo-400/80"
          zIndex={4}
        >
          <LazySection id="experience" minHeight="800px">
            <Experience />
          </LazySection>
        </SectionTransition>

        <SectionTransition
          variant="frame-bottom"
          chapter="04"
          title="Projects"
          accent="via-pink-400/80"
          zIndex={5}
        >
          <LazySection id="projects" minHeight="1000px">
            <Projects />
          </LazySection>
        </SectionTransition>

        <SectionTransition
          variant="corner-left"
          chapter="05"
          title="Certificates"
          accent="via-cyan-400/80"
          zIndex={6}
        >
          <LazySection id="certificates" minHeight="800px">
            <Certificates />
          </LazySection>
        </SectionTransition>

        <SectionTransition
          variant="center-bottom"
          chapter="06"
          title="Contact"
          accent="via-purple-400/80"
          zIndex={7}
          isLast={true}
        >
          <LazySection id="contact" minHeight="700px">
            <Contact />
          </LazySection>
        </SectionTransition>
      </main>
      <ChatbotWrapper />
      <Footer />
    </>
  )
}

export default Page
