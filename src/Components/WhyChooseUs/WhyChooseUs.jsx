import { useState, useEffect, useRef } from 'react';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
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

    const features = [
        {
            id: 1,
            icon: '💰',
            title: 'Best Price Guarantee',
            description: 'We ensure you get the most competitive rates.',
            color: '#4a6fa5',
            animation: 'bounceIn'
        },
        {
            id: 2,
            icon: '🛎️',
            title: '24/7 Customer Support',
            description: 'Our travel experts are always here to help you.',
            color: '#d4af37',
            animation: 'slideInUp'
        },
        {
            id: 3,
            icon: '🔒',
            title: 'Secure Payment Gateway',
            description: 'Multiple, safe payment options for your peace of mind.',
            color: '#2aa8a8',
            animation: 'zoomIn'
        },
        {
            id: 4,
            icon: '⚡',
            title: 'Instant Confirmation',
            description: 'Receive your booking confirmation instantly via email and SMS.',
            color: '#d47575',
            animation: 'fadeInRight'
        },
        {
            id: 5,
            icon: '🌐',
            title: 'Wide Network',
            description: 'Access to a vast inventory of flights, trains, buses, and rental cars.',
            color: '#8a6d3b',
            animation: 'fadeInLeft'
        },
        {
            id: 6,
            icon: '📢',
            title: 'Real-Time Alerts',
            description: 'Stay updated with instant notifications on delays, cancellations, and schedule changes.',
            color: '#4a6fa5',
            animation: 'fadeInUp'
        }

    ];

    return (
        <section className="why-choose-us-section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">Why Travel With Us?</h2>
                <p className="section-subtitle">Experience the difference with our premium travel services</p>

                <div className="features-grid">
                    {features.map((feature, index) => (
                        <div
                            key={feature.id}
                            className={`feature-card ${isVisible ? 'visible' : ''} ${feature.animation}`}
                            style={{
                                animationDelay: `${index * 0.2}s`,
                                '--accent-color': feature.color
                            }}
                        >
                            <div className="feature-content">
                                <div className="feature-icon-container">
                                    <div className="feature-icon-bg"></div>
                                    <div className="feature-icon">
                                        {feature.icon}
                                    </div>
                                </div>

                                <h3 className="feature-title">{feature.title}</h3>

                                <p className="feature-description">{feature.description}</p>

                                <div className="feature-hover-effect">
                                    <div className="hover-circle"></div>
                                    <div className="hover-circle"></div>
                                    <div className="hover-circle"></div>
                                </div>
                            </div>

                            <div className="feature-decoration">
                                <div className="decoration-dot"></div>
                                <div className="decoration-dot"></div>
                                <div className="decoration-dot"></div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className={`stats-container ${isVisible ? 'visible' : ''}`}>
                    <div className="stat-item">
                        <div className="stat-number" data-target="500000">950+</div>
                        <div className="stat-label">Happy Travelers</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number" data-target="10000">100+</div>
                        <div className="stat-label">Destinations</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number" data-target="24">24/7</div>
                        <div className="stat-label"> Support</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number" data-target="98">95% +</div>
                        <div className="stat-label"> Satisfaction</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;