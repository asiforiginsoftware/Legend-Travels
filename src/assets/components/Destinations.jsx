
import React from "react";
import "./Destinations.css";

const destinations = [
    {
        id: 1,
        name: "Masai Mara",
        secondLine: "National Reserve",
        country: "KENYA, EAST AFRICA",
        image: "/safari-hero.jpg",
    },
    {
        id: 2,
        name: "Ubud, Bali",
        secondLine: "",
        country: "INDONESIA",
        image: "/destination-bali.jpg",
    },
    {
        id: 3,
        name: "Queenstown",
        secondLine: "",
        country: "NEW ZEALAND (SOUTH ISLAND)",
        image: "/destination-queenstown.jpg",
    },
    {
        id: 4,
        name: "Koh Lanta",
        secondLine: "",
        country: "THAILAND (KRABI PROVINCE)",
        image: "/destination-koh-lanta.jpg",
    },
];

function Destinations({ onBookNow }) {
    return (
        <section className="destinations-section" id="destinations">
            <div className="destinations-container">
                <div className="destinations-intro">
                    <p className="destinations-eyebrow">
                        <span aria-hidden="true"></span>
                        CURATED TRAVEL DESTINATIONS
                    </p>
                    <h2 className="destinations-title">
                        Find your next <span>escape.</span>
                    </h2>

                    <p className="destinations-description">
                        From wild African landscapes to quiet island shores,
                        discover a place that feels made for you.
                    </p>

                    <a
                        className="destinations-view-btn"
                        href="#destination-grid"
                    >
                        Explore destinations
                        <span aria-hidden="true">→</span>
                    </a>
                </div>

                <div
                    className="destination-grid"
                    id="destination-grid"
                >
                    {destinations.map((destination) => (
                        <article
                            className="destination-card"
                            key={destination.id}
                        >
                            <img
                                className="destination-card-image"
                                src={destination.image}
                                alt={`${destination.name} destination`}
                                loading="lazy"
                                decoding="async"
                            />

                            <div className="destination-card-overlay"></div>

                            <div className="destination-card-content">
                                <h3>
                                    {destination.name}
                                    {destination.secondLine && (
                                        <>
                                            <br />
                                            {destination.secondLine}
                                        </>
                                    )}
                                </h3>

                                <p>{destination.country}</p>
                            </div>

                            <button
                                type="button"
                                className="destination-arrow"
                                aria-label={`Book a trip to ${destination.name}`}
                                onClick={() => onBookNow(destination.name)}
                            >
                                <span aria-hidden="true">↗</span>
                            </button>
                        </article>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default Destinations;
