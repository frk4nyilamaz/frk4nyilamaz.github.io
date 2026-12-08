import { l } from './site.mjs';

export const network = [
  {
    file:'detay-simple-chat.html', anchor:'simple-chat', repo:'simpleChat',
    name:l('simpleChat — CLI mesajlaşma uygulaması','simpleChat — CLI messaging app'),
    kind:l('Ağ programlama','Network programming'),
    summary:l('Python TCP soketleriyle çalışan, özel mesajlaşma ve mesaj sıklığı kontrolü sunan çok kullanıcılı CLI uygulaması.','A multi-user CLI messaging app built on Python TCP sockets, with private messages and per-user rate limits.'),
    intro:l('Birden fazla terminal istemcisinin bağlanabildiği TCP sohbeti. Mesaj yönlendirme, ortak durumun kilitlerle korunması ve olay günlükleri Python standart kütüphanesiyle uygulanıyor.','A TCP chat application for multiple terminal clients. It uses the Python standard library for routing, locked shared state, and event logging.'),
    tech:['Python','socket','TCP','threading','Lock'],
    sections:[
      {id:'detail-section-1',title:l('Bağlantı ve ortak durum','Connections and shared state'),paragraphs:[
        l('Sunucu her bağlantı için bir iş parçacığı ayırıyor. Kullanıcı listesi ve sayaçlar kilitlerle korunuyor. İstemci arka planda mesaj alırken kullanıcı terminale yazmaya devam edebiliyor. Bağlanma ve ayrılma olayları genel kanala bildiriliyor.','The server assigns a thread to each connection. Locks protect the user list and counters. A background receiver lets clients keep typing while messages arrive. Join and leave events are announced to the shared channel.')
      ]},
      {id:'detail-section-2',title:l('Mesaj türleri ve komutlar','Messages and commands'),paragraphs:[
        l('Bir takma ad çakıştığında sunucu yeni bir ad atıyor. Hedef yazılmadığında mesaj genel sohbete gidiyor.','The server assigns a fresh nickname when a name is already taken. Messages without an explicit recipient go to public chat.')
      ],table:{columns:[l('Girdi','Input'),l('İşlem','Action')],rows:[
        [l('Genel metin','Plain text'),l('Bağlı kullanıcılara iletir.','Broadcasts to connected users.')],
        ['@nickname',l('Hedef takma ada özel ileti gönderir.','Sends a private message to the named recipient.')],
        ['/listUsers',l('Çevrimiçi kullanıcıları listeler.','Lists online users.')],
        ['/help · /exit',l('Yardımı açar veya bağlantıyı kapatır.','Shows help or closes the connection.')]
      ]}},
      {id:'detail-section-3',title:l('Mesaj sıklığı ve gözlem','Rate limits and monitoring'),paragraphs:[
        l('Kullanıcı başına saniyede bir mesaj sınırı var. İlk iki ihlalde uyarı, üçüncü ihlalde bağlantının sonlandırılması uygulanıyor. Sunucu beş saniyede bir bağlı kullanıcıları, toplam mesaj sayısını ve gönderim istatistiklerini gösteriyor. Olaylar log.txt dosyasına yazılıyor.','Clients are limited to one message per second. The first two violations trigger warnings, and the third terminates the connection. Every five seconds the server reports connected users, total messages, and sender statistics. Events are written to log.txt.'),
        l('Demo aynı bilgisayarda bir sunucu ve birden fazla terminal istemcisiyle çalışacak şekilde belgelenmiş. Beş saniyelik çıktı uygulama etkinliğini özetliyor. Azami bağlantı kapasitesi için ölçüm paylaşılmamış.','The documented demo runs one server and several terminal clients on the same computer. The five-second output summarizes application activity. The project documents no maximum connection capacity.')
      ]}
    ]
  },
  {
    file:'detay-network-toolkit.html', anchor:'network-toolkit', repo:'network-diagnostics-toolkit',
    name:l('NetworkToolkit — Ağ tanılama araçları','NetworkToolkit — Network diagnostics'),
    kind:l('Ağ programlama','Network programming'),
    summary:l('Arayüz inceleme, TCP echo ve SNTP ile saat farkı karşılaştırması dahil sekiz menü tabanlı araç.','Eight menu-driven utilities, including interface inspection, TCP echo, and SNTP clock-offset comparison.'),
    intro:l('Makine adreslerini, soket seçeneklerini ve ağ iletişiminin temel davranışlarını aynı terminal menüsünde incelemek için geliştirilen Python projesi.','A Python command-line project for inspecting machine addresses, socket options, and basic network behavior from one menu.'),
    tech:['Python','socket','psutil','TCP','SNTP'],
    sections:[
      {id:'detail-section-1',title:l('Sekiz tanılama modülü','Eight diagnostic modules'),paragraphs:[
        l('Makine adı ve çözümlenen adres ayrı, ağ kartlarına atanmış adresler ayrı bir denetimle gösteriliyor. Diğer modüller taşıma katmanı davranışını ve temel günlük akışını görünür kılıyor.','The hostname lookup and addresses assigned to network interfaces are reported separately. Other modules expose basic transport behavior and logging.')
      ],table:{columns:[l('Araç','Utility'),l('Çıktı veya görev','Output or role')],rows:[
        [l('Yerel makine','Local host'),l('Makine adı ve adın çözümlendiği IPv4 adresi.','Hostname and its resolved IPv4 address.')],
        [l('Ağ arayüzleri','Network interfaces'),l('psutil ile IPv4, IPv6 ve MAC bilgileri.','IPv4, IPv6, and MAC information via psutil.')],
        ['TCP echo',l('Yerel istemcinin gönderdiği mesajın eşleşen yanıtını kontrol eder.','Checks that the local client receives the same message back.')],
        [l('IPv4 dönüşümü','IPv4 conversion'),l('Adresi ikili ve onaltılık temsillere dönüştürür.','Converts an address to binary and hexadecimal representations.')],
        ['SNTP',l('Yerel saat ile sunucunun bildirdiği zaman arasındaki farkı gösterir.','Reports the difference between the local clock and the server timestamp.')],
        [l('Sıralı TCP sohbeti','Turn-based TCP chat'),l('İki terminal arasında sırayla mesajlaşma ve oturum kaydı.','Alternating messages and a session transcript for two terminals.')],
        [l('Soket ayarları','Socket settings'),l('Geçici bir sokette engelleme ve zaman aşımı seçenekleri.','Blocking and timeout options on a temporary socket.')],
        [l('Hata inceleme','Error review'),l('Günlükteki son beş eşleşen hata satırı.','The last five matching errors in the log.')]
      ]}},
      {id:'detail-section-2',previousId:'detail-section-3',title:l('Günlükler ve araç sınırları','Logs and platform boundaries'),paragraphs:[
        l('Otomatik echo denemesi Windows Komut İstemi’ni ayrı süreç olarak açıyor. Soket zaman aşımı 10 saniye ve alım arabelleği 2.048 bayt olarak tanımlı. SNTP aracı saat farkını raporluyor. Sunucudan zaman alınamadığında günlükler yerel saati kullanıyor.','The automatic echo test opens Windows Command Prompt as a separate process. The socket timeout is 10 seconds and the receive buffer is 2,048 bytes. SNTP reports a clock difference. If the time server cannot be reached, logging falls back to local time.')
      ]}
    ]
  },
  {
    file:'detay-network-tools.html', anchor:'network-tools', repo:'network-tools-and-web-chat',
    name:l('Network Tools & Web-Based Chat','Network Tools & Web-Based Chat'),
    kind:l('Ders projesi · Ağ programlama','Course project · Network programming'),
    summary:l('Altı Tkinter ağ aracı ve ayrı bir asyncio WebSocket sohbet uygulaması.','Six Tkinter network utilities and a separate asyncio WebSocket chat application.'),
    intro:l('Aynı depoda yer alan iki bağımsız ders çalışması. Birincisi farklı ağ protokollerini Tkinter araçlarıyla inceliyor. İkincisi HTTP ve WebSocket görevlerini tarayıcı sohbetinde ayırıyor.','Two independent course projects in one repository. The Tkinter tools explore several network protocols, while the browser chat separates HTTP page delivery from WebSocket messaging.'),
    tech:['Python','Tkinter','TCP/UDP','ICMP','HTTP','asyncio','WebSocket'],
    sections:[
      {id:'detail-section-1',title:l('Part A · Masaüstü ağ araçları','Part A · Desktop network tools'),paragraphs:[
        l('Ana menü altı bağımsız Tkinter penceresi açıyor. Araçların işlevleri, kullanılan protokole ve beklenen çıktıya göre ayrılıyor.','The main menu opens six separate Tkinter windows. Each tool has its own protocol and output.')
      ],table:{columns:[l('Araç','Tool'),l('İşlev','Role')],rows:[
        [l('TCP port taraması','TCP port checks'),l('Bağlantı denemesinin sonucunu raporlar.','Reports the outcome of connection attempts.')],
        [l('Bağlantı çıkarma','Link extraction'),l('Bir web sayfasındaki bağlantıları dosyaya yazar.','Writes links extracted from a webpage to a file.')],
        [l('TCP dosya aktarımı','TCP file transfer'),l('İstemci tarafından seçilen dosyayı özel bir başlıkla göndermeyi dener.','Attempts to send a client-selected file using a custom header.')],
        ['Wikipedia API',l('Başlığı verilen maddenin girişini getirir.','Retrieves the introduction for a named article.')],
        [l('Alt ağ ping','Subnet ping'),l('Seçilen adresler için ICMP tabanlı erişim kontrolü.','Uses ICMP to check reachability for selected addresses.')],
        ['UDP broadcast',l('Sabit yayın adresine datagram gönderir ve yerel portu dinler.','Sends datagrams to a fixed broadcast address and listens on a local port.')]
      ]}},
      {id:'detail-section-2',title:l('Part B · HTTP ve WebSocket','Part B · HTTP and WebSocket'),paragraphs:[
        l('Bir HTTP iş parçacığı tarayıcı arayüzünü sunuyor. Ayrı asyncio döngüsünde açılan WebSocket, sohbet mesajlarını bellekte takip edilen bağlantılara dağıtıyor. İleti, bağlı tarayıcıların yanında gönderene de dönüyor.','An HTTP thread serves the browser interface. A WebSocket running on a separate asyncio event loop broadcasts chat messages to connections tracked in memory. The sender also receives the broadcast.')
      ],table:{columns:[l('Bağlantı','Connection'),l('Görev','Role')],rows:[
        ['HTTP · 8000',l('Arayüz dosyalarını sunar.','Serves the interface files.')],
        ['WebSocket · 8765',l('Loopback üzerinden sohbet mesajlarını taşır.','Carries chat messages over loopback.')]
      ]}},
      {id:'detail-section-3',title:l('Demo ve doğrulama kapsamı','Demo and verification scope'),paragraphs:[
        l('WebSocket sunucusu ve istemci adresi aynı makinedeki tarayıcı sekmeleri için ayarlanmış. Masaüstü dosya aktarımında aktarım bütünlüğü ve bağlantı kapanışı gibi sınır durumları README’de belgeleniyor. Son doğrulama Python ve JavaScript sözdizimi incelemesini kapsıyor.','The WebSocket server and browser client are configured for tabs on the same machine. The README documents desktop file-transfer edge cases, including incomplete transfers and connection shutdown. The latest recorded checks cover Python and JavaScript syntax.')
      ]}
    ]
  }
];
