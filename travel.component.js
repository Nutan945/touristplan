import React, { useState } from "react";

function Travel() {
  const [source, setSource] = useState("");
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");

  const [trainData, setTrainData] = useState(null);
  const [hotelData, setHotelData] = useState(null);

  /* ================= FETCH TRAINS ================= */
  const getTrains = async () => {
    if (!source || !destination || !date) {
      alert("Please fill all train fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/get-trains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ source, destination, date }),
      });

      const data = await response.json();
      setTrainData(data);
    } catch (error) {
      console.error("Train Fetch Error:", error);
    }
  };

  /* ================= FETCH HOTELS ================= */
  const getHotels = async () => {
    if (!city) {
      alert("Enter city name");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/get-hotels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ city }),
      });

      const data = await response.json();
      setHotelData(data);
    } catch (error) {
      console.error("Hotel Fetch Error:", error);
    }
  };

  return (
    <div style={styles.page}>

      {/* HEADER */}
      <div style={styles.header}>
        ✈️ Smart Travel Planner
      </div>


      {/* SEARCH SECTION */}
      <div style={styles.searchSection}>

        {/* TRAIN BOX */}
        <div style={styles.box}>

          <h2>🚆 Search Trains</h2>

          <input
            style={styles.input}
            placeholder="Source (NDLS)"
            value={source}
            onChange={(e) => setSource(e.target.value)}
          />

          <input
            style={styles.input}
            placeholder="Destination (CSMT)"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />

          <input
            style={styles.input}
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          <button style={styles.btn} onClick={getTrains}>
            🔍 Search Trains
          </button>

        </div>


        {/* HOTEL BOX */}
        <div style={styles.box}>

          <h2>🏨 Search Hotels</h2>

          <input
            style={styles.input}
            placeholder="City (Mumbai)"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button style={styles.btn} onClick={getHotels}>
            🔍 Search Hotels
          </button>

        </div>

      </div>


      {/* TRAIN RESULTS */}
      {trainData?.data && (
        <div style={styles.resultSection}>

          <h2>🚆 Available Trains</h2>

          <div style={styles.grid}>

            {trainData.data.map((train, index) => (

              <div style={styles.card} key={index}>

                <h3>{train.train_name}</h3>

                <p>🚄 No: {train.train_number}</p>

                <p>📍 {train.train_src} → {train.train_dstn}</p>

                <p>⏰ Departure: {train.from_std}</p>

                <p>
                  📅 Runs:{" "}
                  {Array.isArray(train.run_days)
                    ? train.run_days.join(", ")
                    : train.run_days}
                </p>

              </div>

            ))}

          </div>

        </div>
      )}


      {/* HOTEL RESULTS */}
      {hotelData?.data && (
        <div style={styles.resultSection}>

          <h2>🏨 Available Hotels</h2>

          <div style={styles.grid}>

            {hotelData.data.map((hotel, index) => (

              <div style={styles.card} key={index}>

                <h3>{hotel.hotel_name}</h3>

                <p>📍 {hotel.city}</p>

                <p>💰 ₹{hotel.price}</p>

                <p>⭐ {hotel.rating}</p>

                <p>🏠 {hotel.address}</p>

              </div>

            ))}

          </div>

        </div>
      )}

    </div>
  );
}

export default Travel;


/* ================= STYLES ================= */

const styles = {

  page: {
    minHeight: "100vh",
    background: "linear-gradient(120deg,#1e3c72,#2a5298)",
    fontFamily: "Segoe UI, Arial",
  },

  header: {
    padding: "25px",
    textAlign: "center",
    color: "white",
    fontSize: "28px",
    fontWeight: "bold",
  },

  searchSection: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap",
    padding: "20px",
  },

  box: {
    background: "white",
    padding: "25px",
    width: "320px",
    borderRadius: "12px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.25)",
    textAlign: "center",
  },

  input: {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  btn: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "15px",
    marginTop: "10px",
    transition: "0.3s",
  },

  resultSection: {
    padding: "30px",
    textAlign: "center",
    color: "white",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    background: "white",
    color: "#222",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    textAlign: "left",
  },
};
