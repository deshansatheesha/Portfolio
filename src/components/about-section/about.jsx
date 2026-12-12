import './about.css'
import TechStack from '../../assets/tech_stack.gif'

const About = () => {
    return(
            
        <section className="about-section" id="about">
            <div className="about-img">
                <img src={TechStack} alt="about"/>
            </div>
            
            <div className="about-content">
                <h2>Building Interactive Experiences Through<span> Creativity & Technology</span></h2><br/>
                <p>I'm an Information and Communication Technology undergraduate at the University of Vavuniya, Sri Lanka, passionate about software development and emerging technologies.

                    Through personal projects and continuous learning, </p><p>I'm building my skills in frontend and backend development.I enjoy turning ideas into practical applications while exploring new technologies in AI, Machine Learning, and Cybersecurity.

</p><p>My goal is to grow as a full-stack developer, keep learning, and create meaningful digital solutions that make a difference..</p><br/>
                
            </div>
        </section>
    );
}

export default About;