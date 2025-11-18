import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Carthage Tech</h3>
          <p>Le premier fabricant tunisien d'ordinateurs</p>
        </div>
        
        <div className="footer-section">
          <h4>Contact</h4>
          <p>Email: contact@carthagetech.tn</p>
          <p>Tél: +216 XX XXX XXX</p>
        </div>
        
        <div className="footer-section">
          <h4>Liens rapides</h4>
          <p>À propos</p>
          <p>Support</p>
          <p>Garantie</p>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2025 Carthage Tech. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer;
