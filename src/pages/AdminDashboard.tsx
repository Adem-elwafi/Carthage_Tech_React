import { useState, useEffect } from 'react';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalRevenue: 0,
    totalProducts: 0,
  });

  useEffect(() => {
    // Fetch admin statistics
    const fetchStats = async () => {
      // This would fetch real stats from your API
      // For now, we'll use placeholder data
      setStats({
        totalOrders: 0,
        totalRevenue: 0,
        totalProducts: 0,
      });
    };
    fetchStats();
  }, []);

  return (
    <div className="admin-page">
      <div className="admin-container">
        <h1>Tableau de bord Admin</h1>

        <div className="admin-stats">
          <div className="stat-card">
            <h3>Commandes totales</h3>
            <p className="stat-value">{stats.totalOrders}</p>
          </div>

          <div className="stat-card">
            <h3>Revenu total</h3>
            <p className="stat-value">{stats.totalRevenue.toFixed(2)} TND</p>
          </div>

          <div className="stat-card">
            <h3>Produits</h3>
            <p className="stat-value">{stats.totalProducts}</p>
          </div>
        </div>

        <div className="admin-section">
          <h2>Gestion</h2>
          <div className="admin-actions">
            <button className="admin-button">Gérer les produits</button>
            <button className="admin-button">Voir les commandes</button>
            <button className="admin-button">Gérer les utilisateurs</button>
          </div>
        </div>

        <div className="admin-info">
          <p>
            Cette page est un exemple de tableau de bord administrateur.
            Connectez-la à votre API PHP pour afficher les vraies données.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
