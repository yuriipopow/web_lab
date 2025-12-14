import React, { useState, useMemo, useEffect } from 'react';
import ItemCard from '../../components/ItemCard/ItemCard';
import './Catalog.css';
import { useProducts } from '../../context/ProductsContext';
import Select from '../../components/Select/Select';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import Loader from '../../components/Loader/Loader';

function Catalog() {
  const { products, fetchProducts, loading } = useProducts();

  // filter state
  const [search, setSearch] = useState('');
  const [type, setType] = useState(''); // '' means all
  const [minHeight, setMinHeight] = useState('');
  const [maxHeight, setMaxHeight] = useState('');

  // fetch from backend when filter values change (now including search)
  useEffect(() => {
    // build params expected by API
    fetchProducts({ type, minHeight, maxHeight, q: search });
  }, [type, minHeight, maxHeight, search, fetchProducts]);

  // products already filtered server-side; keep simple mapping
  const filtered = useMemo(() => products || [], [products]);

  const resetFilters = () => {
    setSearch('');
    setType('');
    setMinHeight('');
    setMaxHeight('');
    fetchProducts({});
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

      {loading ? (
        <div style={{display:'flex', justifyContent:'center'}}>
          <Loader size={64} />
        </div>
      ) : (
        <div className="catalog__grid">
          {filtered.map(v => (
            <ItemCard key={v.id} variant={v} />
          ))}
        </div>
      )}
    </section>
  );
}
export default Catalog;
