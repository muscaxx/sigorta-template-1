"use client";

import { useState, useEffect } from "react";

const demoRequests = [
  {
    id: "req_demo_1",
    fullName: "Ahmet Yılmaz",
    phone: "0532 987 65 43",
    email: "ahmet.yilmaz@outlook.com",
    city: "İstanbul",
    branch: "motor",
    details: "Plaka: 34ABC99 | Marka/Model: Toyota Corolla 2021",
    status: "beklemede",
    date: "22.07.2026 01:10:45"
  },
  {
    id: "req_demo_2",
    fullName: "Zeynep Kaya",
    phone: "0544 555 44 33",
    email: "zeynep.kaya@gmail.com",
    city: "Ankara",
    branch: "health",
    details: "Doğum Yılı: 1989 | Meslek: Mimar",
    status: "arandi",
    date: "21.07.2026 18:22:10"
  },
  {
    id: "req_demo_3",
    fullName: "Mehmet Demir",
    phone: "0505 123 45 67",
    email: "mdemir@gmail.com",
    city: "İzmir",
    branch: "home",
    details: "İlçe/Mahalle: Bornova / Kazımdirik | Alan: 110 m²",
    status: "police_kesildi",
    date: "20.07.2026 14:05:30"
  }
];

export default function Admin() {
  const [requests, setRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState("all");
  const [branchFilter, setBranchFilter] = useState("all");

  // Load requests from localStorage safely on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const data = localStorage.getItem("alkan_quotes");
      if (!data) {
        localStorage.setItem("alkan_quotes", JSON.stringify(demoRequests));
        setRequests(demoRequests);
      } else {
        setRequests(JSON.parse(data));
      }
    }
  }, []);

  const saveRequests = (newRequests) => {
    setRequests(newRequests);
    if (typeof window !== "undefined") {
      localStorage.setItem("alkan_quotes", JSON.stringify(newRequests));
    }
  };

  const handleStatusChange = (id, newStatus) => {
    const updated = requests.map(r => r.id === id ? { ...r, status: newStatus } : r);
    saveRequests(updated);
  };

  const handleDelete = (id) => {
    if (confirm("Bu teklif talebini silmek istediğinize emin misiniz?")) {
      const filtered = requests.filter(r => r.id !== id);
      saveRequests(filtered);
    }
  };

  const handleResetDemo = () => {
    if (confirm("Mevcut veriler temizlenip varsayılan demo veriler yüklenecektir. Emin misiniz?")) {
      saveRequests(demoRequests);
    }
  };

  const handleClearAll = () => {
    if (confirm("Tüm teklif talepleri kalıcı olarak silinecektir. Emin misiniz?")) {
      saveRequests([]);
    }
  };

  // Stats calculation
  const totalCount = requests.length;
  const pendingCount = requests.filter(r => r.status === "beklemede").length;
  const completedCount = requests.filter(r => r.status === "police_kesildi").length;

  // Filter requests
  const filteredRequests = requests.filter(req => {
    const matchesStatus = statusFilter === "all" || req.status === statusFilter;
    const matchesBranch = branchFilter === "all" || req.branch === branchFilter;
    return matchesStatus && matchesBranch;
  });

  // Helpers
  const getBranchLabel = (branch) => {
    switch (branch) {
      case "motor": return "🚗 Araç Sigortası";
      case "health": return "🏥 Sağlık Sigortası";
      case "home": return "🏠 Konut & DASK";
      case "bes": return "📈 BES Birikimi";
      case "corporate": return "🏢 Kurumsal / İş Yeri";
      default: return "🛡️ Diğer";
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case "beklemede": return "Beklemede";
      case "arandi": return "İletişim Kuruldu";
      case "police_kesildi": return "Poliçe Kesildi";
      default: return status;
    }
  };

  return (
    <>
      {/* Header */}
      <header>
        <div className="container navbar">
          <a href="/" className="logo">
            <span className="logo-icon">🛡️</span>
            <div className="logo-text">Alkan<span>Sigorta</span></div>
          </a>
          <div className="nav-links">
            <span style={{ fontSize: "14px", fontWeight: 700, color: "var(--accent-primary)" }}>🛡️ Acente Yönetim Paneli</span>
          </div>
          <div className="nav-actions">
            <a href="/" className="cta-btn" style={{ background: "var(--text-primary)" }}>Siteden Çıkış ➜</a>
          </div>
        </div>
      </header>

      {/* Admin layout */}
      <main className="container admin-layout">
        
        {/* Title */}
        <div className="admin-header">
          <div className="admin-title">
            <h1>Gelen Teklif Talepleri</h1>
            <p>Müşteriler tarafından web sitesi üzerinden gönderilen en güncel sigorta başvuruları.</p>
          </div>
          <div>
            <button onClick={handleResetDemo} className="btn-outline" style={{ fontSize: "12px", padding: "8px 16px" }}>Demo Verileri Yükle 🔄</button>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="admin-stats">
          <div className="glass-card stat-card">
            <div className="stat-card-info">
              <h4>Toplam Başvuru</h4>
              <div>{totalCount}</div>
            </div>
            <div className="stat-card-icon">📂</div>
          </div>
          <div className="glass-card stat-card">
            <div className="stat-card-info">
              <h4>Bekleyen Takip</h4>
              <div style={{ color: "#d97706" }}>{pendingCount}</div>
            </div>
            <div className="stat-card-icon">⏳</div>
          </div>
          <div className="glass-card stat-card">
            <div className="stat-card-info">
              <h4>Poliçeleşen</h4>
              <div style={{ color: "#059669" }}>{completedCount}</div>
            </div>
            <div className="stat-card-icon">✅</div>
          </div>
        </div>

        {/* Filters bar */}
        <div className="glass-card filters-bar">
          <div className="filter-groups">
            <div className="filter-select-group">
              <label>Durum:</label>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option value="all">Tüm Durumlar</option>
                <option value="beklemede">Beklemede</option>
                <option value="arandi">Arandı / İletişimde</option>
                <option value="police_kesildi">Poliçe Kesildi</option>
              </select>
            </div>
            
            <div className="filter-select-group">
              <label>Branş:</label>
              <select value={branchFilter} onChange={(e) => setBranchFilter(e.target.value)}>
                <option value="all">Tüm Branşlar</option>
                <option value="motor">Araç (Kasko / Trafik)</option>
                <option value="health">Sağlık</option>
                <option value="home">Konut & DASK</option>
                <option value="bes">BES</option>
                <option value="corporate">Kurumsal / İş Yeri</option>
                <option value="other">Diğer</option>
              </select>
            </div>
          </div>
          
          <div>
            <button onClick={handleClearAll} className="btn-danger">Tümünü Temizle 🗑️</button>
          </div>
        </div>

        {/* Requests List Table */}
        <div className="table-responsive">
          <table className="requests-table">
            <thead>
              <tr>
                <th style={{ width: "140px" }}>Tarih</th>
                <th style={{ width: "220px" }}>Müşteri Bilgileri</th>
                <th style={{ width: "130px" }}>Branş</th>
                <th>Talep Detayları</th>
                <th style={{ width: "130px" }}>Durum</th>
                <th style={{ width: "220px" }}>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row-msg">
                    Filtrelere uygun teklif talebi bulunamadı.
                  </td>
                </tr>
              ) : (
                filteredRequests.map((req) => (
                  <tr key={req.id}>
                    <td>{req.date}</td>
                    <td>
                      <div className="client-info">
                        <h5>{req.fullName}</h5>
                        <p>📞 <a href={`tel:${req.phone}`}>{req.phone}</a></p>
                        <p>✉️ <a href={`mailto:${req.email}`}>{req.email}</a></p>
                        <p>📍 {req.city}</p>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-branch">{getBranchLabel(req.branch)}</span>
                    </td>
                    <td>
                      <div style={{ fontWeight: 500 }}>{req.details}</div>
                    </td>
                    <td>
                      <span className={`badge badge-status-${req.status}`}>
                        {getStatusLabel(req.status)}
                      </span>
                    </td>
                    <td>
                      <div className="actions-cell">
                        {req.status === "beklemede" && (
                          <button className="btn-action btn-action-call" onClick={() => handleStatusChange(req.id, "arandi")}>📞 Arandı İşaretle</button>
                        )}
                        {req.status !== "police_kesildi" && (
                          <button className="btn-action btn-action-close" onClick={() => handleStatusChange(req.id, "police_kesildi")}>✍️ Poliçeleştir</button>
                        )}
                        <button className="btn-action btn-action-delete" onClick={() => handleDelete(req.id)}>🗑️ Sil</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </main>
    </>
  );
}
