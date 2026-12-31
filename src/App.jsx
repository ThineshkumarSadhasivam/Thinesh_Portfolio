import { useCallback, useEffect, useState } from "react"
import content from "./data/content"
import Nav from "./components/Nav"
import Hero from "./components/Hero"
import About from "./components/About"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Certificates from "./components/Certificates"
import Journey from "./components/Journey"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ProjectModal from "./components/ProjectModal"
import CertificateModal from "./components/CertificateModal"

export default function App() {
  const [projectFilter, setProjectFilter] = useState("All")
  const [selectedProject, setSelectedProject] = useState(null)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  useEffect(() => {
    document.title = `${content.name} — Portfolio`
  }, [])

  const handleJumpToSkill = useCallback((skillName) => {
    setProjectFilter(skillName)
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects
          activeFilter={projectFilter}
          onFilterChange={setProjectFilter}
          onOpenProject={setSelectedProject}
        />
        <Skills onJumpToSkill={handleJumpToSkill} />
        <Certificates onOpenCertificate={setSelectedCertificate} />
        <Journey
          onOpenProject={setSelectedProject}
          onOpenCertificate={setSelectedCertificate}
        />
        <Contact />
      </main>
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
        onJumpToSkill={handleJumpToSkill}
        onOpenProject={setSelectedProject}
      />
    </>
  )
}
