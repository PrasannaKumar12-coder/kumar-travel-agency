import { useState, useEffect } from 'react';
import './BookingSection.css';

const BookingSection = () => {
    const [activeService, setActiveService] = useState('flight');
    const [tripType, setTripType] = useState('one-way');
    const [passengers, setPassengers] = useState(1);
    const [isAnimated, setIsAnimated] = useState(false);
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        departureDate: '',
        returnDate: '',
        classType: 'economy'
    });

    useEffect(() => {
        // Animation trigger
        setIsAnimated(true);
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePassengerChange = (type) => {
        if (type === 'increment' && passengers < 9) {
            setPassengers(passengers + 1);
        } else if (type === 'decrement' && passengers > 1) {
            setPassengers(passengers - 1);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Booking search submitted:', { ...formData, passengers, tripType, service: activeService });
    };

    const serviceConfig = {
        flight: {
            icon: '✈️',
            title: 'Domestic & International Flights',
            description: 'Search and compare flights with real-time pricing and instant booking',
            bgGradient: 'linear-gradient(135deg, #4a6fa5 0%, #2a4a76 100%)',
            formBg: 'rgba(74, 111, 165, 0.1)',
            features: [
                { icon: '📅', text: 'Fare calendar & flexible dates' },
                { icon: '💺', text: 'Seat selection' },
                { icon: '📧', text: 'E-ticket delivery' },
                { icon: '🔔', text: 'Flight status & notifications' },
                { icon: '✈️', text: 'Multi-airline itineraries' }
            ]
        },
        train: {
            icon: '🚆',
            title: 'Indian Railways & Private Trains',
            description: 'Book trains with real-time PNR status and seat availability',
            bgGradient: 'linear-gradient(135deg, #8a6d3b 0%, #66512c 100%)',
            formBg: 'rgba(138, 109, 59, 0.1)',
            features: [
                { icon: '🔍', text: 'PNR status checking' },
                { icon: '⚡', text: 'Tatkal quota booking' },
                { icon: '🛌', text: 'Coach & berth selection' },
                { icon: '📍', text: 'Live running status' },
                { icon: '↩️', text: 'Cancellation & refund information' },
                { icon: '💳', text: 'Secure Online Payment' },

            ]
        },
        bus: {
            icon: '🚌',
            title: 'State & Private Bus Services',
            description: 'Comfortable bus travel with seat maps and operator ratings',
            bgGradient: 'linear-gradient(135deg, #d47575 0%, #b85c5c 100%)',
            formBg: 'rgba(212, 117, 117, 0.1)',
            features: [
                { icon: '💺', text: 'Real-time seat availability' },
                { icon: '🚏', text: 'Boarding point selection' },
                { icon: '🔄', text: 'Flexible cancellation policies' },
                { icon: '⭐', text: 'Operator ratings & reviews' },
                { icon: '❄️', text: 'Bus class filters (AC/Non-AC/Volvo)' }
            ]
        },
        car: {
            icon: '🚗',
            title: 'Car Rental Services',
            description: 'Self-drive and chauffeur-driven cars for all your travel needs',
            bgGradient: 'linear-gradient(135deg, #2aa8a8 0%, #208787 100%)',
            formBg: 'rgba(42, 168, 168, 0.1)',
            features: [
                { icon: '⏱️', text: 'Hourly & daily pricing' },
                { icon: '🛡️', text: 'Insurance coverage' },
                { icon: '🚙', text: 'Multiple vehicle categories' },
                { icon: '👨‍💼', text: 'Verified driver details' },
                { icon: '📍', text: 'Flexible pickup & drop options' }
            ]
        }
    };

    const currentService = serviceConfig[activeService];

    return (
        <section className={`booking-section ${isAnimated ? 'animated' : ''}`}>
            <div className="container">
                <h2 className="section-title">Start Your Journey</h2>
                <p className="section-subtitle">Book your travel with ease and confidence</p>
                
                {/* Service Selector Tabs */}
                <div className="service-tabs">
                    {Object.entries(serviceConfig).map(([key, service]) => (
                        <button 
                            key={key}
                            className={`tab ${activeService === key ? 'active' : ''}`}
                            onClick={() => setActiveService(key)}
                            style={{ 
                                background: activeService === key ? service.bgGradient : 'white'
                            }}
                        >
                            <span className="tab-icon">{service.icon}</span>
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                        </button>
                    ))}
                </div>

                {/* Booking Widget */}
                <div 
                    className="booking-widget" 
                    style={{ background: currentService.formBg }}
                >
                    <div className="form-header">
                        <h3>Book Your {activeService.charAt(0).toUpperCase() + activeService.slice(1)}</h3>
                        <div className="form-decoration">
                            <span className="decoration-icon">{currentService.icon}</span>
                        </div>
                    </div>
                    
                    <form onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="from">
                                    <span className="label-icon">📍</span>
                                    From
                                </label>
                                <input
                                    type="text"
                                    id="from"
                                    name="from"
                                    placeholder={activeService === 'flight' ? 'City or airport' : activeService === 'train' ? 'City or station' : 'City or location'}
                                    value={formData.from}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="to">
                                    <span className="label-icon">🏁</span>
                                    To
                                </label>
                                <input
                                    type="text"
                                    id="to"
                                    name="to"
                                    placeholder={activeService === 'flight' ? 'City or airport' : activeService === 'train' ? 'City or station' : 'City or location'}
                                    value={formData.to}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>
                                    <span className="label-icon">🔄</span>
                                    Trip Type
                                </label>
                                <div className="trip-type-selector">
                                    <button 
                                        type="button"
                                        className={`trip-option ${tripType === 'one-way' ? 'active' : ''}`}
                                        onClick={() => setTripType('one-way')}
                                    >
                                        One Way
                                    </button>
                                    <button 
                                        type="button"
                                        className={`trip-option ${tripType === 'roundtrip' ? 'active' : ''}`}
                                        onClick={() => setTripType('roundtrip')}
                                    >
                                        Round Trip
                                    </button>
                                    <button 
                                        type="button"
                                        className={`trip-option ${tripType === 'multicity' ? 'active' : ''}`}
                                        onClick={() => setTripType('multicity')}
                                    >
                                        Multi City
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="departureDate">
                                    <span className="label-icon">📅</span>
                                    Departure
                                </label>
                                <input
                                    type="date"
                                    id="departureDate"
                                    name="departureDate"
                                    value={formData.departureDate}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            
                            {tripType === 'roundtrip' && (
                                <div className="form-group">
                                    <label htmlFor="returnDate">
                                        <span className="label-icon">📅</span>
                                        Return
                                    </label>
                                    <input
                                        type="date"
                                        id="returnDate"
                                        name="returnDate"
                                        value={formData.returnDate}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            )}
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="passengers">
                                    <span className="label-icon">👥</span>
                                    Passengers
                                </label>
                                <div className="passenger-selector">
                                    <button 
                                        type="button" 
                                        className="passenger-btn"
                                        onClick={() => handlePassengerChange('decrement')}
                                    >
                                        -
                                    </button>
                                    <span className="passenger-count">{passengers}</span>
                                    <button 
                                        type="button" 
                                        className="passenger-btn"
                                        onClick={() => handlePassengerChange('increment')}
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="classType">
                                    <span className="label-icon">⭐</span>
                                    {activeService === 'flight' ? 'Class' : activeService === 'car' ? 'Vehicle Type' : 'Service Type'}
                                </label>
                                <select 
                                    id="classType"
                                    name="classType"
                                    value={formData.classType}
                                    onChange={handleInputChange}
                                >
                                    {activeService === 'flight' && (
                                        <>
                                            <option value="economy">Economy</option>
                                            <option value="premium">Premium Economy</option>
                                            <option value="business">Business</option>
                                            <option value="first">First Class</option>
                                        </>
                                    )}
                                    {activeService === 'train' && (
                                        <>
                                            <option value="sleeper">Sleeper</option>
                                            <option value="3ac">3AC</option>
                                            <option value="2ac">2AC</option>
                                            <option value="1ac">1AC</option>
                                        </>
                                    )}
                                    {activeService === 'bus' && (
                                        <>
                                            <option value="ordinary">Ordinary</option>
                                            <option value="sleeper">Sleeper</option>
                                            <option value="ac">AC</option>
                                            <option value="volvo">Volvo</option>
                                        </>
                                    )}
                                    {activeService === 'car' && (
                                        <>
                                            <option value="hatchback">Hatchback</option>
                                            <option value="sedan">Sedan</option>
                                            <option value="suv">SUV</option>
                                            <option value="luxury">Luxury</option>
                                        </>
                                    )}
                                </select>
                            </div>
                        </div>

                        <button 
                            type="submit" 
                            className="cta-button find-options-btn"
                            style={{ background: currentService.bgGradient }}
                        >
                            Book {activeService.charAt(0).toUpperCase() + activeService.slice(1)} 
                        </button>
                    </form>
                </div>

                {/* Services Overview */}
                <div 
                    className="services-overview"
                    style={{ borderLeft: `4px solid ${currentService.bgGradient.split(' ')[4]}` }}
                >
                    <div className="service-content">
                        <h3>{currentService.title}</h3>
                        <p className="service-description">{currentService.description}</p>
                        <div className="service-features">
                            {currentService.features.map((feature, index) => (
                                <div key={index} className="feature">
                                    <span className="feature-icon">{feature.icon}</span>
                                    <span>{feature.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BookingSection;