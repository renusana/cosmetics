// Ingredients page

import "./Ingredients.css";

const Ingredients = () => {
    return (
        <>
            {/* Ingredients Banner Section */}
            <section className="banner3-section">
                <div className="banner3-wrapper">
                    <img
                        src="./images/ingredientsbgimg.jpg"
                        alt="Banner"
                        className="banner3-img"
                    />

                    {/* Text Over Image */}
                    <div className="banner3-content">
                        <h1 className="banner3-title">Ingredients</h1>
                    </div>
                </div>
            </section>
            {/* Our Ingredients Section – 1 */}
            <section className="container my-5 px-3 px-md-5">
                <div className="row align-items-center gy-4">

                    {/* Image */}
                    <div className="col-12 col-md-6 text-center">
                        <img
                            src="./images/ingredientsimg1.avif"
                            className="img-fluid rounded-4"
                            alt="Ingredients"
                        />
                    </div>

                    {/* Content */}
                    <div className="col-12 col-md-6">
                        <p>
                            Our products are as good as the ingredients they comprise. We make every
                            effort to use only clear, pure ingredients which maintain a low accumulated
                            toxic load and create a long-lasting positive effect on the skin.
                        </p>

                        <p>
                            To help clients make a wise choice, we publish a complete list of ingredients
                            for each product on our website.
                        </p>

                        <p>
                            Our products DO NOT contain chemicals, parabens, sulfates, synthetic fragrance,
                            or animal-tested ingredients.
                        </p>
                    </div>

                </div>
            </section>

            {/* Our Ingredients Section – 2 */}
            <section className="container my-5 px-3 px-md-5">
                <div className="row align-items-center gy-4">

                    {/* Content */}
                    <div className="col-12 col-md-6 order-2 order-md-1">
                        <p>
                            We don't ever like to say No, but our products contain NO animal testing,
                            NO parabens, NO talc, NO nanoparticles, NO chemicals, and NO sulfates.
                        </p>

                        <p>
                            We use water, organic floral hydrosols, aloe vera juice, fermented rice water,
                            and organic teas as base ingredients.
                        </p>

                        <p className="fw-semibold">
                            Don't settle for less.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="col-12 col-md-6 order-1 order-md-2 text-center">
                        <img
                            src="./images/ingredientsimg2.jpg"
                            className="img-fluid rounded-4"
                            alt="Ingredients"
                        />
                    </div>

                </div>
            </section>

            {/* ===== Ingredients Section ===== */}
            <section className="py-5 bg-light mt-4 container-fluid mb-5">
                <div className="container text-center">

                    <h2 className="fw-bold mb-2 text-decoration-underline mb-4">Ingredients</h2>
                    <p className="text-muted mb-5">
                        Explore and enjoy the latest innovation in superfood ingredients! These superfoods will change your thinking about beauty.
                    </p>

                    <div className="row g-4">

                        {[
                            { src: "./images/coconutimg.jpg", name: "Coconut Water" },
                            { src: "./images/gojiberryimg.avif", name: "Goji Berry" },
                            { src: "./images/rosehipimg.jpg", name: "Rosehip Oil" },
                            { src: "./images/limeimg.webp", name: "Lime Oil" },
                            { src: "./images/greenteaimg.jpg", name: "Green Tea" },
                            { src: "./images/cacaoimg.jpg", name: "Cacao" },
                            { src: "./images/mangoimg.jpg", name: "Mango Butter" },
                            { src: "./images/avacadoimg.jpg", name: "Avocado Oil" },
                            { src: "./images/kakadoplumimg.webp", name: "Kakadu Plum" },
                        ].map((item, index) => (
                            <div key={index} className="col-12 col-md-6 col-lg-4">
                                <img
                                    src={item.src}
                                    alt={item.name}
                                    className="shadow mb-3 rounded-circle ingredient-img"
                                />
                                <h5>{item.name}</h5>
                            </div>
                        ))}

                    </div>

                    <div className="mt-5">
                        <button className="btn btn-outline-warning px-4 rounded-4">
                            See All Ingredients
                        </button>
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

export default Ingredients;