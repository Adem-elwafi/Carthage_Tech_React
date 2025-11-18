import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Carthage Tech</h1>
          <p className="hero-subtitle">
            Le premier fabricant tunisien d'ordinateurs
          </p>
          <p className="hero-description">
            Depuis notre création, Carthage Tech s'est engagé à fournir des ordinateurs
            de haute qualité, conçus et assemblés en Tunisie. Nous combinons innovation
            technologique et savoir-faire local pour offrir des produits performants
            adaptés aux besoins du marché tunisien et africain.
          </p>
          <Link to="/products" className="hero-cta">
            Découvrir nos produits
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="features-container">
          <div className="feature-card">
            <div className="feature-icon">🏭</div>
            <h3>Fabrication locale</h3>
            <p>Assemblés en Tunisie avec des composants de qualité</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Performance</h3>
            <p>Des configurations optimisées pour tous les usages</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">🛡️</div>
            <h3>Garantie</h3>
            <p>Service après-vente et support technique local</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Prix compétitifs</h3>
            <p>Qualité professionnelle à des prix accessibles</p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <h2>Prêt à découvrir notre gamme ?</h2>
        <p>Explorez notre catalogue et trouvez l'ordinateur parfait pour vous</p>
        <Link to="/products" className="btn-cta">
          Voir tous les produits
        </Link>
      </section>
    </div>
  );
};

export default Home;
