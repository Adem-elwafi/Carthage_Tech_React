import { useState } from 'react';
import './FilterBar.css';

interface FilterBarProps {
  onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
  category: string;
  minPrice: number;
  maxPrice: number;
}

const FilterBar = ({ onFilterChange }: FilterBarProps) => {
  const [category, setCategory] = useState('all');
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000);

  const handleApplyFilters = () => {
    onFilterChange({ category, minPrice, maxPrice });
  };

  const handleReset = () => {
    setCategory('all');
    setMinPrice(0);
    setMaxPrice(10000);
    onFilterChange({ category: 'all', minPrice: 0, maxPrice: 10000 });
  };

  return (
    <div className="filter-bar">
      <h3>Filtres</h3>
      
      <div className="filter-group">
        <label htmlFor="category">Catégorie</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="all">Toutes</option>
          <option value="Ordinateur portable">Ordinateur portable</option>
          <option value="Ordinateur de bureau">Ordinateur de bureau</option>
          <option value="Accessoires">Accessoires</option>
          <option value="Composants">Composants</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="minPrice">Prix minimum (TND)</label>
        <input
          id="minPrice"
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(Number(e.target.value))}
          min="0"
        />
      </div>

      <div className="filter-group">
        <label htmlFor="maxPrice">Prix maximum (TND)</label>
        <input
          id="maxPrice"
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          min="0"
        />
      </div>

      <div className="filter-actions">
        <button onClick={handleApplyFilters} className="btn-primary">
          Appliquer
        </button>
        <button onClick={handleReset} className="btn-secondary">
          Réinitialiser
        </button>
      </div>
    </div>
  );
};

export default FilterBar;
