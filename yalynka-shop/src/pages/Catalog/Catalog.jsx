import React, { useState, useMemo } from 'react';
import ItemCard from '../../components/ItemCard/ItemCard';
import './Catalog.css';
import { useProducts } from '../../context/ProductsContext';
import Select from '../../components/Select/Select';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';

function Catalog() {
  const { products } = useProducts();

  // filter state
  const [search, setSearch] = useState('');
  const [type, setType] = useState(''); // '' means all
  const [minHeight, setMinHeight] = useState('');
  const [maxHeight, setMaxHeight] = useState('');

  const filtered = useMemo(() => {
    return products.filter(p => {
      const text = search.toLowerCase().trim();
      const matchesText = !text || p.name.toLowerCase().includes(text) || p.material.toLowerCase().includes(text);
      const matchesType = !type || p.type === type;
      const matchesMin = !minHeight || p.height_cm >= Number(minHeight);
      const matchesMax = !maxHeight || p.height_cm <= Number(maxHeight);
      return matchesText && matchesType && matchesMin && matchesMax;
    });
  }, [products, search, type, minHeight, maxHeight]);

  const resetFilters = () => {
    setSearch('');
    setType('');
    setMinHeight('');
    setMaxHeight('');
  };

  return (
    <section className="catalog container">
      <h1 className="catalog__title">Каталог Ялинок</h1>
      <p className="catalog__subtitle">Ознайомтесь з повним асортиментом перед святами ✨</p>
      <div style={{display:'grid', gap:'1rem', marginBottom:'1.5rem'}}>
        <input
          type="text"
          placeholder="Пошук за назвою або матеріалом..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{padding:'0.7rem 1rem', borderRadius:8, border:'1px solid #94a3b8'}}
        />
        <div style={{display:'flex', gap:'1rem', flexWrap:'wrap'}}>
          <Select
            value={type}
            onChange={e => setType(e.target.value)}
            options={[
              {value:'', label:'Всі типи'},
              {value:'live', label:'Живі'},
              {value:'artificial', label:'Штучні'}
            ]}
            placeholder="Тип ялинки"
          />
          <input
            type="number"
            placeholder="Мін. висота"
            value={minHeight}
            onChange={e => setMinHeight(e.target.value)}
            style={{padding:'0.6rem 0.9rem', borderRadius:8, border:'1px solid #94a3b8', width:120}}
          />
          <input
            type="number"
            placeholder="Макс. висота"
            value={maxHeight}
            onChange={e => setMaxHeight(e.target.value)}
            style={{padding:'0.6rem 0.9rem', borderRadius:8, border:'1px solid #94a3b8', width:120}}
          />
          <PrimaryButton variant="outline" onClick={resetFilters}>Скинути</PrimaryButton>
        </div>
        <div style={{fontSize:'.85rem', color:'#475569'}}>
          Знайдено: <strong>{filtered.length}</strong>
        </div>
      </div>
      <div className="catalog__grid">
        {filtered.map(v => (
          <ItemCard key={v.id} variant={v} />
        ))}
      </div>
    </section>
  );
}
export default Catalog;
