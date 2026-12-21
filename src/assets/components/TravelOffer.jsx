
import React from "react";
import "./TravelOffer.css";

const packageFeatures = [
    "Travel Insurance",
    "Hotel Booking",
    "Return Flight",
    "Air Tickets",
    "Accommodation",
    "Visa Services",
    "Vehicle Rentals",
    "Guided Tours",
];

function TravelOffer({ phoneNumber = "", onBookNow }) {

    const phoneLink = phoneNumber.replace(/[^\d+]/g, "");

    return (
        <section className="travel-offer" id="packages">
            <div className="offer-wrapper">

                {/* LEFT CONTENT */}
                <div className="offer-content">

                    <p className="offer-eyebrow">
                        <span aria-hidden="true"></span>
                        TIME TO TRAVEL
                    </p>

                    <h2 className="offer-heading">
                        FIND YOUR
                        <br />
                        <span>NEXT ADVENTURE</span>
                    </h2>

                    <p className="offer-description">
                        Make your next trip effortless. Explore new places with
                        thoughtful travel essentials and support at every step.
                    </p>

                    <p className="offer-subtitle">EVERYTHING YOU NEED, INCLUDED</p>

                    <div className="offer-features">
                        {packageFeatures.map((feature) => (
                            <div className="offer-feature" key={feature}>
                                <span className="feature-check">✓</span>
                                <span>{feature}</span>
                            </div>
                        ))}
                    </div>

                    <div className="offer-actions">
                        <button
                            type="button"
                            className="offer-book-btn"
                            onClick={onBookNow}
                        >
                            Start planning
                            <span aria-hidden="true">↗</span>
                        </button>

                        {phoneNumber && (
                            <div className="offer-phone">
                                <span className="offer-phone-icon" aria-hidden="true">☎</span>
                                <div>
                                    <a href={`tel:${phoneLink}`}>
                                        {phoneNumber}
                                    </a>
                                    <small>CALL TO PLAN YOUR TRIP</small>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div
                    className="offer-gallery"
                    role="group"
                    aria-label="Travel destinations"
                >
                    <div className="offer-gallery-glow" aria-hidden="true"></div>

                    <div className="offer-image offer-image-one">
                        <img
                            src="/safari-hero.jpg"
                            alt="Safari vehicle on the African savanna at sunset"
                            loading="lazy"
                        />
                    </div>

                    <div className="offer-image offer-image-two">
                        <img
                            src="/booking-bg.jpg"
                            alt="Turquoise mountain lake surrounded by the Alps"
                            loading="lazy"
                        />
                    </div>

                    <div className="offer-image offer-image-three">
                        <img
                            src="/safari-elephants.jpg"
                            alt="Golden sunset over the African savanna"
                            loading="lazy"
                        />
                    </div>

                    <div className="offer-discount">
                        <span>UP TO</span>
                        <strong>50% OFF</strong>
                        <span>SELECT TRIPS</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default TravelOffer;
