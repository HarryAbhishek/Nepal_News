import React from 'react'
import { data } from './Data'
import Flag from "../assets/flag.jpg"
import { FaFacebook, FaInstagram } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from 'react-router-dom';

function Header() {
    return (
        <>
            <section className='py-3 bg-success border-bottom border-warning shadow-sm'>
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Side */}
                        <div className="col-lg-3 col-md-3 text-center text-md-start mb-3 mb-md-0">
                            <img
                                className='img-fluid rounded shadow-sm'
                                src={Flag}
                                alt="Logo"
                                style={{ maxHeight: "70px", objectFit: "cover" }}
                            />
                        </div>

                        {/* Center */}
                        <div className="col-lg-6 col-md-6 text-center">
                            <h1 className='fw-bold text-warning mb-1'>
                                {data.website.name}
                            </h1>

                            <p className='text-light mb-0 fs-6'>
                                {data.website.tagline}
                            </p>
                        </div>

                        {/* Right Side */}
                        <div className="col-lg-3 col-md-3">
                            <div className="d-flex justify-content-center justify-content-md-end gap-3">

                                <a
                                    href="#"
                                    className='text-warning bg-white rounded-circle d-flex align-items-center justify-content-center shadow'
                                    style={{ width: "40px", height: "40px" }}
                                >
                                    <FaFacebook size={18} />
                                </a>

                                <a
                                    href="#"
                                    className='text-danger bg-white rounded-circle d-flex align-items-center justify-content-center shadow'
                                    style={{ width: "40px", height: "40px" }}
                                >
                                    <IoLogoYoutube size={20} />
                                </a>

                                <a
                                    href="#"
                                    className='text-dark bg-white rounded-circle d-flex align-items-center justify-content-center shadow'
                                    style={{ width: "40px", height: "40px" }}
                                >
                                    <FaXTwitter size={18} />
                                </a>

                                <a
                                    href="#"
                                    className='text-warning bg-white rounded-circle d-flex align-items-center justify-content-center shadow'
                                    style={{ width: "40px", height: "40px" }}
                                >
                                    <FaInstagram size={18} />
                                </a>

                            </div>
                        </div>

                    </div>
                </div>
            </section>
            <section className=''>
                <nav className="navbar navbar-expand-lg bg-primary navbar-dark">
                    <div className="container">
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon" />
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-2 d-flex justify-content-between w-100">
                                <li className="nav-item">
                                    <Link className="nav-link active" aria-current="page" to="/">Home</Link>
                                </li>
                                {data.navigation.map((a)=>(

                               
                                <li className='nav-item' key={a.id}>
                                    <Link className='nav-link' to={`/category/${a}`}>{a}</Link>
                                </li>
                                 ))}
                                 <li className='nav-link'>
                                    <Link to="/contact/">Contact</Link>
                                 </li>
                            </ul>

                        </div>
                    </div>
                </nav>

            </section>
        </>
    )
}

export default Header