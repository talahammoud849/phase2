import React, { useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useParams } from "react-router-dom";
import { Heart, Menu, Minus, Plus, ShoppingCart, Trash2, X } from "lucide-react";
import { formatPrice, products, ratingStars } from "./data";

function Navbar({ cartCount }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={close}>
          SmartTech
        </Link>
        <button className="navbar-toggler" type="button" onClick={() => setOpen((value) => !value)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
          <ul className="navbar-nav ms-auto">
            {[
              ["/", "Home"],
              ["/products", "Products"],
              ["/about", "About"],
              ["/cart", "Cart"],
            ].map(([to, label]) => (
              <li className="nav-item" key={to}>
                <NavLink className="nav-link" to={to} onClick={close}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Footer({ full = false }) {
  if (!full) {
    return (
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; 2026 Smart Tech Store | All Rights Reserved</p>
      </footer>
    );
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Smart Tech Store</h3>
            <p>Your trusted source for smart technology</p>
          </div>
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/products">All Products</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/cart">Shopping Cart</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Contact</h4>
            <p>Email: info@techhub.com</p>
            <p>Phone: +961 1 234 567</p>
            <p>Beirut, Lebanon</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Smart Tech Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">
      <img src={product.image} className="product-img" alt={product.name} />
      <div className="product-body">
        <div>
          <h6 className="product-title">{product.name}</h6>
          <p className="product-price">{formatPrice(product.price)}</p>
          <div className="product-rating">
            <span className="stars">{ratingStars(product.rating)}</span> ({product.reviews})
          </div>
        </div>
        <div className="product-actions">
          <Link to={`/products/${product.id}`} className="btn-view-details">View Details</Link>
          <button className="btn-add-cart" onClick={() => onAddToCart(product)}>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

function Home({ onAddToCart }) {
  const featuredProducts = products.filter((product) =>
    ["iphone-15-pro", "samsung-galaxy-s24", "apple-watch-series-9", "google-nest-hub"].includes(product.id)
  );

  return (
    <>
      <section id="home" className="text-center py-5">
        <div className="container hero-content animate-fade-in">
          <h1 className="display-4 fw-bold">Welcome to Smart Tech Store</h1>
          <p className="lead">Discover the latest gadgets and smart devices</p>
          <a href="#products" className="btn btn-primary btn-lg">Shop Now</a>
        </div>
      </section>

      <section id="products" className="py-5">
        <div className="container">
          <h2 className="section-title text-center">Featured Products</h2>
          <p className="section-subtitle text-center">Check out our latest collection</p>
          <div className="row g-4">
            {featuredProducts.map((product) => (
              <div className="col-md-3" key={product.id}>
                <div className="card h-100">
                  <img src={product.image} className="card-img-top" alt={product.name} />
                  <div className="card-body text-center">
                    <h5>{product.shortName || product.name}</h5>
                    <p className="price">{formatPrice(product.price)}</p>
                    <button className="btn btn-dark" onClick={() => onAddToCart(product)}>Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="py-5">
        <div className="container">
          <h2 className="section-title text-center">Why Choose Us</h2>
          <p className="section-subtitle text-center">We provide the best service for our customers</p>
          <div className="row text-center">
            {[
              ["🚀 Fast Delivery", "Get your products quickly and safely."],
              ["💳 Secure Payment", "All transactions are protected and secure."],
              ["⭐ Top Quality", "We provide only the best tech products."],
            ].map(([title, text]) => (
              <div className="col-md-4" key={title}>
                <div className="feature-box">
                  <h4>{title}</h4>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-5">
        <div className="container">
          <h2 className="section-title text-center">Contact Us</h2>
          <p className="section-subtitle text-center">We'd love to hear from you</p>
          <div className="row justify-content-center">
            <div className="col-md-6">
              <form>
                <input type="text" className="form-control mb-3" placeholder="Your Name" />
                <input type="email" className="form-control mb-3" placeholder="Your Email" />
                <textarea className="form-control mb-3" rows="4" placeholder="Message"></textarea>
                <button className="btn btn-primary w-100">Send Message</button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Products({ onAddToCart }) {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(1500);
  const [minimumRating, setMinimumRating] = useState(0);

  const categories = ["Smartphones", "Smartwatches", "Laptops", "Accessories"];
  const filteredProducts = products.filter((product) => {
    const categoryMatch = !selectedCategories.length || selectedCategories.includes(product.category);
    const priceMatch = product.price <= maxPrice;
    const ratingMatch = product.rating >= minimumRating;
    return categoryMatch && priceMatch && ratingMatch;
  });

  function toggleCategory(category) {
    setSelectedCategories((current) =>
      current.includes(category) ? current.filter((item) => item !== category) : [...current, category]
    );
  }

  return (
    <>
      <PageHeader title="Our Products" subtitle="Browse all smart devices" />
      <div className="container py-5">
        <div className="row">
          <aside className="col-md-3">
            <div className="filter-section">
              <h5 className="filter-title">Filters</h5>
              <div className="filter-group">
                <h6>Category</h6>
                {categories.map((category) => (
                  <label className="form-check" key={category}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                    />
                    <span className="form-check-label">{category}</span>
                  </label>
                ))}
              </div>
              <div className="filter-group">
                <h6>Price</h6>
                <input
                  type="range"
                  className="form-range"
                  min="0"
                  max="1500"
                  value={maxPrice}
                  onChange={(event) => setMaxPrice(Number(event.target.value))}
                />
                <div className="price-display">$0 - {formatPrice(maxPrice)}</div>
              </div>
              <div className="filter-group">
                <h6>Rating</h6>
                {[5, 4].map((rating) => (
                  <label className="form-check" key={rating}>
                    <input
                      className="form-check-input"
                      type="checkbox"
                      name="rating"
                      checked={minimumRating === rating}
                      onChange={() => setMinimumRating(minimumRating === rating ? 0 : rating)}
                    />
                    <span className="form-check-label">{ratingStars(rating)}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>
          <main className="col-md-9">
            <div className="row g-4">
              {filteredProducts.map((product) => (
                <div className="col-md-4" key={product.id}>
                  <ProductCard product={product} onAddToCart={onAddToCart} />
                </div>
              ))}
            </div>
          </main>
        </div>
      </div>
    </>
  );
}

function ProductDetails({ onAddToCart }) {
  const { productId } = useParams();
  const product = products.find((item) => item.id === productId) || products[0];
  const [quantity, setQuantity] = useState(1);
  const [storage, setStorage] = useState("256GB");
  const [color, setColor] = useState("#000");
  const [activeTab, setActiveTab] = useState("desc");
  const [wishlist, setWishlist] = useState(false);
  const relatedProducts = products.filter((item) => item.id !== product.id).slice(0, 2);

  return (
    <div className="container product-container">
      <div className="row">
        <div className="col-md-6">
          <div className="product-images">
            <img src={product.image} className="main-image" alt={product.name} />
            <div className="thumbnail-container">
              {[1, 2, 3].map((item) => (
                <button className="thumbnail-button active" key={item}>
                  <img src={product.image} className="thumbnail" alt={`${product.name} thumbnail ${item}`} />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="product-info">
            <h1 className="product-title">{product.name}</h1>
            <div className="product-rating">
              <span className="stars">{ratingStars(product.rating)}</span>
              <span className="review-count"> ({product.reviews} reviews)</span>
            </div>
            <div className="price-section">
              <div className="price-main">{formatPrice(product.price)}</div>
              {product.originalPrice && <small className="price-original">{formatPrice(product.originalPrice)}</small>}
              {product.originalPrice && (
                <span className="price-savings">Save {formatPrice(product.originalPrice - product.price)}</span>
              )}
            </div>
            <div className="product-description">
              {product.description || `${product.name} brings reliable performance, modern design, and excellent value.`}
            </div>
            <div className="options-section">
              <div className="option-group">
                <label className="option-label">Storage</label>
                <div className="storage-options">
                  {["128GB", "256GB", "512GB"].map((option) => (
                    <button
                      className={`storage-btn ${storage === option ? "active" : ""}`}
                      onClick={() => setStorage(option)}
                      key={option}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
              <div className="option-group">
                <label className="option-label">Color</label>
                <div className="color-options">
                  {["#000", "#ccc", "#777"].map((option) => (
                    <button
                      className={`color-btn ${color === option ? "active" : ""}`}
                      style={{ background: option }}
                      onClick={() => setColor(option)}
                      aria-label={`Choose color ${option}`}
                      key={option}
                    />
                  ))}
                </div>
              </div>
              <div className="option-group">
                <label className="option-label">Quantity</label>
                <div className="quantity-section">
                  <button className="quantity-btn" onClick={() => setQuantity((value) => Math.max(1, value - 1))}>
                    <Minus size={16} />
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    className="quantity-input"
                    min="1"
                    onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
                  />
                  <button className="quantity-btn" onClick={() => setQuantity((value) => value + 1)}>
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            </div>
            <div className="action-buttons">
              <button className="add-to-cart-btn" onClick={() => onAddToCart(product, quantity)}>
                🛒 Add to Cart
              </button>
              <button className={`wishlist-btn ${wishlist ? "active" : ""}`} onClick={() => setWishlist((value) => !value)}>
                ♡ {wishlist ? "Added to Wishlist" : "Add to Wishlist"}
              </button>
            </div>
            <div className="features-section">
              <ul className="features-list">
                {(product.features || ["Premium build quality", "Fast performance", "Long battery life", "Warranty included"]).map(
                  (feature) => (
                    <li className="feature-item" key={feature}><span className="feature-icon">✓</span>{feature}</li>
                  )
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <section className="tabs-section">
        <div className="nav nav-tabs">
          {[
            ["desc", "Description"],
            ["specs", "Specifications"],
            ["reviews", "Reviews"],
          ].map(([id, label]) => (
            <button className={`nav-link ${activeTab === id ? "active" : ""}`} onClick={() => setActiveTab(id)} key={id}>
              {label}
            </button>
          ))}
        </div>
        <div className="tab-content">
          {activeTab === "desc" && (
            <p>High-performance smartphone with advanced features and premium build quality. The iPhone 15 Pro represents the pinnacle of smartphone technology with cutting-edge innovations.</p>
          )}
          {activeTab === "specs" && (
            <p><strong>Display:</strong> 6.1" Super Retina XDR with ProMotion<br /><strong>Processor:</strong> A17 Pro chip with 6-core CPU<br /><strong>Camera:</strong> 48MP Main, 12MP Ultra Wide, 12MP Telephoto<br /><strong>Storage:</strong> 128GB/256GB/512GB options<br /><strong>Connectivity:</strong> 5G, Wi-Fi 6E, Bluetooth 5.3<br /><strong>Battery:</strong> All-day battery life with fast charging</p>
          )}
          {activeTab === "reviews" && (
            <>
              <p><strong>Customer Reviews:</strong></p>
              <p>⭐⭐⭐⭐⭐ <em>"Amazing phone! The camera quality is outstanding and the performance is incredibly fast."</em> - Sarah K.</p>
              <p>⭐⭐⭐⭐⭐ <em>"Best iPhone I've ever owned. The titanium finish feels premium and the battery life is impressive."</em> - Mike R.</p>
              <p>⭐⭐⭐⭐⭐ <em>"Worth every penny! The A17 Pro chip makes everything run smoothly."</em> - Jennifer L.</p>
            </>
          )}
        </div>
      </section>

      <section className="related-section">
        <div className="container">
          <h3 className="related-title">You Might Also Like</h3>
          <div className="related-products-grid">
            {[
              products.find((item) => item.id === "airpods-pro"),
              products.find((item) => item.id === "apple-watch-series-9"),
            ].map((item) => (
              <div className="related-product-card" key={item.id}>
                <img src={item.image} className="related-product-img" alt={item.name} />
                <div className="related-product-body">
                  <h6 className="related-product-title">{item.shortName || item.name}</h6>
                  <p className="related-product-price">{formatPrice(item.price)}</p>
                  <Link to={`/products/${item.id}`} className="view-product-btn">View Details</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function About() {
  const values = [
    ["⚑", "Quality First", "We only partner with reputable brands and thoroughly test every product before adding it to our catalog."],
    ["🤝", "Customer Focus", "Your satisfaction is our top priority. We offer expert advice, easy returns, and dedicated support."],
    ["🚀", "Innovation", "We stay ahead of technology trends to bring you the latest and greatest smart tech products."],
    ["💰", "Best Value", "We offer competitive pricing, frequent deals, and bundle packages to ensure you get the best value."],
  ];
  const team = [
    ["Ali Hassan", "CEO & Founder", "Tech enthusiast with 15+ years in the industry."],
    ["Sarah Khalil", "Chief Technology Officer", "Former Apple engineer ensuring we offer innovative products."],
    ["Micheal Saad", "Marketing Director", "Expert in digital marketing and customer experience."],
    ["Layla Rached", "Customer Support Lead", "Dedicated to solving customer concerns quickly and effectively."],
  ];

  return (
    <>
      <section className="about-hero">
        <div className="container">
          <h1>About Smart Tech Store</h1>
          <p>Your Trusted Partner in Smart Technology</p>
        </div>
      </section>
      <main className="about-content">
        <div className="container">
          <div className="about-grid">
            <div className="about-text">
              <h2>Our Story</h2>
              <p>Founded in 2020, Smart Tech Store has become the premier destination for smart technology enthusiasts and everyday consumers alike. We started with a simple mission: to make cutting-edge technology accessible to everyone.</p>
              <p>What began as a small online store has grown into a comprehensive platform offering the latest smartphones, smart home devices, wearables, and accessories from the world's leading brands.</p>
              <p>Our team of tech experts carefully curates every product in our inventory, ensuring that we only offer devices that meet our high standards for quality, innovation, and value.</p>
            </div>
            <div className="about-image">
              <img src="/images/team/team.png" alt="Smart Tech Store team" />
            </div>
          </div>
          <section className="mission-values">
            <h2>Our Mission & Values</h2>
            <div className="values-grid">
              {values.map(([icon, title, text]) => (
                <div className="value-card" key={title}>
                  <div className="value-icon">{icon}</div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="team-section">
            <h2>Meet Our Team</h2>
            <div className="team-grid">
              {team.map(([name, role, bio]) => (
                <div className="team-member" key={name}>
                  <div className="member-photo">
                    <img src="/images/team/team.png" alt={name} />
                  </div>
                  <h3>{name}</h3>
                  <p className="member-title">{role}</p>
                  <p className="member-bio">{bio}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

function Cart({ cart, onRemoveFromCart }) {
  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  return (
    <>
      <section className="cart-header">
        <div className="container">
          <h2>Your Shopping Cart</h2>
        </div>
      </section>
      <div className="container cart-content">
        <div className="row">
          <div className="col-md-8">
            {cart.length ? (
              cart.map((item) => (
                <div className="cart-item" key={item.cartId}>
                  <img src={item.image} className="cart-item-image" alt={item.name} />
                  <div className="cart-item-details">
                    <h6 className="cart-item-name">{item.name}</h6>
                    <p className="cart-item-price">{formatPrice(item.price)} x {item.quantity}</p>
                  </div>
                  <button className="cart-item-remove" onClick={() => onRemoveFromCart(item.cartId)}>
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <div className="empty-cart">
                <ShoppingCart className="empty-cart-icon" size={64} />
                <h3 className="empty-cart-title">Your cart is empty</h3>
                <p className="empty-cart-text">Start browsing our latest smart devices and accessories.</p>
                <Link className="empty-cart-btn" to="/products">Shop Products</Link>
              </div>
            )}
          </div>
          <div className="col-md-4">
            <div className="cart-summary">
              <h5 className="summary-title">Order Summary</h5>
              <div className="summary-total">
                <div className="total-label">Total Amount</div>
                <div className="total-amount">{formatPrice(total)}</div>
              </div>
              <button className="checkout-btn" disabled={!cart.length}>Proceed to Checkout</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container page-content animate-fade-in">
        <h2 className="fw-bold">{title}</h2>
        <p className="lead">{subtitle}</p>
      </div>
    </section>
  );
}

export default function App() {
  const location = useLocation();
  const [cart, setCart] = useState([
    { ...products[0], cartId: "initial-iphone", quantity: 1 },
    { ...products[9], cartId: "initial-airpods", quantity: 2 },
    { ...products[3], cartId: "initial-watch", quantity: 1 },
  ]);

  function addToCart(product, quantity = 1) {
    setCart((current) => [
      ...current,
      { ...product, quantity, cartId: `${product.id}-${Date.now()}` },
    ]);
  }

  function removeFromCart(cartId) {
    setCart((current) => current.filter((item) => item.cartId !== cartId));
  }

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <Navbar cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Home onAddToCart={addToCart} />} />
        <Route path="/products" element={<Products onAddToCart={addToCart} />} />
        <Route path="/products/:productId" element={<ProductDetails onAddToCart={addToCart} />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart cart={cart} onRemoveFromCart={removeFromCart} />} />
      </Routes>
      <Footer full={location.pathname === "/about"} />
    </div>
  );
}
