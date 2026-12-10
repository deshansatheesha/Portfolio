import './home.css'
import Pic from '../../assets/pic.png'

import { useEffect, useRef } from 'react';
import Typed from 'typed.js';

const Home = ({ socialLinks }) => {
    const typedElement = useRef(null);

    useEffect(() => {
        const typed = new Typed(typedElement.current, {
            strings: [
                "Deshan Satheesha",
                "UI/UX Designer",
                "Front-End Developer",
                "Back-End Developer",
                "Full-Stack Developer"
            ],
            typeSpeed: 100,
            backSpeed: 50,
            loop: true,
            showCursor: false
        });

        return () => {
            typed.destroy();
        };
    }, []);

    return(
        <section className="home-section" id="home">
            <div>
                <div>
                    <h4>Hi, There!</h4>
                    <h2 className="title">I'm <span className="auto-type" ref={typedElement}></span></h2>
                    <p className="description">I craft innovative digital experiences through clean code and creative solutions. Passionate about developing scalable software solutions that solve real-world problems and create meaningful impact.</p>
                </div>

                <ul className="social-icons">
                    <li>
                        <a href={socialLinks.find(link => link.name === 'facebook')?.url} target="_blank"> <i className="fa-brands fa-facebook"></i></a>
                    </li>
                    <li>
                        <a href={socialLinks.find(link => link.name === 'linkedin')?.url} target="_blank"> <i className="fa-brands fa-linkedin"></i></a>
                    </li>
                    <li>
                        <a href={socialLinks.find(link => link.name === 'instagram')?.url} target="_blank"> <i className="fa-brands fa-instagram"></i></a>
                    </li>
                    <li>
                        <a href={socialLinks.find(link => link.name === 'github')?.url} target="_blank"> <i className="fa-brands fa-github"></i></a>
                    </li>
                </ul>

                <div className="home-buttons">
                    <a href="#contact" target="_blank"> <button className="btn hire-btn">Hire Me</button></a>
                    <a href={socialLinks.find(link => link.name === 'cv')?.url} target="_blank" download> <button className="btn cv-btn">Download CV</button></a>
                </div>
            </div>

            <div className="home-img">
                <img src={Pic} alt="Deshan Satheesha"/>
            </div>
    </section>
    );
}

export default Home;