import { l } from '../site.mjs';

export default {
  file:'detay-ai-rag.html', anchor:'ai-rag', repo:'local-llm-rag',
  name:l('GradProject — Local LLM & RAG','GradProject — Local LLM & RAG'),
  kind:l('Bitirme projesi · Yapay zekâ','Capstone project · Applied AI'),
  summary:l('Çok dilli kaynak erişimini ve üç yerel yanıt üretim akışını birleştiren film odaklı RAG sistemi.','A film-focused RAG system combining multilingual retrieval with three local response generation workflows.'),
  intro:l('Film kaynaklarından ilgili pasajları bulan, bunları yanıt üretiminde kullanan ve ziyaretçiye hangi pasajların getirildiğini gösteren lisans bitirme projesi. FastAPI, bilgi erişimini ve yerel Ollama model çağrılarını aynı arayüzde birleştiriyor.','An undergraduate capstone that retrieves passages from film sources, uses them to generate answers, and shows what was retrieved. FastAPI connects multilingual retrieval and local Ollama inference to a browser interface.'),
  tech:['Python','FastAPI','Ollama','Multilingual E5','NumPy','Sentence Transformers'],
  cardTech:['FastAPI','Ollama','NumPy'],
  preview:{
    nodes:[l('Türkçe sorgu','Turkish query'),'E5 + NumPy',l('Yerel LLM','Local LLM')],
    label:l('Türkçe soru, E5 ve NumPy ile İngilizce pasajlara eşleştirilir. Kaynaklı yanıtta pasajlar Ollama istemine eklenir.','E5 and NumPy match a Turkish query to English passages. On the RAG route, those passages are supplied to Ollama.'),
    caption:l('Kaynaklı yanıt yolu. Yönlendirici, bulunan pasajların üretim istemine eklenip eklenmeyeceğini belirler.','The source-grounded path. The router determines whether retrieved passages are included in the generation prompt.')
  },
  sections:[
    {id:'detail-section-1',title:l('Sistem mimarisi','System architecture'),paragraphs:[
      l('Tarayıcı, film seçimini ve soruyu FastAPI’ye gönderiyor. API süreci E5 gömmelerini ve NumPy aramasını çalıştırıyor. Dil modeli çağrıları HTTP üzerinden ayrı bir yerel Ollama sürecine gidiyor. Aynı arayüz kaynak pasajlarını, parça kimliklerini ve benzerlik skorlarını gösteriyor.','The browser sends a film selection and a question to FastAPI. The API process runs E5 embeddings and NumPy retrieval. Language-model calls go over HTTP to a separate local Ollama process. The interface shows retrieved passages, chunk IDs, and similarity scores.'),
      l('Hazır koleksiyon Interstellar üzerine. Dosya ve indeks dizinleri film kimliğine göre ayrılıyor. Başka bir film eklemek için kaynak verisi ve indeks hazırlanıyor, film seçicisi ve yönlendirme istemleri gözden geçiriliyor.','The bundled collection covers Interstellar. Source and index directories are scoped by film ID. Adding another film requires preparing and indexing its sources and reviewing the film selector and routing prompts.')
    ],diagram:{
      label:l('Tarayıcı FastAPI’ye bağlanır. FastAPI, Ollama’daki yönlendirici ve üreticileri çağırır; E5 ve NumPy araması dosya tabanlı indeksi kullanır.','The browser connects to FastAPI. FastAPI calls routing and generation models through Ollama. E5 and NumPy retrieval use the file-backed index.'),
      caption:l('FastAPI sorguyu, bilgi erişimini ve yerel model çağrılarını koordine eder. Vektör indeksi diskte saklanır.','FastAPI coordinates queries, retrieval, and local model calls. The vector index is stored on disk.'),
      graph:{height:128,boxes:[[2,13,87,l('Tarayıcı','Browser')],[112,13,103,'FastAPI',true],[237,13,91,['Ollama',l('Router / üretici','Router / LLM')],false,['Ollama','Router / LLM']],
        [112,82,103,'E5 + NumPy'],[237,82,91,'.npy / JSONL']],
        edges:['M89 31H110m-5-4 5 4-5 4','M215 31H235m-5-4 5 4-5 4','M164 49V80m-4-5 4 5 4-5','M215 100H235m-5-4 5 4-5 4'],
        notes:[]}
    }},
    {id:'veri-hazirlama',title:l('Film kaynaklarının hazırlanması','Film data preparation'),paragraphs:[
      l('Yardımcı betikler film metaverilerini, olay örgüsünü, karakter açıklamalarını, bilimsel içerikleri, senaryo ve transkriptleri topluyor ve indekslemeye uygun metne dönüştürüyor. Kaynaklar ve onlardan üretilen indeksler film kimliğiyle ayrı dizinlerde tutuluyor.','Preparation scripts collect film metadata, plot material, character descriptions, scientific references, screenplays, and transcripts, then normalize them for indexing. Each film ID has separate source and index directories.')
    ]},
    {id:'kaynak-indeksi',title:l('RAG ve çok dilli bilgi erişimi','RAG and multilingual retrieval'),paragraphs:[
      l('İndeksleyici metni paragraf, cümle ve senaryo sahnesi sınırlarını gözeterek bölüyor. Hedef parça boyutu 300 token. Bitişik parçalar arasındaki 75 token örtüşme, sınırdaki içeriği sonraki parçaya taşıyor.','The indexer splits text along paragraph, sentence, and screenplay scene boundaries. Chunks target 300 tokens, with 75 tokens of overlap to preserve context across adjacent chunks.'),
      l('Çok dilli E5 Türkçe sorguyu ve İngilizce pasajları aynı uzaya kodluyor. NumPy normalize edilmiş vektörlerin iç çarpımını kosinüs benzerliği olarak kullanıp en yakın k kaynağı seçiyor. RAG istemine ayrılan bağlam bütçesi 12.000 karakter. Vektörler .npy matrisinde, pasajlar ve üstveri hizalı JSONL dosyalarında tutuluyor. Tam matris araması ayrı bir veritabanı hizmeti gereksinimini ortadan kaldırıyor. İndeks büyüdükçe sorgu başına taranan vektör sayısı da artıyor.','Multilingual E5 embeds Turkish queries and English passages in the same space. NumPy uses the dot product of normalized vectors as cosine similarity and selects the closest k results. The RAG prompt has a 12,000-character context budget. An .npy matrix stores embeddings, while aligned JSONL files store passage text and metadata. A full matrix scan avoids a separate database service. As the index grows, each search scans more vectors.')
    ]},
    {id:'sorgu-yonlendirme',title:l('Ön arama ve sorgu yönlendirme','Pre-retrieval and query routing'),paragraphs:[
      l('Basit selamlaşmalar kuralla yakalanıyor ve model tabanlı yönlendirici atlanıyor. Diğer sorgular için ilk üç arama sonucunun skorları ve türleri özetleniyor. Bu özet yalnızca en yüksek benzerlik skoru 0,7’nin altındaysa yönlendiricinin istemine giriyor. Eşik, özeti ekleme koşulu.','A heuristic handles simple greetings and bypasses the model router. For other queries, the system summarizes the first three search results and their types. That summary is added to the router prompt only when the highest similarity score is below 0.7. The threshold governs prompt construction.')
    ],diagram:{
      label:l('Selamlama kısa sohbet yoluna gider. Diğer sorgular ön aramaya ve yönlendiriciye gider. En yüksek skor 0,7 altındaysa ön arama özeti isteme eklenir.','Greetings go to chitchat. Other queries proceed through pre-retrieval and the router. The pre-retrieval summary enters the prompt when the highest score is below 0.7.'),
      caption:l('Eşik, ön arama özetinin isteme eklenmesini belirler. Rota seçimini yönlendirici yapar.','The threshold controls whether the retrieval summary enters the prompt. The router chooses the route.'),
      graph:{height:135,boxes:[[2,12,91,l('Girdi','Input')],[120,12,94,l('Selamlama?','Greeting?')],[236,12,92,'chitchat'],
        [120,84,94,[l('Ön arama','Pre-retrieval'),l('İlk 3 kaynak','Top 3 results')]],[236,84,92,l('Yönlendirici','Router'),true]],
        edges:['M93 30H118m-5-4 5 4-5 4','M214 30H234m-5-4 5 4-5 4','M167 48V82m-4-5 4 5 4-5','M214 102H234m-5-4 5 4-5 4'],
        notes:[[225,18,l('Evet','Yes')],[184,65,l('Hayır','No')],[270,70,l('Özet: skor < 0,7','Summary: score < 0.7')]]}
    },table:{
      columns:[l('Rota','Route'),l('İşlevi','Role')],
      rows:[
        ['rag',l('Varsayılan en çok yedi parçayı 12.000 karakterlik bağlam bütçesi içinde isteme ekler.','Adds up to seven chunks by default, within a 12,000-character context budget.')],
        ['chitchat',l('Kaynak bağlamı olmadan kısa sohbet yanıtı verir.','Produces a short conversational response without source context.')],
        ['out_of_scope',l('Konuşmayı film alanına yönlendirir.','Steers the conversation back to films.')],
        ['clarify',l('Daha açık bir soru ister. Yönlendirici çağrısı başarısız olduğunda da bu rota kullanılır.','Asks for a more specific question. This is also the fallback if the router call fails.')]
      ],
      note:l('RAG dışındaki yollarda tanılama için tam arama yine çalıştırılır. Pasaj izleri, getirilen kaynakları gösterir.','Non-RAG routes still run full retrieval for diagnostics. Passage traces identify the material that was retrieved.')
    }},
    {id:'detail-section-2',title:l('Üç yanıt üretim mimarisi','Three generation architectures'),paragraphs:[
      l('Kullanıcı üretim biçimini seçer. Yönlendirici ise seçilen akışın kaynak bağlamı alıp almayacağına karar verir.','The user chooses how to generate the answer. The router decides whether that workflow receives retrieved context.')
    ],diagram:{
      label:l('Doğrudan Türkçe tek çağrıdır. Üretim ve çeviride İngilizce kaynaklı yanıt isteğe bağlı Türkçeye çevrilir. İkili sıralı akış aynı istemi A ve B modellerine sırayla gönderir.','Direct Turkish uses one call. Generate–Translate optionally translates the English source-grounded answer into Turkish. Dual Sequential sends the same prompt to models A and B in sequence.'),
      caption:l('Üç satır birbirinden bağımsız akışları gösterir. İkili üretimde B, A’nın yanıtı yerine aynı başlangıç istemini alır.','Each row is a separate workflow. In dual generation, B receives the same input prompt as A.'),
      graph:{height:159,boxes:[[2,4,104,'Direct Turkish'],[130,4,195,l('Üretici → Türkçe yanıt','Generator → Turkish answer'),true],
        [2,60,104,['Generate','Translate']],[130,60,86,l('EN üretim','EN generation'),false,l('EN üretim','Generate EN')],[241,60,84,[l('TR çeviri','TR translation'),l('İsteğe bağlı','Optional')],false,[l('TR çeviri','Translate TR'),l('İsteğe bağlı','Optional')]],
        [2,116,104,'Dual Sequential'],[130,116,86,l('Üretici A','Generator A')],[241,116,84,l('Üretici B','Generator B')]],
        edges:['M106 22H128m-5-4 5 4-5 4','M106 78H128m-5-4 5 4-5 4',['M216 78H239m-5-4 5 4-5 4',true],'M106 134H128m-5-4 5 4-5 4','M216 134H239m-5-4 5 4-5 4']}
    },table:{
      columns:[l('Mod','Mode'),l('İşlem','Workflow')],
      rows:[
        ['Direct Turkish',l('Tek üretici çağrısı, tek Türkçe yanıt. Varsayılan mod.','One generator call and one Turkish answer. This is the default.')],
        ['Generate–Translate',l('Kaynaklı yolda İngilizce yanıt üretilir. Hedef dile göre isteğe bağlı Türkçe çeviri eklenir.','The source-grounded path generates an English answer. An optional Turkish translation depends on the selected target language.')],
        ['Dual Sequential',l('Aynı Türkçe istem iki ardışık üretici çağrısına gider. Bağımsız sonuçlar yan yana görünür.','Two sequential generator calls receive the same Turkish prompt. The independent results appear side by side.')]
      ]
    }},
    {id:'detail-section-3',title:l('Kullanıcı geri bildirimi','User feedback'),paragraphs:[
      l('Yönlendirme ve yanıt değerlendirmeleri istek ve konuşma kimliğiyle JSON kayıtlarına bağlanıyor. Sonraki RAG isteklerinde aynı konuşmadaki puanlar ve benzer sorulara ait yorumlar isteme rehberlik edebiliyor. Uyarlama istem düzeyinde gerçekleşiyor, model ağırlıkları sabit kalıyor.','Router and answer evaluations are linked to conversation and request IDs in JSON. On later RAG requests, ratings from the same conversation and comments on similar questions can guide the prompt. Adaptation happens at prompt level, with model weights unchanged.')
    ],diagram:{
      nodes:[l('Değerlendirme','Feedback'),l('Benzer sorgu','Similar query'),l('İstem uyarlama','Adapt prompt')],
      mobileNodes:[l('Geri bildirim','Feedback'),l('Benzer sorgu','Similar query'),l('İstemi uyarla','Adapt prompt')],
      label:l('Kaydedilen değerlendirmeler, sonraki benzer sorularda üretim istemini uyarlamak için kullanılabilir.','Stored evaluations can inform the generation prompt for later similar questions.'),
      caption:l('Geri bildirim döngüsü benzer sorulara verilen puanları ve yorumları yeniden kullanır.','The feedback loop reuses ratings and comments on similar questions.')
    }},
    {id:'sistem-gozlemi',title:l('Veri yönetimi ve sistem gözlemi','Data management and observability'),paragraphs:[
      l('NumPy .npy matrisi vektörleri, hizalı JSONL kayıtları kaynak metnini ve metaveriyi taşıyor. Konuşma geçmişi ve kullanıcı değerlendirmeleri JSON kayıtlarında saklanıyor. İstek günlükleri yönlendirme, kaynaklar, model çıktısı ve üretim sonuna kadarki süreyi içeriyor.','The NumPy .npy matrix stores vectors, and aligned JSONL entries store source passages and metadata. Conversation history and user ratings are kept in JSON records. Request logs capture routing, retrieved sources, model output, and elapsed time through generation.'),
      l('Yerel analizör geçmiş istekleri model ve yanıt üretim akışına göre grupluyor. Örnek sayısı, ortalama ve aralık gerçek kullanım günlüklerinin özetini verir.','The local analyzer groups historical requests by model and generation workflow and reports sample count, mean, and range for the recorded requests.')
    ]},
    {id:'calistirma',title:l('Yerel demo kapsamı','Local demo scope'),paragraphs:[
      l('Demo Python ortamı, çalışan Ollama servisi, ilgili modeller ve hazır vektör indeksi ile yerelde açılıyor. E5 modeli, hazır indeks kullanıldığında da sorgu vektörü üretmek için gerekli. Kurulum adımları ve API uç noktaları proje deposunda yer alıyor.','The local demo requires a Python environment, a running Ollama service, the relevant models, and an existing vector index. E5 is still required to embed incoming queries. Setup steps and API endpoints are available in the project repository.')
    ]}
  ]
};
