import './about.css'
import TechStack from '../../assets/tech_stack.gif'

const About = () => {
    return(
            
        <section className="about-section" id="about">
            <div className="about-img">
                <img src={TechStack} alt="about"/>
            </div>
            
            <div className="about-content">
                <h2>Building the future Technological World,<span>one line at a time</span></h2>
                <p>I'm a passionate developer with expertise in creating robust, scalable applications. My journey
                        in software development has equipped me with a deep understanding of both frontend and backend
                        technologies.</p><br/>
                <p>I believe in writing clean, maintainable code and creating user experiences that are both
                        beautiful and functional. Every project is an opportunity to learn, innovate, and push
                        boundaries.</p>
            </div>
        </section>
    );
}

export default About;