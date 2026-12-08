import { l } from '../site.mjs';

export default {
  file: 'detay-devops.html',
  anchor: 'kubernetes',
  name: l('Kubernetes HA Cluster','Kubernetes HA Cluster'),
  kind: l('Staj · Altyapı vaka analizi','Internship · Infrastructure case study'),
  summary: l(
    'AlmaLinux üzerinde üç kontrol düzlemi, iki işçi düğümü ve ayrı bir HAProxy yük dengeleyici ile kurulan fiziksel küme.',
    'A bare-metal AlmaLinux cluster with three control-plane nodes, two workers, and a dedicated HAProxy load balancer.'
  ),
  intro: l(
    'ALTAY Yazılım’daki uzun dönem stajımda, mentor eşliğinde fiziksel makineleri hazırlayarak çok düğümlü bir Kubernetes kümesinin uçtan uca kurulumunda görev aldım.',
    'During my long-term internship at ALTAY Yazılım, I worked with a mentor to prepare physical machines and set up a multi-node Kubernetes cluster end to end.'
  ),
  tech: ['AlmaLinux','kubeadm','containerd','HAProxy','Flannel'],
  cardTech: ['AlmaLinux','Kubernetes','HAProxy'],
  preview: {
    type: 'cluster',
    label: l('Bir HAProxy cihazı API trafiğini üç kontrol düzlemi düğümüne dağıtır. İki işçi düğümü uygulama iş yüklerini çalıştırır.','One HAProxy appliance distributes API traffic to three control-plane nodes. Two worker nodes run application workloads.'),
    nodes: ['HAProxy ×1',l('Kontrol düzlemi ×3','Control plane ×3'),l('İşçi düğümü ×2','Worker nodes ×2')],
    caption: l('Beş Kubernetes düğümü ve bir ayrı yük dengeleyici. Toplam altı fiziksel cihaz.','Five Kubernetes nodes plus one dedicated load balancer, for six physical machines.')
  },
  sections: [
    {id:'detail-section-1',title:l('Amaç ve fiziksel topoloji','Goal and physical topology'),paragraphs:[
      l('Çalışma, Kubernetes kontrol düzlemini birden fazla fiziksel düğüme dağıtan bir altyapı kurulumuydu. Üç kontrol düzlemi düğümü küme yönetimini, iki işçi düğümü ise uygulama iş yüklerini üstlendi. Kubernetes API trafiği ayrı bir cihazdaki HAProxy üzerinden kontrol düzlemine dağıtıldı.','The setup distributed the Kubernetes control plane across several physical nodes. Three control-plane nodes managed the cluster, and two worker nodes ran application workloads. A dedicated HAProxy appliance distributed Kubernetes API traffic to the control plane.')
    ],diagram:true},
    {id:'detail-section-2',title:l('Linux ve ağ hazırlığı','Linux and network preparation'),paragraphs:[
      l('Mentor eşliğinde AlmaLinux kurulumuna, statik ağ ayarlarına ve SSH erişiminin hazırlanmasına katıldım. Düğümlerin birbirine erişebilmesi için ana makine eşlemeleri düzenlendi. Çalışma zamanı verileri için /var/lib, günlükler için /var/log ayrı bölümlere alındı.','Working with a mentor, I helped install AlmaLinux, set static network configuration, and prepare SSH access. Host mappings gave the nodes consistent names for reaching one another. Runtime data under /var/lib and logs under /var/log were assigned separate partitions.')
    ]},
    {id:'detail-section-3',title:l('API uç noktası ve küme kurulumu','API endpoint and cluster setup'),paragraphs:[
      l('Containerd hazırlandıktan sonra ilk kontrol düzlemi kubeadm ile başlatıldı. Ortak Kubernetes API adresi HAProxy üzerinden tanımlandı. Yük dengeleyici TCP 6443 isteklerini kontrol düzlemi düğümlerine iletiyordu. Diğer kontrol düzlemleri ve işçiler bu uç nokta üzerinden kümeye katıldı. Flannel, düğümler arasındaki pod ağını sağladı.','Once containerd was configured, kubeadm bootstrapped the first control-plane node. HAProxy provided the shared Kubernetes API endpoint and forwarded TCP traffic on port 6443 to the control-plane nodes. The remaining control-plane and worker nodes joined through that endpoint. Flannel provided the cross-node pod network.')
    ]},
    {id:'sinirlar',title:l('Kurulum sonucu ve erişilebilirlik sınırı','Setup outcome and availability boundary'),paragraphs:[
      l('Kurulumda küme düğümleri ortak API adresine bağlandı ve küme kubectl ile yönetildi. Üç kontrol düzlemi düğümü API trafiğinin birden fazla hedefe yönlendirilmesini sağlar. Tek HAProxy cihazı ise ortak API adresi için tek hata noktası olarak kalır. Arıza devri süreleri ve uçtan uca erişilebilirlik için belgelenmiş ölçüm bulunmuyor.','The nodes joined through the shared API endpoint, and the cluster was managed with kubectl. Three control-plane nodes give API traffic multiple destinations. The single HAProxy appliance remains a single point of failure for the shared endpoint. Failover timing and end-to-end availability figures were not recorded in the available documentation.')
    ]}
  ]
};
