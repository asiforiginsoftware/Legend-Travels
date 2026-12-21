
import React, { useEffect, useState } from "react";
import "./BookingForm.css";

function BookingForm({ onClose, initialDestination = "" }) {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        destination: initialDestination,
        message: "",
    });

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        console.log("Booking Details:", formData);
        alert("Your booking request has been submitted!");

        setFormData({
            name: "",
            phone: "",
            email: "",
            destination: initialDestination,
            message: "",
        });
    };

    return (
        <div
            className="booking-page"
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
            onClick={onClose}
        >
            <div className="booking-overlay"></div>

            <div
                className="booking-container"
                onClick={(event) => event.stopPropagation()}
            >
                <form className="booking-card" onSubmit={handleSubmit}>
                    <button
                        type="button"
                        className="booking-close"
                        onClick={onClose}
                        aria-label="Close booking form"
                    >
                        &times;
                    </button>
                    <h1 id="booking-title">Booking for a Grand World Tour</h1>

                    <div className="booking-grid">
                        <div className="form-group">
                            <label>Name*</label>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your name..."
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Phone*</label>
                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone..."
                                value={formData.phone}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Email Address*</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email..."
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>Destination*</label>
                            <select
                                name="destination"
                                value={formData.destination}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Choose Destination</option>
                                <option value="Maldives">Maldives</option>
                                <option value="Dubai">Dubai</option>
                                <option value="Switzerland">Switzerland</option>
                                <option value="Paris">Paris</option>
                                <option value="Bali">Bali</option>
                                <option value="Thailand">Thailand</option>
                                <option value="Masai Mara">Masai Mara</option>
                                <option value="Ubud, Bali">Ubud, Bali</option>
                                <option value="Queenstown">Queenstown</option>
                                <option value="Koh Lanta">Koh Lanta</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group message-group">
                        <label>Message*</label>
                        <textarea
                            name="message"
                            placeholder="Write your message..."
                            value={formData.message}
                            onChange={handleChange}
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="booking-submit">
                        Submit Now
                    </button>
                </form>
            </div>
        </div>
    );
}

export default BookingForm;
