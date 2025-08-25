import { useState, useEffect, useRef } from 'react';
import './InsuranceSection.css';

const InsuranceSection = () => {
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
            icon: '🛡️',
            title: 'One-Click Insurance',
            description: 'Affordable, partner-backed travel insurance available at checkout for flight bookings.',
            benefits: ['Comprehensive coverage', 'Instant activation', 'Partner-backed security', 'Affordable premiums'],
            color: '#4a6fa5',
            animation: 'slideInUp'
        },
        {
            id: 2,
            icon: '🔄',
            title: 'KTA\'s Cancellation Protect',
            description: 'Small top-up fee for buses and trains that allows cancellation and higher voucher value or easier rescheduling.',
            benefits: ['Higher voucher value', 'Easy rescheduling', 'Small fee', 'Flexible changes'],
            color: '#d4af37',
            animation: 'zoomIn'
        },
        {
            id: 3,
            icon: '📞',
            title: '24/7 Emergency Helpline',
            description: 'Immediate assistance for medical, legal, or lost document emergencies while traveling.',
            benefits: ['Medical assistance', 'Legal support', 'Document recovery', '24/7 availability'],
            helpline: '+1-800-KTA-HELP',
            color: '#d47575',
            animation: 'slideInUp'
        }
    ];

    return (
        <section className="insurance-section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">Travel with 100% Peace of Mind</h2>
                <p className="section-subtitle">KTA Assist - Comprehensive protection for worry-free journeys</p>
                
                <div className="protection-grid">
                    {features.map((feature, index) => (
                        <div 
                            key={feature.id}
                            className={`protection-card ${isVisible ? 'visible' : ''} ${feature.animation}`}
                            style={{ 
                                animationDelay: `${index * 0.2}s`,
                                '--accent-color': feature.color
                            }}
                        >
                            <div className="protection-content">
                                <div className="protection-icon-container">
                                    <div className="protection-icon-bg"></div>
                                    <div className="protection-icon">
                                        {feature.icon}
                                    </div>
                                    <div className="protection-badge">KTA</div>
                                </div>
                                
                                <h3 className="protection-title">{feature.title}</h3>
                                
                                <p className="protection-description">{feature.description}</p>
                                
                                <div className="protection-benefits">
                                    {feature.benefits.map((benefit, i) => (
                                        <div key={i} className="benefit-item">
                                            <span className="benefit-check">✓</span>
                                            <span>{benefit}</span>
                                        </div>
                                    ))}
                                </div>
                                
                                {feature.helpline && (
                                    <div className="helpline-container">
                                        <div className="helpline-label">Emergency Helpline</div>
                                        <a href={`tel:${feature.helpline.replace(/-/g, '')}`} className="helpline-number">
                                            {feature.helpline}
                                        </a>
                                        <div className="helpline-note">Available 24/7 worldwide</div>
                                    </div>
                                )}
                                
                                <button className="protection-cta">
                                    Learn More
                                    <span className="cta-arrow">→</span>
                                </button>
                            </div>
                            
                            <div className="protection-glow"></div>
                        </div>
                    ))}
                </div>

                <div className={`trust-badge ${isVisible ? 'visible' : ''}`}>
                    <div className="trust-icon">🔒</div>
                    <div className="trust-content">
                        <h3>Backed by Global Insurance Partners</h3>
                        <p>All KTA Assist programs are underwritten by internationally recognized insurance providers</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default InsuranceSection;