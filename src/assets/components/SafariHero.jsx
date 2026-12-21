
import "./SafariHero.css";

function SafariHero({ onBookNow }) {
    const handleScroll = () => {
        document
            .getElementById("destinations")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="safari-hero" id="home">
            <div className="safari-hero-overlay"></div>

            <div className="safari-ghost-title" aria-hidden="true">
                EXPLORE
            </div>

            <div className="safari-hero-content">
                <p className="safari-eyebrow">
                    <span aria-hidden="true"></span>
                    WILD PLACES. UNFORGETTABLE JOURNEYS.
                </p>

                <h1 className="safari-main-title">
                    SAFARI DREAMS
                    <br />
                    <span>WILD REALITIES.</span>
                </h1>

                <p className="safari-description">
                    Discover Africa’s untamed beauty, where every sunrise brings
                    a new story and every journey takes you closer to the wild.
                </p>

                <button
                    type="button"
                    className="safari-explore-button"
                    onClick={onBookNow}
                >
                    Plan Your Safari
                    <span>↗</span>
                </button>
            </div>

            <button
                type="button"
                className="safari-scroll"
                onClick={handleScroll}
                aria-label="Scroll to destinations"
            >
                <span className="scroll-label">SCROLL DOWN</span>
                <span className="scroll-arrow">↓</span>
            </button>
        </section>
    );
}

export default SafariHero;
