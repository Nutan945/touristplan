import React, { Component } from "react";

export default class Samp extends Component {
  constructor(props) {
    super(props);

    this.state = {
      firstname: "",
      lastname: "",
      email: "",
      password: "",
      loading: false,
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    this.setState({ loading: true });

    fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.state),
    })
      .then((res) => res.json())
      .then((data) => {
        this.setState({ loading: false });

        if (data.success) {
          alert("✅ Account created successfully!");
          window.location.href = "/login";
        } else {
          alert(data.message || "Signup failed");
        }
      })
      .catch((err) => {
        console.error(err);
        this.setState({ loading: false });
        alert("Server error");
      });
  };

  render() {
    return (
      <div style={styles.page}>

        {/* Navbar */}
        <nav style={styles.navbar}>
          <h2 style={styles.logo}>✈️ AI Travel Planner</h2>

          <div>
            <a href="/" style={styles.navLink}>Home</a>
            <a href="/login" style={styles.navLink}>Login</a>
          </div>
        </nav>

        {/* Main Container */}
        <div style={styles.container}>

          {/* Left Side */}
          <div style={styles.left}>
            <h1>Start Your Journey 🌍</h1>

            <p>
              Create your free account and let AI plan
              your perfect trip.
            </p>

            <img
              src="https://cdn-icons-png.flaticon.com/512/201/201623.png"
              alt="travel"
              style={styles.image}
            />
          </div>

          {/* Right Side (Form) */}
          <div style={styles.card}>

            <h2>Create Account</h2>
            <p style={styles.subText}>
              Join AI-powered travel planning today
            </p>

            <form onSubmit={this.handleSubmit}>

              <div style={styles.row}>

                <input
                  type="text"
                  name="firstname"
                  placeholder="First Name"
                  value={this.state.firstname}
                  onChange={this.handleChange}
                  style={styles.input}
                  required
                />

                <input
                  type="text"
                  name="lastname"
                  placeholder="Last Name"
                  value={this.state.lastname}
                  onChange={this.handleChange}
                  style={styles.input}
                  required
                />

              </div>

              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={this.state.email}
                onChange={this.handleChange}
                style={styles.input}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={this.state.password}
                onChange={this.handleChange}
                style={styles.input}
                required
              />

              <button
                type="submit"
                style={styles.button}
                disabled={this.state.loading}
              >
                {this.state.loading ? "Creating..." : "Create Account"}
              </button>

            </form>

            <p style={styles.loginText}>
              Already have an account?{" "}
              <a href="/login" style={styles.link}>
                Login
              </a>
            </p>

          </div>
        </div>

        {/* Footer */}
        <footer style={styles.footer}>
          © {new Date().getFullYear()} AI Travel Planner
        </footer>

      </div>
    );
  }
}

/* ================= STYLES ================= */

const styles = {

  page: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#4f46e5,#9333ea)",
    fontFamily: "Segoe UI, sans-serif",
  },

  navbar: {
    height: "70px",
    background: "#fff",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 40px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  logo: {
    color: "#4f46e5",
    fontWeight: "bold",
  },

  navLink: {
    marginLeft: "20px",
    textDecoration: "none",
    color: "#333",
    fontWeight: "500",
  },

  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "calc(100vh - 70px)",
    padding: "20px",
    gap: "40px",
    flexWrap: "wrap",
  },

  left: {
    color: "#fff",
    maxWidth: "400px",
  },

  image: {
    width: "250px",
    marginTop: "20px",
  },

  card: {
    background: "rgba(255,255,255,0.95)",
    padding: "35px",
    borderRadius: "15px",
    width: "350px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
  },

  subText: {
    color: "#555",
    marginBottom: "20px",
  },

  row: {
    display: "flex",
    gap: "10px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#4f46e5",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "bold",
    cursor: "pointer",
  },

  loginText: {
    marginTop: "15px",
    textAlign: "center",
    fontSize: "14px",
  },

  link: {
    color: "#4f46e5",
    textDecoration: "none",
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    color: "#fff",
    padding: "15px",
    fontSize: "14px",
  },
};
