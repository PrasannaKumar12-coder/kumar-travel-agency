import { useState, useEffect, useRef } from 'react';
import './CarRentalSection.css';

const CarRentalSection = () => {
    const [isVisible, setIsVisible] = useState(false);
    const [carType, setCarType] = useState('all');
    const [needDriver, setNeedDriver] = useState(false);
    const [searchData, setSearchData] = useState({
        pickupLocation: '',
        dropoffLocation: '',
        pickupDate: '',
        returnDate: '',
        pickupTime: '10:00',
        returnTime: '10:00'
    });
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

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setSearchData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSearch = (e) => {
        e.preventDefault();
        console.log('Searching cars:', { ...searchData, carType, needDriver });
    };

    const carTypes = [
        { id: 'all', label: 'All Cars', icon: '🚗' },
        { id: 'economy', label: 'Economy', icon: '🚙' },
        { id: 'sedan', label: 'Sedan', icon: '🚘' },
        { id: 'suv', label: 'SUV', icon: '🚙' },
        { id: 'luxury', label: 'Luxury', icon: '🏎️' },
        { id: 'van', label: 'Vans', icon: '🚐' }
    ];

    const cars = [
        {
            id: 1,
            name: 'Toyota Corolla',
            type: 'sedan',
            image: '/api/placeholder/300/200',
            transmission: 'Automatic',
            ac: true,
            seats: 5,
            price: 45,
            rating: 4.8,
            features: ['AC', 'Bluetooth', 'GPS']
        },
        {
            id: 2,
            name: 'Honda Civic',
            type: 'economy',
            image: '/api/placeholder/300/200',
            transmission: 'Manual',
            ac: true,
            seats: 5,
            price: 35,
            rating: 4.5,
            features: ['AC', 'Fuel Efficient']
        },
        {
            id: 3,
            name: 'BMW 5 Series',
            type: 'luxury',
            image: '/api/placeholder/300/200',
            transmission: 'Automatic',
            ac: true,
            seats: 5,
            price: 120,
            rating: 4.9,
            features: ['Premium Sound', 'Leather Seats', 'Sunroof']
        },
        {
            id: 4,
            name: 'Toyota RAV4',
            type: 'suv',
            image: '/api/placeholder/300/200',
            transmission: 'Automatic',
            ac: true,
            seats: 7,
            price: 65,
            rating: 4.7,
            features: ['4WD', 'Spacious', 'Roof Rack']
        },
        {
            id: 5,
            name: 'Mercedes Sprinter',
            type: 'van',
            image: '/api/placeholder/300/200',
            transmission: 'Automatic',
            ac: true,
            seats: 12,
            price: 95,
            rating: 4.6,
            features: ['Large Capacity', 'Comfortable', 'Business Ready']
        },
        {
            id: 6,
            name: 'Audi A6',
            type: 'luxury',
            image: '/api/placeholder/300/200',
            transmission: 'Automatic',
            ac: true,
            seats: 5,
            price: 110,
            rating: 4.9,
            features: ['Premium Package', 'Driver Assist', 'Heated Seats']
        }
    ];

    const filteredCars = carType === 'all' 
        ? cars 
        : cars.filter(car => car.type === carType);

    return (
        <section className="car-rental-section" ref={sectionRef}>
            <div className="container">
                <h2 className="section-title">Explore on Your Terms with Our Car Rentals</h2>
                <p className="section-subtitle">Find the perfect vehicle for your journey with our extensive fleet</p>
                
                {/* Search and Filter Section */}
                <div className={`search-container ${isVisible ? 'visible' : ''}`}>
                    <form onSubmit={handleSearch} className="car-search-form">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="pickupLocation">
                                    <span className="label-icon">📍</span>
                                    Pick-up Location
                                </label>
                                <input
                                    type="text"
                                    id="pickupLocation"
                                    name="pickupLocation"
                                    placeholder="Enter city or airport"
                                    value={searchData.pickupLocation}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="dropoffLocation">
                                    <span className="label-icon">🏁</span>
                                    Drop-off Location
                                </label>
                                <input
                                    type="text"
                                    id="dropoffLocation"
                                    name="dropoffLocation"
                                    placeholder="Same as pick-up"
                                    value={searchData.dropoffLocation}
                                    onChange={handleInputChange}
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="pickupDate">
                                    <span className="label-icon">📅</span>
                                    Pick-up Date
                                </label>
                                <input
                                    type="date"
                                    id="pickupDate"
                                    name="pickupDate"
                                    value={searchData.pickupDate}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="pickupTime">
                                    <span className="label-icon">⏰</span>
                                    Time
                                </label>
                                <input
                                    type="time"
                                    id="pickupTime"
                                    name="pickupTime"
                                    value={searchData.pickupTime}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="returnDate">
                                    <span className="label-icon">📅</span>
                                    Return Date
                                </label>
                                <input
                                    type="date"
                                    id="returnDate"
                                    name="returnDate"
                                    value={searchData.returnDate}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                            
                            <div className="form-group">
                                <label htmlFor="returnTime">
                                    <span className="label-icon">⏰</span>
                                    Time
                                </label>
                                <input
                                    type="time"
                                    id="returnTime"
                                    name="returnTime"
                                    value={searchData.returnTime}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Car Type</label>
                                <div className="car-type-filters">
                                    {carTypes.map(type => (
                                        <button
                                            key={type.id}
                                            type="button"
                                            className={`car-type-btn ${carType === type.id ? 'active' : ''}`}
                                            onClick={() => setCarType(type.id)}
                                        >
                                            <span className="car-type-icon">{type.icon}</span>
                                            {type.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="form-row">
                            <div className="form-group checkbox-group">
                                <label className="checkbox-label">
                                    <input
                                        type="checkbox"
                                        checked={needDriver}
                                        onChange={(e) => setNeedDriver(e.target.checked)}
                                    />
                                    <span className="checkmark"></span>
                                    Need a Driver?
                                </label>
                            </div>
                        </div>

                        <button type="submit" className="search-cta-btn">
                            Find Available Cars
                            <span className="cta-arrow">→</span>
                        </button>
                    </form>
                </div>



                {/* CTA Section */}
                <div className={`rental-cta ${isVisible ? 'visible' : ''}`}>
                    <div className="cta-content">
                        <h3>Need Help Choosing?</h3>
                        <p>Our rental experts are available 24/7 to help you select the perfect vehicle</p>
                        <button className="cta-button">
                            Contact Our Team
                            <span className="cta-icon">📞</span>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CarRentalSection;