import React, { useState } from "react";
import "./App.css";

function App() {

  const [page, setPage] = useState("home")

  const coffees = [
    {
      name: "Cappuccino",
      price: "₹150",
      image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600"
    },
    {
      name: "Cold Coffee",
      price: "₹120",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600"
    },
    {
      name: "Espresso",
      price: "₹100",
      image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e76?w=600"
    },
    {
      name: "Cafe Latte",
      price: "₹180",
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600"
    },
    {
      name: "Mocha",
      price: "₹160",
      image: "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600"
    },
    {
      name: "Americano",
      price: "₹130",
      image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600"
    }
  ];

  const changePage = (newPage) => {
    setPage(newPage);
    window.scrollTo(0, 0);
  };

  return (

    <div className="website">

      {/* NAVBAR */}

      <nav className="navbar">

        <h2 className="logo">☕ BREW&BEAN</h2>

        <div className="nav-links">

          <button
            className={page === "home" ? "active" : ""}
            onClick={() => changePage("home")}
          >
            Home
          </button>

          <button
            className={page === "about" ? "active" : ""}
            onClick={() => changePage("about")}
          >
            About
          </button>

          <button
            className={page === "menu" ? "active" : ""}
            onClick={() => changePage("menu")}
          >
            Menu
          </button>

          <button
            className={page === "gallery" ? "active" : ""}
            onClick={() => changePage("gallery")}
          >
            Gallery
          </button>

          <button
            className={page === "contact" ? "active" : ""}
            onClick={() => changePage("contact")}
          >
            Contact
          </button>

        </div>

      </nav>


      {/* HOME PAGE */}

      {page === "home" && (

        <>

          <section className="hero">

            <div className="hero-content">

              <span>WELCOME TO BREW & BEAN</span>

              <h1>
                A Perfect Cup Of Coffee
                <br />
                For Your Perfect Day
              </h1>

              <p>
                Take a break and enjoy your favourite coffee.
                Freshly brewed with love.
              </p>

              <button
                className="main-btn"
                onClick={() => changePage("menu")}
              >
                Order Now
              </button>

            </div>

          </section>


          <section className="features">

            <div>
              <h3>☕ Fresh Coffee</h3>
              <p>Freshly brewed every day</p>
            </div>

            <div>
              <h3>🌿 Quality Beans</h3>
              <p>Premium coffee beans</p>
            </div>

            <div>
              <h3>❤️ Made With Love</h3>
              <p>Every cup is special</p>
            </div>

          </section>


          <section className="home-menu">

            <h2>Our Best Sellers</h2>

            <p className="subtitle">
              Taste the happiness in every cup
            </p>

            <div className="coffee-grid">

              {coffees.slice(0, 3).map((coffee, index) => (

                <div className="coffee-card" key={index}>

                  <img
                    src={coffee.image}
                    alt={coffee.name}
                  />

                  <h3>{coffee.name}</h3>

                  <p>{coffee.price}</p>

                  <button onClick={() => changePage("menu")}>
                    View Menu
                  </button>

                </div>

              ))}

            </div>

            <button
              className="main-btn"
              onClick={() => changePage("menu")}
            >
              View All Coffee
            </button>

          </section>


          <section className="offer">

            <h2>Special Coffee Offer!</h2>

            <p>
              Enjoy your favourite coffee with 20% OFF.
            </p>

            <button
              className="main-btn"
              onClick={() => changePage("menu")}
            >
              Explore Coffee
            </button>

          </section>

        </>

      )}


      {/* ABOUT PAGE */}

      {page === "about" && (

        <section className="page-section">

          <h1>About Our Coffee Shop</h1>

          <div className="about-content">

            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900"
              alt="Our Coffee Shop"
            />

            <div>

              <h2>Welcome To Brew & Bean</h2>

              <p>
                Brew & Bean is a beautiful coffee shop
                where every cup tells a story.
                We serve fresh coffee prepared with
                premium coffee beans and love.
              </p>

              <p>
                Our goal is to make every coffee
                experience memorable and enjoyable.
              </p>

              <h3>Fresh Coffee. Happy Life.</h3>

            </div>

          </div>

        </section>

      )}


      {/* MENU PAGE */}

      {page === "menu" && (

        <section className="page-section">

          <h1>Our Coffee Menu</h1>

          <p className="subtitle">
            Discover Your Favourite Coffee
          </p>

          <div className="coffee-grid">

            {coffees.map((coffee, index) => (

              <div className="coffee-card" key={index}>

                <img
                  src={coffee.image}
                  alt={coffee.name}
                />

                <h3>{coffee.name}</h3>

                <p>{coffee.price}</p>

                <button>
                  Order Now
                </button>

              </div>

            ))}

          </div>

        </section>

      )}


      {/* GALLERY PAGE */}

      {page === "gallery" && (

        <section className="page-section">

          <h1>Our Coffee Gallery</h1>

          <p className="subtitle">
            A Little Look Into Our Coffee World
          </p>

          <div className="gallery-grid">

            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=700"
              alt="Coffee Beans"
            />

            <img
              src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=700"
              alt="Coffee Cup"
            />

            <img
              src="https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=700"
              alt="Coffee Making"
            />

            <img
              src="https://images.unsplash.com/photo-1511920170033-f8396924c348?w=700"
              alt="Cafe Coffee"
            />

            <img
              src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700"
              alt="Latte Coffee"
            />

            <img
              src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=700"
              alt="Cafe Interior"
            />

          </div>

        </section>

      )}


      {/* CONTACT PAGE */}

      {page === "contact" && (

        <section className="page-section">

          <h1>Contact Us</h1>

          <p className="subtitle">
            We Would Love To Hear From You
          </p>

          <div className="contact-layout">

            <div className="contact-info">

              <h2>Get In Touch</h2>

              <p>📍 Bengaluru, India</p>

              <p>📞 +91 98765 43210</p>

              <p>✉️ hello@brewandbean.com</p>

              <p>🕒 Monday - Friday: 8 AM - 9 PM</p>

              <p>🕒 Saturday - Sunday: 9 AM - 10 PM</p>

            </div>


            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you! Your message has been received.");
              }}
            >

              <input
                type="text"
                placeholder="Your Name"
                required
              />

              <input
                type="email"
                placeholder="Your Email"
                required
              />

              <input
                type="text"
                placeholder="Subject"
                required
              />

              <textarea
                placeholder="Your Message"
                required
              />

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </section>

      )}


      {/* COMPLETE FOOTER */}

      <footer className="footer">

        <div className="footer-container">


          {/* BRAND COLUMN */}

          <div className="footer-column">

            <h2>☕ BREW&BEAN</h2>

            <p>
              Good days start with great coffee.
              Freshly brewed with love.
            </p>

          </div>


          {/* QUICK LINKS COLUMN */}

          <div className="footer-column">

            <h3>Quick Links</h3>

            <button onClick={() => changePage("home")}>
              Home
            </button>

            <button onClick={() => changePage("about")}>
              About
            </button>

            <button onClick={() => changePage("menu")}>
              Menu
            </button>

            <button onClick={() => changePage("gallery")}>
              Gallery
            </button>

            <button onClick={() => changePage("contact")}>
              Contact
            </button>

          </div>


          {/* OPENING HOURS COLUMN */}

          <div className="footer-column">

            <h3>Opening Hours</h3>

            <p>
              Monday - Friday: 8 AM - 9 PM
            </p>

            <p>
              Saturday - Sunday: 9 AM - 10 PM
            </p>

          </div>


          {/* CONTACT COLUMN */}

          <div className="footer-column">

            <h3>Contact</h3>

            <p>+91 98765 43210</p>

            <p>hello@brewandbean.com</p>

            <p>Bengaluru, India</p>

          </div>


        </div>


        {/* COPYRIGHT */}

        <div className="footer-bottom">

          <p>
            © 2026 Brew & Bean. All Rights Reserved.
          </p>

        </div>

      </footer>

    </div>

  );

}

export default App;