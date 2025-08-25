import { useState, useEffect, useRef } from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const steps = [
        {
            id: 1,
            icon: '🔍',
            title: 'Search',
            description: 'Enter your travel details including destination, dates, and preferences.',
            color: '#4a6fa5',
            animation: 'fadeInLeft'
        },
        {
            id: 2,
            icon: '📋',
            title: 'Book',
            description: 'Select your preferred option from the results and confirm your booking.',
            color: '#d4af37',
            animation: 'fadeInUp'
        },
        {
            id: 3,
            icon: '✈️',
            title: 'Travel',
            description: 'Receive your ticket/voucher and enjoy your journey with peace of mind.',
            color: '#2aa8a8',
            animation: 'fadeInRight'
        }
    ];

    return (
        <section className="how-it-works-section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">Book in 3 Easy Steps</h2>
                <p className="section-subtitle">Simple, fast, and hassle-free travel booking experience</p>
                
                <div className="steps-container">
                    <div className="progress-bar">
                        <div className={`progress-fill ${isVisible ? 'animate' : ''}`}></div>
                    </div>
                    
                    <div className="steps-grid">
                        {steps.map((step, index) => (
                            <div 
                                key={step.id}
                                className={`step-card ${isVisible ? 'visible' : ''} ${step.animation}`}
                                style={{ 
                                    animationDelay: `${index * 0.3}s`,
                                    '--accent-color': step.color
                                }}
                            >
                                <div className="step-number">{step.id}</div>
                                
                                <div className="step-icon">
                                    {step.icon}
                                </div>
                                
                                <h3 className="step-title">{step.title}</h3>
                                
                                <p className="step-description">{step.description}</p>
                                
                                <div className="step-connector">
                                    <div className="connector-line"></div>
                                    {index < steps.length - 1 && (
                                        <div className="connector-arrow">→</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={`cta-container ${isVisible ? 'visible' : ''}`}>
                    <button className="cta-button">Start Your Journey Now</button>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;