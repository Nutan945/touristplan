import React, { Component } from "react";

export default class Samp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: "",
      loading: false,
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();

    this.setState({ loading: true, message: "" });

    fetch("http://localhost:5000/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: this.state.email,
        password: this.state.password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          this.setState({ message: "✅ Login successful!" });

          setTimeout(() => {
            window.location.href = "/dashboard";
          }, 1000);
        } else {
          this.setState({ message: "❌ " + data.message });
        }

        this.setState({ loading: false });
      })
      .catch(() => {
        this.setState({
          message: "❌ Server error",
          loading: false,
        });
      });
  };

  render() {
    return (
      <div style={styles.page}>

        {/* Login Card */}
        <div style={styles.card}>

          {/* Logo / Title */}
          <h1 style={styles.title}>
            ✈️ AI Tours & Planning
          </h1>

          <p style={styles.subtitle}>
            Login to continue your journey
          </p>

          {/* Form */}
          <form onSubmit={this.handleSubmit}>

            {/* Email */}
            <input
              type="email"
              placeholder="📧 Email Address"
              value={this.state.email}
              onChange={(e) =>
                this.setState({ email: e.target.value })
              }
              style={styles.input}
              required
            />

            {/* Password */}
            <input
              type="password"
              placeholder="🔒 Password"
              value={this.state.password}
              onChange={(e) =>
                this.setState({ password: e.target.value })
              }
              style={styles.input}
              required
            />

            {/* Button */}
            <button
              type="submit"
              style={styles.btn}
              disabled={this.state.loading}
            >
              {this.state.loading
                ? "Signing In..."
                : "Sign In"}
            </button>

          </form>


          {/* Message */}
          {this.state.message && (
            <p style={styles.message}>
              {this.state.message}
            </p>
          )}


          {/* Links */}
          <p style={styles.linkText}>
            Don’t have an account?{" "}
            <a href="/sign-in" style={styles.link}>
              Register
            </a>
          </p>

        </div>
      </div>
    );
  }
}


/* ================== STYLES ================== */

const styles = {

  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(135deg, #1e3c72, #2a5298)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Segoe UI, Arial",
  },

  card: {
    width: "360px",
    background: "rgba(255,255,255,0.95)",
    borderRadius: "15px",
    padding: "35px 30px",
    textAlign: "center",
    boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
  },

  title: {
    marginBottom: "5px",
    color: "#1e3c72",
  },

  subtitle: {
    marginBottom: "25px",
    color: "#555",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "15px",
    outline: "none",
  },

  btn: {
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },

  message: {
    marginTop: "15px",
    fontWeight: "bold",
  },

  linkText: {
    marginTop: "20px",
    color: "#555",
  },

  link: {
    color: "#2563eb",
    textDecoration: "none",
    fontWeight: "bold",
  },
};
