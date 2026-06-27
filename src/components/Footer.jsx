import React from 'react';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-col brand-col">
          <h2>Food</h2>
        </div>
        <div className="footer-col">
          <h3>Company</h3>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Carrers</a></li>
            <li><a href="#">Team</a></li>
            <li><a href="#">Food One</a></li>
            <li><a href="#">Food Instant</a></li>
            <li><a href="#">Food Genie</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>Contact us</h3>
          <ul>
            <li><a href="#">Help & Support</a></li>
            <li><a href="#">Partner with us</a></li>
            <li><a href="#">Ride with us</a></li>
          </ul>
          
          <h3 className="mt-4">Legal</h3>
          <ul>
            <li><a href="#">Terms & Conditions</a></li>
            <li><a href="#">Cookie Policy</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Investor Relations</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h3>We deliver to:</h3>
          <ul>
            <li><a href="#">Bangalore</a></li>
            <li><a href="#">Gurgaon</a></li>
            <li><a href="#">Hyderabad</a></li>
            <li><a href="#">Delhi</a></li>
            <li><a href="#">Mumbai</a></li>
            <li><a href="#">Pune</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
