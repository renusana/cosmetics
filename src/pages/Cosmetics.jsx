// Cosmetics page

import "./Cosmetics.css";
import { Link } from "react-router-dom";

const Cosmetics = () => {
    return (
        <>
            {/* Cosmetics Banner Section */}
            <section className="banner-section mb-4">
                <div className="banner-wrapper">
                    <img
                        src="./images/cosmeticsbannerimg.jpg"
                        alt="Banner"
                        className="banner-img"
                    />

                    {/* Text Over Image */}
                    <div className="banner-content">
                        <h1 className="banner-title">Cosmetics</h1>
                    </div>
                </div>
            </section>
            {/* Best Sellers Section */}
            <section className="container my-5 bg-light p-5">
                <h2 className="text-center mb-5 text-decoration-underline">Our Best Sellers</h2>

                <div className="row justify-content-center">

                    {/* Card 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3">
                            <img
                                src="./images/creamimg.png"
                                className="card-img-top"
                                alt="Product 1"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Scent-Free Day Care Cream</h5>
                                <p className="card-text fw-semibold">₹1250</p>
                                <button className="btn btn-warning rounded-4 px-3">Buy Now</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3">
                            <img
                                src="./images/lipstickimg.png"
                                className="card-img-top"
                                alt="Product 2"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Fruit Pigmented Lipstick</h5>
                                <p className="card-text fw-semibold">₹1050</p>
                                <button className="btn btn-warning rounded-4 px-3">Buy Now</button>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3">
                            <img
                                src="./images/oilimg.png"
                                className="card-img-top"
                                alt="Product 3"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Naturel Is Recovery Face Oil</h5>
                                <p className="card-text fw-semibold">₹1150</p>
                                <button className="btn btn-warning rounded-4 px-3">Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* All Cosmetics */}
            <section className="container my-5 bg-light p-5">
                <h2 className="text-center mb-5 text-decoration-underline">All Cosmetics</h2>
                <ul className="nav nav-tabs justify-content-center mb-4 gap-5">
                    <li className="nav-item">
                        <button
                            className="nav-link active text-dark"
                            data-bs-toggle="tab"
                            data-bs-target="#makeup"
                        >
                            Makeup
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className="nav-link text-dark"
                            data-bs-toggle="tab"
                            data-bs-target="#skincare"
                        >
                            Skincare
                        </button>
                    </li>

                    <li className="nav-item">
                        <button
                            className="nav-link text-dark"
                            data-bs-toggle="tab"
                            data-bs-target="#hairbody"
                        >
                            HairBody
                        </button>
                    </li>
                    <li className="nav-item">
                        <button
                            className="nav-link text-dark"
                            data-bs-toggle="tab"
                            data-bs-target="#starter"
                        >
                            Starter
                        </button>
                    </li>
                </ul>

                <div className="tab-content">
                    <div className="tab-pane fade show active" id="makeup">
                        <div className="row justify-content-center">

                            {/* makeup cards */}
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/coconutlipstick.webp"
                                        className="card-img-top"
                                        alt="Product 3"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Coconut Lipstick</h5>
                                        <p className="card-text fw-semibold">₹2499</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/crushbronzerimg.jpg"
                                        className="card-img-top"
                                        alt="Product 1"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Macadamia Crush Bronzer</h5>
                                        <p className="card-text fw-semibold">₹2999</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/lipstickimg.png"
                                        className="card-img-top"
                                        alt="Product 2"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Fruit Pigmented Lipstick</h5>
                                        <p className="card-text fw-semibold">₹1050</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="tab-pane fade" id="skincare">
                        {/* skincare cards */}
                        <div className="row justify-content-center">

                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/moistimg.avif"
                                        className="card-img-top"
                                        alt="Product 3"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Activate ME Face Moisturizer</h5>
                                        <p className="card-text fw-semibold">₹2090</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/Mefaceoil.webp"
                                        className="card-img-top"
                                        alt="Product 1"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Recover ME Face Oil</h5>
                                        <p className="card-text fw-semibold">₹1799</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/oilimg.png"
                                        className="card-img-top"
                                        alt="Product 2"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Naturel Is Recovery Face Oil</h5>
                                        <p className="card-text fw-semibold">₹1150</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="tab-pane fade" id="hairbody">
                        {/* hair body cards */}
                        <div className="row justify-content-center">

                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/coffeescrubimg.jpg"
                                        className="card-img-top"
                                        alt="Product 3"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Buff ME Sugar Coffee Scrub</h5>
                                        <p className="card-text fw-semibold">₹2499</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/nailcream.webp"
                                        className="card-img-top"
                                        alt="Product 1"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Nourish ME Hand & Nail Cream</h5>
                                        <p className="card-text fw-semibold">₹1499</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/scentimg.webp"
                                        className="card-img-top"
                                        alt="Product 2"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Scent-Free Day Care Cream</h5>
                                        <p className="card-text fw-semibold">₹1250</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="tab-pane fade" id="starter">
                        {/* starter kits cards */}
                        <div className="row justify-content-center">

                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/starterkit1.webp"
                                        className="card-img-top"
                                        alt="Product 3"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Mineral Starter Kit</h5>
                                        <p className="card-text fw-semibold">₹3150</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/superfoodimg.webp"
                                        className="card-img-top"
                                        alt="Product 1"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Nourished Superfood Skin Set</h5>
                                        <p className="card-text fw-semibold">₹1260</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 mb-4">
                                <div className="card text-center p-3">
                                    <img
                                        src="./images/starterkit2.webp"
                                        className="card-img-top"
                                        alt="Product 2"
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">Mineral Starter Kits</h5>
                                        <p className="card-text fw-semibold">₹4650</p>
                                        <Link to="/cart" className="btn btn-warning rounded-4 px-3">Add to Cart</Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Footer Section */}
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

export default Cosmetics;
