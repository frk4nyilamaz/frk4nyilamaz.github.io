import { l } from '../site.mjs';

export default {
  file:'detay-ai-rag.html', anchor:'ai-rag', repo:'local-llm-rag',
  name:l('GradProject — Local LLM & RAG','GradProject — Local LLM & RAG'),
  kind:l('Bitirme projesi · Yapay zekâ','Capstone project · Applied AI'),
  summary:l('Türkçe film sorularını İngilizce kaynaklarla eşleştiren, üç yerel yanıt üretim akışı sunan RAG uygulaması.','A film-focused RAG application that retrieves English sources for Turkish questions and offers three local generation workflows.'),
  intro:l('Film kaynaklarından ilgili pasajları bulan, bunları yanıt üretiminde kullanan ve ziyaretçiye hangi pasajların getirildiğini gösteren lisans bitirme projesi. FastAPI, bilgi erişimini ve yerel Ollama model çağrılarını aynı arayüzde birleştiriyor.','An undergraduate capstone that retrieves passages from film sources, uses them to generate answers, and shows what was retrieved. FastAPI connects multilingual retrieval and local Ollama inference to a browser interface.'),
  tech:['Python','FastAPI','Ollama','Multilingual E5','NumPy','Sentence Transformers'],
  cardTech:['FastAPI','Ollama','NumPy'],
  preview:{
    nodes:[l('Türkçe soru','Turkish query'),'E5 + NumPy','Ollama'],
    label:l('Türkçe soru, E5 ve NumPy ile İngilizce pasajlara eşleştirilir. Kaynaklı yanıtta pasajlar Ollama istemine eklenir.','E5 and NumPy match a Turkish query to English passages. On the RAG route, those passages are supplied to Ollama.'),
    caption:l('Kaynaklı yanıt yolu. Yönlendirici, bulunan pasajların üretim istemine eklenip eklenmeyeceğini belirler.','The source-grounded path. The router determines whether retrieved passages are included in the generation prompt.')
  },
  sections:[
    {id:'detail-section-1',title:l('Sistem mimarisi','System architecture'),paragraphs:[
      l('Tarayıcı, film seçimini ve soruyu FastAPI’ye gönderiyor. API süreci E5 gömmelerini ve NumPy aramasını çalıştırıyor. Dil modeli çağrıları HTTP üzerinden ayrı bir yerel Ollama sürecine gidiyor. Aynı arayüz kaynak pasajlarını, parça kimliklerini ve benzerlik skorlarını gösteriyor.','The browser sends a film selection and a question to FastAPI. The API process runs E5 embeddings and NumPy retrieval. Language-model calls go over HTTP to a separate local Ollama process. The interface shows retrieved passages, chunk IDs, and similarity scores.'),
      l('Hazır koleksiyon Interstellar üzerine. Dosya ve indeks dizinleri film kimliğine göre ayrılıyor. Başka bir film eklemek için kaynak verisi ve indeks hazırlanıyor, film seçicisi ve yönlendirme istemleri gözden geçiriliyor.','The bundled collection covers Interstellar. Source and index directories are scoped by film ID. Adding another film requires preparing and indexing its sources and reviewing the film selector and routing prompts.')
    ],diagram:true},
    {id:'kaynak-indeksi',title:l('Veri hazırlama ve NumPy araması','Data preparation and NumPy retrieval'),paragraphs:[
      l('Veri hazırlama araçları film bilgileri, olay örgüsü, karakter açıklamaları ve transkriptler üretiyor. İndeksleyici düz metni paragraf, cümle ve senaryo sahnesi sınırlarında bölüyor. Hedef 300 token, bitişik parçalar için örtüşme 75 token.','The preparation tools produce film metadata, plot material, character descriptions, and transcripts. The indexer splits plain text at paragraph, sentence, or screenplay scene boundaries. Chunks target 300 tokens with 75 tokens of overlap.'),
      l('Çok dilli E5 Türkçe sorguyu ve İngilizce pasajları aynı uzaya kodluyor. NumPy normalize edilmiş vektörlerin iç çarpımını kosinüs benzerliği olarak sıralıyor. Vektörler .npy matrisinde, pasajlar ve üstveri hizalı JSONL dosyalarında tutuluyor. Tam matris araması ayrı bir veritabanı hizmeti gereksinimini ortadan kaldırıyor. İndeks büyüdükçe sorgu başına taranan vektör sayısı da artıyor.','Multilingual E5 embeds Turkish queries and English passages in the same space. NumPy ranks normalized vectors by dot product, equivalent to cosine similarity. An .npy matrix stores embeddings, while aligned JSONL files store passage text and metadata. A full matrix scan avoids a separate database service. As the index grows, each search scans more vectors.')
    ]},
    {id:'sorgu-yonlendirme',title:l('Ön arama ve sorgu yönlendirme','Pre-retrieval and query routing'),paragraphs:[
      l('Basit selamlaşmalar kuralla yakalanıyor ve model tabanlı yönlendirici atlanıyor. Diğer sorgular için ilk üç arama sonucunun skorları ve türleri özetleniyor. Bu özet yalnızca en yüksek benzerlik skoru 0,7’nin altındaysa yönlendiricinin istemine giriyor. Eşik, özeti ekleme koşulu.','A heuristic handles simple greetings and bypasses the model router. For other queries, the system summarizes the first three search results and their types. That summary is added to the router prompt only when the highest similarity score is below 0.7. The threshold governs prompt construction.')
    ],table:{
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
    ],table:{
      columns:[l('Mod','Mode'),l('İşlem','Workflow')],
      rows:[
        ['Direct Turkish',l('Tek üretici çağrısı, tek Türkçe yanıt. Varsayılan mod.','One generator call and one Turkish answer. This is the default.')],
        ['Generate–Translate',l('Kaynaklı yolda İngilizce yanıt üretilir. Hedef dile göre isteğe bağlı Türkçe çeviri eklenir.','The source-grounded path generates an English answer. An optional Turkish translation depends on the selected target language.')],
        ['Dual Sequential',l('Aynı Türkçe istem iki ardışık üretici çağrısına gider. Bağımsız sonuçlar yan yana görünür.','Two sequential generator calls receive the same Turkish prompt. The independent results appear side by side.')]
      ]
    }},
    {id:'detail-section-3',title:l('Geri bildirim ve istek izleme','Feedback and request tracing'),paragraphs:[
      l('Yönlendirme ve yanıt değerlendirmeleri istek ve konuşma kimliğiyle JSON kayıtlarına bağlanıyor. Sonraki RAG isteklerinde aynı konuşmadaki puanlar ve benzer sorulara ait yorumlar isteme rehberlik edebiliyor. Uyarlama istem düzeyinde gerçekleşiyor, model ağırlıkları sabit kalıyor.','Router and answer evaluations are linked to conversation and request IDs in JSON. On later RAG requests, ratings from the same conversation and comments on similar questions can guide the prompt. Adaptation happens at prompt level, with model weights unchanged.'),
      l('İstek izleri yönlendirmeyi, getirilen kaynakları, model çıktısını ve üretim sonuna kadar geçen süreyi kaydedebiliyor. Analizör geçmiş istekleri model ve akışa göre grupluyor. Örnek sayısı, ortalama ve süre aralığı bu kayıtların özeti. Belge kontrollü karşılaştırma ölçümü sunmuyor.','Request traces can record routing, retrieved material, model output, and elapsed time through the end of generation. The analyzer groups historical requests by model and workflow, reporting sample count, mean, and range. The documentation provides no controlled benchmark results.')
    ],diagram:{
      nodes:[l('Değerlendirme','Feedback'),l('Benzer sorgu','Similar query'),l('İstem uyarlama','Prompt adaptation')],
      label:l('Kaydedilen değerlendirmeler, sonraki benzer sorularda üretim istemini uyarlamak için kullanılabilir.','Stored evaluations can inform the generation prompt for later similar questions.'),
      caption:l('Geri bildirim döngüsü benzer sorulara verilen puanları ve yorumları yeniden kullanır.','The feedback loop reuses ratings and comments on similar questions.')
    }},
    {id:'calistirma',title:l('Yerel demo kapsamı','Local demo scope'),paragraphs:[
      l('Demo Python ortamı, çalışan Ollama servisi, ilgili modeller ve hazır vektör indeksi ile yerelde açılıyor. E5 modeli, hazır indeks kullanıldığında da sorgu üretmek için gerekli. GitHub bağlantısındaki README kurulum ve API uç noktalarını belgeliyor.','The local demo requires a Python environment, a running Ollama service, the relevant models, and an existing vector index. E5 is still required to embed incoming queries. The repository README documents setup and API endpoints.')
    ]}
  ]
};
