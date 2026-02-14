const express = require("express");
const mysql = require("mysql");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(bodyParser.json());

/* =========================
   MySQL CONNECTION
========================= */

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",       // Add your MySQL password
  database: "smarttourism"
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL!");
});

/* =========================
   SIGNUP API
========================= */

app.post("/signup", (req, res) => {
  const { firstname, lastname, email, password } = req.body;

  const sql =
    "INSERT INTO users (firstname, lastname, email, password) VALUES (?, ?, ?, ?)";

  db.query(sql, [firstname, lastname, email, password], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({ message: "Email already registered" });
      }
      console.error(err);
      return res.status(500).json({ message: "Database error" });
    }

    res.json({ message: "User registered successfully" });
  });
});

/* =========================
   LOGIN API
========================= */

app.post("/login", (req, res) => {
  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

  db.query(sql, [email, password], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: "Error checking login" });
    }

    if (result.length > 0) {
      res.json({
        success: true,
        message: "Login successful",
        user: result[0]
      });
    } else {
      res.json({
        success: false,
        message: "Invalid email or password"
      });
    }
  });
});

/* =========================
   TRAIN SEARCH API
========================= */

app.post("/get-trains", async (req, res) => {
  const { source, destination, date } = req.body;

  try {
    const response = await axios.get(
      "https://irctc1.p.rapidapi.com/api/v3/trainBetweenStations",
      {
        params: {
          fromStationCode: source,
          toStationCode: destination,
          dateOfJourney: date
        },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "irctc1.p.rapidapi.com"
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Train API Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Train API Error" });
  }
});

/* =========================
   HOTEL SEARCH API
========================= */

app.post("/get-hotels", async (req, res) => {
  try {
    const { city } = req.body;

    if (!city) {
      return res.status(400).json({ error: "City is required" });
    }

    /* ======================
       STEP 1: GET LOCATION ID
    ====================== */
    const locationResponse = await axios.get(
      "https://tripadvisor16.p.rapidapi.com/api/v1/hotels/searchLocation",
      {
        params: { query: city },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "tripadvisor16.p.rapidapi.com"
        }
      }
    );

    const locations = locationResponse.data?.data;

    if (!locations || locations.length === 0) {
      return res.status(404).json({ error: "City not found" });
    }

    const locationId = locations[0].locationId;

    /* ======================
       STEP 2: GET HOTELS
    ====================== */
    const hotelResponse = await axios.get(
      "https://tripadvisor16.p.rapidapi.com/api/v1/hotels/searchHotels",
      {
        params: { locationId },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "tripadvisor16.p.rapidapi.com"
        }
      }
    );

    const hotels = hotelResponse.data?.data?.data;

    if (!hotels) {
      return res.status(404).json({ error: "No hotels found" });
    }

    /* ======================
       CLEAN RESPONSE
    ====================== */
    const cleanedHotels = hotels.map((hotel) => ({
      hotel_name: hotel.title,
      rating: hotel.bubbleRating?.rating,
      review_count: hotel.bubbleRating?.count,
      price: hotel.priceForDisplay,
      address: hotel.secondaryInfo,
      image: hotel.cardPhotos?.[0]?.sizes?.urlTemplate
    }));

    res.json({
      status: true,
      city,
      total: cleanedHotels.length,
      data: cleanedHotels
    });

  } catch (error) {
    console.error("Hotel Fetch Error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch hotels" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

