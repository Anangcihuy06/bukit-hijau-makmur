import Image from 'next/image';
import BlogSection from '@/components/BlogSection';
import HeroSlider from '@/components/HeroSlider';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-text animate-fade-in">
            <span className="section-tag">CV Bukit Hijau Makmur</span>
            <h1>Crafting Natural Beauty in Palembang</h1>
            <p>
              Tingkatkan estetika lingkungan Anda dan rasakan pesona alam langsung di halaman belakang Anda. Kami adalah ahlinya Jasa Pembuatan Taman Palembang.
            </p>
            <div className="hero-buttons">
              <a href="https://wa.me/6281369246850" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Contact Us
              </a>
              <a href="https://wa.me/6281369246850?text=Halo%20saya%20ingin%20request%20quote" target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                Request A Quote
              </a>
            </div>
          </div>
          <div className="hero-image animate-fade-in">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Our Services</span>
            <h2>Services We Provide</h2>
            <p>Spesialis Jasa Landscape Palembang Profesional untuk hunian maupun komersial.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🌱</div>
              <h3>Landscape & Consultation</h3>
              <ul>
                <li>Taman Minimalis</li>
                <li>Taman Tropis & Klasik</li>
                <li>Vertical Garden</li>
              </ul>
              <a href="https://wa.me/6281369246850" className="btn btn-outline mt-4" style={{color: 'white', borderColor: 'white'}}>Learn More</a>
            </div>

            <div className="service-card">
              <div className="service-icon">🪨</div>
              <h3>Hardscaping & Pathways</h3>
              <ul>
                <li>Kolam Koi Minimalis</li>
                <li>Relief Kolam Tebing</li>
                <li>Batu Sikat Panel Utama</li>
              </ul>
              <a href="https://wa.me/6281369246850" className="btn btn-outline mt-4" style={{color: 'white', borderColor: 'white'}}>Learn More</a>
            </div>

            <div className="service-card">
              <div className="service-icon">🌳</div>
              <h3>Tanaman Hias & Perawatan</h3>
              <ul>
                <li>Bonsai Taman Eksklusif</li>
                <li>Pohon Peneduh</li>
                <li>Routine Maintenance</li>
              </ul>
              <a href="https://wa.me/6281369246850" className="btn btn-outline mt-4" style={{color: 'white', borderColor: 'white'}}>Learn More</a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
               <div className="stats-card animate-fade-in">
                 <div className="stats-number">200+</div>
                 <div>Successful Projects</div>
               </div>
               <div className="stats-card animate-fade-in" style={{marginLeft: '2rem'}}>
                 <div className="stats-number">400+</div>
                 <div>Happy Clients</div>
               </div>
            </div>
            
            <div className="about-text">
              <span className="section-tag">About Us</span>
              <h2>Sowing Dreams, Growing Landscapes</h2>
              <p className="mt-4 mb-2">Elevate your surroundings and experience the allure of nature in your own backyard.</p>
              
              <div className="mt-8">
                <div className="flex gap-4 mb-2">
                  <span style={{fontSize: '2rem', color: 'var(--primary-green)', fontWeight: 'bold'}}>01.</span>
                  <div>
                    <h4>Eco-Friendly Practices</h4>
                    <p>Memprioritaskan praktik ramah lingkungan di setiap desain taman kami.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <span style={{fontSize: '2rem', color: 'var(--primary-green)', fontWeight: 'bold'}}>02.</span>
                  <div>
                    <h4>Captivating Designs</h4>
                    <p>Spesialis dalam merancang konsep unik yang menawan dengan kreativitas tinggi.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Blog Section from Redux/Scraper */}
      <BlogSection />
      
      {/* Footer minimalis */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col">
              <h3 style={{color: 'var(--primary-green)'}}>Bukit Hijau Makmur</h3>
              <p style={{color: '#a7f3d0'}}>Jasa Pembuatan Taman Palembang #1. Menyediakan desain taman mewah, hardscape keren, dan tanaman kualitas atas.</p>
            </div>
            <div className="footer-col">
              <h3>Services</h3>
              <ul className="footer-links">
                <li><a href="#">Taman Minimalis</a></li>
                <li><a href="#">Kolam Koi</a></li>
                <li><a href="#">Vertical Garden</a></li>
                <li><a href="#">Bonsai Taman</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Company</h3>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            <div className="footer-col">
              <h3>Contact</h3>
              <ul className="footer-links">
                <li>Palembang, Indonesia</li>
                <li><a href="https://wa.me/6281369246850">+62 813-6924-6850</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
             © 2026 CV Bukit Hijau Makmur. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
