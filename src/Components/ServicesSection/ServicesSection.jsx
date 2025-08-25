import { useState, useEffect } from 'react';
import './ServicesSection.css';

const ServicesSection = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 300);
        return () => clearTimeout(timer);
    }, []);

    const services = [
        {
            id: 1,
            icon: '✈️',
            title: 'Flight Tickets',
            description: 'Book domestic and international flights with best-price guarantee.',
            color: '#4a6fa5',
            animation: 'flyIn'
        },
        {
            id: 2,
            icon: '🚆',
            title: 'Train Tickets',
            description: 'Reserve your train seats effortlessly for a comfortable journey.',
            color: '#8a6d3b',
            animation: 'slideIn'
        },
        {
            id: 3,
            icon: '🚌',
            title: 'Bus Tickets',
            description: 'Find and book bus tickets for routes across the country.',
            color: '#d47575',
            animation: 'bounceIn'
        },
        {
            id: 4,
            icon: '🚗',
            title: 'Car Rentals',
            description: 'Rent a car for a day, a week, or longer. With or without a driver.',
            color: '#2aa8a8',
            animation: 'zoomIn'
        }
    ];

    return (
        <section className="services-section">
            <div className="container">
                <h2 className="section-title">One Platform, All Your Travel Needs</h2>
                <p className="section-subtitle">Experience seamless travel booking with our comprehensive services</p>
                
                <div className="services-grid">
                    {services.map((service, index) => (
                        <div 
                            key={service.id}
                            className={`service-card ${isVisible ? 'visible' : ''} ${service.animation}`}
                            style={{ 
                                animationDelay: `${index * 0.2}s`,
                                '--accent-color': service.color
                            }}
                        >
                            <div className="card-inner">
                                <div className="card-front">
                                    <div className="service-icon">
                                        {service.icon}
                                    </div>
                                    <h3 className="service-title">{service.title}</h3>
                                    <p className="service-description">{service.description}</p>
                                    <div className="hover-indicator">
                                        <span>Learn more</span>
                                        <div className="arrow">→</div>
                                    </div>
                                </div>
                                <div className="card-back">
                                    <div className="back-content">
                                        <h4>Why Choose Us?</h4>
                                        <ul>
                                            {service.title === 'Flight Tickets' && (
                                                <>
                                                    <li>Best price guarantee</li>
                                                    <li>Instant confirmation</li>
                                                    <li>24/7 support</li>
                                                </>
                                            )}
                                            {service.title === 'Train Tickets' && (
                                                <>
                                                    <li>Real-time availability</li>
                                                    <li>Easy cancellation</li>
                                                    <li>Seat selection</li>
                                                </>
                                            )}
                                            {service.title === 'Bus Tickets' && (
                                                <>
                                                    <li>Wide route coverage</li>
                                                    <li>Multiple operators</li>
                                                    <li>Secure payments</li>
                                                </>
                                            )}
                                            {service.title === 'Car Rentals' && (
                                                <>
                                                    <li>Flexible durations</li>
                                                    <li>Well-maintained cars</li>
                                                    <li>Professional drivers</li>
                                                </>
                                            )}
                                        </ul>
                                        <button className="service-cta">Explore</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesSection;