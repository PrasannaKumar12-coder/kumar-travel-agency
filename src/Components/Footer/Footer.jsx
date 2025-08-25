import { useState, useEffect, useRef } from 'react';
import './Footer.css';

const Footer = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [email, setEmail] = useState('');
    const footerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (footerRef.current) {
            observer.observe(footerRef.current);
        }

        return () => {
            if (footerRef.current) {
                observer.unobserve(footerRef.current);
            }
        };
    }, []);

    const handleSubscribe = (e) => {
        e.preventDefault();
        console.log('Subscribed with email:', email);
        setEmail('');
        // Add your subscription logic here
    };

    const quickLinks = [
        { title: 'Flights', url: '#flights' },
        { title: 'Trains', url: '#trains' },
        { title: 'Buses', url: '#buses' },
        { title: 'Car Rentals', url: '#car-rentals' },
        { title: 'My Bookings', url: '#bookings' }
    ];

    const additionalLinks = [
        { title: 'About Us', url: '#about' },
        { title: 'Terms & Conditions', url: '#terms' },
        { title: 'Privacy Policy', url: '#privacy' },
        { title: 'FAQ', url: '#faq' },
        { title: 'Contact Us', url: '#contact' }
    ];

    const socialLinks = [
        { platform: 'Facebook', icon: '📘', url: 'https://facebook.com' },
        { platform: 'Instagram', icon: '📸', url: 'https://instagram.com' },
        { platform: 'WhatsApp', icon: '💬', url: 'https://wa.me' },
        { platform: 'Twitter', icon: '🐦', url: 'https://twitter.com' }
    ];

    const paymentPartners = [
        { name: 'Visa', icon: '💳' },
        { name: 'Mastercard', icon: '💳' },
        { name: 'PayPal', icon: '📊' },
        { name: 'Google Pay', icon: '📱' },
        { name: 'Apple Pay', icon: '🍎' }
    ];

    return (
        <footer className="footer" ref={footerRef}>
            <div className="footer-container">
                {/* Main Footer Content */}
                <div className={`footer-content ${isVisible ? 'visible' : ''}`}>
                    {/* Company Info */}
                    <div className="footer-section company-info">
                        <div className="footer-logo">
                            <span className="logo-icon">✈️</span>
                            <span className="logo-text">Kumar Travel Agency</span>
                        </div>
                        <p className="company-description">
                            Your trusted partner for seamless travel experiences. We provide premium booking services 
                            for flights, trains, buses, and car rentals with a commitment to excellence and customer satisfaction.
                        </p>
                        <div className="contact-info">
                            <div className="contact-item">
                                <span className="contact-icon">📍</span>
                                <span>123 Travel Street, Mumbai, India 400001</span>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">📞</span>
                                <a href="tel:+912012345678">+91 20 1234 5678</a>
                            </div>
                            <div className="contact-item">
                                <span className="contact-icon">✉️</span>
                                <a href="mailto:info@kumartravel.com">info@kumartravel.com</a>
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-section quick-links">
                        <h3 className="footer-heading">Quick Links</h3>
                        <ul className="footer-links">
                            {quickLinks.map((link, index) => (
                                <li key={index} className="footer-link-item">
                                    <a 
                                        href={link.url} 
                                        className="footer-link"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Additional Links */}
                    <div className="footer-section additional-links">
                        <h3 className="footer-heading">Company</h3>
                        <ul className="footer-links">
                            {additionalLinks.map((link, index) => (
                                <li key={index} className="footer-link-item">
                                    <a 
                                        href={link.url} 
                                        className="footer-link"
                                        style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                                    >
                                        {link.title}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="footer-section newsletter">
                        <h3 className="footer-heading">Get the Best Travel Deals</h3>
                        <p className="newsletter-description">
                            Subscribe to our newsletter for exclusive offers and travel updates
                        </p>
                        <form onSubmit={handleSubscribe} className="newsletter-form">
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="email-input"
                                />
                                <button type="submit" className="subscribe-btn">
                                    Subscribe
                                    <span className="btn-arrow">→</span>
                                </button>
                            </div>
                        </form>
                        <div className="social-links">
                            <h4 className="social-heading">Follow Us</h4>
                            <div className="social-icons">
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.url}
                                        className="social-icon"
                                        aria-label={social.platform}
                                        style={{ animationDelay: `${index * 0.1 + 0.6}s` }}
                                    >
                                        <span className="social-emoji">{social.icon}</span>
                                        <span className="social-tooltip">{social.platform}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Trust Seals & Payment Partners */}
                <div className={`trust-section ${isVisible ? 'visible' : ''}`}>
                    <div className="trust-content">
                        <div className="payment-partners">
                            <span className="partners-label">Secure Payment Partners:</span>
                            <div className="partner-icons">
                                {paymentPartners.map((partner, index) => (
                                    <div 
                                        key={index} 
                                        className="partner-icon"
                                        style={{ animationDelay: `${index * 0.1}s` }}
                                    >
                                        <span className="partner-emoji">{partner.icon}</span>
                                        <span className="partner-name">{partner.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="security-badge">
                            <span className="security-icon">🔒</span>
                            <span>256-bit SSL Encryption</span>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className={`copyright-section ${isVisible ? 'visible' : ''}`}>
                    <div className="copyright-content">
                        <p>&copy; {new Date().getFullYear()} Kumar Travel Agency. All rights reserved.</p>
                        <div className="legal-links">
                            <a href="#terms">Terms of Service</a>
                            <a href="#privacy">Privacy Policy</a>
                            <a href="#cookies">Cookie Policy</a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;