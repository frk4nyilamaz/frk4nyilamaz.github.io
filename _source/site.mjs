export const l = (tr, en) => ({ tr, en });

export const site = {
  name: 'Furkan Yılmaz',
  origin: 'https://frk4nyilamaz.github.io/',
  github: 'https://github.com/frk4nyilamaz',
  linkedin: 'https://www.linkedin.com/in/furkancs',
  email: null,
  publicCv: null,
  role: l('Bilgisayar Mühendisi', 'Computer Engineer'),
  description: l(
    'Furkan Yılmaz’ın sistem altyapısı, yerel yapay zekâ ve ağ programlama çalışmaları.',
    'Furkan Yılmaz’s portfolio of infrastructure, local AI, and network programming work.'
  ),
  profile: l(
    'Teknolojiyi yalnızca uygulama geliştirme düzeyinde değil, altyapısından mimarisine kadar bütüncül bir mühendislik perspektifiyle ele alıyorum. Çalışmalarımı sistem mühendisliği, yapay zekâ ve ağ teknolojileri etrafında şekillendiriyorum.',
    'I take an engineering approach to technology across infrastructure, system architecture, and application development. My work focuses on systems engineering, artificial intelligence, and networking.'
  ),
  internship: {
    name: 'ALTAY Yazılım',
    role: l('Uzun Dönem Staj', 'Long-term internship'),
    summary: l(
      'Linux sistem hazırlığı, ağ yapılandırması ve BT altyapısı çalışmalarına katıldım. Mentor eşliğinde fiziksel cihazlar üzerinde bir Kubernetes kümesinin uçtan uca kurulumunda görev aldım. Staj kapsamında bilgisayarlı görü ve kamera sistemleri üzerine de teknik çalışmalar yürüttüm.',
      'I contributed to Linux systems preparation, network configuration, and IT infrastructure work. With a mentor, I helped set up a Kubernetes cluster on physical machines from initial preparation through deployment. I also worked on computer vision and camera systems during the internship.'
    )
  },
  skills: [
    [l('Sistem ve altyapı','Systems and infrastructure'), l('Linux kurulumu ve yapılandırması, SSH, Kubernetes, kubeadm, HAProxy ve Flannel.','Linux installation and configuration, SSH, Kubernetes, kubeadm, HAProxy, and Flannel.'), 'detay-devops.html'],
    [l('Yapay zekâ ve bilgisayarlı görü','AI and computer vision'), l('Ollama ile yerel çıkarım, çok dilli bilgi erişimi, YOLOv8 ve OpenCV ile kamera işleme.','Local inference with Ollama, multilingual retrieval, and camera processing with YOLOv8 and OpenCV.'), 'detay-ai-rag.html'],
    [l('Ağ programlama','Network programming'), l('TCP/UDP soketleri, eşzamanlı istemciler, WebSocket ve ağ tanılama.','TCP and UDP sockets, concurrent clients, WebSocket, and network diagnostics.'), '#ag-koleksiyonu'],
    [l('Yazılım geliştirme','Software development'), l('Python ile API ve masaüstü uygulamaları, C ile sistem programlama ve C# ile web uygulamaları.','Python APIs and desktop applications, systems programming in C, and web development in C#.'), 'detay-file-tools.html'],
    [l('Veri tabanları ve veri yönetimi','Databases and data management'), l('SQL Server ile ilişkisel modelleme, Entity Framework ve dosya tabanlı veri saklama.','Relational modeling with SQL Server, Entity Framework, and file-based storage.'), 'detay-car-gallery.html']
  ]
};

export const ui = {
  skip: l('İçeriğe geç','Skip to content'),
  menu: l('Ana menü','Main navigation'),
  languages: l('Dil seçimi','Language switcher'),
  languageTR: l('Türkçe sürüm','Turkish version'),
  languageEN: l('İngilizce sürüm','English version'),
  experience: l('Profesyonel deneyim','Professional experience'),
  featured: l('Projeler','Projects'),
  projects: l('Uygulamalar ve araçlar','Applications and tools'),
  skills: l('Teknik yetkinlikler','Technical skills'),
  contact: l('İletişim','Contact'),
  contactEmail: l('E-posta','Email'),
  cv: l('CV’yi görüntüle','View résumé'),
  cvDownload: l('CV’yi indir','Download résumé'),
  clusterSetup: l('Kubernetes kurulumunu incele','Explore the Kubernetes setup'),
  detail: l('Proje detayını incele','Read project details'),
  back: l('Çalışmalara dön','Back to work'),
  tech: l('Teknolojiler','Technologies'),
  contents: l('Bu sayfada','On this page'),
  git: l('GitHub’da incele','View on GitHub'),
  links: l('Profil bağlantıları','Profile links'),
  network: l('Ağ Programlama Koleksiyonu','Network Programming Collection'),
  networkDescription: l('Masaüstü araçları, tarayıcı sohbeti ve TCP istemcileri üzerine üç bağımsız çalışma.','Three independent projects covering desktop network tools, browser chat, and TCP clients.'),
  screenshotSource: l('Ekran görüntüsünün kaynağı','Screenshot source')
};
