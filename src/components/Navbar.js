import React, { Component } from 'react';
import { Link } from 'react-router-dom';

export class Navbar extends Component {
  render() {
    return (
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: 'linear-gradient(90deg, #042743, #0427432e)',
          padding: '10px 20px'
        }}
      >
        <div className="container-fluid">
          <Link className="navbar-brand" to="/" style={{ color: 'white', fontWeight: 'bold' }}>
            StoryStream
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {["Home", "Business", "Entertainment", "General", "Health", "Science", "Sports", "Technology"].map((item) => (
                <li className="nav-item" key={item}>
                  <Link className="nav-link" to={`/${item.toLowerCase()}`} style={{ color: 'white' }}>
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    );
  }
}

export default Navbar;
