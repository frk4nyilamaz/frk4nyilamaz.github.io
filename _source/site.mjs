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
  clusterWork: l(
    'Mentor rehberliğinde, fiziksel cihazlar üzerinde yüksek erişilebilir control plane mimarisine sahip bir Kubernetes kümesinin uçtan uca kurulumunu gerçekleştirdim.',
    "Under my mentor's guidance, I carried out the end-to-end setup of a Kubernetes cluster with a highly available control plane on physical hardware."
  ),
  internship: {
    name: 'ALTAY Yazılım',
    role: l('Uzun Dönem Staj', 'Long-term internship'),
    summary: l(
      'Linux sistem hazırlığı, ağ yapılandırması ve BT altyapısı çalışmalarına katıldım. Bilgisayarlı görü ve kamera sistemleri üzerine teknik çalışmalar yürüttüm.',
      'I contributed to Linux system preparation, network configuration, and IT infrastructure, and carried out technical work on computer vision and camera systems.'
    )
  },
  skills: [
    [l('Sistem ve altyapı','Systems and infrastructure'), l('Linux kurulumu ve yapılandırması, SSH, Kubernetes, kubeadm, HAProxy ve Flannel.','Linux installation and configuration, SSH, Kubernetes, kubeadm, HAProxy, and Flannel.'), [['Kubernetes','detay-devops.html']]],
    [l('Yapay zekâ ve bilgisayarlı görü','AI and computer vision'), l('Ollama ile yerel çıkarım, çok dilli bilgi erişimi, YOLOv8 ve OpenCV ile kamera işleme.','Local inference with Ollama, multilingual retrieval, and camera processing with YOLOv8 and OpenCV.'), [['GradProject','detay-ai-rag.html'],['objDetection','detay-donanim.html']]],
    [l('Ağ programlama','Network programming'), l('TCP/UDP soketleri, eşzamanlı istemciler, WebSocket ve ağ tanılama.','TCP and UDP sockets, concurrent clients, WebSocket, and network diagnostics.'), [['netChat','detay-netchat.html'],[l('Ağ Programlama Koleksiyonu','Network Programming Collection'),'#ag-koleksiyonu']]],
    [l('Yazılım geliştirme','Software development'), l('Python ile API ve masaüstü uygulamaları, C ile sistem programlama ve C# ile web uygulamaları.','Python APIs and desktop applications, systems programming in C, and web development in C#.'), [['GradProject','detay-ai-rag.html'],['CarGallery','detay-car-gallery.html'],['FileSystem','detay-file-tools.html']]],
    [l('Veri tabanları ve veri yönetimi','Databases and data management'), l('SQL Server ile ilişkisel modelleme, Entity Framework ve dosya tabanlı veri saklama.','Relational modeling with SQL Server, Entity Framework, and file-based storage.'), [['CarGallery','detay-car-gallery.html'],['GradProject','detay-ai-rag.html']]]
  ]
};

export const ui = {
  skip: l('İçeriğe geç','Skip to content'),
  menu: l('Ana menü','Main navigation'),
  languages: l('Dil seçimi','Language switcher'),
  languageTR: l('Türkçe sürüm','Turkish version'),
  languageEN: l('İngilizce sürüm','English version'),
  experience: l('Profesyonel deneyim','Professional experience'),
  featured: l('Öne çıkan çalışmalar','Featured work'),
  navExperience: l('Deneyim','Experience'),
  navProjects: l('Projeler','Projects'),
  navSkills: l('Yetkinlikler','Skills'),
  top: l('Yukarı çık','Back to top'),
  copyEmail: l('E-postayı kopyala','Copy email'),
  copiedEmail: l('E-posta adresi kopyalandı.','Email address copied.'),
  copyFailed: l('Adres kopyalanamadı. E-posta bağlantısını kullanabilirsin.','Could not copy the address. You can use the email link.'),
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
