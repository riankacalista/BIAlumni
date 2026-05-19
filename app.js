const roadmap = [
  {
    year: '2026',
    title: 'Portal alumni terintegrasi dan API dasar selesai dibangun',
    detail: 'Fondasi digital dimulai dari SSO, integrasi dasar, dan portal layanan alumni.'
  },
  {
    year: '2027',
    title: 'AI Chatbot Tracer Study dan Career Platform mulai digunakan',
    detail: 'Fokus pada peningkatan response rate, self-service alumni, dan simulasi karir.'
  },
  {
    year: '2028',
    title: 'BI Dashboard dan Data Warehouse aktif digunakan pimpinan',
    detail: 'Dashboard analitik real-time dan data warehouse mulai dipakai untuk keputusan strategis.'
  },
  {
    year: '2029',
    title: 'Predictive Analytics diterapkan untuk evaluasi kurikulum',
    detail: 'Model prediktif membantu melihat tren employability, kebutuhan kompetensi, dan gap kurikulum.'
  },
  {
    year: '2030',
    title: 'Smart Alumni Ecosystem berjalan penuh',
    detail: 'Seluruh layanan alumni, tracer study, BI, dan AI terintegrasi secara menyeluruh.'
  }
];

const investments = [
  {
    name: 'Portal Alumni Terintegrasi + SSO Integration',
    value: 320,
    valueText: 'Rp 320.000.000',
    priority: 'High'
  },
  {
    name: 'Integrasi API SINATRA UB – Portal IKA FK UB',
    value: 150,
    valueText: 'Rp 150.000.000',
    priority: 'High'
  },
  {
    name: 'AI Chatbot Tracer Study (WhatsApp API)',
    value: 280,
    valueText: 'Rp 280.000.000',
    priority: 'High'
  },
  {
    name: 'Career Development Platform + AI Recommendation Engine',
    value: 350,
    valueText: 'Rp 350.000.000',
    priority: 'High'
  },
  {
    name: 'BI Dashboard Fakultas (Tableau / Power BI)',
    value: 220,
    valueText: 'Rp 220.000.000',
    priority: 'High'
  },
  {
    name: 'Implementasi Data Warehouse Alumni',
    value: 200,
    valueText: 'Rp 200.000.000',
    priority: 'Medium'
  },
  {
    name: 'Infrastruktur Server & Cloud (upgrade + hosting)',
    value: 185,
    valueText: 'Rp 185.000.000',
    priority: 'High'
  },
  {
    name: 'Pelatihan SDM & Change Management',
    value: 95,
    valueText: 'Rp 95.000.000',
    priority: 'High'
  },
  {
    name: 'Predictive Analytics & ML Models',
    value: 175,
    valueText: 'Rp 175.000.000',
    priority: 'Medium'
  }
];

const alignments = [
  {
    title: 'Kurikulum lebih relevan dengan industri kesehatan',
    enabler: 'BI Dashboard Skills Gap & Alumni Tracking System',
    owner: 'Dosen / Tim Kurikulum',
    period: '2026–2027'
  },
  {
    title: 'Ikatan alumni dan komunitas IKA FK UB',
    enabler: 'Portal Alumni Terintegrasi, e-legalisasi, registrasi digital',
    owner: 'Admin Alumni / IKA FK UB',
    period: '2026'
  },
  {
    title: 'Employability lulusan medis nasional dan internasional',
    enabler: 'Career Development Platform berbasis AI',
    owner: 'Tim Career Center / Alumni',
    period: '2027–2028'
  },
  {
    title: 'Pemenuhan standar akreditasi LAM-PTKes',
    enabler: 'Tracer Study Otomatis via WhatsApp AI Chatbot',
    owner: 'CIO Fakultas / Data Steward',
    period: '2026–2027'
  },
  {
    title: 'Tata kelola data dan kepatuhan UU PDP',
    enabler: 'RBAC, enkripsi data, audit trail, consent management',
    owner: 'Data Steward / Auditor Internal',
    period: '2026'
  },
  {
    title: 'Keputusan strategis berbasis data alumni real-time',
    enabler: 'BI Dashboard Geospasial & Predictive Analytics',
    owner: 'Pimpinan Fakultas / CIO',
    period: '2027–2029'
  },
  {
    title: 'Kemitraan dengan rumah sakit dan industri kesehatan',
    enabler: 'Verifikasi kredensial medis, lowongan kerja, employer survey',
    owner: 'Tim Mitra / Career Center',
    period: '2027–2028'
  }
];

const governance = [
  {
    title: 'Peran kunci',
    body: 'CIO, Data Steward, Tim BI, Admin Alumni, dan Auditor Internal memastikan implementasi, kualitas data, dan kepatuhan berjalan seragam.'
  },
  {
    title: 'Kontrol keamanan',
    body: 'RBAC, enkripsi data at rest dan in transit, audit trail, backup, dan disaster recovery adalah kontrol minimum yang disorot laporan.'
  },
  {
    title: 'AI governance',
    body: 'AI dipakai bertahap untuk chatbot tracer study, simulasi wawancara, dan rekomendasi kerja dengan prinsip etis dan bertanggung jawab.'
  },
  {
    title: 'Nilai strategis',
    body: 'Dashboard ini mendukung data-driven decision making, evaluasi kurikulum, employer reputation, dan peningkatan kualitas layanan alumni.'
  }
];

const quickWins = [
  {
    title: 'SSO login alumni',
    body: 'Satu pintu akses untuk portal alumni dan layanan digital lain.'
  },
  {
    title: 'WhatsApp chatbot tracer study',
    body: 'Mempercepat pengisian survei dan menaikkan response rate.'
  },
  {
    title: 'Dashboard visual alumni',
    body: 'Membantu pimpinan membaca data tanpa perlu menggali laporan panjang.'
  },
  {
    title: 'Digital legalisasi ijazah',
    body: 'Mempercepat layanan administrasi dan verifikasi dokumen.'
  },
  {
    title: 'Portal lowongan kerja medis',
    body: 'Meningkatkan employability dengan kanal karir yang terkurasi.'
  },
  {
    title: 'Employer survey digital',
    body: 'Menyediakan umpan balik langsung dari rumah sakit dan industri.'
  }
];

const donutSegments = [
  {
    label: 'High priority',
    value: 7,
    percent: 77,
    color: '#7ee0c0',
    note: 'Fokus utama implementasi'
  },
  {
    label: 'Medium priority',
    value: 2,
    percent: 20,
    color: '#ffcc7a',
    note: 'Tahap penguatan'
  },
  {
    label: 'Margin lain',
    value: 0.3,
    percent: 3,
    color: '#8db3ff',
    note: 'Ruang penyesuaian'
  }
];

const flowNodes = [
  {
    title: 'Data sumber',
    body: 'SINATRA UB, SIAM UB, Portal Alumni, tracer study, dan data employer menjadi bahan baku dashboard.'
  },
  {
    title: 'Integrasi & quality check',
    body: 'Data dipadukan lewat API, divalidasi oleh Data Steward, dan dijaga dengan RBAC serta audit trail.'
  },
  {
    title: 'Analitik BI',
    body: 'Dashboard menampilkan response rate, employability, sebaran alumni, skills gap, dan roadmap.'
  },
  {
    title: 'Keputusan pimpinan',
    body: 'Pimpinan memakai insight ini untuk akreditasi, evaluasi kurikulum, dan strategi karir.'
  }
];

function rupiahShort(value) {
  const formatted = new Intl.NumberFormat('id-ID').format(value);
  return `Rp ${formatted}.000.000`;
}

function renderRoadmap() {
  const container = document.getElementById('roadmap');
  container.innerHTML = roadmap
    .map(
      (item) => `
        <article class="timeline-item">
          <div class="timeline-year">${item.year}</div>
          <div class="timeline-content">
            <h3>${item.title}</h3>
            <p>${item.detail}</p>
          </div>
        </article>
      `
    )
    .join('');
}

function renderInvestments() {
  const container = document.getElementById('investmentChart');
  const max = Math.max(...investments.map((item) => item.value));

  container.innerHTML = investments
    .map((item) => {
      const width = Math.round((item.value / max) * 100);
      const tone = item.priority === 'High' ? 'linear-gradient(90deg, #7ee0c0, #8db3ff)' : 'linear-gradient(90deg, #ffcc7a, #ff8fb3)';
      return `
        <div class="bar-row">
          <div class="bar-label">
            <strong>${item.name}</strong><br />
            <span class="tag ${item.priority === 'High' ? '' : 'alt'}">${item.priority}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" style="--w:${width}%; background:${tone}"></div>
          </div>
          <div class="bar-value">${item.valueText}</div>
        </div>
      `;
    })
    .join('');
}

function renderAlignments() {
  const container = document.getElementById('alignmentGrid');
  container.innerHTML = alignments
    .map(
      (item, index) => `
        <article class="alignment-card">
          <div>
            <div class="card-topline">
              <div class="card-index">${index + 1}</div>
              <div class="tag">${item.period}</div>
            </div>
            <h3>${item.title}</h3>
            <p>${item.enabler}</p>
          </div>
          <p><strong>Owner:</strong> ${item.owner}</p>
        </article>
      `
    )
    .join('');
}

function renderGovernance() {
  const container = document.getElementById('governanceCards');
  container.innerHTML = governance
    .map(
      (item) => `
        <article class="info-card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join('');
}

function renderQuickWins() {
  const container = document.getElementById('quickWins');
  container.innerHTML = quickWins
    .map(
      (item) => `
        <article class="quick-card">
          <h3>${item.title}</h3>
          <p>${item.body}</p>
        </article>
      `
    )
    .join('');
}

function renderDonut() {
  const donut = document.getElementById('priorityDonut');
  const legend = document.getElementById('donutLegend');
  const flow = document.getElementById('flowDiagram');

  const gradient = donutSegments
    .map((segment, index) => {
      const start = donutSegments
        .slice(0, index)
        .reduce((sum, item) => sum + item.percent, 0);
      const end = start + segment.percent;
      return `${segment.color} ${start}% ${end}%`;
    })
    .join(', ');

  donut.style.background = `conic-gradient(${gradient})`;

  legend.innerHTML = donutSegments
    .map(
      (segment) => `
        <div class="legend-item">
          <span class="legend-swatch" style="background:${segment.color}"></span>
          <div class="legend-text">
            <strong>${segment.label} (${segment.value})</strong>
            <span>${segment.note}</span>
          </div>
        </div>
      `
    )
    .join('');

  flow.innerHTML = flowNodes
    .map(
      (node) => `
        <div class="flow-node">
          <strong>${node.title}</strong>
          <span>${node.body}</span>
        </div>
      `
    )
    .join('');
}

function init() {
  renderRoadmap();
  renderInvestments();
  renderAlignments();
  renderGovernance();
  renderQuickWins();
  renderDonut();
}

init();
