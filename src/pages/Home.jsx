import "./Home.css";
import { Link } from "react-router-dom";

const Home = () => {
    return (
        <>
            {/* Home Hero Section */}
            <section className="hero-section">
                <div className="overlay-content">
                    <h1>Naturel Is</h1>
                    <p>100% natural skin & body care solutions</p>
                    <Link to="/cosmetics" className="btn banner-btn">CHOOSE COSMETICS</Link>
                </div>
            </section>

            {/* Our Philosophy Section */}
            <section className="container my-3 p-5 mx-auto">
                <div className="row align-items-center">

                    <div className="col-md-6">
                        <img
                            src="./images/philosophyimg.jpg"
                            className="img-fluid rounded-4"
                            alt="philosophy"
                        />
                    </div>

                    <div className="col-md-6">
                        <h2 className="fw-bold mb-3 text-decoration-underline">Our Philosophy</h2>
                        <p>
                            Welcome to Naturel Is, your #1 all-natural cosmetics supplier. We offer a wide
                            variety of high-grade skin care products created with only eco-friendly and organic
                            ingredients. Every ingredient is carefully selected to comply with our high standards
                            of quality, ensure best results, and meet environmental requirements.
                        </p>
                        <p>
                            Naturel Is offers a wide range of skincare, makeup, and body care solutions including for
                            those with allergies, sensitivities, or who simply want clean, cruelty-free, and effective
                            products.
                        </p>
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
                                <p className="card-text fw-bold">₹1250</p>
                                <button className="btn btn-warning rounded-4">Buy Now</button>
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
                                <p className="card-text fw-bold">₹1050</p>
                                <button className="btn btn-warning rounded-4">Buy Now</button>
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
                                <p className="card-text fw-bold">₹1150</p>
                                <button className="btn btn-warning rounded-4">Buy Now</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Gift sections */}
            <section className="gift-section py-5 bg-danger-subtle">
                <div className="container text-center">

                    {/* Heading */}
                    <h2 className="mb-2 text-decoration-underline">Gift Sets</h2>
                    <div className="divider mx-auto mb-3"></div>
                    <p className="text-dark">
                        Check out our stylish gift sets with various modern designs — perfect for every taste,
                        made from recyclable and biodegradable materials
                    </p>

                    {/* Gift Cards Row */}
                    <div className="row mt-5">

                        {/* Card 1 */}
                        <div className="col-md-4 mb-4">
                            <div className="card border-0 p-3">
                                <img
                                    src="./images/gift1.png"
                                    className="card-img-top"
                                    alt="Brush Set"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Super Polished Deluxe Brush Set</h5>

                                </div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="col-md-4 mb-4">
                            <div className="card border-0 p-3">
                                <img
                                    src="./images/gift2.png"
                                    className="card-img-top"
                                    alt="Skin Set"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Super Sweet Superfood Skin Set</h5>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="col-md-4 mb-4">
                            <div className="card border-0 p-3">
                                <img
                                    src="./images/gift3.png"
                                    className="card-img-top"
                                    alt="Cream Set"
                                />
                                <div className="card-body">
                                    <h5 className="card-title">Face Care Cream Gift Set</h5>
                                </div>
                            </div>
                        </div>

                    </div>
                    {/* Button */}
                    <div className="d-flex align-item-center justify-content-center">
                        <button className="btn btn-warning mt-2 rounded-4">Shop Now</button>
                    </div>
                </div>
            </section>
            {/* Subscribe Section */}
            <section className="subscribe-section">
                <div className="subscribe-overlay">
                    <h2 className="subscribe-title">
                        Subscribe Now and get product samples for free!
                    </h2>

                    <div className="subscribe-box">
                        <input
                            type="email"
                            placeholder="Email"
                            className="subscribe-input"
                        />
                        <button className="subscribe-btn">SUBSCRIBE</button>
                    </div>
                </div>
            </section>
            {/* ===== Ingredients Section ===== */}
            <section className="py-5 bg-light mt-4 container-fluid">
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
                        <Link
                            to="/ingredients"
                            className="btn btn-outline-warning px-4 rounded-4"
                        >
                            See All Ingredients
                        </Link>
                    </div>
                </div>
            </section>
            {/* Certifications & Beliefs */}
            <section className="py-5 mt-4 bg-light">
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
            {/* Reviews Section */}
            <section className="p-5 mt-4">
                <div className="container text-center bg-danger-subtle p-5">

                    <h2 className="fw-bold mb-4 text-decoration-underline">Reviews</h2>

                    <div className="row g-5">

                        <div className="col-12 col-md-6 col-lg-4 p-2 bg-warning rounded-4">
                            <p className="fst-italic text-white">
                                "Naturel Is was an amazing discovery for me! Their organic masks feel great on my skin and make it really soft and hydrated.
                                Their stuff is hands down the best. And believe me, I've tried a lot of cosmetics. Now all my friends are using their creams,
                                lotions, and moisturizers as well. No wonder, as all the products are natural, organic, high-quality, effective, and very inexpensive."
                            </p>
                            <small className="text-dark fw-semibold">October 28,2023</small>
                            <h4 className="text-white fw-bold">Helen Stone</h4>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 p-2 bg-warning rounded-4">
                            <p className="fst-italic text-white">
                                "From now on Naturel Is will be the only cosmetics I use. Their organic face cream is light weight, has hydrating and smoothing ingredients along
                                with several plant-derived antioxidants and anti-irritants that help calm my super-sensitive skin.
                                And it's great of you that you offer gluten-free products, as I am allergic to that. I wish I knew about you earlier! "
                            </p>
                            <small className="text-dark fw-semibold">October 23,2023</small>
                            <h4 className="text-white fw-bold">Mary Sanders</h4>
                        </div>

                        <div className="col-12 col-md-6 col-lg-4 p-2 bg-warning rounded-4">
                            <p className="fst-italic text-white">
                                "My girlfriend is sensitive to perfume, and I was looking for fragrance-free cosmetics for her. I was suggested to go for Naturel Is, and she absolutely loved their products.
                                After she tried a daycare cream and some facial masks I gave her, she has bought the whole bunch of other products and now uses them daily. Thank you, guys, for making me SO happy!"
                            </p>
                            <small className="text-dark fw-semibold">October 16,2023</small>
                            <h4 className="text-white fw-bold">Alex Jackson</h4>
                        </div>

                    </div>
                </div>
            </section>
            {/* Blog Section */}
            <section className="py-5 mt-4">
                <div className="container">
                    {/* Section Heading */}
                    <h2 className="fw-bold text-center mb-5 text-decoration-underline">
                        Blog
                    </h2>

                    <div className="row align-items-center">

                        {/* Left Image */}
                        <div className="col-12 col-md-6 col-lg-6">
                            <img
                                src="./images/Blogimg.avif"
                                alt="Blog"
                                className="img-fluid rounded-4 shadow"
                            />
                        </div>

                        {/* Right Text */}
                        <div className="col-12 col-md-6 col-lg-6 mt-4 mt-md-0">
                            <small className="fs-6 mb-4 d-block">September 28, 2023 | Beauty Tips</small>
                            <h3 className="fw-semibold">8 Tips On How to Make Your Skin Glow</h3>
                            <p className="text-muted">
                                It might sound obvious, but you can't get fresh, smooth, and glowing skin without taking care of it daily.
                                And even such a simple task as cleansing has its Do's and Dont's. We've asked ten known beauty bloggers and
                                skincare experts for their advice. Here are their thoughts on the habits and products worth introducing introducing
                                your routine.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
            {/* Locations Section */}
            <section className="py-5 mt-4 bg-danger-subtle mb-5">
                <div className="container text-center">

                    <h2 className="fw-bold text-dark text-decoration-underline mb-2">Our Locations</h2>
                    <p className="text-dark mb-5">
                        Feel free to contact us for any business, media, or personal inquiries:
                    </p>

                    <div className="row g-5">

                        {/* Shop 1 */}
                        <div className="col-12 col-md-6 col-lg-6">
                            <h4 className="fw-semibold text-dark mb-3">Shop #1</h4>
                            <img
                                src="./images/Shop1.png"
                                className="img-fluid rounded-4 shadow"
                                alt="Shop 1"
                            />
                            <div className="d-flex align-item-center flex-column justify-content-center">
                                <p className="text-dark mt-3 fs-5">
                                    795 E Dragram, Tucson AZ, 85705, USA
                                </p>
                                <p className="text-dark mt-3 fs-5">
                                    +1 (234) 567 89 00
                                </p>
                                <p className="text-primary mt-3">
                                    naturel.is@email.com
                                </p>
                            </div>
                        </div>

                        {/* Shop 2 */}
                        <div className="col-12 col-md-6 col-lg-6">
                            <h4 className="fw-semibold text-dark mb-3">Shop #2</h4>
                            <img
                                src="./images/Shop2.png"
                                className="img-fluid rounded-4 shadow"
                                alt="Shop 2"
                            />
                            <div className="d-flex align-item-center flex-column justify-content-center">
                                <p className="text-dark mt-3 fs-5">
                                    200 E Main St., Phoenix AZ, 8512, USA
                                </p>
                                <p className="text-dark mt-3 fs-5">
                                    +1 (234) 567 89 01
                                </p>
                                <p className="text-primary mt-3">
                                    naturel.is@email.com
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Center Buttons */}
                    <div className="d-flex justify-content-center gap-3 mt-5">
                        <button className="btn btn-warning px-4 fw-semibold rounded-4">REQUEST A QUOTE</button>
                        <button className="btn btn-outline-warning px-4 fw-semibold rounded-4">LEARN MORE</button>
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

export default Home;
