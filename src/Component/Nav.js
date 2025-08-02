import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from "./Home";
import Login from "./Login";
import AboutUs from "./AboutUs";
import Registration from "./Registration";
import AddProduct from "./AddProduct";
import User from "./User";
import Edituser from "./Edituser";

const Nav = () => {
    return (
        <Router>
            <div>
                <nav className="navbar navbar-expand-lg navbar-light bg-light">
                    <a className="navbar-brand" href="#">Navbar</a>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mr-auto">
                            <li className="nav-item active">
                                <Link className="nav-link" to="/">Home</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/About">About Us</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/AddProduct">Add Product</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/Login">Login</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/Registration">Registration</Link>
                            </li>
                            <li className="nav-item">
                                <Link className="nav-link" to="/User">User</Link>
                            </li>
                        </ul>
                    </div>
                </nav>

                <div className="container mt-4">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/About" element={<AboutUs />} />
                        <Route path="/AddProduct" element={<AddProduct />} />
                        <Route path="/Login" element={<Login />} />
                        <Route path="/Registration" element={<Registration />} />
                        <Route path="/Registration/:id" element={<Edituser />} />
                        <Route path="/User" element={<User />} />
                    </Routes>
                </div>
            </div>
        </Router>
    );
};

export default Nav;
