import React, { Component } from 'react';

export default class SignUp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      firstname: "",
      lastname: "",
      email: "",
      password: ""
    };
  }

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmit = (e) => {
    e.preventDefault();
      console.log("Form submitted!"); // ✅ Step 1 log
  const { firstname, lastname, email, password } = this.state;

   fetch("http://localhost:5000/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(this.state)
    })
      .then((res) =>{   console.log("Fetch completed. Status:", res.status); // ✅ Step 2 log
      res.json()}) // Expect JSON
    .then((data) => {
       console.log("Response from backend:", data); // ✅ Check if this prints
      if (data.success) {
        // alert(data.message);
        console.log("Redirecting to home...");
        // ✅ Redirect to home page
        window.location.href = "http://localhost:3000/";
      } else {
        alert(data.message);
      }
    })
    .catch((err) => console.error("Error:", err));
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <h3>Sign Up</h3>

        <div className="mb-3">
          <label>First name</label>
          <input
            type="text"
          
            name="firstname"
          value={this.state.firstname}
            onChange={this.handleChange}
         
            placeholder="First name"
          />
        </div>

        <div className="mb-3">
          <label>Last name</label>
          <input
            type="text"
            className="form-control"
            name="lastname"
            value={this.state.lastname}
            onChange={this.handleChange}
      
            placeholder="Last name"
          />
        </div>

        <div className="mb-3">
          <label>Email address</label>
          <input
            type="email"
            className="form-control"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
            placeholder="Enter email"
          />
        </div>

        <div className="mb-3">
          <label>Password</label>
          <input
            type="password"
            className="form-control"
            name="password"
            value={this.state.password}
            onChange={this.handleChange}
            placeholder="Enter password"
          />
        </div>

        <div className="d-grid">
          <button type="submit" className="btn btn-primary">
            Sign Up
          </button>
        </div>
        <p className="forgot-password text-right">
          Already registered <a href="/sign-in">sign in?</a>
        </p>
      </form>
    );
  }
}
