import './contact.css'
import ContactImage from '../../assets/contact-us.png'

const Contact = () => {
    return(
        <section className="contact-section" id="contact">

        <div className="contact-container">

            <div className="contact-header">
                <span className="section-tag">GET IN TOUCH</span>
                <h2>Let's Work <span>Together</span></h2>
                <p>
                    Have a project in mind or want to work together?
                    Feel free to contact me.
                </p>
            </div>

            <div className="contact-content">
                
                <div className="contact-info">

                    <img src={ContactImage} alt="Contact" className="contact-image"/>
                    <div className="contact-details">
                        <h2>Get in Touch</h2>
                        <p>I am available for Software/Web related works. Connect with me via and call in to my account.</p>
                        
                        <div className="email-info">
                            <div className="email-label">Email:</div>
                            <a href="mailto:contact@deshansatheesha.me" className="email-link">contact@deshansatheesha.me</a>
                        </div>

                        <div className="social-header">FIND WITH ME</div>
                        <div className="social-links">
                            <div className="icon-group">
                                <a href="https://www.linkedin.com/in/deshan-satheesha" target="_blank" className="icon"><i className="fab fa-linkedin-in"></i></a>
                                <a href="https://github.com/deshansatheesha" target="_blank" className="icon"><i className="fab fa-github"></i></a>
                                <a href="https://deshansatheesha.me" target="_blank" className="icon"><i className="fa-solid fa-earth-americas"></i></a>
                            </div>
                        </div>
                    </div>

                </div>

                <div className="contact-form-container">

                    <h3>Send Me a Message</h3>

                    <form action="#" method="POST">

                        <div className="form-row">

                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="Enter your name"
                                    required/>
                            </div>

                            <div className="form-group">
                                <label htmlFor="email">Your Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Enter your email"
                                    required/>
                            </div>

                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                placeholder="What is this about?"
                                required/>
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Your Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                placeholder="Tell me about your project..."
                                required></textarea>
                        </div>

                        <button type="submit" className="submit-btn">
                            Send Message
                        
                        </button>

                    </form>

                </div>

            </div>
        </div>

    </section>
    );
}

export default Contact;