// ============================================
// SLIDES DATA – Materi AI (BAB 1-6)
// ============================================

const chaptersData = [
  // ═══ BAB 1 – APA ITU AI? ═══
  {
    id: 1,
    title: "Apa Itu AI?",
    desc: "Definisi, contoh AI di kehidupan sehari-hari, dan cara kerja dasar Artificial Intelligence.",
    icon: "🤖",
    color: "clr-1",
    slides: [
      {
        title: "Definisi Artificial Intelligence",
        emoji: "🧠",
        subtitle: "Memahami konsep dasar kecerdasan buatan",
        body: `
          <h3>Apa Itu AI?</h3>
          <p><strong>Artificial Intelligence (AI)</strong> atau <strong>Kecerdasan Buatan</strong> adalah cabang ilmu komputer yang bertujuan menciptakan sistem yang mampu melakukan tugas-tugas yang biasanya memerlukan <em>kecerdasan manusia</em>.</p>
          
          <div class="info-box highlight">
            <span class="box-label">💡 Definisi Sederhana</span>
            AI adalah kemampuan mesin/komputer untuk <strong>berpikir</strong>, <strong>belajar</strong>, dan <strong>mengambil keputusan</strong> seperti manusia.
          </div>

          <h3>Kemampuan Utama AI</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">👁️</span>
              <strong>Pengenalan</strong>
              <p>Mengenali gambar, suara, teks, dan pola</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">📊</span>
              <strong>Analisis</strong>
              <p>Menganalisis data dalam jumlah besar dengan cepat</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🎯</span>
              <strong>Prediksi</strong>
              <p>Memprediksi tren dan hasil berdasarkan data</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">💬</span>
              <strong>Komunikasi</strong>
              <p>Memahami dan menghasilkan bahasa manusia</p>
            </div>
          </div>

          <h3>AI ≠ Robot</h3>
          <div class="info-box warning">
            <span class="box-label">⚠️ Miskonsepsi Umum</span>
            AI bukan hanya robot fisik! AI adalah <strong>software/program</strong> yang bisa berjalan di komputer, smartphone, atau cloud tanpa bentuk fisik.
          </div>
        `,
      },
      {
        title: "Contoh AI di Kehidupan Sehari-hari",
        emoji: "📱",
        subtitle: "AI sudah ada di sekitar kita setiap hari",
        body: `
          <h3>AI Yang Kamu Gunakan Setiap Hari</h3>
          <table>
            <tr><th>Aplikasi</th><th>Teknologi AI</th><th>Contoh</th></tr>
            <tr><td>🔍 Google Search</td><td>Natural Language Processing</td><td>Memahami maksud pencarian kamu</td></tr>
            <tr><td>📸 Instagram/TikTok</td><td>Computer Vision + Recommendation</td><td>Filter wajah, rekomendasi konten</td></tr>
            <tr><td>🗣️ Siri/Google Assistant</td><td>Speech Recognition + NLP</td><td>Menjawab pertanyaan dengan suara</td></tr>
            <tr><td>🎵 Spotify</td><td>Machine Learning</td><td>Playlist "Discover Weekly"</td></tr>
            <tr><td>🗺️ Google Maps</td><td>Predictive AI</td><td>Estimasi waktu perjalanan real-time</td></tr>
            <tr><td>📧 Gmail</td><td>NLP + Classification</td><td>Filter spam & smart reply</td></tr>
            <tr><td>🛒 Shopee/Tokopedia</td><td>Recommendation Engine</td><td>"Produk yang mungkin kamu suka"</td></tr>
          </table>

          <h3>AI Generatif (GenAI)</h3>
          <div class="info-box highlight">
            <span class="box-label">🚀 Tren Terbaru</span>
            AI yang bisa <strong>membuat konten baru</strong>: teks, gambar, kode, musik, dan video.
          </div>
          <table>
            <tr><th>Tool</th><th>Fungsi</th></tr>
            <tr><td><strong>ChatGPT / Gemini</strong></td><td>Chatbot AI untuk tanya jawab, menulis, coding</td></tr>
            <tr><td><strong>DALL·E / Midjourney</strong></td><td>Membuat gambar dari deskripsi teks</td></tr>
            <tr><td><strong>GitHub Copilot</strong></td><td>Asisten coding otomatis</td></tr>
            <tr><td><strong>Runway / Sora</strong></td><td>Membuat video dari teks</td></tr>
          </table>
        `,
      },
      {
        title: "Cara Kerja Dasar AI",
        emoji: "⚙️",
        subtitle: "Bagaimana AI bisa belajar dan mengambil keputusan",
        body: `
          <h3>Proses Kerja AI</h3>
          <div class="flow-diagram">
            <div class="flow-step"><span class="step-num">1</span><strong>Data Input</strong><p>Mengumpulkan data (teks, gambar, angka)</p></div>
            <div class="flow-arrow">→</div>
            <div class="flow-step"><span class="step-num">2</span><strong>Training</strong><p>Model belajar dari pola dalam data</p></div>
            <div class="flow-arrow">→</div>
            <div class="flow-step"><span class="step-num">3</span><strong>Model</strong><p>Pengetahuan tersimpan dalam model</p></div>
            <div class="flow-arrow">→</div>
            <div class="flow-step"><span class="step-num">4</span><strong>Prediksi</strong><p>Model membuat keputusan baru</p></div>
          </div>

          <h3>Analogi Sederhana</h3>
          <div class="info-box highlight">
            <span class="box-label">🎓 Seperti Belajar di Sekolah</span>
            <table>
              <tr><th>Manusia</th><th>AI</th></tr>
              <tr><td>Membaca buku pelajaran</td><td>Membaca/memproses dataset</td></tr>
              <tr><td>Latihan soal berulang</td><td>Training berulang (epoch)</td></tr>
              <tr><td>Mengingat pola jawaban</td><td>Menyimpan parameter/weight</td></tr>
              <tr><td>Ujian (soal baru)</td><td>Prediksi data baru</td></tr>
            </table>
          </div>

          <h3>Komponen Utama</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">📦</span>
              <strong>Dataset</strong>
              <p>Kumpulan data untuk pelatihan</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🧮</span>
              <strong>Algoritma</strong>
              <p>Metode matematika untuk belajar dari data</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">💻</span>
              <strong>Komputasi</strong>
              <p>GPU/TPU untuk memproses kalkulasi</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🔄</span>
              <strong>Feedback</strong>
              <p>Evaluasi dan perbaikan berkelanjutan</p>
            </div>
          </div>
        `,
      },
    ],
  },

  // ═══ BAB 2 – SEJARAH & PERKEMBANGAN AI ═══
  {
    id: 2,
    title: "Sejarah & Perkembangan AI",
    desc: "Perjalanan AI dari konsep tahun 1950-an hingga era Generative AI modern.",
    icon: "📜",
    color: "clr-2",
    slides: [
      {
        title: "Timeline Perkembangan AI",
        emoji: "⏳",
        subtitle: "Dari mimpi ilmuwan hingga realita",
        body: `
          <h3>Milestone Penting AI</h3>
          <div class="timeline">
            <div class="timeline-item">
              <div class="timeline-year">1950</div>
              <div class="timeline-content">
                <strong>Alan Turing – "Turing Test"</strong>
                <p>Turing mengajukan pertanyaan: <em>"Bisakah mesin berpikir?"</em> dan menciptakan tes untuk mengukur kecerdasan mesin.</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-year">1956</div>
              <div class="timeline-content">
                <strong>Dartmouth Conference</strong>
                <p>Istilah <strong>"Artificial Intelligence"</strong> pertama kali diciptakan. Dianggap sebagai kelahiran resmi AI.</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-year">1966</div>
              <div class="timeline-content">
                <strong>ELIZA – Chatbot Pertama</strong>
                <p>Program yang bisa melakukan percakapan sederhana, cikal bakal chatbot modern.</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-year">1997</div>
              <div class="timeline-content">
                <strong>Deep Blue vs Kasparov</strong>
                <p>Komputer IBM <strong>Deep Blue</strong> mengalahkan juara catur dunia Garry Kasparov.</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-year">2011</div>
              <div class="timeline-content">
                <strong>Siri & Watson</strong>
                <p>Apple meluncurkan <strong>Siri</strong>, IBM Watson memenangkan kuis Jeopardy!.</p>
              </div>
            </div>
            <div class="timeline-item">
              <div class="timeline-year">2016</div>
              <div class="timeline-content">
                <strong>AlphaGo</strong>
                <p>AI Google <strong>AlphaGo</strong> mengalahkan juara dunia Go, game yang dianggap terlalu kompleks untuk AI.</p>
              </div>
            </div>
            <div class="timeline-item featured">
              <div class="timeline-year">2022+</div>
              <div class="timeline-content">
                <strong>Era Generative AI 🚀</strong>
                <p><strong>ChatGPT</strong>, <strong>DALL·E</strong>, <strong>Midjourney</strong>, <strong>Gemini</strong> – AI yang bisa menghasilkan teks, gambar, kode, dan video.</p>
              </div>
            </div>
          </div>
        `,
      },
      {
        title: "AI Winter & Kebangkitan",
        emoji: "❄️",
        subtitle: "Masa-masa sulit dan bangkitnya AI",
        body: `
          <h3>AI Winter – Periode Stagnasi</h3>
          <div class="info-box warning">
            <span class="box-label">❄️ AI Winter</span>
            Periode di mana minat dan pendanaan terhadap AI <strong>menurun drastis</strong> karena ekspektasi yang terlalu tinggi tidak terpenuhi.
          </div>
          
          <table>
            <tr><th>Periode</th><th>Penyebab</th><th>Dampak</th></tr>
            <tr><td><strong>1974–1980</strong></td><td>Keterbatasan komputasi, hasil tidak sesuai janji</td><td>Pendanaan dipotong, riset mandek</td></tr>
            <tr><td><strong>1987–1993</strong></td><td>Expert Systems gagal memenuhi ekspektasi</td><td>Perusahaan AI bangkrut, hype menurun</td></tr>
          </table>

          <h3>Faktor Kebangkitan AI</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">💾</span>
              <strong>Big Data</strong>
              <p>Internet menghasilkan data dalam jumlah masif untuk melatih AI</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">⚡</span>
              <strong>GPU Power</strong>
              <p>GPU NVIDIA memungkinkan komputasi paralel untuk deep learning</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">☁️</span>
              <strong>Cloud Computing</strong>
              <p>Akses komputasi tanpa harus beli hardware mahal</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🔬</span>
              <strong>Breakthrough Riset</strong>
              <p>Transformer (2017), GPT, BERT – arsitektur revolusioner</p>
            </div>
          </div>

          <h3>Pelajaran Penting</h3>
          <div class="info-box highlight">
            <span class="box-label">📌 Takeaway</span>
            AI berkembang tidak linear. Butuh <strong>waktu puluhan tahun</strong> dari konsep awal hingga bisa digunakan secara luas. Kesabaran dan riset berkelanjutan adalah kunci.
          </div>
        `,
      },
    ],
  },

  // ═══ BAB 3 – JENIS-JENIS AI ═══
  {
    id: 3,
    title: "Jenis-Jenis AI",
    desc: "Narrow AI, General AI, Super AI – serta perbedaan Machine Learning dan Deep Learning.",
    icon: "🔬",
    color: "clr-3",
    slides: [
      {
        title: "Klasifikasi AI Berdasarkan Kemampuan",
        emoji: "📊",
        subtitle: "3 level kecerdasan buatan",
        body: `
          <h3>3 Tingkatan AI</h3>
          <div class="level-cards">
            <div class="level-card level-current">
              <div class="level-badge">Kita Di Sini</div>
              <h4>🎯 Narrow AI (Weak AI)</h4>
              <p>AI yang dirancang untuk <strong>satu tugas spesifik</strong>.</p>
              <ul>
                <li>Semua AI yang ada saat ini</li>
                <li>Contoh: ChatGPT, Face ID, Autopilot Tesla</li>
                <li>Sangat pintar di satu bidang, tapi tidak bisa bertugas lain</li>
              </ul>
            </div>
            <div class="level-card level-future">
              <div class="level-badge">Belum Tercapai</div>
              <h4>🧠 General AI (Strong AI / AGI)</h4>
              <p>AI yang memiliki kecerdasan <strong>setara manusia</strong>.</p>
              <ul>
                <li>Bisa belajar dan melakukan tugas apapun</li>
                <li>Memahami konteks, emosi, dan berpikir abstrak</li>
                <li>Masih dalam tahap riset dan spekulasi</li>
              </ul>
            </div>
            <div class="level-card level-scifi">
              <div class="level-badge">Fiksi Ilmiah</div>
              <h4>🌌 Super AI (ASI)</h4>
              <p>AI yang <strong>melampaui kecerdasan manusia</strong> di semua bidang.</p>
              <ul>
                <li>Bisa menciptakan teknologi baru sendiri</li>
                <li>Konsep di film: Skynet, Ultron, HAL 9000</li>
                <li>Masih sangat jauh dan kontroversial</li>
              </ul>
            </div>
          </div>
        `,
      },
      {
        title: "Machine Learning vs Deep Learning",
        emoji: "🤖",
        subtitle: "Fondasi teknologi di balik AI modern",
        body: `
          <h3>Hubungan AI, ML, dan DL</h3>
          <div class="nested-diagram">
            <div class="nest-outer">
              <span class="nest-label">🤖 Artificial Intelligence</span>
              <div class="nest-middle">
                <span class="nest-label">📊 Machine Learning</span>
                <div class="nest-inner">
                  <span class="nest-label">🧠 Deep Learning</span>
                </div>
              </div>
            </div>
          </div>

          <h3>Perbandingan Detail</h3>
          <table>
            <tr><th>Aspek</th><th>Machine Learning</th><th>Deep Learning</th></tr>
            <tr><td><strong>Cara Kerja</strong></td><td>Belajar pola dari data terstruktur</td><td>Neural network berlapis-lapis</td></tr>
            <tr><td><strong>Data yang Dibutuhkan</strong></td><td>Sedang</td><td>Sangat besar (jutaan data)</td></tr>
            <tr><td><strong>Hardware</strong></td><td>CPU cukup</td><td>Butuh GPU/TPU</td></tr>
            <tr><td><strong>Contoh</strong></td><td>Prediksi harga, spam filter</td><td>Pengenalan wajah, ChatGPT</td></tr>
            <tr><td><strong>Interpretasi</strong></td><td>Relatif mudah dipahami</td><td>"Black box" – sulit dipahami</td></tr>
          </table>

          <h3>Jenis Machine Learning</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">📚</span>
              <strong>Supervised Learning</strong>
              <p>Belajar dari data yang sudah dilabeli. Contoh: klasifikasi email spam</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🔍</span>
              <strong>Unsupervised Learning</strong>
              <p>Menemukan pola sendiri tanpa label. Contoh: segmentasi pelanggan</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🎮</span>
              <strong>Reinforcement Learning</strong>
              <p>Belajar dari reward & punishment. Contoh: AlphaGo, self-driving car</p>
            </div>
          </div>
        `,
      },
    ],
  },

  // ═══ BAB 4 – SISI POSITIF AI ═══
  {
    id: 4,
    title: "Sisi Positif AI",
    desc: "Dampak positif AI dalam dunia IT, pendidikan, dan kehidupan sehari-hari.",
    icon: "✅",
    color: "clr-4",
    slides: [
      {
        title: "AI dalam Dunia IT",
        emoji: "💻",
        subtitle: "Revolusi produktivitas dan efisiensi di bidang teknologi",
        body: `
          <h3>Dampak Positif AI di Dunia IT</h3>
          
          <div class="impact-grid">
            <div class="impact-card positive">
              <span class="impact-icon">⚡</span>
              <h4>Otomasi Proses</h4>
              <p>AI mengotomasi tugas repetitif: testing, deployment, monitoring. <strong>CI/CD pipeline</strong> dengan AI bisa mendeteksi bug sebelum production.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">🧑‍💻</span>
              <h4>Asisten Coding</h4>
              <p><strong>GitHub Copilot</strong>, <strong>Cursor AI</strong>, dan <strong>Gemini Code Assist</strong> membantu developer menulis kode lebih cepat dan mengurangi error.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">🛡️</span>
              <h4>Keamanan Siber</h4>
              <p>AI mendeteksi <strong>serangan cyber</strong> real-time, menganalisis pola ancaman, dan merespons lebih cepat dari manusia.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">📈</span>
              <h4>Data Analytics</h4>
              <p>AI memproses <strong>miliaran data</strong> dalam hitungan detik untuk menghasilkan insight bisnis yang actionable.</p>
            </div>
          </div>

          <h3>Studi Kasus: GitHub Copilot</h3>
          <div class="info-box highlight">
            <span class="box-label">📊 Statistik</span>
            Menurut riset GitHub (2024):
            <ul>
              <li>Developer menyelesaikan tugas <strong>55% lebih cepat</strong> dengan Copilot</li>
              <li><strong>46%</strong> kode baru ditulis oleh Copilot</li>
              <li>Developer merasa <strong>lebih puas</strong> dan lebih fokus pada problem-solving</li>
            </ul>
          </div>

          <h3>AI di DevOps & Cloud</h3>
          <table>
            <tr><th>Area</th><th>Penggunaan AI</th></tr>
            <tr><td>🔧 DevOps</td><td>Auto-scaling, predictive monitoring, incident response</td></tr>
            <tr><td>☁️ Cloud</td><td>Resource optimization, cost prediction, auto-provisioning</td></tr>
            <tr><td>🧪 Testing</td><td>Auto-generate test cases, visual regression testing</td></tr>
            <tr><td>📋 Project Management</td><td>Estimasi deadline, alokasi resource, risk analysis</td></tr>
          </table>
        `,
      },
      {
        title: "AI dalam Pembelajaran & Pendidikan",
        emoji: "🎓",
        subtitle: "Transformasi cara belajar dengan teknologi AI",
        body: `
          <h3>Revolusi Pendidikan dengan AI</h3>
          
          <div class="impact-grid">
            <div class="impact-card positive">
              <span class="impact-icon">🎯</span>
              <h4>Personalized Learning</h4>
              <p>AI menyesuaikan materi belajar sesuai <strong>kecepatan dan gaya belajar</strong> masing-masing siswa. Tidak ada lagi one-size-fits-all.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">🌍</span>
              <h4>Akses Pendidikan Global</h4>
              <p>AI translator dan chatbot tutor memungkinkan siapa saja belajar <strong>dalam bahasa apapun</strong>, dari mana saja.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">📝</span>
              <h4>Feedback Instan</h4>
              <p>AI memberikan <strong>umpan balik langsung</strong> pada tugas, esai, dan kode – tidak perlu menunggu guru mengoreksi.</p>
            </div>
            <div class="impact-card positive">
              <span class="impact-icon">🤝</span>
              <h4>Asisten Guru</h4>
              <p>AI membantu guru membuat <strong>soal, RPP, dan materi ajar</strong>, sehingga guru bisa fokus pada interaksi dengan siswa.</p>
            </div>
          </div>

          <h3>Tools AI untuk Belajar</h3>
          <table>
            <tr><th>Tool</th><th>Kegunaan</th><th>Gratis?</th></tr>
            <tr><td>🤖 ChatGPT / Gemini</td><td>Tanya jawab, penjelasan materi, latihan soal</td><td>✅ Ya (versi dasar)</td></tr>
            <tr><td>📖 Duolingo AI</td><td>Belajar bahasa dengan AI tutor personal</td><td>✅ Freemium</td></tr>
            <tr><td>💻 Replit AI</td><td>Belajar coding dengan bantuan AI</td><td>✅ Ya</td></tr>
            <tr><td>🎨 Canva AI</td><td>Membuat presentasi dan desain</td><td>✅ Freemium</td></tr>
            <tr><td>📊 Wolfram Alpha</td><td>Matematika dan sains step-by-step</td><td>✅ Freemium</td></tr>
            <tr><td>🎬 Synthesia</td><td>Membuat video pembelajaran dari teks</td><td>❌ Berbayar</td></tr>
          </table>

          <h3>Manfaat untuk Siswa</h3>
          <div class="info-box highlight">
            <span class="box-label">🌟 Keuntungan</span>
            <ul>
              <li>Belajar <strong>24/7</strong> – AI tidak pernah lelah menjawab pertanyaan</li>
              <li><strong>Tidak malu bertanya</strong> – siswa lebih nyaman bertanya ke AI</li>
              <li>Bisa belajar dengan <strong>kecepatan sendiri</strong></li>
              <li>Akses ke <strong>materi berkualitas</strong> tanpa biaya mahal</li>
            </ul>
          </div>
        `,
      },
    ],
  },

  // ═══ BAB 5 – SISI NEGATIF AI ═══
  {
    id: 5,
    title: "Sisi Negatif AI",
    desc: "Risiko dan tantangan AI: ketergantungan, plagiarisme, bias, dan dampak sosial.",
    icon: "⚠️",
    color: "clr-5",
    slides: [
      {
        title: "Risiko AI di Dunia IT",
        emoji: "🔴",
        subtitle: "Tantangan yang harus diwaspadai di industri teknologi",
        body: `
          <h3>Dampak Negatif AI di Dunia IT</h3>
          
          <div class="impact-grid">
            <div class="impact-card negative">
              <span class="impact-icon">👤</span>
              <h4>Hilangnya Pekerjaan</h4>
              <p>AI menggantikan pekerjaan yang bersifat repetitif. <strong>Entry-level developer</strong>, data entry, dan QA tester terancam digantikan AI.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">🔒</span>
              <h4>Keamanan & Privasi</h4>
              <p>AI bisa digunakan untuk membuat <strong>deepfake</strong>, <strong>phishing canggih</strong>, dan <strong>serangan siber otomatis</strong> yang sulit dideteksi.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">⚖️</span>
              <h4>Bias & Diskriminasi</h4>
              <p>AI belajar dari data manusia, sehingga bisa mewarisi <strong>bias rasial, gender, dan sosial</strong> yang ada dalam data tersebut.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">🔗</span>
              <h4>Ketergantungan Berlebihan</h4>
              <p>Developer yang terlalu bergantung pada AI Copilot bisa <strong>kehilangan kemampuan problem-solving</strong> fundamental.</p>
            </div>
          </div>

          <h3>Contoh Kasus Nyata</h3>
          <div class="info-box error">
            <span class="box-label">❌ Kasus Bias AI</span>
            <ul>
              <li><strong>Amazon Hiring AI (2018)</strong> – AI merekrut karyawan secara otomatis mendiskriminasi pelamar wanita karena data training mayoritas pria</li>
              <li><strong>COMPAS System</strong> – AI prediksi kriminal di AS yang bias terhadap ras tertentu</li>
              <li><strong>Facial Recognition</strong> – Akurasi lebih rendah pada wajah dengan warna kulit gelap</li>
            </ul>
          </div>

          <h3>Ancaman Cybersecurity dari AI</h3>
          <table>
            <tr><th>Ancaman</th><th>Penjelasan</th></tr>
            <tr><td>🎭 Deepfake</td><td>Video/audio palsu yang sangat realistis untuk penipuan</td></tr>
            <tr><td>🎣 AI Phishing</td><td>Email phishing yang ditulis AI, lebih meyakinkan dari manusia</td></tr>
            <tr><td>🦠 AI Malware</td><td>Malware yang bisa bermutasi otomatis untuk menghindari deteksi</td></tr>
            <tr><td>🔓 Password Cracking</td><td>AI bisa menebak password lebih cepat dari brute force tradisional</td></tr>
          </table>
        `,
      },
      {
        title: "Risiko AI dalam Pembelajaran",
        emoji: "📚",
        subtitle: "Bahaya-bahaya yang mengintai dunia pendidikan",
        body: `
          <h3>Dampak Negatif AI di Pendidikan</h3>
          
          <div class="impact-grid">
            <div class="impact-card negative">
              <span class="impact-icon">📋</span>
              <h4>Plagiarisme & Cheating</h4>
              <p>Siswa menggunakan AI untuk <strong>mengerjakan tugas tanpa belajar</strong>. Essay, kode, dan jawaban ujian bisa di-generate dalam hitungan detik.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">🧠</span>
              <h4>Atrofi Kemampuan Berpikir</h4>
              <p>Terlalu bergantung pada AI bisa menyebabkan <strong>kemampuan berpikir kritis</strong>, kreativitas, dan problem-solving <strong>menurun</strong>.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">❓</span>
              <h4>Informasi Tidak Akurat</h4>
              <p>AI bisa <strong>"hallucinate"</strong> – memberikan jawaban yang terdengar benar tapi sebenarnya salah. Berbahaya jika ditelan mentah-mentah.</p>
            </div>
            <div class="impact-card negative">
              <span class="impact-icon">💰</span>
              <h4>Kesenjangan Digital</h4>
              <p>Siswa dengan akses ke AI premium mendapat <strong>keuntungan tidak adil</strong> dibanding yang tidak mampu berlangganan.</p>
            </div>
          </div>

          <h3>Dilema Etika di Pendidikan</h3>
          <table>
            <tr><th>Pertanyaan</th><th>Perspektif</th></tr>
            <tr><td>Apakah menggunakan AI = curang?</td><td>Tergantung konteks – sebagai alat bantu (ok) vs menggantikan proses belajar (tidak ok)</td></tr>
            <tr><td>Siapa yang bertanggung jawab atas karya AI?</td><td>Masih diperdebatkan – siswa? AI? Pembuat AI?</td></tr>
            <tr><td>Haruskah AI dilarang di sekolah?</td><td>Lebih baik diajarkan cara menggunakan AI secara <strong>etis dan bijak</strong></td></tr>
          </table>

          <h3>Fakta Mengkhawatirkan</h3>
          <div class="info-box error">
            <span class="box-label">📊 Data & Fakta</span>
            <ul>
              <li><strong>89%</strong> mahasiswa pernah menggunakan ChatGPT untuk tugas kuliah (survei 2024)</li>
              <li><strong>AI hallucination rate</strong> bisa mencapai 15-27% tergantung topik</li>
              <li>Kemampuan menulis esai mahasiswa <strong>menurun</strong> sejak era ChatGPT</li>
              <li>Banyak universitas masih <strong>kesulitan mendeteksi</strong> penggunaan AI</li>
            </ul>
          </div>
        `,
      },
    ],
  },

  // ═══ BAB 6 – KESIMPULAN & MASA DEPAN ═══
  {
    id: 6,
    title: "Kesimpulan & Masa Depan",
    desc: "Rangkuman, etika penggunaan AI, dan bagaimana menyikapi AI dengan bijak.",
    icon: "🚀",
    color: "clr-6",
    slides: [
      {
        title: "Rangkuman: Positif vs Negatif",
        emoji: "⚖️",
        subtitle: "Keseimbangan dalam menyikapi AI",
        body: `
          <h3>Sisi Positif vs Negatif AI</h3>
          <div class="comparison-table">
            <div class="compare-col positive">
              <h4>✅ Sisi Positif</h4>
              <ul>
                <li>Meningkatkan <strong>produktivitas</strong> dan efisiensi</li>
                <li>Otomasi tugas <strong>repetitif</strong></li>
                <li><strong>Personalized learning</strong> untuk setiap siswa</li>
                <li>Akses pendidikan <strong>lebih merata</strong></li>
                <li>Inovasi di <strong>kesehatan, sains, keamanan</strong></li>
                <li>Membantu <strong>debugging</strong> dan coding</li>
                <li>Analisis data lebih <strong>cepat dan akurat</strong></li>
              </ul>
            </div>
            <div class="compare-col negative">
              <h4>⚠️ Sisi Negatif</h4>
              <ul>
                <li><strong>Ancaman</strong> terhadap pekerjaan tertentu</li>
                <li><strong>Plagiarisme</strong> dan penyalahgunaan</li>
                <li><strong>Bias</strong> dan diskriminasi</li>
                <li><strong>Hallucination</strong> – info tidak akurat</li>
                <li>Masalah <strong>privasi</strong> dan keamanan</li>
                <li><strong>Ketergantungan</strong> berlebihan</li>
                <li><strong>Kesenjangan digital</strong></li>
              </ul>
            </div>
          </div>

          <h3>Prinsip Penggunaan AI yang Bijak</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">🔍</span>
              <strong>Verifikasi</strong>
              <p>Selalu cek ulang informasi dari AI dengan sumber terpercaya</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🧠</span>
              <strong>Berpikir Kritis</strong>
              <p>Gunakan AI sebagai alat bantu, bukan pengganti otak</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">⚖️</span>
              <strong>Etis</strong>
              <p>Jangan plagiat, akui penggunaan AI, hormati hak cipta</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">📈</span>
              <strong>Berkembang</strong>
              <p>Pelajari AI agar tidak tertinggal, tapi tetap asah skill dasar</p>
            </div>
          </div>
        `,
      },
      {
        title: "Masa Depan AI & Pesan Penutup",
        emoji: "🌟",
        subtitle: "Apa yang akan datang dan bagaimana mempersiapkan diri",
        body: `
          <h3>Tren AI Masa Depan</h3>
          <div class="feature-grid">
            <div class="feature-card">
              <span class="feature-icon">🏥</span>
              <strong>AI di Kesehatan</strong>
              <p>Diagnosis penyakit, penemuan obat baru, operasi presisi dengan bantuan AI</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🚗</span>
              <strong>Self-Driving</strong>
              <p>Kendaraan otonom yang sepenuhnya bisa mengemudi sendiri tanpa pengemudi</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🧬</span>
              <strong>AI + Sains</strong>
              <p>Penemuan material baru, protein folding, solusi perubahan iklim</p>
            </div>
            <div class="feature-card">
              <span class="feature-icon">🎓</span>
              <strong>AI Tutor Personal</strong>
              <p>Setiap siswa punya tutor AI yang memahami gaya belajar mereka</p>
            </div>
          </div>

          <h3>Skills yang Harus Disiapkan</h3>
          <table>
            <tr><th>Skill</th><th>Mengapa Penting</th></tr>
            <tr><td>🤔 <strong>Critical Thinking</strong></td><td>AI tidak bisa menggantikan kemampuan analisis mendalam</td></tr>
            <tr><td>🎨 <strong>Kreativitas</strong></td><td>AI bisa eksekusi, tapi manusia yang mengarahkan visi</td></tr>
            <tr><td>💻 <strong>AI Literacy</strong></td><td>Memahami cara kerja AI agar bisa memanfaatkannya</td></tr>
            <tr><td>🤝 <strong>Kolaborasi</strong></td><td>Bekerja bersama AI, bukan melawan AI</td></tr>
            <tr><td>📐 <strong>Prompt Engineering</strong></td><td>Kemampuan memberi instruksi yang tepat ke AI</td></tr>
            <tr><td>⚖️ <strong>Etika Digital</strong></td><td>Menggunakan teknologi secara bertanggung jawab</td></tr>
          </table>

          <h3>Pesan Penutup</h3>
          <div class="info-box highlight final-message">
            <span class="box-label">💡 Kesimpulan</span>
            <p><strong>AI adalah alat, bukan ancaman.</strong></p>
            <p>Seperti api – bisa memasak makanan atau membakar rumah. Semua tergantung <strong>bagaimana kita menggunakannya</strong>.</p>
            <p>Jadilah generasi yang <strong>menguasai AI</strong>, bukan <strong>dikuasai AI</strong>. 🚀</p>
          </div>
        `,
      },
    ],
  },
];
