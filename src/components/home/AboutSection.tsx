"use client";


import React from 'react';
import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="about section dg-about-section">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center gy-5">
          <div className="col-lg-6 order-2 order-lg-1">
            <div className="dg-about-media" data-aos="zoom-in" data-aos-delay="100">
              <div className="dg-about-img-wrap">
                <Image src="/about-03.png" alt="About Plutus" width={800} height={800} className="dg-about-img d-none d-md-block" style={{ objectPosition: 'center bottom', transform: 'scale(1.05)', width: '100%', height: 'auto' }} />
                <Image src="/about-03.jpg" alt="About Plutus" width={800} height={800} className="dg-about-img d-block d-md-none" style={{ objectPosition: 'center bottom', transform: 'scale(1.05)', width: '100%', height: 'auto' }} />
              </div>
            </div>
          </div>

          <div className="col-lg-6 order-1 order-lg-2" data-aos="fade-up" data-aos-delay="200">
            <div className="dg-about-content">
              <span className="dg-about-pill">
                <i className="bi bi-info-circle-fill me-2"></i> About Us
              </span>

              <h3 className="mb-3 text-dark fw-bold dg-about-title">
                Your Business Deserves More Than Just Marketing.
                <br />
                {/* Solutions <span className="fst-italic">for Business</span> */}
              </h3>

              <p className="text-muted mb-4 dg-about-subtitle">
                <span className="dg-about-dropcap">At Plutuss Digital,</span> we don't just promote businesses—we build brands. Our customized marketing solutions help you attract the right audience, increase visibility, and achieve sustainable business growth.
              </p>

              <div className="dg-about-list mb-4">
                {[
                  'SEO that drives organic traffic',
                  'High-converting websites & landing pages',
                  'Social media & performance marketing',
                  'Branding that builds lasting recognition',
                ].map((item, index) => (
                  <div key={item} className="dg-about-list-item" data-aos="fade-up" data-aos-delay={180 + index * 80}>
                    <i className="bi bi-check2-circle"></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="dg-about-footer d-flex flex-column flex-sm-row align-items-center gap-3">
                <a href="/contact" className="dg-about-primary-btn" data-aos="fade-up" data-aos-delay="260">
                  Get More Traffic <i className="bi bi-arrow-right ms-2"></i>
                </a>

                <div className="dg-about-phone d-flex align-items-center gap-3" data-aos="fade-up" data-aos-delay="320">
                  <span className="dg-phone-icon">
                    <i className="bi bi-telephone-fill"></i>
                  </span>
                  <div>
                    <div className="fw-semibold">73855 94572</div>
                    <small className="text-muted">Speak with our team</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
