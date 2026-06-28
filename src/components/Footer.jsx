import { Link } from "react-router-dom";
import { footerLinks } from "../data/products";

function Footer() {
  return (
    <footer>
      <div className="footer-mid">
        <div className="footer-mid-row1">
          <div className="footer-mid-row1-left">
            <h3>Useful Links</h3>
            <div className="useful-links">
              {footerLinks.useful.map((column, i) => (
                <ul key={i}>
                  {column.map((label) => (
                    <li key={label}>
                      <a href="/">{label}</a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="footer-mid-row1-right">
            <h3>Categories</h3>
            <div className="categories-links">
              {footerLinks.categories.map((column, i) => (
                <ul key={i}>
                  {column.map((cat) => (
                    <li key={cat.categoryId}>
                      <Link to={`/category/${cat.categoryId}`}>{cat.label}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-mid-row2">
          <p>© Blink Commerce Private Limited, 2016-2025</p>
          <div className="app-img">
            <h4>Download App</h4>
            <img width="100" src="https://blinkit.com/d61019073b700ca49d22.png" alt="Get it on Google Play" />
            <img width="100" src="https://blinkit.com/8ed033800ea38f24c4f0.png" alt="Download on the App Store" />
          </div>
          <div className="app-icons">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-square-twitter"></i>
            <i className="fa-brands fa-square-instagram"></i>
            <i className="fa-brands fa-linkedin"></i>
            <i className="fa-brands fa-square-threads"></i>
          </div>
        </div>

        <div className="footer-mid-row3">
          <p>
            "Blinkit" is owned & managed by "Blink Commerce Private Limited"
            and is not related, linked or interconnected in whatsoever manner
            or nature, to "GROFFR.COM" which is a real estate services
            business operated by "Redstone Consultancy Services Private
            Limited".
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
