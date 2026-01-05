// Contacts page

import "./Contacts.css";

const Contacts = () => {
    return (
        <>
            {/* Contacts Banner Sections */}
            <section className="banner5-section">
                <div className="banner5-wrapper">
                    <img
                        src="./images/contactbgimg.jpg"
                        alt="Banner"
                        className="banner5-img"
                    />

                    {/* Text Over Image */}
                    <div className="banner5-content">
                        <h1 className="banner5-title">Contacts</h1>
                    </div>
                </div>
            </section>
            {/* Contact form Sections */}
            <section className="contact-section">
                <div className="contact-container">

                    {/* Left Image */}
                    <div className="contact-image">
                        <img src="./images/contactformimg.jpg" alt="Contactform" />
                    </div>

                    {/* Right Form */}
                    <div className="contact-form">
                        <h2>Write Us!</h2>

                        <form>
                            <label>Name*</label>
                            <input type="text" required />

                            <label>Phone number*</label>
                            <input type="tel" required />

                            <label>Email*</label>
                            <input type="email" required />

                            <label>Message*</label>
                            <textarea rows="5" required></textarea>

                            <button type="submit">SEND</button>
                        </form>
                    </div>

                </div>
            </section>
            {/* Contacts Section */}
            <section className="contacts-section1 py-5 mb-5">
                <div className="container px-5 ms-5">
                    <div className="row align-items-center">

                        {/* Left Content */}
                        <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                            <h2 className="contacts-title mt-0">Contacts</h2>
                            <div className="divider mx-md-0 mx-auto"></div>

                            <p className="contacts-text mt-3">
                                We will be happy to help you with any question!
                            </p>

                            <div className="d-flex gap-3 justify-content-center justify-content-md-start mt-4">

                                <span className="social-icon">
                                    <i className="bi bi-facebook"></i>
                                </span>

                                <span className="social-icon">
                                    <i className="bi bi-instagram"></i>
                                </span>

                                <span className="social-icon">
                                    <i className="bi bi-youtube"></i>
                                </span>

                            </div>
                        </div>

                        {/* Right Content */}
                        <div className="col-md-6 text-center text-md-start">
                            <h5 className="mb-3">Our Shops Addresses:</h5>
                            <p>
                                Shop #1: 795 E Dragram, Tucson AZ, 85705 <br />
                                Shop #2: 200 E Main St., Phoenix AZ, 8512
                            </p>

                            <h5 className="mt-4">Phone:</h5>
                            <p className="highlight-text">+1 (234) 567 89 00</p>

                            <h5 className="mt-4">E-mail:</h5>
                            <p className="highlight-text">naturel.is@email.com</p>
                        </div>

                    </div>
                </div>
            </section>
            <footer
                className="py-5 text-white mt-5"
                style={{ background: "#111c29" }}>
                <div className="container-fluid px-5">
                    <div className="row gy-4">

                        {/* Logo */}
                        <div className="col-12 col-md-6 col-lg-3">
                            <h3 className="fw-bold mb-3 d-flex align-items-center">
                                <span className="me-2 fst-italic">🌼</span> Naturel
                            </h3>
                            <p className="text-white opacity-75">
                                100% natural and organic cosmetics.
                            </p>
                        </div>

                        {/* About */}
                        <div className="col-12 col-md-6 col-lg-2">
                            <h5 className="fw-semibold mb-3 text-warning">About Us</h5>
                            <ul className="list-unstyled text-light opacity-75">
                                <li>Cosmetics</li>
                                <li>About</li>
                                <li>Blog</li>
                            </ul>
                        </div>

                        {/* Quick Links */}
                        <div className="col-12 col-md-6 col-lg-2">
                            <h5 className="fw-semibold mb-3 text-warning">Quick Links</h5>
                            <ul className="list-unstyled text-light opacity-75">
                                <li>Gift Sets</li>
                                <li>Ingredients</li>
                                <li>Contacts</li>
                            </ul>
                        </div>

                        {/* Social */}
                        <div className="col-12 col-md-6 col-lg-2">
                            <h5 className="fw-semibold mb-3 text-warning">Follow Us</h5>

                            <div className="d-flex gap-3">
                                <img src="./images/facebookimg.png" alt="Facebook" className="rounded-circle" width="40" height="40" style={{ background: "#fff", padding: "6px" }} />
                                <img src="./images/instimg.png" alt="Instagram" className="rounded-circle" width="40" height="40" style={{ background: "#fff", padding: "6px" }} />
                                <img src="./images/youtubeimg.avif" alt="YouTube" className="rounded-circle" width="40" height="40" style={{ background: "#fff", padding: "6px" }} />
                            </div>
                        </div>

                        {/* Subscribe */}
                        <div className="col-12 col-lg-3">
                            <h5 className="fw-semibold mb-3">
                                Subscribe to get latest news and offers
                            </h5>

                            <input
                                type="email"
                                placeholder="Email*"
                                className="form-control mb-3 text-white"
                                style={{ background: "#626364ff", border: "none" }}
                            />

                            <button
                                className="btn w-100 text-white"
                                style={{ background: "linear-gradient(90deg,#ffb347,#ff6a00)" }}
                            >
                                SUBSCRIBE
                            </button>
                        </div>

                    </div>

                    <hr className="border-secondary mt-5" />
                    <p className="text-center text-light opacity-75 mb-0">
                        © {new Date().getFullYear()} Naturel. All Rights Reserved.
                    </p>
                </div>
            </footer>
        </>

    );
};

export default Contacts;