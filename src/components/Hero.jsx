import React from 'react';
import './Hero.css';

const Hero = () => {
    const [office, setOffice] = React.useState('');
    const [slots, setSlots] = React.useState([]);
    const [loading, setLoading] = React.useState(false);

    const fetchSlots = async (selectedOffice) => {
        setLoading(true);
        try {
            const response = await fetch(`http://localhost:5000/api/slots?office=${selectedOffice}`);
            const data = await response.json();
            setSlots(data);
        } catch (error) {
            console.error('Error fetching slots:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleOfficeChange = (e) => {
        const selectedOffice = e.target.value;
        setOffice(selectedOffice);
        if (selectedOffice) {
            fetchSlots(selectedOffice);
        }
    };

    const handleBook = async (slotNumber) => {
        const user = prompt("Enter your name to book:");
        if (!user) return;

        try {
            const response = await fetch('http://localhost:5000/api/book', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    slotNumber,
                    office,
                    user,
                    startTime: new Date(),
                    endTime: new Date(Date.now() + 3600000) // 1 hr default
                })
            });
            const result = await response.json();
            if (response.ok) {
                alert('Booking Successful!');
                fetchSlots(office); // Refresh
            } else {
                alert(`Error: ${result.message}`);
            }
        } catch (error) {
            console.error('Booking failed:', error);
        }
    };

    return (
        <div className="hero">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">Parking Management</h1>
                <p className="hero-subtitle">
                    Find, book, and manage your parking slots with ease. Our <br />
                    intuitive system simplifies the entire process.
                </p>

                <div className="search-container glass-dark">
                    <select
                        className="office-select"
                        value={office}
                        onChange={handleOfficeChange}
                    >
                        <option value="" disabled>Select an office...</option>
                        <option value="trichy">VDart GCC Trichy</option>
                        <option value="chennai">VDart Digital Chennai</option>
                        <option value="bangalore">VDart Digital Bangalore</option>
                        <option value="australia">VDart Atlanta Australia</option>
                    </select>
                    <div className="select-arrow">
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>

                {/* Slots Display */}
                {office && (
                    <div className="slots-container" style={{ marginTop: '2rem', width: '100%', maxWidth: '800px' }}>
                        {loading ? (
                            <p style={{ color: 'white' }}>Loading slots...</p>
                        ) : (
                            <div className="slots-grid" style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fill, minmax(60px, 1fr))',
                                gap: '10px',
                                padding: '20px',
                                background: 'rgba(255, 255, 255, 0.1)',
                                borderRadius: '12px',
                                backdropFilter: 'blur(10px)'
                            }}>
                                {slots.length === 0 ? (
                                    <p style={{ color: 'white', gridColumn: '1/-1' }}>
                                        No slots found. Run 'initialize' to seed data.
                                    </p>
                                ) : (
                                    slots.map(slot => (
                                        <button
                                            key={slot._id}
                                            onClick={() => !slot.isBooked && handleBook(slot.slotNumber)}
                                            style={{
                                                padding: '10px',
                                                border: 'none',
                                                borderRadius: '8px',
                                                backgroundColor: slot.isBooked ? '#ef4444' : '#22c55e',
                                                color: 'white',
                                                cursor: slot.isBooked ? 'not-allowed' : 'pointer',
                                                display: 'flex',
                                                flexDirection: 'column',
                                                alignItems: 'center',
                                                fontSize: '0.8rem'
                                            }}
                                            title={slot.isBooked ? `Booked by ${slot.bookedBy}` : 'Available'}
                                        >
                                            <span>{slot.slotNumber}</span>
                                            <span style={{ fontSize: '0.6rem' }}>{slot.type}</span>
                                        </button>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Hero;
