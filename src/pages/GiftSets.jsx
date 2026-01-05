// Gift sets page

import "./GiftSets.css"

const Gifts = () => {
    return (
        <>
            {/* Gift Sets Banner Section */}
            <section className="banner1-section mb-4">
                <div className="banner1-wrapper">
                    <img
                        src="./images/giftbackgroundimg.jpg"
                        alt="Banner"
                        className="banner1-img"
                    />

                    {/* Text Over Image */}
                    <div className="banner1-content">
                        <h1 className="banner1-title">GiftSets</h1>
                    </div>
                </div>
            </section>
            {/* Brush Section */}
            <section className="container-fluid mt-5 mb-5">
                <div className="container">
                    <div className="row justify-content-center mt-4">

                        {/* Card 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="card text-center p-3">
                                <img
                                    src="./images/Brushimg1.png"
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
                                    src="./images/Brushimg2.png"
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
                                    src="./images/Brushimg3.png"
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


export default Gifts;
