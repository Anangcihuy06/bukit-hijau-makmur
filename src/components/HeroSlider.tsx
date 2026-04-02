'use client';

import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { fetchScrapedDataStart } from '../store/scrapeSlice';
import Link from 'next/link';

export default function HeroSlider() {
  const dispatch = useDispatch();
  const { data: articles, loading } = useSelector((state: RootState) => state.scrape);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Trigger fetch if Redux data is empty
  useEffect(() => {
    if (articles.length === 0 && !loading) {
      dispatch(fetchScrapedDataStart());
    }
  }, [dispatch, articles.length, loading]);

  // Use the top 6 scraped articles for the slider
  const sliderContent = articles.slice(0, 6);

  useEffect(() => {
    if (sliderContent.length === 0) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderContent.length);
    }, 4500); 
    return () => clearInterval(timer);
  }, [sliderContent.length]);

  if (sliderContent.length === 0) {
    return (
      <div style={{ width: '100%', height: '100%', minHeight: '450px', borderRadius: '20px', backgroundColor: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="loading-spinner">Mensinkronisasi Data Scraping...</div>
      </div>
    );
  }

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '450px', borderRadius: '20px', overflow: 'hidden', position: 'relative', backgroundColor: '#e2e8f0' }}>
      
      {sliderContent.map((item: any, idx: number) => (
        <div 
          key={item.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: idx === currentIndex ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            zIndex: idx === currentIndex ? 10 : 1,
            backgroundColor: '#117811',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <img
            src={item.image}
            alt={item.title}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            onError={(e) => {
               e.currentTarget.style.display = 'none';
            }}
          />
          
          <Link href={`/blog/${item.slug}?id=${item.id}`} style={{ 
            position: 'absolute', 
            bottom: '30px', 
            left: '20px', 
            right: '20px',
            background: 'rgba(10, 77, 10, 0.95)', 
            color: 'white', 
            padding: '15px 25px', 
            borderRadius: '15px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
            animation: idx === currentIndex ? 'fadeIn 1.5s forwards' : 'none',
            textDecoration: 'none',
            display: 'block'
          }}>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{color: '#a3e635', fontSize: '1rem'}}>★</span> {item.title}
            </h3>
            <p style={{ margin: '8px 0 0 0', fontSize: '0.9rem', color: '#e6f0e6', opacity: 0.9, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {item.snippet}
            </p>
          </Link>
        </div>
      ))}

      <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '8px', zIndex: 20 }}>
        {sliderContent.map((_, idx) => (
          <button
            aria-label={`Go to slide ${idx + 1}`}
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            style={{
              border: 'none',
              width: idx === currentIndex ? '30px' : '10px',
              height: '8px',
              borderRadius: '8px',
              backgroundColor: idx === currentIndex ? '#a3e635' : 'rgba(255,255,255,0.7)',
              cursor: 'pointer',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)'
            }}
          />
        ))}
      </div>
    </div>
  );
}
