import { l } from '../site.mjs';

export default {
  file: 'detay-devops.html',
  anchor: 'kubernetes',
  name: l('Kubernetes HA Cluster','Kubernetes HA Cluster'),
  kind: l('Staj · Altyapı projesi','Internship · Infrastructure project'),
  summary: l(
    'AlmaLinux üzerinde 3 Master Node, 2 Worker Node ve ayrı bir HAProxy yük dengeleyiciyle kurulan fiziksel küme.',
    'A bare-metal AlmaLinux cluster with three Master Nodes, two Worker Nodes, and a dedicated HAProxy load balancer.'
  ),
  intro: l(
    'ALTAY Yazılım’daki uzun dönem stajımda, mentor eşliğinde fiziksel makineleri hazırlayarak çok düğümlü bir Kubernetes kümesinin uçtan uca kurulumunda görev aldım.',
    'During my long-term internship at ALTAY Yazılım, I worked with a mentor to prepare physical machines and set up a multi-node Kubernetes cluster end to end.'
  ),
  tech: ['AlmaLinux','kubeadm','containerd','HAProxy','Flannel'],
  cardTech: ['AlmaLinux','Kubernetes','HAProxy'],
  preview: {
    type: 'cluster',
    label: l('HAProxy, Kubernetes API trafiğini 3 Master Node arasında dağıtır. Uygulama iş yükleri 2 Worker Node üzerinde çalışır.','HAProxy distributes Kubernetes API traffic across three Master Nodes. Two Worker Nodes run application workloads.'),
    nodes: ['HAProxy ×1','Master Node ×3','Worker Node ×2'],
    caption: l('Beş Kubernetes düğümü ve bir ayrı yük dengeleyici. Toplam altı fiziksel cihaz.','Five Kubernetes nodes plus one dedicated load balancer, for six physical machines.')
  },
  sections: [
    {id:'detail-section-1',title:l('Amaç ve fiziksel topoloji','Goal and physical topology'),paragraphs:[
      l('Küme yönetimi üç Master Node arasında dağıtıldı. İki Worker Node uygulama iş yüklerini çalıştırdı. Ayrı bir fiziksel cihazdaki HAProxy, Kubernetes API trafiğini Master Node’lara yönlendirdi.','Three Master Nodes managed the cluster, and two Worker Nodes ran application workloads. HAProxy ran on a separate physical machine and distributed Kubernetes API traffic across the Master Nodes.')
    ],diagram:true},
    {id:'detail-section-2',title:l('Linux ve ağ hazırlığı','Linux and network preparation'),paragraphs:[
      l('Mentor eşliğinde AlmaLinux kurulumuna, statik ağ ayarlarına ve SSH erişiminin hazırlanmasına katıldım. Düğümlerin birbirine erişebilmesi için ana makine eşlemeleri düzenlendi. Çalışma zamanı verileri için /var/lib, günlükler için /var/log ayrı bölümlere alındı.','Working with a mentor, I helped install AlmaLinux, set static network configuration, and prepare SSH access. Host mappings gave the nodes consistent names for reaching one another. Runtime data under /var/lib and logs under /var/log were assigned separate partitions.')
    ]},
    {id:'detail-section-3',title:l('API uç noktası ve küme kurulumu','API endpoint and cluster setup'),paragraphs:[
      l('Containerd hazırlandıktan sonra ilk Master Node kubeadm ile başlatıldı. Ortak Kubernetes API adresi HAProxy üzerinden tanımlandı. Yük dengeleyici TCP 6443 isteklerini Master Node’lara iletiyordu. Diğer Master Node’lar ve Worker Node’lar bu uç nokta üzerinden kümeye katıldı. Flannel, düğümler arasındaki pod ağını sağladı.','Once containerd was configured, kubeadm bootstrapped the first Master Node. HAProxy provided the shared Kubernetes API endpoint and forwarded TCP traffic on port 6443 to the Master Nodes. The remaining Master Nodes and Worker Nodes joined through that endpoint. Flannel provided the cross-node pod network.')
    ]},
    {id:'sinirlar',title:l('Kurulum sonucu ve erişilebilirlik sınırı','Setup outcome and availability boundary'),paragraphs:[
      l('Kurulumda küme düğümleri ortak API adresine bağlandı ve küme kubectl ile yönetildi. HAProxy, API trafiğini üç Master Node arasında dağıtır. Tek HAProxy cihazı ise ortak API adresi için tek hata noktası olarak kalır. Arıza devri süreleri ve uçtan uca erişilebilirlik için belgelenmiş ölçüm bulunmuyor.','The nodes joined through the shared API endpoint, and the cluster was managed with kubectl. HAProxy has three Master Nodes available as API targets. The single HAProxy appliance remains a single point of failure for the shared endpoint. Failover timing and end-to-end availability figures were not recorded in the available documentation.')
    ]}
  ]
};
