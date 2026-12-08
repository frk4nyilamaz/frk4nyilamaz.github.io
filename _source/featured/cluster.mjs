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
  tech: ['AlmaLinux','Kubernetes v1.33','kubeadm','containerd','etcd','HAProxy','Flannel'],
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
      l('Altı fiziksel cihazın üçü Control Plane, ikisi Worker ve biri HAProxy için ayrıldı. Control Plane düğümleri kümenin yönetim bileşenlerini, Worker düğümleri uygulama iş yüklerini çalıştırdı. HAProxy istemcilere tek bir Kubernetes API adresi sundu. Kubernetes v1.33 kümesinde stacked etcd kullanıldı. Her Control Plane düğümünde bir etcd üyesi çalıştı.','Of the six physical machines, three hosted the control plane, two ran worker workloads, and one ran HAProxy. The control plane nodes hosted the cluster management components. HAProxy provided one shared Kubernetes API endpoint. The Kubernetes v1.33 cluster used stacked etcd, with one etcd member on each control plane node.')
    ],diagram:{
      label:l('kubectl, ortak API adresine erişir. HAProxy tek fiziksel cihazdır ve TCP 6443 trafiğini üç Control Plane düğümüne dağıtır. İki Worker düğümü kümenin Flannel pod ağına katılır.','kubectl accesses the shared API endpoint. One HAProxy appliance distributes TCP 6443 traffic to three control plane nodes. Two workers join the cluster’s Flannel pod network.'),
      caption:l('Kesintisiz çizgi API istek yolunu, kesikli çizgi Flannel pod ağını gösterir. kubectl ayrı yönetim cihazında çalışır.','The solid line shows the API request path. The dashed line represents the Flannel pod network. kubectl runs on a separate management machine.'),
      graph:{height:112,boxes:[[2,12,77,'kubectl'],[98,12,99,'HAProxy ×1',true],[216,12,112,'Control Plane ×3'],[216,74,112,'Worker ×2']],
        edges:['M79 30H96m-5-4 5 4-5 4','M197 30H214m-5-4 5 4-5 4',['M272 48V74',true]],notes:[[147,64,'TCP 6443'],[204,62,'Flannel']]}
    }},
    {id:'detail-section-2',title:l('Linux ve sistem hazırlığı','Linux and system preparation'),paragraphs:[
      l('Cihazlara AlmaLinux kurdum. Disk bölümlemesinde çalışma zamanı verileri için /var/lib, günlükler için /var/log ayrı bölümlere alındı. Statik ağ ayarları, düğüm adlarının çözümlenmesi için ana makine eşlemeleri ve SSH erişimi hazırlandı.','I installed AlmaLinux on the machines. Disk partitioning set aside separate volumes for runtime data under /var/lib and logs under /var/log. I configured static networking, host mappings for node names, and SSH access.'),
      l('Kurulumdan önce overlay ve br_netfilter çekirdek modülleri etkinleştirildi. SELinux Permissive moduna alındı. Kubernetes servis portları için güvenlik duvarı kuralları düğüm rollerine göre düzenlendi. containerd çalışma zamanında SystemdCgroup=true ayarlandı.','Before setup, the overlay and br_netfilter kernel modules were enabled, SELinux was set to Permissive, and firewall rules for Kubernetes service ports were configured according to node role. The containerd runtime used SystemdCgroup=true.')
    ],table:{
      columns:[l('Sysctl parametresi','Sysctl parameter'),l('Değer','Value')], keyValue:true,
      rows:[['net.bridge.bridge-nf-call-iptables','1'],['net.bridge.bridge-nf-call-ip6tables','1'],['net.ipv4.ip_forward','1']]
    }},
    {id:'detail-section-3',title:l('Kubernetes kurulum süreci','Kubernetes setup'),paragraphs:[
      l('İlk Control Plane düğümünü kubeadm ile başlattım. HAProxy, mode tcp ile ortak uç noktadaki TCP 6443 isteklerini TLS’i sonlandırmadan Katman 4’te Control Plane düğümlerine yönlendirdi. Diğer Control Plane ve Worker düğümleri bu uç nokta üzerinden kümeye katıldı. Flannel CNI düğümler arası pod ağını sağladı.','I bootstrapped the first control plane node with kubeadm. HAProxy used mode tcp for Layer 4 forwarding from the shared TCP 6443 endpoint to the control plane nodes without terminating TLS. The remaining control plane nodes and workers joined through that endpoint. Flannel CNI provided cross-node pod networking.')
    ]},
    {id:'sinirlar',title:l('Kurulum sonucu','Setup outcome'),paragraphs:[
      l('Beş Kubernetes düğümü ortak API uç noktası üzerinden çalıştı. Küme ayrı bir yönetim cihazından kubectl ile yönetildi ve doğrulandı. Üç üyeli etcd kümesi çoğunluk için iki üyeye ihtiyaç duyar. Bir üye kaybedildiğinde kalan iki üye çoğunluğu koruyabilir. Tek HAProxy cihazı, ortak API erişimi için tek hata noktası olarak kaldı.','Five Kubernetes nodes operated through the shared API endpoint. I used kubectl from a separate management machine to administer and verify the cluster. Three-member etcd requires two members for quorum, allowing the cluster to tolerate the loss of one etcd member. The single HAProxy appliance remained a single point of failure for shared API access.')
    ]}
  ]
};
