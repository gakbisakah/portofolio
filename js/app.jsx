const App = () => {
  const certificates = [
    { 
      id: 1, 
      title: "Analisis Data Excel", 
     
      filename: "satu.jpg"
    },
    { 
      id: 2, 
      title: "Media Management untuk Brand Digital", 
     
      filename: "dua.jpg"
    },
    { 
      id: 3, 
      title: "Pekan Ilmiah Nusantara", 
    
      filename: "pin.jpg"
    },
    { 
      id: 4, 
      title: "Panitia OST", 
   
      filename: "ost.jpeg"
    },
    { 
      id: 5, 
      title: "TOEFL", 
    
      filename: "toefl.jpeg"
    },
    { 
      id: 6, 
      title: "ISS", 
     
      filename: "letter.jpeg"
    }
  ];

  const hardSkills = [
    { name: "RStudio", icon: "bi-graph-up", level: "Advanced" },
    { name: "SolidWorks", icon: "bi-cube", level: "Intermediate" },
    { name: "Microsoft Office", icon: "bi-file-earmark-text", level: "Expert" },
    { name: "Canva", icon: "bi-palette", level: "Intermediate" },
    { name: "Project Management", icon: "bi-kanban", level: "Intermediate" },
    { name: "Data Analysis", icon: "bi-bar-chart", level: "Intermediate" }
  ];

  const softSkills = [
    { name: "Teamwork", icon: "bi-people" },
    { name: "Problem Solving", icon: "bi-lightbulb" },
    { name: "Time Management", icon: "bi-clock" },
    { name: "Communication", icon: "bi-chat" },
    { name: "Discipline", icon: "bi-check-circle" },
    { name: "Creativity", icon: "bi-brush" },
    { name: "Adaptability", icon: "bi-arrow-repeat" }
  ];

  const projects = [
    {
      title: "SAHALA Project",
      year: "2025",
      description: "Merancang desain 3D pembangkit listrik energi gelombang & surya menggunakan SolidWorks",
      technologies: ["SolidWorks", "3D Modeling", "Fabrication", "Renewable Energy"],
      icon: "bi-lightning-charge",
      color: "primary"
    },
    {
      title: "Riset Pasar - Publikasi SINTA 5",
      year: "2025",
      description: "Pengolahan data statistik, uji validitas & reliabilitas, analisis regresi & mediasi menggunakan RStudio",
      technologies: ["RStudio", "Statistics", "Research", "Data Analysis"],
      icon: "bi-file-earmark-bar-graph",
      color: "success"
    },
    {
      title: "Analisis Sistem Produksi",
      year: "2024",
      description: "Pemetaan proses menggunakan SIPOC, analisis Operation Process Chart (OPC) di Indomaret Balige",
      technologies: ["Process Mapping", "SIPOC", "OPC", "Operations"],
      icon: "bi-diagram-3",
      color: "info"
    },
    {
      title: "Desain & 3D Printing Pulpen",
      year: "2024",
      description: "Pengukuran, desain part & assembly di SolidWorks, 3D printing & perakitan produk",
      technologies: ["SolidWorks", "3D Printing", "Product Design", "Prototyping"],
      icon: "bi-printer",
      color: "warning"
    }
  ];

  const achievements = [
    { 
      title: "TOEFL ITP", 
      description: "Score: 457", 
      icon: "bi-translate", 
      color: "primary",
      detail: "Test of English as a Foreign Language"
    },
    { 
      title: "Finalis PIN", 
      description: "Pekan Ilmiah Nusantara", 
      icon: "bi-award", 
      color: "warning",
      detail: "National Scientific Week"
    },
    { 
      title: "Bronze Medal", 
      description: "PIN Competition", 
      icon: "bi-trophy", 
      color: "warning",
      detail: "National Level Competition"
    },
    { 
      title: "International Summit", 
      description: "Student Essay Finalist", 
      icon: "bi-globe", 
      color: "success",
      detail: "International Student Summit"
    }
  ];

  // Helper function untuk mendapatkan path gambar
  const getImagePath = (filename) => {
    return `images/${filename}`;
  };

  // Fungsi untuk klik gambar (jika ingin diperbesar)
  const handleImageClick = (imageUrl, title) => {
    // Buat modal sederhana
    const modal = document.createElement('div');
    modal.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0,0,0,0.9);
      z-index: 9999;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 20px;
    `;
    
    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      position: relative;
    `;
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = title;
    img.style.cssText = `
      width: 100%;
      height: auto;
      max-height: 80vh;
      object-fit: contain;
      border: 3px solid #38bdf8;
      border-radius: 10px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    `;
    
    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '<i class="bi bi-x"></i>';
    closeBtn.style.cssText = `
      position: absolute;
      top: -40px;
      right: -40px;
      background: #38bdf8;
      color: white;
      border: none;
      width: 35px;
      height: 35px;
      border-radius: 50%;
      font-size: 20px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    `;
    
    closeBtn.onclick = () => document.body.removeChild(modal);
    modal.onclick = (e) => {
      if (e.target === modal) document.body.removeChild(modal);
    };
    
    modalContent.appendChild(img);
    modalContent.appendChild(closeBtn);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);
  };

  return (
    <div className="fade-in-up">
      {/* Data Pribadi */}
      <section className="mb-5" id="contact">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-person-vcard me-3 text-primary"></i>Informasi Kontak
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row g-4">
            <div className="col-lg-6">
              <div className="info-item d-flex align-items-start mb-4">
                <div className="icon-container bg-primary bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-person-fill text-primary fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">Nama Lengkap</h6>
                  <p className="mb-0 fw-semibold">Paulus Simorangkir</p>
                </div>
              </div>
              
              <div className="info-item d-flex align-items-start mb-4">
                <div className="icon-container bg-success bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-mortarboard-fill text-success fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">Pendidikan</h6>
                  <p className="mb-0 fw-semibold">S1 Manajemen Rekayasa</p>
                  <p className="mb-0">Institut Teknologi Del</p>
                </div>
              </div>
              
              <div className="info-item d-flex align-items-start">
                <div className="icon-container bg-info bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-envelope-fill text-info fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">Email</h6>
                  <p className="mb-0 fw-semibold">paulussimorangkir14@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="info-item d-flex align-items-start mb-4">
                <div className="icon-container bg-warning bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-telephone-fill text-warning fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">Telepon</h6>
                  <p className="mb-0 fw-semibold">+62 812 6092 3215</p>
                </div>
              </div>
              
              <div className="info-item d-flex align-items-start mb-4">
                <div className="icon-container bg-danger bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-geo-alt-fill text-danger fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">Alamat</h6>
                  <p className="mb-0 fw-semibold">Komplek Sosor Dame, Desa Tomok</p>
                  <p className="mb-0">Kec. Simanindo, Kab. Samosir, Sumatera Utara</p>
                </div>
              </div>
              
              <div className="info-item d-flex align-items-start">
                <div className="icon-container bg-purple bg-opacity-10 p-3 rounded-circle me-3">
                  <i className="bi bi-linkedin text-purple fs-4"></i>
                </div>
                <div>
                  <h6 className="mb-1 text-white-70">LinkedIn</h6>
                  <a href="https://www.linkedin.com/in/paulus-simorangkir" 
                     target="_blank" 
                     rel="noopener noreferrer"
                     className="text-decoration-none">
                    <p className="mb-0 fw-semibold text-primary">linkedin.com/in/paulus-simorangkir</p>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profil Singkat */}
      <section className="mb-5" id="about">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-file-earmark-person me-3 text-primary"></i>Profil Profesional
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row align-items-center">
            <div className="col-lg-2 text-center mb-4 mb-lg-0">
              <div className="icon-container bg-primary bg-opacity-10 p-4 rounded-3">
                <i className="bi bi-person-badge text-primary display-5"></i>
              </div>
            </div>
            <div className="col-lg-10">
              <p className="lead mb-0">
                Mahasiswa <span className="text-primary fw-semibold">Manajemen Rekayasa</span> di Institut Teknologi Del dengan kemampuan akademik dan interpersonal yang kuat. 
                Memiliki keahlian dalam pengembangan produk dan sistem, analisis proses bisnis, dan penerapan teknologi untuk meningkatkan efisiensi operasional. 
                Terbiasa bekerja dengan pendekatan analitis dan pemikiran terstruktur dalam pemecahan masalah.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pendidikan */}
      <section className="mb-5" id="education">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-book me-3 text-primary"></i>Riwayat Pendidikan
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row align-items-center">
            <div className="col-md-3 text-center mb-4 mb-md-0">
              <div className="institution-logo bg-dark bg-opacity-50 p-4 rounded-3">
                <i className="bi bi-building display-3 text-primary"></i>
              </div>
            </div>
            <div className="col-md-6">
              <h3 className="fw-bold mb-2">Institut Teknologi Del</h3>
              <p className="mb-1">
                <i className="bi bi-mortarboard text-primary me-2"></i>
                S1 Manajemen Rekayasa
              </p>
              <p className="mb-2">
                <i className="bi bi-building text-primary me-2"></i>
                Fakultas Teknologi Industri
              </p>
              <p className="mb-0 text-white-70">
                <i className="bi bi-calendar text-primary me-2"></i>
                2023 - Sekarang (Semester 5)
              </p>
            </div>
            <div className="col-md-3 text-center text-md-end">
              <div className="gpa-display bg-primary bg-opacity-10 p-3 rounded-3 d-inline-block">
                <div className="text-white-70">IPK</div>
                <div className="display-5 fw-bold text-primary">3.16</div>
                <div className="text-white-70 small">Skala 4.00</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keahlian */}
      <section className="mb-5" id="skills">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-tools me-3 text-primary"></i>Kompetensi & Keahlian
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row">
            <div className="col-lg-6 mb-4 mb-lg-0">
              <h4 className="fw-bold mb-4">
                <i className="bi bi-code-slash text-primary me-2"></i>
                Technical Skills
              </h4>
              <div className="row g-3">
                {hardSkills.map((skill, index) => (
                  <div key={index} className="col-md-6">
                    <div className="skill-item p-3 rounded-3 bg-dark bg-opacity-25">
                      <div className="d-flex align-items-center mb-2">
                        <i className={`bi ${skill.icon} text-primary fs-5 me-2`}></i>
                        <span className="fw-semibold">{skill.name}</span>
                      </div>
                      <div className="skill-level">
                        <div className="d-flex justify-content-between mb-1">
                          <small className="text-white-70">Proficiency</small>
                          <small className="text-primary">{skill.level}</small>
                        </div>
                        <div className="progress bg-dark" style={{ height: "6px" }}>
                          <div 
                            className="progress-bar bg-primary" 
                            style={{ 
                              width: skill.level === 'Expert' ? '90%' : 
                                     skill.level === 'Advanced' ? '75%' : '60%' 
                            }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="col-lg-6">
              <h4 className="fw-bold mb-4">
                <i className="bi bi-people-fill text-success me-2"></i>
                Soft Skills
              </h4>
              <div className="row g-3">
                {softSkills.map((skill, index) => (
                  <div key={index} className="col-md-6">
                    <div className="skill-item p-3 rounded-3 bg-dark bg-opacity-25">
                      <div className="d-flex align-items-center">
                        <i className={`bi ${skill.icon} text-success fs-5 me-2`}></i>
                        <span className="fw-semibold">{skill.name}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pengalaman Organisasi */}
      <section className="mb-5" id="experience">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-briefcase me-3 text-primary"></i>Pengalaman Organisasi
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker bg-primary"></div>
              <div className="timeline-content">
                <h5 className="fw-bold">
                  <i className="bi bi-people text-primary me-2"></i>
                  BEM — Departemen Hubungan dan Pengabdian Masyarakat
                </h5>
                <p className="mb-2 text-white-70">
                  <i className="bi bi-calendar text-primary me-1"></i>
                  2024 – Saat Ini • <span className="badge bg-primary bg-opacity-25 text-white border border-primary">Anggota</span>
                </p>
                <ul className="custom-list ps-3">
                  <li className="mb-2">Merencanakan dan melaksanakan kegiatan pengabdian masyarakat dari koordinasi hingga evaluasi</li>
                  <li className="mb-2">Membangun relasi dengan komunitas, organisasi sosial, dan mitra eksternal</li>
                  <li>Mengkoordinasikan tim dalam pelaksanaan program kerja departemen</li>
                </ul>
              </div>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-marker bg-success"></div>
              <div className="timeline-content">
                <h5 className="fw-bold">
                  <i className="bi bi-palette text-success me-2"></i>
                  Unit Kegiatan Mahasiswa Desain Produk
                </h5>
                <p className="mb-2 text-white-70">
                  <i className="bi bi-calendar text-success me-1"></i>
                  2025 – Saat Ini • <span className="badge bg-success bg-opacity-25 text-white border border-success">Anggota</span>
                </p>
                <ul className="custom-list ps-3">
                  <li className="mb-2">Fasilitator pelatihan penggunaan SolidWorks untuk anggota UKM</li>
                  <li className="mb-2">Menyusun materi pelatihan 3D modeling, part, assembly, dan technical drawing</li>
                  <li>Berpartisipasi dalam proyek desain produk kolaboratif</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proyek Akademik */}
      <section className="mb-5" id="projects">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-kanban me-3 text-primary"></i>Proyek Akademik
        </h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={index} className="col-lg-6">
              <div className={`custom-card h-100 p-4 border-start border-3 border-${project.color}`}>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <div className="d-flex align-items-center">
                    <div className={`icon-container bg-${project.color} bg-opacity-10 p-2 rounded-2 me-3`}>
                      <i className={`bi ${project.icon} text-${project.color} fs-4`}></i>
                    </div>
                    <h5 className="fw-bold mb-0">{project.title}</h5>
                  </div>
                  <span className={`badge bg-${project.color} bg-opacity-25 text-white border border-${project.color}`}>
                    {project.year}
                  </span>
                </div>
                <p className="mb-3">{project.description}</p>
                <div className="mb-3">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="badge bg-dark text-white me-1 mb-1">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="d-flex justify-content-between align-items-center mt-auto">
                  <small className="text-white-70">
                    <i className="bi bi-clock me-1"></i>
                    Academic Project
                  </small>
                 
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Sertifikasi & Pelatihan */}
      <section className="mb-5">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-award me-3 text-primary"></i>Sertifikasi & Pelatihan
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row g-3">
            {[
              "Sertifikat Pelatihan Social Media Management (2024)",
              "Sertifikat Analisis Data Excel (2024)",
              "Sertifikat Kepanitiaan Olimpiade Sains Toba (2023)",
              "Pelatihan Project Management Fundamentals (2024)",
              "Workshop Leadership & Team Building (2023)",
              "Certification in Data Visualization with Tableau (2024)"
            ].map((cert, index) => (
              <div key={index} className="col-md-6">
                <div className="d-flex align-items-center p-3 bg-dark bg-opacity-25 rounded-3">
                  <i className="bi bi-patch-check-fill text-success fs-4 me-3"></i>
                  <span>{cert}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     {/* Galeri Sertifikat */}
<section className="mb-5" id="certificates">
  <h2 className="section-title fw-bold mb-4">
    <i className="bi bi-images me-3 text-primary"></i>Galeri Sertifikat
  </h2>
  <div className="row g-4">
    {certificates.map((cert) => (
      <div key={cert.id} className="col-lg-4 col-md-6">
        <div className="certificate-card h-100 d-flex flex-column" style={{ height: '350px' }}>
          <div className="position-relative overflow-hidden rounded-top flex-grow-1">
            {/* GAMBAR DENGAN PATH RELATIF - TINGGI DITINGKATKAN */}
            <img 
              src={getImagePath(cert.filename)}
              alt={cert.title}
              className="certificate-img w-100 h-100"
              style={{
                objectFit: 'cover',
                objectPosition: 'center',
                cursor: 'pointer',
                transition: 'transform 0.3s ease',
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                minHeight: '220px',
                maxHeight: '250px'
              }}
              loading="lazy"
              onError={(e) => {
                console.log(`Gagal memuat gambar: ${cert.filename}`);
                console.log(`Path yang dicoba: ${e.target.src}`);
                e.target.onerror = null;
                e.target.src = `https://via.placeholder.com/600x400/1e293b/ffffff?text=${encodeURIComponent(cert.title)}`;
                e.target.alt = `Fallback untuk ${cert.title}`;
              }}
              onClick={() => {
                handleImageClick(getImagePath(cert.filename), cert.title);
              }}
              onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
              onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
            />
            <div className="certificate-overlay">
              <div className="p-3">
                <span className="badge bg-primary bg-opacity-75 mb-2 text-white">{cert.category}</span>
                <h6 className="fw-bold mb-1 text-white">{cert.title}</h6>
                <small className="text-white-70">
                  <i className="bi bi-calendar me-1"></i>
                  2023 - 2024
                </small>
              </div>
            </div>
          </div>
          <div className="p-3 bg-dark bg-opacity-50 rounded-bottom">
            <h6 className="fw-bold mb-2 text-truncate">{cert.title}</h6>
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-white-70 text-truncate me-2">{cert.category}</small>
             
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>

      {/* Prestasi & Penghargaan */}
      <section className="mb-5">
        <h2 className="section-title fw-bold mb-4">
          <i className="bi bi-trophy me-3 text-primary"></i>Prestasi & Penghargaan
        </h2>
        <div className="custom-card p-4 p-md-5">
          <div className="row g-4">
            {achievements.map((achievement, index) => (
              <div key={index} className="col-lg-3 col-md-6">
                <div className="achievement-item text-center p-4 rounded-3 bg-dark bg-opacity-25 h-100">
                  <div className={`icon-container bg-${achievement.color} bg-opacity-10 p-3 rounded-circle d-inline-block mb-3`}>
                    <i className={`bi ${achievement.icon} text-${achievement.color} fs-2`}></i>
                  </div>
                  <h5 className="fw-bold mb-2">{achievement.title}</h5>
                  <p className="mb-1">{achievement.description}</p>
                  <small className="text-white-70">{achievement.detail}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="mb-5">
        <div className="custom-card p-5 text-center" style={{
          background: "linear-gradient(135deg, rgba(56, 189, 248, 0.1), rgba(139, 92, 246, 0.1))",
          border: "1px solid rgba(56, 189, 248, 0.2)"
        }}>
          <h3 className="fw-bold mb-3">Tertarik Bekerja Sama?</h3>
          <p className="mb-4">
            Saya terbuka untuk peluang magang, proyek kolaborasi, atau diskusi profesional.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <a href="mailto:paulussimorangkir14@gmail.com" className="btn btn-primary btn-lg px-4">
              <i className="bi bi-envelope me-2"></i>Email Saya
            </a>
            <a href="https://wa.me/6281260923215" target="_blank" rel="noopener noreferrer" className="btn btn-success btn-lg px-4">
              <i className="bi bi-whatsapp me-2"></i>WhatsApp
            </a>
            
          </div>
        </div>
      </section>
    </div>
  );
};

// Global Text Color Override Style
const globalStyle = `
  /* Force all text to be white */
  #root * {
    color: #ffffff !important;
  }
  
  /* Headings */
  #root h1, #root h2, #root h3, #root h4, #root h5, #root h6,
  #root .h1, #root .h2, #root .h3, #root .h4, #root .h5, #root .h6 {
    color: #ffffff !important;
  }
  
  /* Paragraphs and text elements */
  #root p, #root span, #root div, #root li, #root td, #root th {
    color: rgba(255, 255, 255, 0.9) !important;
  }
  
  /* Links */
  #root a:not(.btn):not(.badge) {
    color: #38bdf8 !important;
  }
  
  /* Colored text exceptions */
  #root .text-primary { color: #38bdf8 !important; }
  #root .text-success { color: #10b981 !important; }
  #root .text-info { color: #0ea5e9 !important; }
  #root .text-warning { color: #f59e0b !important; }
  #root .text-danger { color: #ef4444 !important; }
  #root .text-purple { color: #8b5cf6 !important; }
  
  /* Muted text */
  #root .text-muted,
  #root .text-white-70 {
    color: rgba(255, 255, 255, 0.7) !important;
  }
  
  /* Badges */
  #root .badge {
    color: #ffffff !important;
  }
  
  /* Buttons */
  #root .btn-outline-light {
    color: #ffffff !important;
  }
  
  /* Icons */
  #root .bi:not(.text-primary):not(.text-success):not(.text-info):not(.text-warning):not(.text-danger):not(.text-purple) {
    color: rgba(255, 255, 255, 0.8) !important;
  }
`;

// Add global style to document
if (document && document.head) {
  const styleSheet = document.createElement("style");
  styleSheet.textContent = globalStyle;
  document.head.appendChild(styleSheet);
}

// Render aplikasi
if (document.getElementById('root')) {
  ReactDOM.createRoot(document.getElementById("root")).render(<App />);
}