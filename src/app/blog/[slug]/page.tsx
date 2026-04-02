'use client';

import { use, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { fetchScrapedDataStart } from '@/store/scrapeSlice';
import Link from 'next/link';

export default function BlogDetail({ params }: { params: Promise<{ slug: string }> }) {
  const dispatch = useDispatch();
  // Karena 'params' di Next 15+ adalah Promise, kita gunakan `React.use()`
  const resolvedParams = use(params);
  const slug = resolvedParams.slug;
  
  const { data: articles, loading } = useSelector((state: RootState) => state.scrape);

  useEffect(() => {
    if (articles.length === 0 && !loading) {
      dispatch(fetchScrapedDataStart());
    }
  }, [dispatch, articles.length, loading]);

  const article = articles.find((a: any) => a.slug === slug);

  if (!article && articles.length === 0) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h2>Memuat Artikel...</h2>
        <div className="loading-spinner" style={{ margin: '2rem 0' }}>Sistem sedang mengambil artikel khusus ini...</div>
        <Link href="/#blog" className="btn btn-primary mt-4">Kembali ke Beranda</Link>
      </div>
    );
  }

  if (!article) {
    return (
      <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h2>Artikel tidak ditemukan</h2>
        <Link href="/" className="btn btn-primary mt-4">Kembali ke Beranda</Link>
      </div>
    );
  }

  return (
    <main style={{ backgroundColor: 'var(--background)' }}>
      <div className="container" style={{ padding: '4rem 2rem' }}>
        <Link href="/#blog" style={{ color: 'var(--primary-green)', fontWeight: 'bold' }}>
          ← Kembali ke Blog
        </Link>
        
        <article style={{ maxWidth: '800px', margin: '2rem auto' }}>
          <h1 style={{ marginBottom: '1.5rem', fontSize: '3rem' }}>{article.title}</h1>
          
          <div style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
            Dipublikasikan pada: {new Date(article.scrapedAt).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
          </div>

          <div style={{ width: '100%', height: '400px', borderRadius: '20px', overflow: 'hidden', marginBottom: '3rem' }}>
            <img 
              src={article.image || 'https://images.unsplash.com/photo-1558904541-efa843a96f09'} 
              alt={article.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
          </div>

          <div style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-dark)' }}>
            <p style={{ marginBottom: '1.5rem' }}>{article.snippet}</p>
            <p style={{ marginBottom: '1.5rem' }}>
              Membuat taman yang indah dan asri adalah impian banyak orang. Hal pertama yang perlu diperhatikan 
              adalah ketersediaan cahaya matahari dan pola aliran udara. Tanaman sangat bergantung pada iklim mikro di lokasi hunian Anda.
            </p>
            <h2 style={{ fontSize: '2rem', margin: '2rem 0 1rem' }}>Pentingnya Memilih Tanaman yang Tepat</h2>
            <p style={{ marginBottom: '1.5rem' }}>
              Salah satu kesalahan terbesar dalam menata *landscape* adalah memaksakan tanaman yang tidak cocok 
              dengan karakteristik tanah atau suhu lingkungan. CV Bukit Hijau Makmur selalu memprioritaskan survei 
              lahan secara detil agar investasi tanaman Anda tidak mati sia-sia.
            </p>
            <p style={{ marginBottom: '1.5rem' }}>
              Bagi Anda yang ingin mewujudkan taman impian di wilayah Palembang dan sekitarnya, 
              kami siap menjadi partner profesional untuk menghadirkan desain dan penataan tebaik sesuai budget Anda.
            </p>
            
            <div style={{ marginTop: '4rem', padding: '2rem', backgroundColor: 'var(--secondary-green)', borderRadius: '12px', textAlign: 'center' }}>
              <h3>Ingin Konsultasi Lebih Lanjut?</h3>
              <p>Tim ahli kami siap membantu mengeksekusi taman impian Anda.</p>
              <br />
              <a href="https://wa.me/6281369246850" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Hubungi Kami di WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
