import React, { Component } from "react";

export default class Samp extends Component {
     constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      message: ""
    };
  }

  handleSubmit = (e) => {
    e.preventDefault();
alert("We are working on Your AI Module");
window.location.href = "/dashboard";
    // fetch("http://localhost:5000/login", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify({
    //     email: this.state.email,
    //     password: this.state.password,
    //   }),
    // })
    //   .then((res) => res.json())
    //   .then((data) => {
    //     if (data.success) {
    //       this.setState({ message: "✅ Login successful!" });
    //       // You can also redirect user:
    //       // window.location.href = "/dashboard";
    //     } else {
    //       this.setState({ message: "❌ " + data.message });
    //     }
    //   })
    //   .catch((err) => {
    //     console.error(err);
    //     this.setState({ message: "Server error" });
    //   });
  };
  render() {
  return (
    <>
      {/* Spinner Start */}
     
      {/* Spinner End */}

      {/* Topbar Start */}
     
      {/* Topbar End */}

      {/* Navbar & Hero Start */}
      <div className="container-fluid nav-bar p-0">
        <nav className="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
          <a href="" className="navbar-brand p-0">
            <h1 className="display-5 text-secondary m-0">
              <img src="img/brand-logo.png" className="img-fluid" alt="" />
             AI Tours and Planning
            </h1>
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
          >
            <span className="fa fa-bars"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarCollapse">
            <div className="navbar-nav ms-auto py-0">
              <a href="/" className="nav-item nav-link active">
                Home
              </a>
             <a href="/" className="nav-item nav-link active">
                Logout
              </a>
             
            </div>
           
          </div>
        </nav>
      </div>
      {/* Navbar & Hero End */}

      {/* Carousel Start */}
    <div className="container-fluid contact overflow-hidden py-5" style={{ backgroundColor: "white"}}>
        <div className="container py-5">
          <div className="row g-5 mb-5">
         
          </div>

          {/* Offices Section */}
          <table class="table table-bordered text-center" >
            <thead class="table-light">
              <tr>
                <th>Route</th>
                <th>Bus</th>
                <th>Cost (₹)</th>
              </tr>
            </thead>
            <tbody id="routeTable"><tr>
        <td>Nashik-Mumbai</td>
        <td>Bus Number 105</td>
        <td>8000</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    
      {/* Contact End */}
      {/* Carousel End */}
    </>
  );}
}
