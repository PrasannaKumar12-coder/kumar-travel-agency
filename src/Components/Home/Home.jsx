import { useState, useEffect, useRef } from 'react';
import './Home.css';

const Home = () => {
    const videoRef = useRef(null);
    const [isVideoLoaded, setIsVideoLoaded] = useState(false);

    useEffect(() => {
        // Try to play video programmatically to handle browser restrictions
        const tryPlayVideo = () => {
            if (videoRef.current) {
                videoRef.current.play().then(() => {
                    setIsVideoLoaded(true);
                }).catch(error => {
                    console.log("Video play failed, trying with user interaction:", error);
                    // Fallback to a placeholder image if video fails to load
                    setIsVideoLoaded(false);
                });
            }
        };

        tryPlayVideo();
    }, []);

    return (
        <section className="banner-section">
            <div className="video-container">
                <video 
                    ref={videoRef}
                    autoPlay 
                    muted 
                    loop 
                    playsInline 
                    className="background-video"
                    onLoadedData={() => setIsVideoLoaded(true)}
                    onError={() => setIsVideoLoaded(false)}
                >
                    <source src="assests/videos/backgroundImage.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                
                {/* Fallback image if video fails to load */}
                {!isVideoLoaded && (
                    <div 
                        className="video-fallback" 
                        style={{ 
                            backgroundImage: "url('/images/fallback-image.jpg')",
                            backgroundSize: 'cover',
                            backgroundPosition: 'center'
                        }}
                    />
                )}
                
                <div className="video-overlay"></div>
            </div>
            
            <div className="banner-content">
                <h1 className="banner-title">Luxury Travel Experiences</h1>
                <p className="banner-subtitle">Discover the world in comfort and style with our premium travel services</p>
                
                <div className="banner-cta">
                    <button className="cta-button primary">Explore Destinations</button>
                    <button className="cta-button secondary">Watch Showreel</button>
                </div>
                
                <div className="banner-features">
                    <div className="feature">
                        <span className="feature-icon">✈️</span>
                        <span className="feature-texts">500+ Destinations</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">⭐</span>
                        <span className="feature-texts">Luxury Accommodations</span>
                    </div>
                    <div className="feature">
                        <span className="feature-icon">👑</span>
                        <span className="feature-texts">VIP Treatment</span>
                    </div>
                </div>
            </div>
            
            <div className="scroll-indicator">
                <span>Scroll to explore</span>
                <div className="scroll-arrow"></div>
            </div>
        </section>
    );
};

export default Home;