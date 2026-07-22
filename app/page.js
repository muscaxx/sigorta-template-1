"use client";

import { useState, useEffect } from "react";

export default function Home() {
  // Wizard states
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBranch, setSelectedBranch] = useState("motor");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");

  // Branch-specific detail states
  const [motorPlate, setMotorPlate] = useState("");
  const [motorBrand, setMotorBrand] = useState("");
  const [healthBirthYear, setHealthBirthYear] = useState("");
  const [healthJob, setHealthJob] = useState("");
  const [homeDistrict, setHomeDistrict] = useState("");
  const [homeSqm, setHomeSqm] = useState("");
  const [besAmount, setBesAmount] = useState("1000-2500");
  const [otherMessage, setOtherMessage] = useState("");

  // Simulator states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loaderStatus, setLoaderStatus] = useState("Talebiniz Kaydediliyor...");
  const [loaderMsg, setLoaderMsg] = useState("Bilgileriniz güvenli sunucularımıza şifrelenerek aktarılıyor.");

  // General Page states
  const [claimsTab, setClaimsTab] = useState("tab-kaza");
  const [faqIndex, setFaqIndex] = useState(0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll handler for Product Cards
  const handleProductQuoteClick = (branch) => {
    setSelectedBranch(branch);
    const quoteSection = document.getElementById("quote");
    if (quoteSection) {
      quoteSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const getBranchDetailsString = () => {
    if (selectedBranch === "motor") {
      return `Plaka: ${motorPlate.toUpperCase()} | Marka/Model: ${motorBrand}`;
    } else if (selectedBranch === "health") {
      return `Doğum Yılı: ${healthBirthYear} | Meslek: ${healthJob}`;
    } else if (selectedBranch === "home") {
      return `İlçe/Mahalle: ${homeDistrict} | Alan: ${homeSqm} m²`;
    } else if (selectedBranch === "bes") {
      let amountLabel = "1.000 TL - 2.500 TL";
      if (besAmount === "500-1000") amountLabel = "500 TL - 1.000 TL";
      else if (besAmount === "2500-5000") amountLabel = "2.500 TL - 5.000 TL";
      else if (besAmount === "5000+") amountLabel = "5.000 TL ve Üzeri";
      return `Aylık Birikim: ${amountLabel}`;
    } else {
      return otherMessage || "Detay belirtilmedi.";
    }
  };

  const getBranchNameTurkish = () => {
    switch (selectedBranch) {
      case "motor": return "Araç (Kasko / Trafik)";
      case "health": return "Sağlık";
      case "home": return "Konut & DASK";
      case "bes": return "Bireysel Emeklilik (BES)";
      case "corporate": return "İş Yeri / Kurumsal";
      default: return "Sigorta";
    }
  };

  const validateStep = (step) => {
    if (step === 1) return true;

    if (step === 2) {
      if (fullName.trim().length < 3) {
        alert("Lütfen adınızı ve soyadınızı eksiksiz girin.");
        return false;
      }
      const cleanPhone = phone.replace(/\s+/g, "");
      if (cleanPhone.length < 10 || !/^[0-9]+$/.test(cleanPhone)) {
        alert("Lütfen geçerli bir telefon numarası girin.");
        return false;
      }
      if (email.trim().length < 5 || !email.includes("@") || !email.includes(".")) {
        alert("Lütfen geçerli bir e-posta adresi girin.");
        return false;
      }
      if (!city) {
        alert("Lütfen yaşadığınız ili seçin.");
        return false;
      }
      return true;
    }

    if (step === 3) {
      if (selectedBranch === "motor") {
        if (motorPlate.trim().length < 5) {
          alert("Lütfen geçerli bir araç plakası girin.");
          return false;
        }
        if (motorBrand.trim().length < 3) {
          alert("Lütfen araç marka ve modelini girin.");
          return false;
        }
      } else if (selectedBranch === "health") {
        const currentYear = new Date().getFullYear();
        if (!healthBirthYear || healthBirthYear < 1920 || healthBirthYear > currentYear) {
          alert("Lütfen geçerli bir doğum yılı girin.");
          return false;
        }
      } else if (selectedBranch === "home") {
        if (homeDistrict.trim().length < 3) {
          alert("Lütfen ilçe/mahalle bilgisini belirtin.");
          return false;
        }
        if (!homeSqm || homeSqm <= 0) {
          alert("Lütfen geçerli bir konut metrekaresi girin.");
          return false;
        }
      }
      return true;
    }
    return true;
  };

  const handleNextStep = () => {
    if (!validateStep(currentStep)) return;
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      submitForm();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitForm = () => {
    setIsSubmitting(true);
    
    // Simulate multi-step loading steps in agent CRM
    const loadingStates = [
      { status: "Talebiniz Kaydediliyor...", msg: "Bilgileriniz güvenli sunucularımıza şifrelenerek aktarılıyor." },
      { status: "Uzman Ataması Yapılıyor...", msg: "İlgili branşta uzman bir müşteri temsilcimiz talebinize atanıyor." },
      { status: "Teklifler Derleniyor...", msg: "12 anlaşmalı sigorta firmasından size özel en iyi primler hazırlanıyor." }
    ];

    let stepIndex = 0;
    const interval = setInterval(() => {
      if (stepIndex < loadingStates.length) {
        setLoaderStatus(loadingStates[stepIndex].status);
        setLoaderMsg(loadingStates[stepIndex].msg);
        stepIndex++;
      } else {
        clearInterval(interval);
        
        // Save to localStorage
        const cityMap = {
          "34": "İstanbul",
          "06": "Ankara",
          "35": "İzmir",
          "16": "Bursa",
          "07": "Antalya",
          "diger": "Diğer"
        };
        const cityName = cityMap[city] || "Diğer";

        const newRequest = {
          id: "req_" + Date.now(),
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: cityName,
          branch: selectedBranch,
          details: getBranchDetailsString(),
          status: "beklemede",
          date: new Date().toLocaleString("tr-TR")
        };

        const existingRequests = JSON.parse(localStorage.getItem("alkan_quotes")) || [];
        existingRequests.unshift(newRequest);
        localStorage.setItem("alkan_quotes", JSON.stringify(existingRequests));

        setIsSubmitting(false);
        setIsSuccess(true);
      }
    }, 800);
  };

  return (
    <>
      {/* Header */}
      <header>
        <div className="container navbar">
          <a href="#" className="logo">
            <span className="logo-icon">🛡️</span>
            <div className="logo-text">Alkan<span>Sigorta</span></div>
          </a>

          {/* Mobile Menu Toggle Button */}
          <button className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Menü">
            {isMobileMenuOpen ? "✕" : "☰"}
          </button>

          <nav className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
            <a href="#products" onClick={() => setIsMobileMenuOpen(false)}>Hizmetlerimiz</a>
            <a href="#quote" onClick={() => setIsMobileMenuOpen(false)}>Hızlı Teklif İste</a>
            <a href="#why-us" onClick={() => setIsMobileMenuOpen(false)}>Neden Biz?</a>
            <a href="#claims" onClick={() => setIsMobileMenuOpen(false)}>Hasar Destek</a>
            <a href="#faq" onClick={() => setIsMobileMenuOpen(false)}>Sıkça Sorulanlar</a>
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)}>İletişim</a>

            {/* Mobile-only actions inside the menu drawer */}
            <div className="mobile-only-actions">
              <a href="tel:08503400340" className="phone-btn">
                <i>📞</i> 0850 340 0 340
              </a>
              <a href="#quote" className="cta-btn" onClick={() => { setIsMobileMenuOpen(false); const q = document.getElementById("quote"); if (q) q.scrollIntoView({ behavior: "smooth" }); }}>Teklif İste ⚡</a>
            </div>
          </nav>

          <div className="nav-actions">
            <a href="tel:08503400340" className="phone-btn">
              <i>📞</i> 0850 340 0 340
            </a>
            <a href="#quote" className="cta-btn">Teklif İste ⚡</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero container">
        <div className="hero-tag">
          <span>🛡️</span> Alkan Sigorta & Reasürans Acenteliği
        </div>
        <h1>Geleceğinizi Güvenceye Almanın<br /><span>En Prestijli Yolu</span></h1>
        <p>35 yıllık sektörel deneyimimiz ve Türkiye'nin en köklü 12 sigorta şirketinin yetkili acenteliği ile kasko, sağlık, konut ve emeklilik branşlarında en geniş teminatları en uygun prim avantajlarıyla sunuyoruz.</p>
        
        <div className="hero-ctas">
          <a href="#quote" className="cta-btn" style={{ padding: "16px 36px", fontSize: "16px" }}>Teklif Almaya Başla</a>
          <a href="https://wa.me/908503400340" target="_blank" className="btn-outline" style={{ padding: "16px 36px", fontSize: "16px" }}>
            <span>💬</span> WhatsApp Danışmanı
          </a>
        </div>

        <div className="hero-stats">
          <div className="stat-item">
            <h3>35+</h3>
            <p>Yıllık Sektör Tecrübesi</p>
          </div>
          <div className="stat-item">
            <h3>50.000+</h3>
            <p>Aktif Poliçeli Müşteri</p>
          </div>
          <div className="stat-item">
            <h3>12</h3>
            <p>Anlaşmalı Sigorta Devi</p>
          </div>
        </div>
      </section>

      {/* Brands Slider */}
      <section className="brands-section">
        <div className="container">
          <div className="brands-container">
            <div className="brand-logo-item"><span>🛡️</span> Allianz</div>
            <div className="brand-logo-item"><span>🦁</span> Anadolu</div>
            <div className="brand-logo-item"><span>🏛️</span> Türkiye</div>
            <div className="brand-logo-item"><span>💎</span> AXA</div>
            <div className="brand-logo-item"><span>🌸</span> Sompo</div>
            <div className="brand-logo-item"><span>🦅</span> HDI</div>
            <div className="brand-logo-item"><span>⚡</span> Quick</div>
            <div className="brand-logo-item"><span>🦄</span> Unico</div>
            <div className="brand-logo-item"><span>🌟</span> Mapfre</div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section id="products" className="container" style={{ padding: "80px 0" }}>
        <div className="section-header">
          <h2 className="section-title">Güvence <span>Çözümlerimiz</span></h2>
          <p className="section-subtitle">Bireysel ve kurumsal tüm sigorta ihtiyaçlarınız için 12 farklı şirketinin alternatifli paketleriyle yanınızdayız.</p>
        </div>
        
        <div className="products-grid">
          {/* Kasko */}
          <div className="glass-card product-card">
            <div className="product-badge">En Çok Tercih Edilen</div>
            <div className="product-icon">🚗</div>
            <h3>Kasko Sigortası</h3>
            <p>Aracınızı çarpma, çarpışma, yangın, hırsızlık ve doğal afet risklerine karşı tam koruma altına alırken, yetkili servis ve orijinal yedek parça ayrıcalıklarını poliçenize ekliyoruz.</p>
            <ul className="product-features">
              <li>%100 Orijinal Parça Garantisi</li>
              <li>Sınırsız İMM Teminatı</li>
              <li>7/24 Yol Yardım ve Çekici</li>
              <li>Yeni Değer Teminatı</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("motor")}>Teklif Al ➜</button>
          </div>

          {/* Trafik */}
          <div className="glass-card product-card">
            <div className="product-icon">🛡️</div>
            <h3>Trafik Sigortası</h3>
            <p>Karayolları Kanunu gereği zorunlu olan mali sorumluluk poliçenizi, bütçenize en uygun fiyat alternatifleriyle dakikalar içinde hazırlıyor ve yol yardım destek paketleriyle güçlendiriyoruz.</p>
            <ul className="product-features">
              <li>12 Şirket Arasından En Ucuz Fiyat</li>
              <li>Ekstra Çekici Desteği Seçeneği</li>
              <li>Hızlı Online Poliçe Basımı</li>
              <li>Hasarsızlık İndirimi Aktarımı</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("motor")}>Teklif Al ➜</button>
          </div>

          {/* TSS */}
          <div className="glass-card product-card">
            <div className="product-badge">Önerilen</div>
            <div className="product-icon">🏥</div>
            <h3>Tamamlayıcı Sağlık (TSS)</h3>
            <p>SGK ile anlaşmalı özel hastanelerde, herhangi bir ek ücret veya fark ödemeden uzman doktor muayenesi, tahlil ve modern tedavi hizmeti almanızı sağlıyoruz.</p>
            <ul className="product-features">
              <li>Fark Ücreti Ödemeden Tedavi</li>
              <li>Yılda 10 Defa Muayene Hakkı</li>
              <li>Sınırsız Yatarak Tedavi</li>
              <li>%15 Vergi İndirimi Avantajı</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("health")}>Teklif Al ➜</button>
          </div>

          {/* Ozel Saglik */}
          <div className="glass-card product-card">
            <div className="product-icon">💎</div>
            <h3>Özel Sağlık Sigortası</h3>
            <p>Türkiye'nin ve dünyanın en saygın sağlık kuruluşlarında, hekiminizi kendiniz seçerek en prestijli tanı ve tedavi hizmetlerini yüksek limitli güvencelerle alabilirsiniz.</p>
            <ul className="product-features">
              <li>Dünya Genelinde Sağlık Güvencesi</li>
              <li>Anlaşmasız Kurumlarda Geri Ödeme</li>
              <li>Check-up ve Diş/Göz Paketleri</li>
              <li>Doğum Teminatı Seçeneği</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("health")}>Teklif Al ➜</button>
          </div>

          {/* Konut */}
          <div className="glass-card product-card">
            <div className="product-icon">🏠</div>
            <h3>Konut & DASK Sigortası</h3>
            <p>Deprem, yangın, sel, hırsızlık, dahili su ve cam kırılması gibi durumlarda evinizi, eşyalarınızı ve hatta komşularınıza verebileceğiniz zararları güvenceye alıyoruz.</p>
            <ul className="product-features">
              <li>Zorunlu Deprem Sigortası (DASK)</li>
              <li>Eşya Yeni Değer Güvencesi</li>
              <li>Kombi & Klima Bakım Hediyesi</li>
              <li>Çilingir ve Ev Tesisat Desteği</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("home")}>Teklif Al ➜</button>
          </div>

          {/* BES */}
          <div className="glass-card product-card">
            <div className="product-icon">📈</div>
            <h3>Bireysel Emeklilik (BES)</h3>
            <p>Gelecekteki yaşam standardınızı korumak için bugünden birikim yapın. Yatırımlarınıza eklenen %30 devlet katkısı ile emeklilik günlerinizi güvence altına alın.</p>
            <ul className="product-features">
              <li>%30 Net Devlet Katkısı</li>
              <li>Faizli / Faizsiz Fon Seçenekleri</li>
              <li>Profesyonel Fon Yönetimi</li>
              <li>Esnek Ara Verme ve Ödeme İmkânı</li>
            </ul>
            <button className="btn-outline" onClick={() => handleProductQuoteClick("bes")}>Teklif Al ➜</button>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <section id="quote" className="quote-section">
        <div className="container">
          <div className="glass-card quote-container">
            
            {/* Displaying standard form headers if not loading or success */}
            {!isSubmitting && !isSuccess && (
              <>
                <div className="quote-header">
                  <h2>Hızlı Teklif Talebi</h2>
                  <p>Hangi branşta teklif almak istediğinizi seçin, bilgilerinizi girin, en uygun alternatifleri hazırlayalım.</p>
                </div>

                {/* Form Steps Indicator */}
                <div className="quote-steps">
                  <div className="quote-progress-bar" style={{ width: `${((currentStep - 1) / 2) * 80}%` }}></div>
                  <div className={`quote-step-node ${currentStep >= 1 ? "active" : ""} ${currentStep > 1 ? "completed" : ""}`}>
                    <div className="quote-step-circle">1</div>
                    <div className="quote-step-label">Sigorta Türü</div>
                  </div>
                  <div className={`quote-step-node ${currentStep >= 2 ? "active" : ""} ${currentStep > 2 ? "completed" : ""}`}>
                    <div className="quote-step-circle">2</div>
                    <div className="quote-step-label">İletişim</div>
                  </div>
                  <div className={`quote-step-node ${currentStep >= 3 ? "active" : ""}`}>
                    <div className="quote-step-circle">3</div>
                    <div className="quote-step-label">Detaylar</div>
                  </div>
                </div>

                {/* Step 1: Branch Selector */}
                {currentStep === 1 && (
                  <div className="quote-step-content active">
                    <div className="branch-grid">
                      <div className={`branch-card ${selectedBranch === "motor" ? "selected" : ""}`} onClick={() => setSelectedBranch("motor")}>
                        <div className="branch-icon">🚗</div>
                        <div className="branch-title">Araç Sigortası (Kasko / Trafik)</div>
                      </div>
                      <div className={`branch-card ${selectedBranch === "health" ? "selected" : ""}`} onClick={() => setSelectedBranch("health")}>
                        <div className="branch-icon">🏥</div>
                        <div className="branch-title">Sağlık Sigortası (TSS / Özel)</div>
                      </div>
                      <div className={`branch-card ${selectedBranch === "home" ? "selected" : ""}`} onClick={() => setSelectedBranch("home")}>
                        <div className="branch-icon">🏠</div>
                        <div className="branch-title">Konut & DASK</div>
                      </div>
                      <div className={`branch-card ${selectedBranch === "bes" ? "selected" : ""}`} onClick={() => setSelectedBranch("bes")}>
                        <div className="branch-icon">📈</div>
                        <div className="branch-title">Bireysel Emeklilik (BES)</div>
                      </div>
                      <div className={`branch-card ${selectedBranch === "corporate" ? "selected" : ""}`} onClick={() => setSelectedBranch("corporate")}>
                        <div className="branch-icon">🏢</div>
                        <div className="branch-title">İş Yeri / Kurumsal</div>
                      </div>
                      <div className={`branch-card ${selectedBranch === "other" ? "selected" : ""}`} onClick={() => setSelectedBranch("other")}>
                        <div className="branch-icon">🛡️</div>
                        <div className="branch-title">Diğer Sigortalar</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 2: Contact Form */}
                {currentStep === 2 && (
                  <div className="quote-step-content active">
                    <div className="form-row">
                      <div className="form-group">
                        <label>Adınız Soyadınız</label>
                        <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Örn: Mustafa Alkan" />
                      </div>
                      <div className="form-group">
                        <label>Telefon Numaranız</label>
                        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Örn: 0532 123 45 67" />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>E-Posta Adresiniz</label>
                        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Örn: adiniz@domain.com" />
                      </div>
                      <div className="form-group">
                        <label>Yaşadığınız İl</label>
                        <select value={city} onChange={(e) => setCity(e.target.value)}>
                          <option value="" disabled>İl Seçin</option>
                          <option value="34">İstanbul</option>
                          <option value="06">Ankara</option>
                          <option value="35">İzmir</option>
                          <option value="16">Bursa</option>
                          <option value="07">Antalya</option>
                          <option value="diger">Diğer İl</option>
                        </select>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Dynamic Detail inputs */}
                {currentStep === 3 && (
                  <div className="quote-step-content active">
                    {/* Araç details */}
                    {selectedBranch === "motor" && (
                      <div className="dynamic-detail-block">
                        <div className="form-row">
                          <div className="form-group">
                            <label>Araç Plakası</label>
                            <input type="text" value={motorPlate} onChange={(e) => setMotorPlate(e.target.value)} placeholder="34ABC123" style={{ textTransform: "uppercase" }} />
                          </div>
                          <div className="form-group">
                            <label>Araç Markası & Model Yılı</label>
                            <input type="text" value={motorBrand} onChange={(e) => setMotorBrand(e.target.value)} placeholder="Örn: Renault Megane 2022" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Sağlık details */}
                    {selectedBranch === "health" && (
                      <div className="dynamic-detail-block">
                        <div className="form-row">
                          <div className="form-group">
                            <label>Doğum Yılınız</label>
                            <input type="number" value={healthBirthYear} onChange={(e) => setHealthBirthYear(e.target.value)} placeholder="Örn: 1990" min="1930" max="2026" />
                          </div>
                          <div className="form-group">
                            <label>Mesleğiniz</label>
                            <input type="text" value={healthJob} onChange={(e) => setHealthJob(e.target.value)} placeholder="Örn: Mühendis, Öğretmen" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Konut details */}
                    {selectedBranch === "home" && (
                      <div className="dynamic-detail-block">
                        <div className="form-row">
                          <div className="form-group">
                            <label>İlçe / Mahalle</label>
                            <input type="text" value={homeDistrict} onChange={(e) => setHomeDistrict(e.target.value)} placeholder="Örn: Kadıköy / Göztepe" />
                          </div>
                          <div className="form-group">
                            <label>Konut Brüt Alanı (m²)</label>
                            <input type="number" value={homeSqm} onChange={(e) => setHomeSqm(e.target.value)} placeholder="Örn: 120" />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* BES details */}
                    {selectedBranch === "bes" && (
                      <div className="dynamic-detail-block">
                        <div className="form-row">
                          <div className="form-group" style={{ gridColumn: "span 2" }}>
                            <label>Hedeflenen Aylık Birikim Tutarı (TL)</label>
                            <select value={besAmount} onChange={(e) => setBesAmount(e.target.value)}>
                              <option value="500-1000">500 TL - 1.000 TL</option>
                              <option value="1000-2500">1.000 TL - 2.500 TL</option>
                              <option value="2500-5000">2.500 TL - 5.000 TL</option>
                              <option value="5000+">5.000 TL ve Üzeri</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Kurumsal / Diger details */}
                    {(selectedBranch === "corporate" || selectedBranch === "other") && (
                      <div className="dynamic-detail-block">
                        <div className="form-group">
                          <label>Talebiniz veya Sormak İstediğiniz Detaylar</label>
                          <textarea value={otherMessage} onChange={(e) => setOtherMessage(e.target.value)} rows="3" placeholder="Sigorta talebiniz veya eklemek istediğiniz özel durumları belirtin."></textarea>
                        </div>
                      </div>
                    )}

                    <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "20px" }}>
                      ⚠️ Bilgileriniz 6698 sayılı KVKK kapsamında güvence altında tutulacak ve sadece teklif hazırlama amacıyla işlenecektir.
                    </div>
                  </div>
                )}

                {/* Form Navigation Buttons */}
                <div className="form-navigation">
                  {currentStep > 1 && (
                    <button className="btn-outline" onClick={handlePrevStep}>← Geri Dön</button>
                  )}
                  <button className="cta-btn" onClick={handleNextStep} style={{ marginLeft: "auto" }}>
                    {currentStep === 3 ? "Talebi Gönder 🚀" : "Devam Et ➜"}
                  </button>
                </div>
              </>
            )}

            {/* Simulating Loader Screen */}
            {isSubmitting && (
              <div className="form-loader" style={{ display: "flex" }}>
                <div className="form-spinner">
                  <div className="form-spinner-outer"></div>
                </div>
                <div className="form-spinner-text">{loaderStatus}</div>
                <div className="form-spinner-sub">{loaderMsg}</div>
              </div>
            )}

            {/* Success screen */}
            {isSuccess && (
              <div className="form-success-card" style={{ display: "block" }}>
                <div className="success-check-icon">✓</div>
                <h3>Teşekkürler {fullName.split(" ")[0]}, Talebini Aldık!</h3>
                <p>{getBranchNameTurkish()} sigortası için talebiniz Beşiktaş Merkez ofisimize başarıyla ulaştı. Sigorta danışmanınız en uygun fiyatlı 3 teklif alternatifini hazırlayıp 15 dakika içinde sizi kayıtlı numaranızdan arayacaktır.</p>
                <a href="https://wa.me/908503400340?text=Merhaba,%20web%20sitenizden%20teklif%20talebi%20oluşturdum." target="_blank" className="cta-btn whatsapp-success-btn">
                  <span>💬</span> WhatsApp'tan Bilgi Sor
                </a>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="why-section container">
        <div className="section-header">
          <h2 className="section-title">Neden <span>Alkan Sigorta?</span></h2>
          <p className="section-subtitle">Yarım asra yaklaşan deneyimimizle sizi poliçe öncesinde de sonrasında da yalnız bırakmıyoruz.</p>
        </div>

        <div className="why-grid">
          <div className="glass-card why-card">
            <div className="why-icon">🏆</div>
            <h4>35 Yıllık Güven</h4>
            <p>1991 yılından bugüne, sigortacılık sektöründeki köklü geçmişimizle her zaman en güvenilir çözümleri sunduk.</p>
          </div>
          <div className="glass-card why-card">
            <div className="why-icon">📞</div>
            <h4>Kişisel Temsilci</h4>
            <p>Çağrı merkezlerindeki robotlarla vakit kaybetmeyin. Size özel atanan sigorta danışmanınızla doğrudan iletişim kurun.</p>
          </div>
          <div className="glass-card why-card">
            <div className="why-icon">💰</div>
            <h4>En İyi Fiyat</h4>
            <p>12 farklı lider sigorta şirketinden teklifleri sizin yerinize sorguluyor ve bütçenize en uygun olanı buluyoruz.</p>
          </div>
          <div className="glass-card why-card">
            <div className="why-icon">🚨</div>
            <h4>7/24 Hasar Desteği</h4>
            <p>Kaza, yangın veya sağlık problemlerinde sadece poliçe satarken değil, hasar anında da sonuna kadar yanınızdayız.</p>
          </div>
        </div>
      </section>

      {/* Claims Assistance Hub */}
      <section id="claims" className="claims-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Hasar Destek <span>Merkezi</span></h2>
            <p className="section-subtitle">Hasar anında panik yapmanıza gerek yok. Adım adım ne yapmanız gerektiğini ve acil durum hatlarımızı buradan inceleyebilirsiniz.</p>
          </div>

          <div className="claims-hub">
            <div className="claims-tabs">
              <button className={`claim-tab-btn ${claimsTab === "tab-kaza" ? "active" : ""}`} onClick={() => setClaimsTab("tab-kaza")}>🚨 Kaza Anında Ne Yapmalı?</button>
              <button className={`claim-tab-btn ${claimsTab === "tab-belgeler" ? "active" : ""}`} onClick={() => setClaimsTab("tab-belgeler")}>📄 Gerekli Hasar Belgeleri</button>
              <button className={`claim-tab-btn ${claimsTab === "tab-helplines" ? "active" : ""}`} onClick={() => setClaimsTab("tab-helplines")}>📞 Anlaşmalı Şirket Yardım Hatları</button>
            </div>

            {/* Tab 1: Kaza */}
            {claimsTab === "tab-kaza" && (
              <div className="claim-tab-content active">
                <div className="guide-steps">
                  <div className="glass-card guide-step">
                    <div className="guide-num">01</div>
                    <h5>Güvenliği Sağlayın</h5>
                    <p>Aracınızı güvenli bir noktaya çekip dörtlüleri yakın. Diğer sürücüleri uyarmak için reflektör yerleştirin. Yaralı varsa hemen 112 Acil Yardım hattını arayın.</p>
                  </div>
                  <div className="glass-card guide-step">
                    <div className="guide-num">02</div>
                    <h5>Kaza Tutanağı Düzenleyin</h5>
                    <p>Maddi hasarlı kazalarda karşı taraf ile birlikte Kaza Tespit Tutanağı'nı eksiksiz doldurun ve imzalayın. Kazanın detaylı fotoğraflarını farklı açılardan çekin.</p>
                  </div>
                  <div className="glass-card guide-step">
                    <div className="guide-num">03</div>
                    <h5>Acentemize Bildirin</h5>
                    <p>Tutanakları ve fotoğrafları aldıktan sonra, en geç 5 iş günü içerisinde acentemizi arayarak hasar dosyanızın açılmasını sağlayın. Çekici gerekiyorsa hemen bizi arayın.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Belgeler */}
            {claimsTab === "tab-belgeler" && (
              <div className="claim-tab-content active">
                <div className="documents-grid">
                  <div className="glass-card document-block">
                    <h5>🚗 Araç Kasko & Trafik Hasarları</h5>
                    <ul className="document-list">
                      <li>Poliçe sureti / poliçe numarası</li>
                      <li>Kaza Tespit Tutanağı (Anlaşmalı tutanak veya polis raporu)</li>
                      <li>Alkol raporu (Polis veya jandarma tarafından düzenlenmiş)</li>
                      <li>Sürücü ehliyeti ve araç ruhsat fotokopisi</li>
                      <li>Kaza anına ait fotoğraflar</li>
                    </ul>
                  </div>
                  <div className="glass-card document-block">
                    <h5>🏠 Konut & DASK Hasarları</h5>
                    <ul className="document-list">
                      <li>Poliçe numarası ve tapu fotokopisi</li>
                      <li>Hasar anını ve hasarı gösteren fotoğraflar</li>
                      <li>İtfaiye raporu (Yangın durumunda)</li>
                      <li>Karakol tutanağı (Hırsızlık durumunda)</li>
                      <li>Hasar gören eşyaların tahmini listesi</li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Helplines */}
            {claimsTab === "tab-helplines" && (
              <div className="claim-tab-content active">
                <div className="helplines-grid">
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">Allianz Sigorta</span>
                    <a href="tel:08503999999" className="helpline-number">0850 399 99 99</a>
                    <span className="helpline-type">7/24 Yol Yardım & Hasar</span>
                  </div>
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">Anadolu Sigorta</span>
                    <a href="tel:08507240850" className="helpline-number">0850 724 08 50</a>
                    <span className="helpline-type">7/24 Hasar Destek Hattı</span>
                  </div>
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">Türkiye Sigorta</span>
                    <a href="tel:08502022020" className="helpline-number">0850 202 20 20</a>
                    <span className="helpline-type">7/24 Müşteri İletişim</span>
                  </div>
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">AXA Sigorta</span>
                    <a href="tel:08502509999" className="helpline-number">0850 250 99 99</a>
                    <span className="helpline-type">AXA Acil Yardım & Çekici</span>
                  </div>
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">Sompo Sigorta</span>
                    <a href="tel:08502508181" className="helpline-number">0850 250 81 81</a>
                    <span className="helpline-type">7/24 Hasar ve Çekici</span>
                  </div>
                  <div className="glass-card helpline-card">
                    <span className="helpline-brand">HDI Sigorta</span>
                    <a href="tel:08502228434" className="helpline-number">0850 222 84 34</a>
                    <span className="helpline-type">Kolay Hasar Bildirim Hattı</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Accordions */}
      <section id="faq" className="faq-section container">
        <div className="section-header">
          <h2 className="section-title">Sıkça Sorulan <span>Sorular</span></h2>
          <p className="section-subtitle">Acentemiz ve sigorta süreçlerimizle ilgili aklınıza takılabilecek genel soruların cevapları.</p>
        </div>

        <div className="faq-list">
          {[
            {
              q: "Doğrudan acenteden poliçe kestirmenin internete göre ne gibi avantajları vardır?",
              a: "Acenteden sigorta yaptırdığınızda, internet sitelerindeki standart şablonlar yerine sizin kişisel durumunuza ve risk profilinize özel poliçeler kurgulanır. Ayrıca hasar durumunda karşınızda doğrudan bir muhatap bularak evrak süreçlerinizin takibini, çekici organizasyonunu ve hak ettiğiniz ödemeyi en hızlı şekilde almanızı sağlıyoruz. Üstelik bu profesyonel danışmanlık hizmeti için hiçbir ek ücret ödemezsiniz."
            },
            {
              q: "Teklif talebinde bulunduktan sonra süreç nasıl ilerler?",
              a: "Formu doldurduktan sonra, sistemimiz bilgilerinizi sigorta uzmanlarımızın paneline iletir. Uzmanlarımız yetkilisi olduğumuz 12 sigorta şirketinin ekranlarından aracınızın, konutunuzun veya sağlığınızın detaylarına göre fiyat sorgulaması yapar. Sizin için en geniş teminatı sunan ve en ekonomik fiyatı veren ilk 3 alternatifi belirleyip ortalama 15 dakika içinde sizi telefonla arayarak teklifleri sunar."
            },
            {
              q: "Poliçe ödemelerini nasıl yapabilirim? Taksit imkanı bulunuyor mu?",
              a: "Evet, tüm poliçelerimizde kredi kartına vade farksız 3, 6, 9 ve bazı şirketlerde 12 taksite kadar ödeme imkanları mevcuttur. Ödemeleriniz sigorta şirketlerinin güvenli 3D Secure sistemleri aracılığıyla doğrudan şirket hesaplarına çekilerek poliçeniz anında onaylanır."
            },
            {
              q: "Hasar anında acentenize nasıl ulaşabilirim?",
              a: "Mesai saatleri içerisinde (Hafta içi 09:00 - 18:00, Cumartesi 09:00 - 14:00) doğrudan 0850 340 0 340 numaralı hattımızdan acentemize ulaşarak hasar departmanımızla görüşebilirsiniz. Mesai saatleri dışında ve acil çekici/yol yardım durumlarında ise web sitemizin Hasar Destek alanında yer alan çalıştığımız sigorta şirketlerinin 7/24 acil yardım numaralarını doğrudan arayarak anında destek alabilirsiniz."
            },
            {
              q: "DASK ile Konut Sigortası arasındaki fark nedir? İkisini de yaptırmalı mıyım?",
              a: "DASK (Zorunlu Deprem Sigortası), devlet tarafından zorunlu kılınan ve depremin binada oluşturduğu maddi hasarları belirli bir yasal limite kadar karşılayan sigortadır. Konut Sigortası ise zorunlu değildir ancak DASK limitlerinin üzerindeki hasarları, deprem dışındaki riskleri (yangın, sel, su baskını, hırsızlık, cam kırılması) ve evin içindeki eşyaları teminat altına alır. Evinizin tam olarak korunması için DASK ile birlikte Konut Sigortası'nın da yaptırılması önerilir."
            }
          ].map((faq, idx) => (
            <div key={idx} className={`faq-item ${faqIndex === idx ? "active" : ""}`}>
              <div className="faq-question" onClick={() => setFaqIndex(faqIndex === idx ? -1 : idx)}>
                {faq.q}
              </div>
              <div className="faq-answer">
                {faq.a}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact-section container">
        <div className="section-header">
          <h2 className="section-title">Bizimle İletişime <span>Geçin</span></h2>
          <p className="section-subtitle">Merkez ofisimizi ziyaret edebilir, telefonla ulaşabilir veya e-posta yoluyla her zaman soru sorabilirsiniz.</p>
        </div>

        <div className="contact-grid">
          <div className="glass-card contact-info">
            <div>
              <h3>Alkan Sigorta</h3>
              <p>Size en yakın güvence ortağınız.</p>
            </div>
            
            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="detail-icon">📍</div>
                <div className="detail-content">
                  <h5>Ofis Adresi</h5>
                  <p>Barbaros Bulvarı, Alkan İş Merkezi No: 124 Kat: 2, Beşiktaş / İstanbul</p>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="detail-icon">📞</div>
                <div className="detail-content">
                  <h5>Telefon Numaraları</h5>
                  <p><a href="tel:08503400340">0850 340 0 340</a><br /><a href="tel:02122345678">0212 234 56 78</a></p>
                </div>
              </div>
              
              <div className="contact-detail-item">
                <div className="detail-icon">✉️</div>
                <div className="detail-content">
                  <h5>E-Posta Adresi</h5>
                  <p><a href="mailto:info@alkansigorta.tr">info@alkansigorta.tr</a></p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="detail-icon">🕒</div>
                <div className="detail-content">
                  <h5>Çalışma Saatleri</h5>
                  <p>Hafta içi: 09:00 - 18:00<br />Cumartesi: 09:00 - 14:00</p>
                </div>
              </div>
            </div>

            <div className="social-links">
              <a href="#" className="social-btn">FB</a>
              <a href="#" className="social-btn">IG</a>
              <a href="#" className="social-btn">LN</a>
              <a href="#" className="social-btn">YT</a>
            </div>
          </div>

          {/* Dark Vector Map Mockup */}
          <div className="map-container">
            <div className="map-placeholder">
              <div className="map-grid-pattern"></div>
              <div className="map-icon">📍</div>
              <div className="map-card">
                <h4>Beşiktaş Merkez Ofisimiz</h4>
                <p>Barbaros Bulvarı No: 124, Beşiktaş, İstanbul (Yıldız Parkı Karşısı)</p>
                <a href="https://maps.google.com" target="_blank">Yol Tarifi Al ➔</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating WhatsApp Widget */}
      <a href="https://wa.me/908503400340?text=Merhaba,%20sigorta%20teklifi%20almak%20istiyorum." target="_blank" className="floating-whatsapp">
        <span className="wa-icon">💬</span>
        <span className="wa-text">7/24 WhatsApp Destek</span>
      </a>

      {/* Footer */}
      <footer>
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand">
              <h4>🛡️ Alkan Sigorta</h4>
              <p>1991'den beri, en değerli varlıklarınızı doğru analizler ve güçlü iş ortakları ile güvence altına alıyoruz.</p>
            </div>
            <div className="footer-links-col">
              <h5>Hızlı Menü</h5>
              <ul className="footer-links-list">
                <li><a href="#">Ana Sayfa</a></li>
                <li><a href="#products">Hizmetlerimiz</a></li>
                <li><a href="#quote">Hızlı Teklif İste</a></li>
                <li><a href="#claims">Hasar Destek</a></li>
              </ul>
            </div>
            <div className="footer-links-col">
              <h5>Sigorta Branşları</h5>
              <ul className="footer-links-list">
                <li><a href="#products">Kasko Sigortası</a></li>
                <li><a href="#products">Trafik Sigortası</a></li>
                <li><a href="#products">Sağlık Sigortası</a></li>
                <li><a href="#products">Konut & DASK</a></li>
              </ul>
            </div>
            <div className="footer-newsletter">
              <h5>E-Bülten</h5>
              <p>Kampanyalardan ve sigorta dünyasındaki yasal değişikliklerden ilk siz haberdar olun.</p>
              <form className="newsletter-form" onSubmit={(e) => { e.preventDefault(); alert('Bültene başarıyla kaydoldunuz.'); e.target.reset(); }}>
                <input type="email" placeholder="E-posta adresiniz..." required />
                <button type="submit">Kayıt</button>
              </form>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2026 Alkan Sigorta. Tüm hakları saklıdır. Bu web sitesi simülasyon amaçlı tasarlanmıştır.</p>
            <div className="footer-bottom-links">
              <a href="/admin" target="_blank" style={{ fontWeight: 700, color: "var(--accent-primary)" }}>Acente Girişi 🔑</a>
              <a href="#">KVKK Aydınlatma Metni</a>
              <a href="#">Kullanım Koşulları</a>
              <a href="#">Çerez Politikası</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
