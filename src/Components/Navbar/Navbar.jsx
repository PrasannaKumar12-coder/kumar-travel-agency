import { useState, useEffect, useRef } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isFlightsOpen, setIsFlightsOpen] = useState(false);
    const [isTrainsOpen, setIsTrainsOpen] = useState(false);
    const [isBusesOpen, setIsBusesOpen] = useState(false);
    const [isCarRentalsOpen, setIsCarRentalsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 968);
    const [mobileFlightsOpen, setMobileFlightsOpen] = useState(false);
    const [mobileTrainsOpen, setMobileTrainsOpen] = useState(false);
    const [mobileBusesOpen, setMobileBusesOpen] = useState(false);
    const [mobileCarRentalsOpen, setMobileCarRentalsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isHomePage, setIsHomePage] = useState(true); // You'll need to set this based on your routing

    // --- close-delay timers to prevent flicker when moving to panel ---
    const flightsCloseTimer = useRef(null);
    const trainsCloseTimer = useRef(null);
    const busesCloseTimer = useRef(null);
    const carCloseTimer = useRef(null);

    const clearTimer = (ref) => {
        if (ref.current) {
            clearTimeout(ref.current);
            ref.current = null;
        }
    };
    const scheduleClose = (ref, setter, delay = 140) => {
        clearTimer(ref);
        ref.current = setTimeout(() => setter(false), delay);
    };

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 968);
            if (window.innerWidth > 968) {
                setMobileFlightsOpen(false);
                setMobileTrainsOpen(false);
                setMobileBusesOpen(false);
                setMobileCarRentalsOpen(false);
            }
        };

        const handleScroll = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            setIsScrolled(scrollTop > 50);
        };

        // Check if we're on the home page (you might need to adjust this based on your routing)
        const pathname = window.location.pathname;
        setIsHomePage(pathname === '/' || pathname === '/home');

        window.addEventListener('resize', handleResize);
        window.addEventListener('scroll', handleScroll);
        
        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    // Determine navbar class based on scroll position and page
    const getNavbarClass = () => {
        if (isHomePage && !isScrolled) {
            return 'navbar transparent';
        } else {
            return `navbar ${isScrolled ? 'scrolled' : ''}`;
        }
    };

    // Determine panel class based on scroll position and page
    const getPanelClass = (panelType) => {
        if (isHomePage && !isScrolled) {
            return `${panelType}-panel transparent-panel`;
        } else {
            return `${panelType}-panel`;
        }
    };

    return (
        <>
            <nav className={getNavbarClass()}>
                <div className="nav-container">
                    <div className="nav-logo">
                        <div>
                            <span className="logo-icon">✈</span>
                            <span className="logo-text">Kumar Travel Agency</span>
                        </div>
                        <span className="logo-tagline">Luxury · Exclusive · Personalized</span>
                    </div>

                    <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
                        <div className="nav-item">
                            <a href="#home" className="nav-link">Home</a>
                        </div>

                        {/* Flights */}
                        <div 
                            className={`nav-item flights-item ${isFlightsOpen ? 'active' : ''}`} 
                            onMouseEnter={() => {
                                if (!isMobile) {
                                    clearTimer(flightsCloseTimer);
                                    setIsFlightsOpen(true);
                                    setIsTrainsOpen(false);
                                    setIsBusesOpen(false);
                                    setIsCarRentalsOpen(false);
                                }
                            }}
                            onMouseLeave={() => { if (!isMobile) scheduleClose(flightsCloseTimer, setIsFlightsOpen); }}
                            onClick={() => isMobile && setMobileFlightsOpen(!mobileFlightsOpen)}
                        >
                            <a href="#flights" className="nav-link">
                                Flights
                                <span className={`dropdown-arrow ${mobileFlightsOpen ? 'open' : ''}`}>▼</span>
                            </a>
                            {isMobile && mobileFlightsOpen && (
                                <div className={`mobile-flights-panel ${isHomePage && !isScrolled ? 'transparent-panel' : ''}`}>
                                    <div className="panel-column">
                                        <h3>Economy</h3>
                                        <p>Affordable Comfort for Every Traveler</p>
                                        <p className="panel-detail">Book budget-friendly flights without compromising on comfort. Perfect for solo travelers, families, and short trips.</p>
                                        <button className="panel-btn">Explore Economy</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Luxury</h3>
                                        <p>Fly in Style and Elegance</p>
                                        <p className="panel-detail">Experience premium services, extra legroom, gourmet meals, and exclusive lounges. Travel the way you deserve.</p>
                                        <button className="panel-btn">Explore Luxury</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Domestic</h3>
                                        <p>Explore India, One City at a Time</p>
                                        <p className="panel-detail">Seamless booking for all major cities across India. Quick, convenient, and reliable flights.</p>
                                        <button className="panel-btn">Explore Domestic</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>International</h3>
                                        <p>Discover the World Beyond Borders</p>
                                        <p className="panel-detail">Hassle-free bookings for top international destinations. Enjoy competitive fares, flexible schedules, and top airlines.</p>
                                        <button className="panel-btn">Explore International</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Trains */}
                        <div 
                            className={`nav-item trains-item ${isTrainsOpen ? 'active' : ''}`} 
                            onMouseEnter={() => {
                                if (!isMobile) {
                                    clearTimer(trainsCloseTimer);
                                    setIsTrainsOpen(true);
                                    setIsFlightsOpen(false);
                                    setIsBusesOpen(false);
                                    setIsCarRentalsOpen(false);
                                }
                            }}
                            onMouseLeave={() => { if (!isMobile) scheduleClose(trainsCloseTimer, setIsTrainsOpen); }}
                            onClick={() => isMobile && setMobileTrainsOpen(!mobileTrainsOpen)}
                        >
                            <a href="#trains" className="nav-link">
                                Trains
                                <span className={`dropdown-arrow ${mobileTrainsOpen ? 'open' : ''}`}>▼</span>
                            </a>
                            {isMobile && mobileTrainsOpen && (
                                <div className={`mobile-trains-panel ${isHomePage && !isScrolled ? 'transparent-panel' : ''}`}>
                                    <div className="panel-column">
                                        <h3>Search & Compare Trains</h3>
                                        <p>Find the Perfect Train for Your Journey</p>
                                        <p className="panel-detail">Compare schedules, prices, and amenities across all major routes. Find the best train options with real-time availability.</p>
                                        <button className="panel-btn">Search Trains</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>PNR Status</h3>
                                        <p>Check Your Booking Status Instantly</p>
                                        <p className="panel-detail">Track your PNR status in real-time. Get updates on seat confirmation, coach position, and journey details.</p>
                                        <button className="panel-btn">Check Status</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Coach & Seat Selection</h3>
                                        <p>Choose Your Preferred Seat</p>
                                        <p className="panel-detail">Select your preferred coach class and exact seat. View seat maps and choose the most comfortable option for your journey.</p>
                                        <button className="panel-btn">Select Seat</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Cancellation & Refund Info</h3>
                                        <p>Flexible Cancellation Policies</p>
                                        <p className="panel-detail">Understand cancellation charges, refund policies, and timeframes. Cancel easily with our streamlined process.</p>
                                        <button className="panel-btn">View Policies</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Buses */}
                        <div 
                            className={`nav-item buses-item ${isBusesOpen ? 'active' : ''}`} 
                            onMouseEnter={() => {
                                if (!isMobile) {
                                    clearTimer(busesCloseTimer);
                                    setIsBusesOpen(true);
                                    setIsFlightsOpen(false);
                                    setIsTrainsOpen(false);
                                    setIsCarRentalsOpen(false);
                                }
                            }}
                            onMouseLeave={() => { if (!isMobile) scheduleClose(busesCloseTimer, setIsBusesOpen); }}
                            onClick={() => isMobile && setMobileBusesOpen(!mobileBusesOpen)}
                        >
                            <a href="#buses" className="nav-link">
                                Buses
                                <span className={`dropdown-arrow ${mobileBusesOpen ? 'open' : ''}`}>▼</span>
                            </a>
                            {isMobile && mobileBusesOpen && (
                                <div className={`mobile-buses-panel ${isHomePage && !isScrolled ? 'transparent-panel' : ''}`}>
                                    <div className="panel-column">
                                        <h3>Seat Selection</h3>
                                        <p>Choose Your Preferred Seat</p>
                                        <p className="panel-detail">Select your favorite seat with our interactive seat map. Window, aisle, or front row - the choice is yours.</p>
                                        <button className="panel-btn">Select Seat</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Multiple Bus Types</h3>
                                        <p>Travel in Comfort and Style</p>
                                        <p className="panel-detail">Choose from luxury AC, sleeper, semi-sleeper, and economy buses. Find the perfect ride for your journey.</p>
                                        <button className="panel-btn">View Bus Types</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Cancellation & Refund</h3>
                                        <p>Flexible Cancellation Policies</p>
                                        <p className="panel-detail">Cancel your booking easily with transparent refund policies. Partial refunds available based on cancellation time.</p>
                                        <button className="panel-btn">View Policies</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Special Offers & Discounts</h3>
                                        <p>Save on Your Bus Travel</p>
                                        <p className="panel-detail">Enjoy exclusive discounts, promo codes, and special offers on bus bookings. Save more on your next journey.</p>
                                        <button className="panel-btn">View Offers</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Car Rentals */}
                        <div 
                            className={`nav-item car-rentals-item ${isCarRentalsOpen ? 'active' : ''}`} 
                            onMouseEnter={() => {
                                if (!isMobile) {
                                    clearTimer(carCloseTimer);
                                    setIsCarRentalsOpen(true);
                                    setIsFlightsOpen(false);
                                    setIsTrainsOpen(false);
                                    setIsBusesOpen(false);
                                }
                            }}
                            onMouseLeave={() => { if (!isMobile) scheduleClose(carCloseTimer, setIsCarRentalsOpen); }}
                            onClick={() => isMobile && setMobileCarRentalsOpen(!mobileCarRentalsOpen)}
                        >
                            <a href="#car-rentals" className="nav-link">
                                Car Rentals
                                <span className={`dropdown-arrow ${mobileCarRentalsOpen ? 'open' : ''}`}>▼</span>
                            </a>
                            {isMobile && mobileCarRentalsOpen && (
                                <div className={`mobile-car-rentals-panel ${isHomePage && !isScrolled ? 'transparent-panel' : ''}`}>
                                    <div className="panel-column">
                                        <h3>Pickup & Drop Options</h3>
                                        <p>Convenient Locations Across Cities</p>
                                        <p className="panel-detail">Choose from airport, hotel, or city center pickup and drop locations. We offer flexible options to suit your travel plans.</p>
                                        <button className="panel-btn">View Options</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Vehicle Categories</h3>
                                        <p>Wide Range of Vehicles</p>
                                        <p className="panel-detail">Select from economy, luxury, SUV, or premium vehicle categories. Find the perfect car for your needs and budget.</p>
                                        <button className="panel-btn">Browse Vehicles</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Self-Drive & Chauffeur Options</h3>
                                        <p>Choose Your Driving Preference</p>
                                        <p className="panel-detail">Drive yourself or enjoy the comfort of a professional chauffeur. We offer both options for your convenience.</p>
                                        <button className="panel-btn">Explore Options</button>
                                    </div>
                                    
                                    <div className="panel-column">
                                        <h3>Flexible Rental Duration</h3>
                                        <p>Rent by Hour, Day, or Week</p>
                                        <p className="panel-detail">Customize your rental period with flexible duration options. Short trips or extended journeys, we have you covered.</p>
                                        <button className="panel-btn">View Plans</button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="nav-item">
                            <a href="#my-bookings" className="nav-link">My Bookings</a>
                        </div>
                        <div className="nav-item">
                            <a href="#contact" className="nav-link">Contact Us</a>
                        </div>
                    </div>

                    <div className="nav-actions">
                        <button className="btn-support">Help/Support</button>
                        <button className="btn-login">Login / Sign Up</button>
                    </div>

                    <div
                        className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </div>
                </div>
            </nav>
            
            {/* Flight Details Panel for Desktop */}
            {isFlightsOpen && !isMobile && (
                <div 
                    className={getPanelClass('flights')}
                    onMouseEnter={() => { clearTimer(flightsCloseTimer); setIsFlightsOpen(true); }}
                    onMouseLeave={() => { scheduleClose(flightsCloseTimer, setIsFlightsOpen); }}
                >
                    <div className="panel-content">
                        <div className="panel-column">
                            <h3>Economy</h3>
                            <p>Affordable Comfort for Every Traveler</p>
                            <p className="panel-detail">Book budget-friendly flights without compromising on comfort. Perfect for solo travelers, families, and short trips.</p>
                            <button className="panel-btn">Explore Economy</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Luxury</h3>
                            <p>Fly in Style and Elegance</p>
                            <p className="panel-detail">Experience premium services, extra legroom, gourmet meals, and exclusive lounges. Travel the way you deserve.</p>
                            <button className="panel-btn">Explore Luxury</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Domestic</h3>
                            <p>Explore India, One City at a Time</p>
                            <p className="panel-detail">Seamless booking for all major cities across India. Quick, convenient, and reliable flights.</p>
                            <button className="panel-btn">Explore Domestic</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>International</h3>
                            <p>Discover the World Beyond Borders</p>
                            <p className="panel-detail">Hassle-free bookings for top international destinations. Enjoy competitive fares, flexible schedules, and top airlines.</p>
                            <button className="panel-btn">Explore International</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Train Details Panel for Desktop */}
            {isTrainsOpen && !isMobile && (
                <div 
                    className={getPanelClass('trains')}
                    onMouseEnter={() => { clearTimer(trainsCloseTimer); setIsTrainsOpen(true); }}
                    onMouseLeave={() => { scheduleClose(trainsCloseTimer, setIsTrainsOpen); }}
                >
                    <div className="panel-content">
                        <div className="panel-column">
                            <h3>Search & Compare Trains</h3>
                            <p>Find the Perfect Train for Your Journey</p>
                            <p className="panel-detail">Compare schedules, prices, and amenities across all major routes. Find the best train options with real-time availability.</p>
                            <button className="panel-btn">Search Trains</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>PNR Status</h3>
                            <p>Check Your Booking Status Instantly</p>
                            <p className="panel-detail">Track your PNR status in real-time. Get updates on seat confirmation, coach position, and journey details.</p>
                            <button className="panel-btn">Check Status</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Coach & Seat Selection</h3>
                            <p>Choose Your Preferred Seat</p>
                            <p className="panel-detail">Select your preferred coach class and exact seat. View seat maps and choose the most comfortable option for your journey.</p>
                            <button className="panel-btn">Select Seat</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Cancellation & Refund Info</h3>
                            <p>Flexible Cancellation Policies</p>
                            <p className="panel-detail">Understand cancellation charges, refund policies, and timeframes. Cancel easily with our streamlined process.</p>
                            <button className="panel-btn">View Policies</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Bus Details Panel for Desktop */}
            {isBusesOpen && !isMobile && (
                <div 
                    className={getPanelClass('buses')}
                    onMouseEnter={() => { clearTimer(busesCloseTimer); setIsBusesOpen(true); }}
                    onMouseLeave={() => { scheduleClose(busesCloseTimer, setIsBusesOpen); }}
                >
                    <div className="panel-content">
                        <div className="panel-column">
                            <h3>Seat Selection</h3>
                            <p>Choose Your Preferred Seat</p>
                            <p className="panel-detail">Select your favorite seat with our interactive seat map. Window, aisle, or front row - the choice is yours.</p>
                            <button className="panel-btn">Select Seat</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Multiple Bus Types</h3>
                            <p>Travel in Comfort and Style</p>
                            <p className="panel-detail">Choose from luxury AC, sleeper, semi-sleeper, and economy buses. Find the perfect ride for your journey.</p>
                            <button className="panel-btn">View Bus Types</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Cancellation & Refund</h3>
                            <p>Flexible Cancellation Policies</p>
                            <p className="panel-detail">Cancel your booking easily with transparent refund policies. Partial refunds available based on cancellation time.</p>
                            <button className="panel-btn">View Policies</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Special Offers & Discounts</h3>
                            <p>Save on Your Bus Travel</p>
                            <p className="panel-detail">Enjoy exclusive discounts, promo codes, and special offers on bus bookings. Save more on your next journey.</p>
                            <button className="panel-btn">View Offers</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Car Rentals Details Panel for Desktop */}
            {isCarRentalsOpen && !isMobile && (
                <div 
                    className={getPanelClass('car-rentals')}
                    onMouseEnter={() => { clearTimer(carCloseTimer); setIsCarRentalsOpen(true); }}
                    onMouseLeave={() => { scheduleClose(carCloseTimer, setIsCarRentalsOpen); }}
                >
                    <div className="panel-content">
                        <div className="panel-column">
                            <h3>Pickup & Drop Options</h3>
                            <p>Convenient Locations Across Cities</p>
                            <p className="panel-detail">Choose from airport, hotel, or city center pickup and drop locations. We offer flexible options to suit your travel plans.</p>
                            <button className="panel-btn">View Options</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Vehicle Categories</h3>
                            <p>Wide Range of Vehicles</p>
                            <p className="panel-detail">Select from economy, luxury, SUV, or premium vehicle categories. Find the perfect car for your needs and budget.</p>
                            <button className="panel-btn">Browse Vehicles</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Self-Drive & Chauffeur Options</h3>
                            <p>Choose Your Driving Preference</p>
                            <p className="panel-detail">Drive yourself or enjoy the comfort of a professional chauffeur. We offer both options for your convenience.</p>
                            <button className="panel-btn">Explore Options</button>
                        </div>
                        
                        <div className="panel-column">
                            <h3>Flexible Rental Duration</h3>
                            <p>Rent by Hour, Day, or Week</p>
                            <p className="panel-detail">Customize your rental period with flexible duration options. Short trips or extended journeys, we have you covered.</p>
                            <button className="panel-btn">View Plans</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
