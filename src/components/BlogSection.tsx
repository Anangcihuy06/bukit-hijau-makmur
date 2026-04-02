'use client';

import { useEffect, useState, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { fetchScrapedDataStart } from '../store/scrapeSlice';
import Link from 'next/link';

export default function BlogSection() {
  const dispatch = useDispatch();
  const { data: articles, loading } = useSelector((state: RootState) => state.scrape);
  
  // Fitur "Auto Load": Kita atur agar memuat 4 artikel dulu, 
  // dan kalau discroll ke bawah akan nambah 4 lagi sampai habis.
  const [displayedCount, setDisplayedCount] = useState(4);
  const observerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Jalankan auto scraping via Redux Saga saat mendarat di halaman
    if (articles.length === 0) {
      dispatch(fetchScrapedDataStart());
    }
  }, [dispatch, articles.length]);

  useEffect(() => {
    // Intersection Observer untuk Infinite Scroll / Auto Load
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        if (displayedCount < articles.length) {
          // Tambah 4 artikel baru (Auto load)
          setTimeout(() => setDisplayedCount(prev => prev + 4), 600);
        }
      }
    }, { threshold: 1 });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => observer.disconnect();
  }, [displayedCount, articles.length, loading]);

  return (
    <section id="blog" className="services-section" style={{ backgroundColor: '#fff' }}>
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Blog & Articles</span>
          <h2>Inspirasi Taman & Landscape</h2>
          <p>Temukan {articles.length > 0 ? articles.length : ''} tips, trik, dan ide kreatif seputar taman rumah maupun komersial.</p>
        </div>
        
        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
          {articles.slice(0, displayedCount).map((article: any, index: number) => (
            <div key={article.id} className="service-card animate-fade-in" style={{ backgroundColor: 'var(--secondary-green)', color: 'var(--text-dark)', padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: '200px', width: '100%', overflow: 'hidden' }}>
                <img src={article.image || 'https://images.unsplash.com/photo-1558904541-efa843a96f09'} alt={article.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ color: 'var(--primary-dark-green)', marginBottom: '1rem', fontSize: '1.2rem', lineHeight: '1.4' }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem', color: 'var(--text-light)', flex: 1 }}>
                  {article.snippet}
                </p>
                <Link href={`/blog/${article.slug}?id=${article.id}`} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.9rem', alignSelf: 'flex-start' }}>Baca Artikel</Link>
              </div>
            </div>
          ))}
          
          {loading && (
            <div style={{ padding: '2rem', textAlign: 'center', gridColumn: '1 / -1' }}>
               <p>Scraping web data...</p>
            </div>
          )}
        </div>
        
        {/* Element pemicu auto-load */}
        {displayedCount < articles.length && (
          <div ref={observerRef} style={{ padding: '2rem', textAlign: 'center', marginTop: '2rem' }}>
            <div className="loading-spinner">Mencari lebih banyak artikel...</div>
          </div>
        )}
      </div>
    </section>
  );
}
