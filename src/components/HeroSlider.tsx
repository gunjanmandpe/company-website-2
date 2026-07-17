"use client";
import React, { useState, useEffect } from 'react';

const slides = [
  {
    title: <>SOCIAL MEDIA<br/>MARKETING</>,
    subtitle: "GROW YOUR BRAND",
    desc: "Engage your audience and build brand awareness on social platforms.",
    baseImg: "/hero1.png",
    app1: "/like.webp",
    app2: "/heart.png",
    app3: "/notification.png"
  },
  {
    title: <>SEO<br/>MARKETING</>,
    subtitle: "BOOST YOUR VISIBILITY",
    desc: "Rank higher on search engines and drive organic traffic.",
    baseImg: "/hero2.png",
    app1: "/SEO.jpg",
    app2: "/SEO2.jpg",
    app3: "/SEO3.jpg"
  },
  {
    title: <>WEB<br/>DEVELOPMENT</>,
    subtitle: "ECOMMERCE SOLUTIONS",
    desc: "Way to collaborate today's business needs with technology",
    baseImg: "/hero3.png",
    app1: "/web1.png",
    app2: "/web2.webp",
    app3: "/web3.jpg",
    app4: "/web4.jpg"
  }
];

export default function HeroSlider() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000); // 5 seconds per slide
    return () => clearInterval(interval);
  }, []);

  const currentSlide = slides[activeIndex];

  return (
    <div className="hero-custom-white position-relative" style={{ background: '#2898db' }}>
      
      {/* Left Arrow */}
      <div 
        className="d-none d-md-flex"
        onClick={() => setActiveIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1))}
        style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', backgroundColor: '#1B4F9C', color: '#fff', width: '45px', height: '45px', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '20px' }}
      >
        &#10094;
      </div>
      
      {/* Right Arrow */}
      <div 
        className="d-none d-md-flex"
        onClick={() => setActiveIndex((prev) => (prev + 1) % slides.length)}
        style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', zIndex: 10, cursor: 'pointer', backgroundColor: '#1B4F9C', color: '#fff', width: '45px', height: '45px', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '20px' }}
      >
        &#10095;
      </div>



      <div className="container" style={{ overflow: 'hidden', paddingBottom: '20px' }}>
        <div 
          className="slider-track" 
          style={{ 
            display: 'flex', 
            transition: 'transform 0.8s ease-in-out',
            transform: `translateX(-${activeIndex * 100}%)`
          }}
        >
          {slides.map((slide, idx) => (
            <div key={idx} className="row align-items-center" style={{ flex: '0 0 100%', minWidth: '100%', margin: 0 }}>
              {/* Left Text Column */}
              <div className="col-lg-6 hero-text-col order-2 order-lg-1">
                <h1 className="hero-main-title" style={{ color: 'black' }}>
                  {slide.title}
                </h1>
                <h2 className="hero-sub-title" style={{ color: 'white' }}>{slide.subtitle}</h2>
                <p className="hero-desc" style={{ color: 'white' }}>
                  {slide.desc}
                </p>
                <a href="/contact" className="btn-explore">EXPLORE MORE</a>
                
                {/* Slide Indicators */}
                <div className="mt-5" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-start' }}>
                  {slides.map((_, i) => (
                    <div 
                      key={i} 
                      onClick={() => setActiveIndex(i)}
                      style={{
                        width: '12px',
                        height: '12px',
                        borderRadius: '50%',
                        backgroundColor: activeIndex === i ? '#1B4F9C' : '#ddd',
                        cursor: 'pointer',
                        transition: 'background-color 0.3s'
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Right Animation Column */}
              <div className="col-lg-6 position-relative hero-anim-col order-1 order-lg-2 mb-5 mb-lg-0">
                <div className="laptop-anim-container">
                  <img src={slide.baseImg} alt="Slider Image" className="laptop-base" style={{ width: '100%', height: 'auto' }} />
                  
                  {/* Floating elements */}
                  {slide.app1 && <img src={slide.app1} alt="App 1" className="floating-app app-1" />}
                  {slide.app2 && <img src={slide.app2} alt="App 2" className="floating-app app-2" />}
                  {slide.app3 && <img src={slide.app3} alt="App 3" className="floating-app app-3" />}
                  {slide.app4 && <img src={slide.app4} alt="App 4" className="floating-app app-4" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

