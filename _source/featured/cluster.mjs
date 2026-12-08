import { l, site } from '../site.mjs';

export default {
  file: 'detay-devops.html',
  anchor: 'kubernetes',
  name: 'Kubernetes HA Cluster',
  kind: l('Staj · Altyapı vaka analizi','Internship · Infrastructure case study'),
  summary: l(
    'AlmaLinux tabanlı altı fiziksel cihaz üzerinde, üç control plane düğümü, iki worker düğümü ve HAProxy yük dengeleyicisiyle kurulan Kubernetes altyapısı.',
    'Kubernetes infrastructure on six physical AlmaLinux machines: three control plane nodes, two workers, and one HAProxy load balancer.'
  ),
  intro: l(
    'ALTAY Yazılım’daki uzun dönem stajımda fiziksel Kubernetes altyapısının hazırlık, kurulum ve devreye alma adımlarını üstlendim.',
    'During my long-term internship at ALTAY Yazılım, I prepared the physical machines, installed the cluster, and brought the Kubernetes infrastructure into service.'
  ),
  tech: ['AlmaLinux','kubeadm','containerd','HAProxy','Flannel'],
  cardTech: ['AlmaLinux','Kubernetes','HAProxy'],
  preview: {
    type: 'cluster',
    label: l('HAProxy, Kubernetes API trafiğini üç Control Plane düğümüne dağıtır. İş yükleri iki Worker düğümünde çalışır.','HAProxy distributes Kubernetes API traffic across three control plane nodes. Workloads run on two workers.'),
    nodes: ['HAProxy ×1','Control Plane ×3','Worker ×2']
  },
  sections: [
    {id:'detail-section-1',title:l('Çalışmanın amacı ve sorumluluk','Project goal and responsibilities'),paragraphs:[
      site.clusterWork,
      l('Kurulum kapsamı AlmaLinux sistem hazırlığı, düğümler arası ağ ve SSH erişimi, ortak API uç noktasının yapılandırılması ve düğümlerin kümeye alınmasıydı.','The work covered AlmaLinux preparation, network and SSH access between nodes, shared API endpoint configuration, and joining the nodes to the cluster.')
    ]},
    {id:'fiziksel-topoloji',title:l('Fiziksel altyapı ve topoloji','Physical infrastructure and topology'),paragraphs:[
      l('Altı fiziksel cihazın üçü Control Plane, ikisi Worker ve biri HAProxy için ayrıldı. Control Plane düğümleri kümenin yönetim bileşenlerini, Worker düğümleri uygulama iş yüklerini çalıştırdı. HAProxy istemcilere tek bir Kubernetes API adresi sundu.','Of the six physical machines, three hosted the control plane, two ran worker workloads, and one ran HAProxy. The control plane nodes hosted the cluster management components. HAProxy provided clients with a shared Kubernetes API endpoint.')
    ],diagram:{
      label:l('kubectl, ortak API adresine erişir. HAProxy tek fiziksel cihazdır ve TCP 6443 trafiğini üç Control Plane düğümüne dağıtır. İki Worker düğümü kümenin Flannel pod ağına katılır.','kubectl accesses the shared API endpoint. One HAProxy appliance distributes TCP 6443 traffic to three control plane nodes. Two workers join the cluster’s Flannel pod network.'),
      caption:l('Kesintisiz çizgi API istek yolunu, kesikli çizgi Flannel pod ağını gösterir. kubectl burada yönetim istemcisini temsil eder.','The solid line shows the API request path. The dashed line represents the Flannel pod network. kubectl denotes the management client.'),
      graph:{height:112,boxes:[[2,12,77,'kubectl'],[98,12,99,'HAProxy ×1',true],[216,12,112,'Control Plane ×3'],[216,74,112,'Worker ×2']],
        edges:['M79 30H96m-5-4 5 4-5 4','M197 30H214m-5-4 5 4-5 4',['M272 48V74',true]],notes:[[147,64,'TCP 6443'],[204,62,'Flannel']]}
    }},
    {id:'detail-section-2',title:l('Linux ve sistem hazırlığı','Linux and system preparation'),paragraphs:[
      l('Cihazlara AlmaLinux kurdum. Disk bölümlemesinde çalışma zamanı verileri için /var/lib, günlükler için /var/log ayrı bölümlere alındı. Statik ağ ayarları, düğüm adlarının çözümlenmesi için ana makine eşlemeleri ve SSH erişimi hazırlandı.','I installed AlmaLinux on the machines. Disk partitioning set aside separate volumes for runtime data under /var/lib and logs under /var/log. I configured static networking, host mappings for node names, and SSH access.'),
      l('Küme kurulumu öncesinde işletim sistemi ön koşulları ve containerd servisi hazırlandı.','Before bootstrapping the cluster, the operating system prerequisites and the containerd service were prepared.')
    ]},
    {id:'detail-section-3',title:l('Kubernetes kurulum süreci','Kubernetes setup'),paragraphs:[
      l('İlk Control Plane düğümünü kubeadm ile başlattım. HAProxy, ortak uç noktadaki TCP 6443 isteklerini Control Plane düğümlerine dağıtacak şekilde yapılandırıldı. Diğer Control Plane ve Worker düğümleri bu uç nokta üzerinden kümeye katıldı. Flannel CNI düğümler arası pod ağını sağladı.','I bootstrapped the first control plane node with kubeadm. HAProxy was configured to distribute TCP 6443 requests from the shared endpoint to the control plane nodes. The remaining control plane nodes and workers joined through that endpoint. Flannel CNI provided cross-node pod networking.')
    ]},
    {id:'sinirlar',title:l('Kurulum sonucu','Setup outcome'),paragraphs:[
      l('Beş Kubernetes düğümü ortak API uç noktası üzerinden çalıştı. Küme kubectl ile yönetildi ve HAProxy, API trafiğini üç Control Plane düğümüne dağıttı. Tek HAProxy cihazı, ortak API erişimi için tek hata noktası olarak kaldı.','Five Kubernetes nodes operated through the shared API endpoint. The cluster was managed with kubectl, and HAProxy distributed API traffic across three control plane nodes. The single HAProxy appliance remained a single point of failure for shared API access.')
    ]}
  ]
};
