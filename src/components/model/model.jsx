import './model.css'
import { useLayoutEffect, useRef, useState } from 'react'

const Model = ({ project, onClose, returnFocusRef }) => {
    const closeButtonRef = useRef(null);
    const dialogRef = useRef(null);
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const project_images = project?.project_images?.length
        ? project.project_images
        : project?.image ? [project.image] : [];
    const imageCount = project_images.length;

    useLayoutEffect(() => {
        if (!project) return undefined;

        const returnFocusElement = returnFocusRef.current;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
                return;
            }

            if (imageCount > 1 && event.key === 'ArrowLeft') {
                setActiveImageIndex((index) => (index - 1 + imageCount) % imageCount);
                return;
            }

            if (imageCount > 1 && event.key === 'ArrowRight') {
                setActiveImageIndex((index) => (index + 1) % imageCount);
                return;
            }

            if (event.key !== 'Tab' || !dialogRef.current) return;

            const focusableElements = dialogRef.current.querySelectorAll(
                'a[href], button:not([disabled])'
            );
            const firstElement = focusableElements[0];
            const lastElement = focusableElements[focusableElements.length - 1];

            if (event.shiftKey && document.activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            } else if (!event.shiftKey && document.activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            returnFocusElement?.focus();
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [imageCount, project, onClose, returnFocusRef]);

    return(
        <div
            className={`project-modal${project ? ' is-open' : ''}`}
            id="projectModal"
            aria-hidden={!project}>

        <div className="project-modal-overlay" onClick={onClose}></div>

        <div className="project-modal-content"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modalTitle"
            tabIndex="-1">

            <button className="project-modal-close"
                    type="button"
                    aria-label="Close project details"
                    autoFocus
                    ref={closeButtonRef}
                    onClick={onClose}>
                &times;
            </button>

            <div className="project-modal-image">
                <div className="project-slider">
                    <div className="project-slides">
                        {project_images.map((image, index) => (
                            <img
                                className={`project-slide${index === activeImageIndex ? ' active' : ''}`}
                                src={image}
                                alt={`${project.title} preview ${index + 1}`}
                                aria-hidden={index !== activeImageIndex}
                                key={image}
                            />
                        ))}
                    </div>

                    {imageCount > 1 && (
                        <>
                            <button
                                className="project-slider-btn prev"
                                type="button"
                                aria-label="Show previous project image"
                                onClick={() => setActiveImageIndex((index) => (index - 1 + imageCount) % imageCount)}>
                                <i className="fa-solid fa-chevron-left" aria-hidden="true"></i>
                            </button>
                            <button
                                className="project-slider-btn next"
                                type="button"
                                aria-label="Show next project image"
                                onClick={() => setActiveImageIndex((index) => (index + 1) % imageCount)}>
                                <i className="fa-solid fa-chevron-right" aria-hidden="true"></i>
                            </button>
                            <span className="project-slider-counter" aria-live="polite">
                                {activeImageIndex + 1} / {imageCount}
                            </span>
                            <div className="project-slider-dots" role="group" aria-label="Choose a project image">
                                {project_images.map((image, index) => (
                                    <button
                                        className={`project-slider-dot${index === activeImageIndex ? ' active' : ''}`}
                                        type="button"
                                        aria-label={`Show image ${index + 1}`}
                                        aria-pressed={index === activeImageIndex}
                                        onClick={() => setActiveImageIndex(index)}
                                        key={image}
                                    />
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>

            <div className="project-modal-body">
                <span id="modalCategory">{project?.category}</span><br/><br/>
                <span className="modal-label">PROJECT DETAILS</span>

                <h2 id="modalTitle">{project?.title}</h2>

                <p id="modalDescription">{project?.model_description}</p>

                {project?.project_date && <div className="modal-date">{project.project_date}</div>}
                {project?.purpose && <div className="modal-date">{project.purpose}</div>}

                <div className="modal-detail-section">
                    <h3>
                        <i className="fa-solid fa-code"></i>
                        Technologies Used
                    </h3>

                    <div id="modalTechnologies" className="modal-tech-list">
                        {project?.technologies.map((technology) => (
                            <span key={technology}>{technology}</span>
                        ))}
                    </div>
                </div>

                <div className="modal-detail-section">
                    <h3>
                        <i className="fa-solid fa-star"></i>
                        Key Features
                    </h3>

                    <ul id="modalFeatures">
                        {project?.features.map((feature) => (
                            <li key={feature}>{feature}</li>
                        ))}
                    </ul>
                </div>

                <div className="project-modal-buttons">

                    {project?.demo_url && (
                        <a
                            id="modalLive"
                            className="modal-live-btn"
                            href={project.demo_url}
                            target="_blank"
                            rel="noopener noreferrer">
                            Live Demo
                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </a>
                    )}

                    {project?.github_url && (
                        <a
                            id="modalGithub"
                            className="modal-github-btn"
                            href={project.github_url}
                            target="_blank"
                            rel="noopener noreferrer">
                            Source Code
                            <i className="fa-brands fa-github"></i>
                        </a>
                    )}

                </div>

            </div>

        </div>

    </div>
    );
}

export default Model;