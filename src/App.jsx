import React, { useState } from "react";
import Navbar from "./assets/components/Navbar";
import BookingForm from "./assets/components/BookingForm";
import SafariHero from "./assets/components/SafariHero";
import TravelOffer from "./assets/components/TravelOffer";
import Destinations from "./assets/components/Destinations";
import "./App.css";

function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState("");

  const openBooking = (destination = "") => {
    setSelectedDestination(destination);
    setBookingOpen(true);
  };

  return (
    <>
      <Navbar onBookNow={() => openBooking()} />
      <SafariHero onBookNow={() => openBooking()} />
      <TravelOffer onBookNow={() => openBooking()} />
      <Destinations onBookNow={openBooking} />

      <main>
        {/* Add your travel website sections here */}
      </main>

      {bookingOpen && (
        <BookingForm
          initialDestination={selectedDestination}
          onClose={() => setBookingOpen(false)}
        />
      )}
    </>
  );
}

export default App;
