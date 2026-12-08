import { l } from '../site.mjs';

export default {
  file:'detay-netchat.html', anchor:'network', repo:'lan-chat-app-dekstop',
  name:l('netChat — Yerel ağda masaüstü mesajlaşma','netChat — LAN-based desktop messenger'),
  kind:l('Ağ programlama · TCP istemci-sunucu','Network programming · TCP client-server'),
  summary:l('Eşzamanlı Tkinter istemcileri için genel ve bire bir sohbet, kayıtlı WAV iletileri ve istemcide tutulan konuşma geçmişi.','Public and one-to-one messaging for concurrent Tkinter clients, with recorded WAV messages and client-side conversation history.'),
  intro:l('Güvenilen bir yerel ağda birden fazla masaüstü istemcisini bağlayan Python uygulaması. Metin, kayıtlı ses klipleri ve sınırlı dosya iletimi, merkezi TCP sunucusundan geçiyor.','A Python desktop messenger for multiple clients on a trusted local network. Public and private text, recorded audio clips, and limited file transfers go through a central TCP server.'),
  tech:['Python','TCP','Tkinter','PyAudio','JSON','WAV'],
  cardTech:['Python','TCP','Tkinter'],
  preview:{
    label:l('Metin ve WAV iletileri iki Tkinter istemcisi arasında TCP sunucusundan geçer. Konuşma geçmişi her istemcide yerel olarak saklanır.','Text and WAV messages pass through a TCP server between two Tkinter clients. Each client stores conversation history locally.'),
    graph:{height:105,boxes:[[2,18,92,'Tkinter A'],[116,18,94,l('TCP sunucu','TCP server'),true],[232,18,96,'Tkinter B'],
      [2,67,92,l('Yerel geçmiş','Local history')],[232,67,96,l('Yerel geçmiş','Local history')]],
      edges:['M96 36H114m-5-4 5 4-5 4m-8-8-5 4 5 4','M212 36H230m-5-4 5 4-5 4m-8-8-5 4 5 4',['M48 54V67',true],['M280 54V67',true]],
      notes:[[164,8,l('Metin ve WAV','Text and WAV')]]},
    caption:l('Sunucu, alıcı takma adına göre özel iletileri yönlendirir. Profil ve konuşma kayıtları istemcide tutulur.','The server routes private messages by recipient nickname. Profiles and conversation history stay on the client.')
  },
  sections:[
    {id:'detail-section-1',title:l('Merkezi TCP sunucusu','Central TCP server'),paragraphs:[
      l('Sunucu, her TCP bağlantısını ayrı bir iş parçacığında ele alıyor. Takma adlar aktif soketlerle eşleştiriliyor. PING/PONG döngüsü bağlantıların canlılığını, kullanıcı listesi olayları ise çevrimiçi durumu izliyor. Bağlantı başına iş parçacığı iş akışını açık tutuyor. Bağlantı sayısı arttıkça iş parçacığı ve bellek kullanımı da artabiliyor.','The server handles each TCP connection on its own thread. Nicknames map to active sockets. A PING/PONG loop tracks liveness, and presence events keep the online user list up to date. A thread per connection keeps each session’s control flow straightforward, with thread and memory costs that can grow as more clients connect.'),
    ],diagram:true},
    {id:'istemci-mimarisi',title:l('Tkinter istemci mimarisi','Tkinter client architecture'),paragraphs:[
      l('İstemci, iletileri bir arka plan iş parçacığında alıp kuyruğa koyuyor. Tkinter’ın ana olay döngüsü bu kuyruğu işleyerek sohbet penceresini güncelliyor.','A background receiver puts incoming messages on a queue. Tkinter’s main event loop drains it and updates the chat window.')
    ]},
    {id:'mesaj-yonlendirme',title:l('Mesaj yönlendirme','Message routing'),paragraphs:[
      l('Genel mesajlar ortak sohbet alanına dağıtılıyor. Bire bir iletide sunucu, hedef takma adıyla alıcıyı buluyor ve gönderenin ekranına da bir kopya döndürüyor. Özel sohbet aynı TCP bağlantısını kullanıyor.','Public messages go to the shared chat. For a one-to-one message, the server looks up the recipient’s nickname and echoes a copy to the sender’s window. Private conversations reuse the same TCP connection.'),
    ]},
    {id:'sesli-mesajlar',title:l('Kayıtlı sesli mesajlar','Recorded voice messages'),paragraphs:[
      l('PyAudio mikrofon girişini WAV klibine kaydediyor. İstemci metaveriyi ve ardından WAV baytlarını TCP üzerinden gönderiyor. Sunucu klibi hedef istemciye yönlendiriyor. Alıcı klibi yerel ses dosyası olarak kaydedip sohbet penceresinden oynatabiliyor. JSON geçmişi oynatma durumunu da tutuyor.','PyAudio records microphone input to a WAV clip. The client sends metadata followed by WAV bytes over TCP. The server routes the clip to the destination client, which saves it as a local audio file and can play it from the chat window. JSON history records playback state.')
    ]},
    {id:'detail-section-2',title:l('İstemcide saklama','Client-side storage'),paragraphs:[
      l('Her istemci özel konuşma geçmişini ve ses dosyalarını kendi çalışma dizininde tutuyor. Sunucudaki geçici oturum haritası mesajların hangi bağlantıya gideceğini belirliyor.','Each client keeps private history and audio in its working directory. The server’s temporary session map determines which connection receives a message.')
    ],table:{
      columns:[l('Veri','Data'),l('Konum','Location')],
      rows:[
        [l('Profil','Profile'),'users.json'],
        [l('Özel konuşma','Private conversation'),l('chat_logs/ altında konuşma başına JSON dosyası.','A JSON file per conversation in chat_logs/.')],
        [l('Ses klibi','Audio clip'),l('voice_messages/ altında WAV dosyası.','A WAV file in voice_messages/.')],
        [l('Aktif oturum','Active session'),l('Sunucu belleğinde takma ad ve soket eşlemesi.','Nickname-to-socket mapping in server memory.')]
      ]
    }},
    {id:'detail-section-3',title:l('Sunucu aracılı dosya iletimi','Server-mediated file relay'),paragraphs:[
      l('Gönderen dosya adını ve alıcıyı seçiyor. Sunucu kendi çalışma dizinindeki eş adlı dosyayı bulup alıcıya aktarıyor. Bu akışta dosyanın önceden sunucuda bulunması gerekiyor ve aktarım sınırı 5 MiB.','The sender selects a filename and a recipient. The server looks for a file of that name in its own working directory and relays it. The flow requires a server-side copy and imposes a 5 MiB limit.'),
      l('İki istemciyle yerel demo yapılabiliyor. Ses özelliği için Tkinter ve PyAudio ortamının yanı sıra uygun ses aygıtları gerekiyor. Takma ad temelli oturumlar güvenilen bir LAN kullanımına yönelik.','The application can be demonstrated with two clients on one machine or a local network. Recording and playback require Tkinter, PyAudio, and suitable audio devices. Nickname-based sessions are intended for a trusted LAN.')
    ]}
  ]
};
