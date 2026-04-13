import React, { useState, useEffect } from "react";
import "../styles/home.css";
import { FaLaptopCode, FaRobot, FaChartLine } from "react-icons/fa";

 function Home() {

  // Load workshops
  const [workshops, setWorkshops] = useState(() => {
    const saved = localStorage.getItem("workshops");
    return saved
      ? JSON.parse(saved)
      : [
          { id: 1, title: "Web Development", desc: "Learn React, HTML, CSS", seats: 5, icon: "web" },
          { id: 2, title: "AI & ML", desc: "Explore Machine Learning", seats: 3, icon: "ai" },
          { id: 3, title: "Data Science", desc: "Analyze real-world data", seats: 4, icon: "data" }
        ];
  });

  // Load bookings
  const [booked, setBooked] = useState(() => {
    const saved = localStorage.getItem("booked");
    return saved ? JSON.parse(saved) : [];
  });

  // Save data
  useEffect(() => {
    localStorage.setItem("workshops", JSON.stringify(workshops));
    localStorage.setItem("booked", JSON.stringify(booked));
  }, [workshops, booked]);

  // Icons
  const getIcon = (type) => {
    if (type === "web") return <FaLaptopCode />;
    if (type === "ai") return <FaRobot />;
    if (type === "data") return <FaChartLine />;
  };

  // Booking
  const handleBooking = (id) => {
    const updated = workshops.map((w) => {
      if (w.id === id) {
        if (w.seats === 0) return w;

        setBooked([...booked, w]);
        return { ...w, seats: w.seats - 1 };
      }
      return w;
    });

    setWorkshops(updated);
  };

  // Cancel booking
  const cancelBooking = (index) => {
    const removed = booked[index];

    const updatedWorkshops = workshops.map((w) => {
      if (w.id === removed.id) {
        return { ...w, seats: w.seats + 1 };
      }
      return w;
    });

    const updatedBooked = booked.filter((_, i) => i !== index);

    setWorkshops(updatedWorkshops);
    setBooked(updatedBooked);
  };

  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <h2>Workshop Booking</h2>
      </nav>

      {/* Hero */}
      <div className="hero">
        <h1 className="hero-title">
          <span className="highlight">Upgrade Your Skills</span>
          <span className="rocket"> 🚀</span>
        </h1>
        <p>Book workshops and learn new technologies</p>
        <button>Explore Now</button>
      </div>

      {/* Workshops */}
      <div className="cards">
        {workshops.map((w) => (
          <div className="card" key={w.id}>

            <div className="icon">{getIcon(w.icon)}</div>

            <h3>{w.title}</h3>
            <p>{w.desc}</p>

            <p style={{ fontSize: "13px", color: "#94a3b8" }}>
              Seats left: {w.seats}
            </p>

            <button
              disabled={w.seats === 0}
              onClick={() => handleBooking(w.id)}
            >
              {w.seats === 0 ? "Full" : "Book Now"}
            </button>

          </div>
        ))}
      </div>

      {/* Bookings */}
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h3>Your Bookings</h3>

        {booked.length === 0 ? (
          <p>No bookings yet</p>
        ) : (
          <ul style={{ listStyle: "none", marginTop: "15px" }}>
            {booked.map((item, index) => (
              <li key={index} style={{ marginBottom: "10px" }}>
                {item.title}
                <button
                  onClick={() => cancelBooking(index)}
                  style={{
                    marginLeft: "10px",
                    padding: "4px 10px",
                    borderRadius: "6px",
                    border: "none",
                    background: "#ef4444",
                    color: "white",
                    cursor: "pointer"
                  }}
                >
                  Cancel
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}


export default Home;