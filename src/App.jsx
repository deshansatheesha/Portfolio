import { useCallback, useRef, useState, useEffect } from 'react'
import './index.css'
import './components/navbar/navbar.css'
import './components/home-section/home.css'
import './components/about-section/about.css'
import './components/tech-section/tech.css'
import './components/project-section/project.css'
import './components/contact-section/contact.css'
import './components/footer/footer.css'
import './components/model/model.css'
import './components/education-section/education.css'
import './components/experience-section/experience.css'
import './App.css'

import Navbar from './components/navbar/navbar';
import Home from './components/home-section/home';
import About from './components/about-section/about';
import Tech from './components/tech-section/tech';
import Project from './components/project-section/project';
import Contact from './components/contact-section/contact';
import Education from './components/education-section/education';
import Experience from './components/experience-section/experience';
import Footer from './components/footer/footer';
import Model from './components/model/model';

import { supabase } from './lib/supabase'

function App() {
    const [selectedProject, setSelectedProject] = useState(null);
    const projectTriggerRef = useRef(null);
    const openProjectModal = useCallback((project, trigger) => {
        projectTriggerRef.current = trigger;
        setSelectedProject(project);
    }, []);
    const closeProjectModal = useCallback(() => setSelectedProject(null), []);

    const [socialLinks, setSocialLinks] = useState([])

    useEffect(() => {
        const fetchLinks = async () => {
            const { data, error } = await supabase
                .from('social_links')
                .select('*')

            if (error) {
                console.error(error)
                return
            }

            setSocialLinks(data)
        }

        fetchLinks()
    }, [])

    return(
        <>
            <Navbar/>
            <Home socialLinks={socialLinks}/>
            <About/>
            <Education/>
            <Tech/>
            <Project onProjectSelect={openProjectModal}/>
            <Experience/>
            <Contact socialLinks={socialLinks}/>
            <Footer/>
            {selectedProject && (
                <Model
                    project={selectedProject}
                    onClose={closeProjectModal}
                    returnFocusRef={projectTriggerRef}
                />
            )}
        </>
    );
}

export default App;
