// About page

import "./About.css";

const About = () => {
    return (
        <>
            {/* About Banner Section */}
            <section className="banner2-section">
                <div className="banner2-wrapper">
                    <img
                        src="./images/aboutbgimg.webp"
                        alt="Banner"
                        className="banner2-img"
                    />

                    {/* Text Over Image */}
                    <div className="banner2-content">
                        <h1 className="banner2-title">AboutNaturel</h1>
                    </div>
                </div>
            </section>
            {/* Our Philosophy Section */}
            <section className="container my-3 p-5 mx-auto">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <img
                            src="./images/aboutimg1.png"
                            className="img-fluid rounded-4"
                            alt="philosophy"
                        />
                    </div>

                    <div className="col-md-6">
                        <h2 className="fw-bold mb-4 text-decoration-underline">Our Philosophy</h2>
                        <p className="mb-3">
                            Welcome to Naturel Is, your #1 all-natural cosmetics supplier. We offer a wide
                            variety of high-grade skin care products created with only eco-friendly and organic
                            ingredients. Every ingredient is carefully selected to comply with our high standards
                            of quality, ensure best results, and meet environmental requirements.
                        </p>
                        <p className="mb-3">
                            Naturel Is offers a wide range of skincare, makeup, and body care solutions including for
                            those with allergies, sensitivities, or who simply want clean, cruelty-free, and effective
                            products.
                        </p>
                        <p>
                            Our products DO NOT contain chemicals, parabens, sulfates, Bismuth Oxychloride, synthetic
                            fragrance, and animal-tested ingrdients.
                        </p>
                    </div>

                </div>
            </section>
            {/* Our Mission Section */}
            <section className="container my-3 p-5 mx-auto">
                <div className="row align-items-center">
                    <div className="col-md-6">
                        <h2 className="fw-bold mb-4 text-decoration-underline">Our Mission</h2>
                        <p className="mb-3">
                            Our mission is to create the final product using as few ingredients as possible, making them
                            as organic as possible and minimizing the use of processed ingredients without compromising the
                            quality.
                        </p>
                        <p className="mb-3">
                            We artistically produce our hand-made cosmetics in small batches without using parabens, synthetic
                            flavors or preservatives, nanoparticles, gasoline products, or other ingredients bad for your health.
                            As we look for high-quality ingredients, our clients have found that our products can help reduce
                            such inflammatory conditions as acne, smooth out wrinkles, heal sunburns, and stop cracking and bleeding
                            on your hands.
                        </p>
                        <p className="fw-semibold">
                            Don't settle for less.
                        </p>
                    </div>

                    <div className="col-md-6">
                        <img
                            src="./images/missionimg.avif"
                            className="img-fluid rounded-4"
                            alt="philosophy"
                        />
                    </div>

                </div>
            </section>
            {/* Certifications & Beliefs */}
            <section className="py-5 mt-4 bg-light mb-4">
                <div className="container text-center mx-auto">

                    <h2 className="fw-bold mb-3 text-decoration-underline">
                        Certifications & Beliefs
                    </h2>

                    <p className="text-muted mb-5">
                        All of our philosophies and beliefs are reaffirmed by national certificates and awards.
                    </p>

                    <div className="row g-4">

                        <div className="col-md-3">
                            <img src="./images/Certificate1.png" className="img-fluid cert-img" alt="Certificates 1" />
                            <h5 className="mt-3 fst-italic">BDIH Certified Products</h5>
                        </div>

                        <div className="col-md-3">
                            <img src="./images/Certificate2.png" className="img-fluid cert-img" alt="Certificates 2" />
                            <h5 className="mt-3 fst-italic">NATRE Certified Cosmetics</h5>
                        </div>

                        <div className="col-md-3">
                            <img src="./images/Certificate3.png" className="img-fluid cert-img" alt="Certificates 3" />
                            <h5 className="mt-3 fst-italic">Organic Farming Extracts</h5>
                        </div>

                        <div className="col-md-3">
                            <img src="./images/Certificate4.png" className="img-fluid cert-img" alt="Certificates 4" />
                            <h5 className="mt-3 fst-italic">Vegan Care Products</h5>
                        </div>
                    </div>
                </div>
            </section>
            {/* Contacts Section */}
            <section className="contacts-section py-5 mb-5">
                <div className="container px-5 ms-5">
                    <div className="row align-items-center">

                        {/* Left Content */}
                        <div className="col-md-6 text-center text-md-start mb-4 mb-md-0">
                            <h2 className="contacts-title">Contacts</h2>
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

export default About;
