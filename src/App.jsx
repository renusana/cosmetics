// Set up routing

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Cosmetics from "./pages/Cosmetics.jsx";
import Gifts from "./pages/GiftSets.jsx";
import Ingredients from "./pages/Ingredients.jsx";
import Cart from "./pages/Cart.jsx";
import WishList from "./pages/WishList.jsx";
import BuyNow from "./pages/BuyNow.jsx";
import Contacts from "./pages/Contacts.jsx";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/cosmetics" element={<Cosmetics />} />
          <Route path="/giftsets" element={<Gifts />} />
          <Route path="/ingredients" element={<Ingredients />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<WishList />} />
          <Route path="/buynow" element={<BuyNow />} />
          <Route path="/contacts" element={<Contacts />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
