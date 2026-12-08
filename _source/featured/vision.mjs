import { l } from '../site.mjs';

export default {
  file:'detay-donanim.html', anchor:'hardware', repo:'realtime-object-detection',
  name:l('objDetection — Gerçek zamanlı nesne tespiti','objDetection — Real-time object detection'),
  kind:l('Deneysel proje · Bilgisayarlı görü','Experimental project · Computer vision'),
  summary:l('Linux kamera yakalama, YOLOv8 CPU/CUDA çıkarımı ve Türkçe etiketleri birleştiren uygulama ve bağımsız USB kamera tanılama aracı.','A Linux camera pipeline with YOLOv8 CPU/CUDA inference, Turkish labels, and a standalone USB camera diagnostics tool.'),
  intro:l('Linux üzerinde kamera yakalama, ardışık YOLOv8 çıkarımı, ekrana çizim ve kayıt adımlarını birleştiren bilgisayarlı görü çalışması. Kamera özelliklerini inceleyen bağımsız bir tanılama betiği de içeriyor.','A computer vision project combining Linux camera capture, sequential YOLOv8 inference, overlays, and recording. It also includes a separate utility for inspecting USB camera capabilities.'),
  tech:['Python','OpenCV','PyTorch','Ultralytics YOLOv8','V4L2','GStreamer','CUDA'],
  cardTech:['OpenCV','YOLOv8','PyTorch'],
  preview:{
    nodes:[l('Kamera','Camera'),'YOLOv8',l('Etiketli kare','Annotated frame')],
    label:l('OpenCV kameradan kare alır, YOLOv8 nesneleri tespit eder ve uygulama sonuçları kareye çizer.','OpenCV captures a frame, YOLOv8 detects objects, and the application draws the results onto the image.'),
    caption:l('Kamera yakalama OpenCV üzerinden, CPU/CUDA çıkarımı PyTorch üzerinden yürür.','OpenCV handles capture. PyTorch handles CPU or CUDA inference.')
  },
  sections:[
    {id:'detail-section-1',title:l('Kamera yakalama ve aygıt seçenekleri','Capture and camera backends'),paragraphs:[
      l('USB kamera OpenCV’nin CAP_GSTREAMER seçeneği veya doğrudan CAP_V4L2 arka ucu ile açılıyor. GStreamer hattı kaynak, çözme, renk dönüşümü ve uygulamaya kare teslimini birleştiriyor. Menüdeki “FFmpeg-like” doğrudan cihaz seçeneği, biçim ve çözünürlük isteklerini V4L2 özellikleriyle iletiyor.','A USB camera opens through OpenCV’s CAP_GSTREAMER option or its direct CAP_V4L2 backend. The GStreamer pipeline combines the source, decoding, color conversion, and frame delivery. The menu option labeled “FFmpeg-like” requests format and resolution through V4L2 properties.')
    ],diagram:true},
    {id:'kamera-profilleri',title:l('USB kamera profilleri','USB camera presets'),paragraphs:[
      l('MJPG, kareleri JPEG tabanlı sıkıştırıyor. YUYV, sıkıştırılmamış YUV 4:2:2 piksel verisi taşıyor. Tablodaki değerler kameraya gönderilen istekler. Kamera ve sürücü ilgili modu müzakere ediyor.','MJPG uses JPEG-based frame compression. YUYV carries uncompressed YUV 4:2:2 pixel data. The values below are requested presets. The camera and driver negotiate the actual mode.')
    ],table:{
      columns:[l('Çözünürlük','Resolution'),'MJPG','YUYV'],numeric:true,
      rows:[['640 × 480','30 FPS','30 FPS'],['800 × 600','30 FPS','30 FPS'],['1024 × 768','30 FPS','10 FPS']]
    }},
    {id:'cikarim',title:l('Model seçimi ve CPU/CUDA çıkarımı','Model selection and CPU/CUDA inference'),paragraphs:[
      l('Başlangıç menüsünden YOLOv8n, YOLOv8s ya da karşılaştırma modu seçiliyor. Karşılaştırma iki modeli aynı karede sırayla çalıştırıp sonuçları ayrı pencerelerde gösteriyor. Aynı girdi görsel karşılaştırmayı kolaylaştırıyor, ardışık çağrılar ise toplam işlem süresine birlikte yansıyor.','The startup menu offers YOLOv8n, YOLOv8s, and comparison mode. Comparison runs the two models sequentially on a single frame, then displays the outputs in separate windows. A shared input makes visual comparison easier, while both calls contribute to processing time.'),
      l('Uygulama modeli PyTorch’un algıladığı CPU veya CUDA aygıtına gönderiyor. CUDA varsa e tuşu aygıtı değiştirebiliyor. Kamera ve çizim adımları OpenCV ile çalışıyor. Model çıkarımı PyTorch üzerinden yürütülüyor.','The application sends inference to the CPU or CUDA device detected by PyTorch. When CUDA is available, the e key switches devices. OpenCV handles camera input and drawing, while PyTorch runs model inference.')
    ]},
    {id:'detail-section-2',title:l('Etiketler ve kayıt','Labels and recording'),paragraphs:[
      l('Gözlenen nesne adları yerel kayıt kimliklerine bağlanıyor. Türkçe karşılıklar ayrı bir JSON dosyasında elle yönetiliyor. Eksik karşılıklar bekleyen çeviri olarak işaretleniyor. İşaretlenmiş kareler JPEG, video MJPG kodlamalı AVI olarak saklanabiliyor. Karşılaştırma modunda kayıt iki görüntüyü yan yana alıyor.','Detected object names map to local registry IDs. Turkish translations are maintained manually in a separate JSON file, with missing entries marked as pending. Annotated snapshots can be saved as JPEG, and video as MJPG-encoded AVI. Comparison mode combines both views side by side for recording.')
    ]},
    {id:'detail-section-3',title:l('Ölçüm, Android ve USB tanılama','Timing, Android, and USB diagnostics'),paragraphs:[
      l('Ekrandaki FPS, en fazla 30 anlık örneğin ortalaması. Sayaç kamera okumasından nesne işaretlerinin çizimine kadar olan süreyi kapsıyor. Pencereye sunma, video dosyasına yazma ve klavye işleme bu kapsamın dışında. Karşılaştırma modunda iki modelin tahmin süresi birlikte hesaba katılıyor.','The displayed FPS averages up to 30 instantaneous samples. Timing starts at camera read and ends after the detection overlay is drawn. Window presentation, video writing, and keyboard handling are outside that timing window. Comparison mode includes both model predictions.'),
      l('Deneysel Android seçeneği daha önce açılmış bir V4L2 akışını GStreamer üzerinden okuyor. scrcpy ve v4l2loopback bu akışı haricen hazırlıyor. Android oturumunu başlatan yardımcı modül ana kamera döngüsüne bağlı değil.','The experimental Android option reads an existing V4L2 stream through GStreamer. scrcpy and v4l2loopback prepare that stream separately. The Android session helper is not wired into the main camera loop.'),
      l('Bağımsız USB tanılama betiği kameranın bildirdiği modları V4L2 üzerinden sorguluyor ve Markdown/CSV çıktıları üretiyor. Ham bant genişliği, ilan edilen kare hızı ve biçimden hesaplanan bir tahmin. Belgelenen kontrol statik inceleme ve dosya doğrulamasıyla sınırlı.','The standalone USB utility queries advertised V4L2 modes and produces Markdown and CSV reports. Raw bandwidth is an estimate based on the reported frame rate and format. The documented verification was limited to static review and file checks.')
    ]}
  ]
};
