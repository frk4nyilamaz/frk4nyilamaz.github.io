import { l } from '../site.mjs';

export default {
  file:'detay-donanim.html', anchor:'hardware', repo:'realtime-object-detection',
  name:l('objDetection — Gerçek zamanlı nesne tespiti','objDetection — Real-time object detection'),
  kind:l('Bilgisayarlı görü · Gerçek zamanlı çıkarım','Computer vision · Real-time inference'),
  summary:l('Linux kamera yakalama, CPU/CUDA üzerinde YOLOv8 model karşılaştırması ve Türkçe nesne etiketleri. Bağımsız USB kamera tanılama aracı da içeriyor.','Linux camera capture, YOLOv8 model comparison on CPU or CUDA, Turkish object labels, and a standalone USB camera diagnostics tool.'),
  intro:l('Linux üzerinde kamera yakalama, ardışık YOLOv8 çıkarımı, ekrana çizim ve kayıt adımlarını birleştiren bilgisayarlı görü çalışması. Kamera özelliklerini inceleyen bağımsız bir tanılama betiği de içeriyor.','A computer vision project combining Linux camera capture, sequential YOLOv8 inference, overlays, and recording. It also includes a separate utility for inspecting USB camera capabilities.'),
  tech:['Python','OpenCV','PyTorch','Ultralytics YOLOv8','V4L2','GStreamer','CUDA'],
  cardTech:['OpenCV','YOLOv8','PyTorch'],
  preview:{
    nodes:[l('Kamera','Camera'),'YOLOv8',[l('İşaretlenmiş','Annotated'),l('görüntü','frame')]],
    label:l('OpenCV kameradan kare alır, YOLOv8 nesneleri tespit eder ve uygulama sonuçları kareye çizer.','OpenCV captures a frame, YOLOv8 detects objects, and the application draws the results onto the image.'),
    caption:l('Kamera yakalama OpenCV üzerinden, CPU/CUDA çıkarımı PyTorch üzerinden yürür.','OpenCV handles capture. PyTorch handles CPU or CUDA inference.')
  },
  sections:[
    {id:'goruntu-hatti',title:l('Görüntü işleme hattı','Image processing pipeline'),paragraphs:[
      l('Görüntü yakalama katmanı kameradan bir BGR kare alıyor. YOLOv8 nesne tahminleri üretiyor. Uygulama tahmin kutularını ve seçilen dildeki etiketleri kareye çiziyor. İşlenen kare canlı pencerede gösterilebiliyor ve istenirse dosyaya yazılıyor.','The capture layer reads a BGR frame from the camera. YOLOv8 predicts objects, and the application draws bounding boxes and labels in the selected language. The processed frame is displayed live and can be saved.')
    ],diagram:{
      label:l('Kamera karesi OpenCV ile yakalanır, YOLOv8 ile işlenir, etiketlenir ve görüntülenir veya kaydedilir.','OpenCV captures a camera frame. YOLOv8 inference is followed by annotation, display, and optional recording.'),
      caption:l('Yakalama ve çizim OpenCV tarafında, model çıkarımı PyTorch tarafında yürür.','OpenCV handles capture and overlay drawing. PyTorch runs inference.'),
      graph:{height:120,boxes:[[2,10,92,l('Kamera','Camera')],[116,10,94,l('Kare yakalama','Frame capture')],[232,10,96,'YOLOv8',true],
        [232,76,96,l('Etiketleme','Annotation')],[108,76,102,[l('Görüntüleme','Display'),l('ve kayıt','and recording')]]],
        edges:['M94 28H114m-5-4 5 4-5 4','M210 28H230m-5-4 5 4-5 4','M280 46V74m-4-5 4 5 4-5','M232 94H212m5-4-5 4 5 4']}
    }},
    {id:'detail-section-1',title:l('Kamera yakalama altyapısı','Camera capture infrastructure'),paragraphs:[
      l('USB kamera OpenCV’nin CAP_GSTREAMER seçeneği veya doğrudan CAP_V4L2 arka ucu ile açılıyor. GStreamer hattı kaynak, çözme, renk dönüşümü ve uygulamaya kare teslimini birleştiriyor. Menüdeki “FFmpeg-like” doğrudan cihaz seçeneği, biçim ve çözünürlük isteklerini V4L2 özellikleriyle iletiyor.','A USB camera opens through OpenCV’s CAP_GSTREAMER option or its direct CAP_V4L2 backend. The GStreamer pipeline combines the source, decoding, color conversion, and frame delivery. The menu option labeled “FFmpeg-like” requests format and resolution through V4L2 properties.')
    ]},
    {id:'kamera-profilleri',title:l('USB kamera profilleri','USB camera presets'),paragraphs:[
      l('MJPG, kareleri JPEG tabanlı sıkıştırıyor. YUYV, sıkıştırılmamış YUV 4:2:2 piksel verisi taşıyor. Tablodaki değerler kameraya gönderilen istekler. Kamera ve sürücü ilgili modu müzakere ediyor.','MJPG uses JPEG-based frame compression. YUYV carries uncompressed YUV 4:2:2 pixel data. The values below are requested presets. The camera and driver negotiate the actual mode.')
    ],table:{
      columns:[l('Çözünürlük','Resolution'),'MJPG','YUYV'],numeric:true,
      rows:[['640 × 480','30 FPS','30 FPS'],['800 × 600','30 FPS','30 FPS'],['1024 × 768','30 FPS','10 FPS']]
    }},
    {id:'cikarim',title:l('Model seçimi ve CPU/CUDA çıkarımı','Model selection and CPU/CUDA inference'),paragraphs:[
      l('Başlangıç menüsünden YOLOv8n, YOLOv8s ya da karşılaştırma modu seçiliyor. Karşılaştırma iki modeli aynı karede sırayla çalıştırıp sonuçları ayrı pencerelerde gösteriyor. Aynı girdi görsel karşılaştırmayı kolaylaştırıyor, ardışık çağrılar ise toplam işlem süresine birlikte yansıyor.','The startup menu offers YOLOv8n, YOLOv8s, and comparison mode. Comparison runs the two models sequentially on a single frame, then displays the outputs in separate windows. A shared input makes visual comparison easier, while both calls contribute to processing time.'),
      l('Uygulama modeli PyTorch’un algıladığı CPU veya CUDA aygıtına gönderiyor. CUDA varsa e tuşu aygıtı değiştirebiliyor. Kamera ve çizim adımları OpenCV ile çalışıyor. Model çıkarımı PyTorch üzerinden yürütülüyor. Tahminler 0,35 güven eşiğiyle filtreleniyor.','The application sends inference to the CPU or CUDA device detected by PyTorch. When CUDA is available, the e key switches devices. OpenCV handles camera input and drawing, while PyTorch runs model inference. Predictions are filtered at a confidence threshold of 0.35.')
    ]},
    {id:'detail-section-2',title:l('Etiketleme ve yerelleştirme','Annotation and localization'),paragraphs:[
      l('Gözlenen nesne adları yerel kayıt kimliklerine bağlanıyor. Türkçe karşılıklar ayrı bir JSON dosyasında elle yönetiliyor ve eksik çeviriler beklemede olarak işaretleniyor. Kutu OpenCV ile çiziliyor. Türkçe karakterler için metin çizimi önce OpenCV FreeType, ardından uygun Unicode fontuyla Pillow kullanmayı deniyor.','Detected names map to local registry IDs. Turkish translations are maintained manually in a JSON file, with missing translations marked as pending. OpenCV draws the boxes. Text rendering first tries OpenCV FreeType, then Pillow with a Unicode-capable font for Turkish characters.')
    ]},
    {id:'detail-section-3',title:l('Görüntüleme, kayıt ve performans takibi','Display, recording, and performance tracking'),paragraphs:[
      l('Ekrandaki FPS, en fazla 30 anlık örneğin ortalaması. Sayaç kamera okumasından nesne işaretlerinin çizimine kadar olan süreyi kapsıyor. Pencereye sunma, video dosyasına yazma ve klavye işleme bu kapsamın dışında. Karşılaştırma modunda iki modelin tahmin süresi birlikte hesaba katılıyor.','The displayed FPS averages up to 30 instantaneous samples. Timing starts at camera read and ends after the detection overlay is drawn. Window presentation, video writing, and keyboard handling are outside that timing window. Comparison mode includes both model predictions.'),
      l('İşaretlenmiş kareler JPEG, kayıtlar MJPG kodlamalı AVI olarak yazılıyor. Karşılaştırma modunda iki modelin kareleri kayıt ve anlık görüntü için yan yana birleştiriliyor.','Annotated snapshots are saved as JPEG and recordings as MJPG-encoded AVI. Comparison mode joins the two model views side by side for recordings and snapshots.')
    ]},
    {id:'android-kamera',title:l('Android kamera akışı','Android camera stream'),paragraphs:[
      l('Deneysel Android seçeneği daha önce açılmış bir V4L2 akışını GStreamer üzerinden okuyor. scrcpy ve v4l2loopback bu akışı haricen hazırlıyor. Android oturumunu başlatan yardımcı modül ana kamera döngüsüne bağlı değil.','The experimental Android option reads an existing V4L2 stream through GStreamer. scrcpy and v4l2loopback prepare that stream separately. The Android session helper is not wired into the main camera loop.'),
    ]},
    {id:'usb-diagnostic',title:'USB Camera Diagnostic',paragraphs:[
      l('Bağımsız tanılama aracı v4l2-ctl ile cihazın bildirdiği görüntü biçimlerini, çözünürlükleri ve kare hızı seçeneklerini sorguluyor. USB bağlantı bilgilerini Linux sisteminden alıyor. Sonuçlar terminalde gösteriliyor, Markdown ve CSV biçiminde dışa aktarılabiliyor.','The standalone diagnostics utility uses v4l2-ctl to enumerate advertised formats, resolutions, and frame rates. It reads USB connection information from Linux and produces terminal, Markdown, and CSV output.'),
      l('Ham bant genişliği tahmini çözünürlük, kare hızı ve piksel başına nominal bit sayısına dayanıyor. Sıkıştırılmış MJPG için gerçek veri hızını görüntü içeriği ve sıkıştırma ayarları etkiliyor.','The raw bandwidth estimate uses resolution, frame rate, and nominal bits per pixel. For compressed MJPG, actual bitrate depends on image content and compression settings.')
    ]}
  ]
};
