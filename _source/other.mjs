import { l } from './site.mjs';

export const other = [
  {
    file:'detay-car-gallery.html', anchor:'car-gallery', repo:'auto-gallery-mvc',
    name:l('CarGallery — Oto galeri yönetimi','CarGallery — Dealership management'),
    kind:l('Akademik web uygulaması','Academic web application'),
    summary:l('ASP.NET MVC 5 ve SQL Server ile araç, alıcı ve satıcı kayıtları.','Vehicle, buyer, and seller records with ASP.NET MVC 5 and SQL Server.'),
    intro:l('Araç envanterini ve müşteri kayıtlarını ilişkisel bir model üzerinden yöneten ders projesi. Razor arayüzü kayıtların listelenmesi, eklenmesi, düzenlenmesi ve silinmesini kapsıyor.','A course project for managing inventory and customer records with a relational data model. The Razor interface supports listing, creating, updating, and deleting records.'),
    tech:['C#','ASP.NET MVC 5.2.9','.NET Framework 4.7.2','Entity Framework 5.0.0','SQL Server','Razor'],
    cardTech:['C#','ASP.NET MVC 5','SQL Server'],
    preview:{
      nodes:['Razor','HomeController','SQL Server'],
      label:l('Razor arayüzünden gelen istekleri HomeController karşılar. SQL Server verisine Entity Framework ve parametreli SQL üzerinden erişilir.','HomeController handles requests from the Razor interface and accesses SQL Server through Entity Framework and parameterized SQL.'),
      caption:l('HomeController, görünüm ile Database-First veri modeli arasındaki istek akışını yönetiyor.','HomeController coordinates the request between the view and the Database-First data model.')
    },
    sections:[
      {id:'detail-section-1',title:l('Araç ve müşteri işlemleri','Vehicle and customer records'),paragraphs:[
        l('Araç listesi marka, model, fiyat, satış durumu ve ilgili müşteri kayıtlarını gösteriyor. Alıcı ve satıcı ekranları aynı kişi tablosunu role göre filtreliyor. Temel kayıt işlemleri ortak Razor düzeni üzerinden yürütülüyor.','The inventory lists make, model, price, sale status, and related customers. Buyer and seller views filter the same people table by role. Record management shares a Razor layout.')
      ]},
      {id:'detail-section-2',title:l('MVC ve Database-First veri erişimi','MVC and Database-First data access'),paragraphs:[
        l('ASP.NET MVC 5.2.9, .NET Framework 4.7.2 üzerinde çalışıyor. Entity Framework 5.0.0 modelini mevcut SQL Server şemasını tanımlayan Deneme.edmx dosyası üretiyor. Denetleyici, standart CRUD işlemlerinde DbContext’i, bazı sorgu ve güncellemelerde parametreli SQL’i kullanıyor.','ASP.NET MVC 5.2.9 runs on .NET Framework 4.7.2. The Entity Framework 5.0.0 model is generated from Deneme.edmx, which describes the existing SQL Server schema. The controller uses DbContext for standard CRUD and parameterized SQL for selected queries and updates.')
      ],diagram:true},
      {id:'veri-modeli',title:l('İlişkisel veri modeli','Relational data model'),paragraphs:[],table:{columns:[l('Tablo','Table'),l('Rol','Role')],rows:[
        ['Cars',l('Araç envanteri ve alıcı ile satıcıya ayrı referanslar.','Inventory with separate buyer and seller references.')],
        ['People',l('Alıcılar ve satıcılar için ortak kişi kayıtları.','Shared person records for buyers and sellers.')],
        ['State',l('Kişileri alıcı veya satıcı olarak sınıflandırır.','Classifies people as buyers or sellers.')],
        ['Transactions',l('Prototip satış akışının işlem kaydı.','Transaction data for the prototype sales flow.')]
      ]}},
      {id:'detail-section-3',title:l('Stok yönetimi ve prototip kapsamı','Inventory management and prototype scope'),paragraphs:[
        l('Giriş formu kullanıcı kaydını sorguluyor. Yetkili oturum ve sayfa erişim kontrolü kurulmamış. Satış ve satın alma formlarındaki alan adları bazı denetleyici parametreleriyle uyuşmuyor. Yerel demo için SQL Server şeması README’deki modelden elle hazırlanıyor.','The login form looks up a user record. Authenticated sessions and page authorization are not implemented. Field names in purchase and sale forms do not match some controller parameters. A local demo requires manually setting up the SQL Server schema described in the README.')
      ]}
    ]
  },
  {
    file:'detay-pacman.html', anchor:'pacman', repo:'pacman-graphics-lab',
    name:l('PackmanGame — C ile grafik programlama','PackmanGame — Graphics programming in C'),
    kind:l('Grafik programlama','Graphics programming'),
    summary:l('Bir labirent oyununu konsol, SDL2 ve OpenGL ile üç bağımsız C uygulamasında ele alan çalışma.','Three separate C implementations of a maze game using a terminal renderer, SDL2, and OpenGL.'),
    intro:l('Aynı labirent düzenlerini terminal, SDL2 ve OpenGL ile üç ayrı uygulamada işleyen C projesi. Her uygulamanın kendi giriş noktası, girdi işleme ve çizim döngüsü var.','A C project that renders the same maze layouts in three separate applications: terminal, SDL2, and OpenGL. Each has its own entry point, input handling, and drawing loop.'),
    tech:['C','POSIX termios','SDL2','SDL2_ttf','OpenGL 2.1'],
    cardTech:['C','SDL2','OpenGL'],
    sections:[
      {id:'detail-section-1',title:l('Üç bağımsız çizim yaklaşımı','Three independent rendering approaches'),paragraphs:[],table:{columns:[l('Sürüm','Version'),l('Girdi ve görüntü','Input and rendering')],rows:[
        [l('Konsol','Terminal'),l('POSIX terminal kontrolü ile tuş okuma, ANSI ve karakterlerle çizim.','POSIX terminal input, using ANSI sequences and characters for drawing.')],
        ['SDL2',l('Pencerede renkli şekiller, SDL2_ttf ile skor ve metin.','Colored shapes in an SDL window, with score and text through SDL2_ttf.')],
        ['OpenGL',l('SDL2 pencere ve girdi, OpenGL 2.1 ile geometrik çizim.','SDL2 for window and input handling, OpenGL 2.1 for geometry.')]
      ]},screenshot:{
        file:'assets/sdl2-gameplay.jpg',width:482,height:266,
        source:'https://github.com/frk4nyilamaz/pacman-graphics-lab/blob/main/docs/screenshots/sdl2-gameplay.jpg',
        alt:l('SDL2 penceresinde mavi labirent, sarı oyuncu, kırmızı hayalet ve altta skor.','SDL2 window showing a blue maze, yellow player, red ghost, and score at the bottom.'),
        caption:l('Cygwin/X11 ortamında çalışan SDL2 sürümü.','SDL2 build running under Cygwin/X11.')
      }},
      {id:'detail-section-2',title:l('Oyun durumu ve zamanlama','Game state and timing'),paragraphs:[
        l('Labirent 20 × 10 hücrelik bir ızgara. Oyuncu W, A, S ve D ile hareket ediyor, duvarlar ilerlemeyi engelliyor. Hayalet dört yönden birini deniyor. Noktalar skor kazandırıyor; noktalar bitince bir sonraki labirent açılıyor ve çarpışma mevcut seviyeyi yeniden başlatıyor.','The maze is a 20 × 10 grid. The player moves with W, A, S, and D; walls block movement. The ghost attempts a move in one of four directions. Dots add to the score, clearing a maze advances the level, and a collision restarts the current one.'),
        l('Konsol sürümü hayalet hareketini işlenen her beş oyun girdisine bağlıyor. Grafik sürümleri aynı adımı her beş oyun karesinde deniyor. Pencere döngüsünün işleyişi grafik sürümlerinin hızını etkiliyor.','The terminal version schedules ghost movement after every five processed gameplay inputs. The graphical versions attempt the same step every five gameplay frames, so the window loop affects timing.')
      ]},
      {id:'detail-section-3',title:l('Derleme ve doğrulama kapsamı','Build and verification scope'),paragraphs:[
        l('README, üç sürümün Cygwin’de ayrı derlendiğini bildiriyor. Konsol girdisi ve SDL2 oynanışı etkileşimli olarak kontrol edilmiş. OpenGL için derleme ve grafik bağlamı açılmadan oyun mantığı kontrolü belgelenmiş. Seviye değişiminde skor sıfırlanıyor.','The README records separate Cygwin builds for all three versions. Terminal input and SDL2 gameplay were checked interactively. For OpenGL, the documented checks cover compilation and game logic without a graphics context. The score resets at each level transition.')
      ]}
    ]
  },
  {
    file:'detay-file-tools.html', anchor:'file-tools', repo:'posix-file-tools',
    name:l('FileSystem — POSIX dosya araçları','FileSystem — POSIX file tools'),
    kind:l('Sistem programlama','Systems programming'),
    summary:l('C standart dosya işlemlerini ve POSIX dosya tanımlayıcılarını bir terminal menüsünde kullanan çalışma.','A terminal utility demonstrating C standard I/O and POSIX file descriptors.'),
    intro:l('C ile dosya oluşturma, silme, kopyalama, taşıma, yeniden adlandırma, okuma ve yazma işlemlerini bir araya getiren Türkçe terminal aracı.','A Turkish-language terminal utility for creating, deleting, copying, moving, renaming, reading, and writing files in C.'),
    tech:['C','C Standard I/O','POSIX','GCC'],
    sections:[
      {id:'detail-section-1',previousId:'detail-section-2',title:l('Dosya akışları ve tanımlayıcılar','File streams and file descriptors'),paragraphs:[
        l('Kullanıcı mevcut dosya sistemindeki işlemleri menüden seçiyor. Kopyalama standart C akışlarıyla içeriği yeni hedefe yazıyor. Taşıma ve yeniden adlandırma ise rename ile dosya yolunu değiştiriyor. POSIX okuma ve yazma adımlarında açık dosya tanımlayıcısı kullanılıyor.','The menu operates on files in the existing filesystem. Copying writes the contents to a new destination through C streams. Moving and renaming update the path with rename. POSIX read and write operations use an open file descriptor.')
      ],table:{columns:[l('İşlem','Operation'),l('API','API')],rows:[
        [l('Oluşturma ve kopyalama','Create and copy'),'fopen, fgetc, fputc'],
        [l('Silme, taşıma ve yeniden adlandırma','Delete, move, and rename'),'remove, rename'],
        [l('İçerik okuma ve yazma','Read and write'),'open, read, write, close']
      ]}},
      {id:'detail-section-3',title:l('Çalıştırma kapsamı','Running the utility'),paragraphs:[
        l('POSIX uyumlu ortamda gcc main.c -o filesystem ile derleniyor. Yazma adımı “bitti” girdisiyle sonlanıyor. Dizin listeleme menüde yer alıyor, ancak mevcut kodda dosya içeriğini gösteren işleve bağlı.','Build in a POSIX environment with gcc main.c -o filesystem. Entering “bitti” ends text input. Directory listing appears in the menu, but the current option calls the file viewer.')
      ]}
    ]
  },
  {
    file:'detay-web-automation.html', anchor:'web-automation', repo:'WebScrap',
    name:l('WebScrap — Selenium ile web otomasyonu','WebScrap — Browser automation with Selenium'),
    kind:l('Deneysel öğrenme çalışması','Experimental learning project'),
    summary:l('Instagram Reels yorumlarını DOM üzerinden okuyup UTF-8 dosyalarına aktarmayı deneyen iki betik.','Two scripts that experiment with reading Instagram Reels comments from the DOM and writing UTF-8 files.'),
    intro:l('Python, Selenium ve Chrome WebDriver ile video ve yorum arayüzünde gezinmeyi inceleyen geçmiş bir öğrenme çalışması. İki betik farklı başlangıç noktaları ve çıktı dosyaları kullanıyor.','An earlier Python learning project that explored navigating video and comment interfaces with Selenium and Chrome WebDriver. Two scripts use different entry points and output files.'),
    tech:['Python','Selenium','Chrome WebDriver','XPath'],
    sections:[
      {id:'detail-section-1',previousId:'detail-section-2',title:l('Betikler ve çıktılar','Scripts and output'),paragraphs:[
        l('Betikler DOM öğelerini XPath ile bulup görünen metni çalışma dizinindeki UTF-8 dosyalarına ekliyor. Yeniden çalıştırma aynı yorumun tekrar yazılmasına neden olabiliyor.','The scripts use XPath to locate DOM elements and append visible text to UTF-8 files in the working directory. Running a script again can duplicate comments.')
      ],table:{columns:[l('Betik','Script'),l('Akış ve çıktı','Workflow and output')],rows:[
        ['allPosts.py',l('Bir profilin Reels videolarını dolaşır. Yorumları NEW.txt dosyasına eklemeyi dener.','Visits a profile’s Reels and attempts to append comments to NEW.txt.')],
        ['instagramComments.py',l('Reels akışından yorum alanlarını ve yanıtları okumayı dener. Çıktılar generalComments2.txt ve Yanıtlar2.txt.','Attempts to read comment fields and replies from the Reels feed. Output files are generalComments2.txt and Yanıtlar2.txt.')]
      ]}},
      {id:'detail-section-3',title:l('Deneyin kapsamı','Experimental scope'),paragraphs:[
        l('Selenium Manager, haricen sürücü belirtilmediğinde Chrome sürücüsünü yönetiyor. Mutlak XPath seçicileri ve sabit beklemeler, betikleri geliştirildikleri sayfa düzenine bağlıyor. Son doğrulama statik inceleme ve sözdizimiyle sınırlı. Güncel Instagram arayüzünde çalışma durumu teyit edilmemiş.','Selenium Manager handles the Chrome driver if no driver is supplied. Absolute XPath selectors and fixed waits tie the scripts to the page structure they were written against. The latest checks were static review and syntax checks. Compatibility with the current Instagram interface has not been verified.')
      ]}
    ]
  }
];

export const legacy = {
  file:'detay-network.html', archived:true,
  name:l('FastAPI / SQLite mesajlaşma — Arşiv','FastAPI / SQLite messaging — Archive'),
  kind:l('Arşiv · Önceki portföy kaydı','Archive · Previous portfolio entry'),
  summary:l('Önceki portföydeki FastAPI ve SQLite mesajlaşma kaydının arşiv sayfası.','An archive of the FastAPI and SQLite messaging entry from an earlier portfolio version.'),
  intro:l('Önceki portföy sürümünde FastAPI, WebSocket ve SQLite WAL ile anlatılan bir mesajlaşma kaydının özeti. Sayfanın özgün adresi korunuyor.','The earlier portfolio described a messaging entry using FastAPI, WebSocket, and SQLite WAL. This archive keeps the original address.'),
  tech:['FastAPI','WebSocket','SQLite WAL'],
  sections:[
    {id:'detail-section-1',previousId:'detail-section-2',title:l('Önceki sayfada belgelenen kapsam','Scope described in the previous portfolio'),paragraphs:[
      l('Önceki sayfa, WebSocket üzerinden mesaj alıp göndermeyi ve mesaj geçmişini SQLite üzerinde tutmayı tarif ediyordu. Bu anlatım eski portföy metnine dayanıyor. İlgili kaynak deposu ve uygulamanın bağımsız kapsamı doğrulanamadı.','The previous page described sending and receiving messages over WebSocket and storing message history in SQLite. That account comes from the earlier portfolio text. The source repository and the entry’s status as a separate project could not be verified.')
    ]}
  ]
};
