// Wishlist page

import "./WishList.css";
import {Link} from "react-router-dom";

const WishList = () => {
    return (
        <>
            {/* Wishlist Section */}
            <section className="container my-5 bg-light p-5">
                <h2 className="text-center mb-5 text-decoration-underline">Wishlist Product</h2>

                <div className="row justify-content-center">

                    {/* Card 1 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/creamimg.png"
                                className="card-img-top"
                                alt="Product 1"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Scent-Free Day Care Cream</h5>
                                <p className="card-text fw-semibold">₹1250</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
                        </div>
                    </div>

                    {/* Card 2 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/lipstickimg.png"
                                className="card-img-top"
                                alt="Product 2"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Fruit Pigmented Lipstick</h5>
                                <p className="card-text fw-semibold">₹1050</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
                        </div>
                    </div>

                    {/* Card 3 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/oilimg.png"
                                className="card-img-top"
                                alt="Product 3"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Naturel Is Recovery Face Oil</h5>
                                <p className="card-text fw-semibold">₹1150</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
                        </div>
                    </div>
                </div>
                 <div className="row justify-content-center">

                    {/* Card 4 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/coconutlipstick.webp"
                                className="card-img-top"
                                alt="Product 4"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Coconut Lipstick</h5>
                                <p className="card-text fw-semibold">₹2499</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
                        </div>
                    </div>

                    {/* Card 5 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/moistimg.avif"
                                className="card-img-top"
                                alt="Product 5"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Activate ME Face Moisturizer</h5>
                                <p className="card-text fw-semibold">₹2090</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
                        </div>
                    </div>

                    {/* Card 6 */}
                    <div className="col-md-4 mb-4">
                        <div className="card text-center p-3 position-relative product-card">
                            {/* Wishlist Icon */}
                            <span className="wishlist-icon">
                                <i className="bi bi-heart"></i>
                            </span>

                            <img
                                src="./images/starterkit2.webp"
                                className="card-img-top"
                                alt="Product 6"
                            />
                            <div className="card-body">
                                <h5 className="card-title">Mineral Starter Kits</h5>
                                <p className="card-text fw-semibold">₹4650</p>
                                <Link to="/buynow" className="btn btn-warning rounded-4 px-3">Buy Now</Link>
                            </div>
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

export default WishList;