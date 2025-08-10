import React, { Component } from 'react';
import { NavLink } from 'react-router-dom';

export class Navbar extends Component {
  render() {
    const menuItems = [
      "Home",
      "Business",
      "Entertainment",
      "General",
      "Health",
      "Science",
      "Sports",
      "Technology"
    ];

    return (
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background: 'linear-gradient(90deg, #042743, #0427432e)',
          padding: '10px 20px'
        }}
      >
        <div className="container-fluid">
          {/* Brand link to home */}
          <NavLink
            className="navbar-brand"
            to="/"
            style={{ color: 'white', fontWeight: 'bold' }}
          >
            StoryStream
          </NavLink>

          {/* Mobile toggle button */}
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

          {/* Menu links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {menuItems.map((item) => (
                <li className="nav-item" key={item}>
                  <NavLink
                    className="nav-link"
                    to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                    style={({ isActive }) => ({
                      color: isActive ? 'yellow' : 'white',
                      fontWeight: isActive ? 'bold' : 'normal'
                    })}
                  >
                    {item}
                  </NavLink>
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

