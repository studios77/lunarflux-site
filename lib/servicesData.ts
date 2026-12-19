export type ColoPlan = {
  name: string
  size: string
  network: string
  price: string
  note?: string
  popular?: boolean
}

export type ServiceData = {
  slug: string
  icon: string
  cat: string
  name: string
  seoH1?: string
  seoH2?: string
  summary: string
  desc: string
  tags: string[]
  highlights: { title: string; desc: string }[]
  specs: string[]
  useCases: string[]
  cta: string
  /**
   * 이 서비스 내용을 마지막으로 고친 날 (`YYYY-MM-DD`).
   * `sitemap.xml` 의 `lastmod` 로 나갑니다. 비우면 `CONTENT_LAST_MODIFIED`.
   * 서비스 하나만 고쳤을 때 여기에 적으면 그 URL 만 갱신된 것으로 보입니다.
   */
  updated?: string
  coloPricing?: ColoPlan[]
  comparison?: {
    label: string
    items: { label: string; ours?: string; others?: string[] }[]
  }
}

export const servicesData: ServiceData[] = [
  {
    // 2026-12-13: GPU 가상서버(신청형 상품). 처음에 'AI 호스팅'으로 만들었다가 같은 날
    // GPU 가상서버로 전면 개편 — 이미 색인 요청했을 수 있어 슬러그 ai-hosting 은 유지합니다.
    // 1단계: 상품 페이지와 신청서까지. 신청은 /api/contact 로 접수되고 담당자 확인 후
    // 구성합니다. 자동 구성·온라인 결제는 다음 단계입니다.
    // 서버 모델명·하드웨어 상세 스펙·인프라 제품명(가상화 플랫폼 등)은 노출하지 않습니다.
    // 요금은 사양이 확정되기 전까지 견적제로 둡니다 — 숫자를 지어내지 마세요.
    slug: 'ai-hosting',
    icon: '🤖',
    cat: 'AIDC / GPU 가상서버',
    name: 'GPU 가상서버',
    seoH1: 'GPU 가상서버 — 신청하면 바로 쓰는 AI용 GPU 서버',
    seoH2: 'GPU가 할당된 가상서버에 AI 실행 환경까지 구성해, 접속 정보만 받으면 바로 시작합니다',
    summary: 'GPU가 할당된 가상서버를 신청형으로. AI 실행 환경 사전 구성, 사양 변경 가능.',
    desc: 'LunarFlux AI 데이터센터의 GPU를 가상서버에 할당해 제공하는 GPU 가상서버 상품입니다. 장비를 사거나 입주시킬 필요 없이 필요한 만큼의 GPU·vCPU·메모리·스토리지로 신청하면, GPU 드라이버와 원하는 AI 실행 환경까지 구성해 접속 정보를 보내드립니다. 사용량이 늘면 사양을 바꾸거나 서버를 추가할 수 있습니다.',
    tags: ['GPU 가상서버', 'GPU 서버', 'GPU 클라우드', 'AI 서버', 'LLM'],
    highlights: [
      { title: 'GPU 할당 가상서버', desc: 'AI 데이터센터의 GPU를 가상서버에 할당합니다. 물리 서버를 통째로 빌리지 않아도 필요한 만큼만 씁니다.' },
      { title: '사양 선택 · 변경', desc: 'GPU·vCPU·메모리·스토리지를 용도에 맞춰 고르고, 사용량이 늘면 상향하거나 서버를 추가합니다.' },
      { title: 'AI 환경 사전 구성', desc: 'GPU 드라이버·가속 라이브러리와 선택한 AI 실행 환경(LLM 추론 / 개발·학습)을 미리 설치해 전달합니다.' },
      { title: 'AIDC 인프라 · AI 보안', desc: '고전력 랙·GPU 전용 냉각·이중화 전력·24시간 관제 위에서 운영되고, AI 보안 관제와 연계할 수 있습니다.' },
    ],
    specs: [
      'GPU: 가상서버에 GPU 할당 (GPU 메모리·수량은 상담 후 확정)',
      '가상서버: vCPU · 메모리 · NVMe 스토리지 요금제별 구성, 상향 가능',
      'AI 환경: LLM 추론 서빙 / AI 개발·학습 환경 / OS만 설치 중 선택',
      '사전 설치: GPU 드라이버 · 가속 라이브러리 · 컨테이너 런타임',
      '접속: 관리자 계정 · SSH 접속 정보를 이메일로 전달',
      '인프라: AIDC 고전력 랙 · GPU 전용 냉각 · 이중화 전력 · 24/7 관제',
      '요금: 사양·기간별 맞춤 견적 (월 단위)',
    ],
    useCases: [
      '사내 전용 LLM(챗봇·문서 검색) 서빙',
      '오픈 모델 파인튜닝·실험',
      'GPU 장비 구매 전 성능 검증',
      '단기 프로젝트용 GPU 서버',
      '대학·연구소 연구용 연산 서버',
    ],
    cta: 'GPU 가상서버 신청하기',
  },
  {
    slug: 'server-rental',
    icon: '🏢',
    cat: '서버 운영 / 서버',
    // 2026-12-13: 코로케이션은 AIDC 코로케이션(aidc)으로 옮기고, 여기는 서버 임대만 남겼습니다.
    name: '서버 임대',
    seoH1: '고성능 전용서버 · 가상서버 임대',
    seoH2: '베어메탈 전용서버와 가상서버를 필요한 사양으로',
    summary: '베어메탈 전용서버·가상서버(VPS) 임대. 전력·냉각·네트워크 포함.',
    desc: '가상화 기반 VM 즉시 할당부터 베어메탈 전용서버까지, 필요한 사양으로 서버를 임대할 수 있습니다. 전력·냉각·네트워크 회선이 포함되며, IPMI를 통한 원격 콘솔 접근이 가능합니다.',
    tags: ['전용서버', '가상서버', 'Bare Metal', 'VPS'],
    highlights: [
      { title: '즉시 할당 VM', desc: '가상서버 최소 1시간 이내 할당. 사양 유연 조정 가능.' },
      { title: '베어메탈 전용서버', desc: '고성능 단독 서버 임대. 타 고객 자원 공유 없는 완전 독립 환경.' },
      { title: 'IPMI 원격관리', desc: '장애 시 원격 콘솔 및 전원 제어. 현장 방문 없이 복구 가능.' },
    ],
    specs: [
      '가상서버(VPS): vCPU 2~64코어, RAM 2GB~256GB, NVMe SSD',
      '베어메탈: 요청 사양에 맞춰 구성 (상담 후 확정)',
      '네트워크: 1Gbps ~ 10Gbps 업링크, 트래픽 기본 포함',
      '전원: 이중화 PDU, UPS 상시 대기',
      '보안: 물리적 출입 통제, CCTV 24시간 녹화',
      '원격 접근: 원격 콘솔·전원 제어, VPN 전용 채널',
    ],
    useCases: [
      '게임 서버 / 채팅 서버 운영',
      '기업 내부 시스템 이전',
      '웹·앱 서비스 인프라 구축',
      '개발·스테이징 환경 분리',
      '데이터 분석 / GPU 연산 서버',
    ],
    cta: '서버 임대 상담 신청',
  },
  {
    // 2026-12-13: RTX 5090 GPU 전용 호스팅(월 임대)을 내리고 AIDC 코로케이션(고객 장비
    // 입주 · 고전력 상면 임대)으로 바꿨습니다. 이미 색인된 주소를 지키려고 슬러그
    // aidc 는 그대로 둡니다. 2026-12-19 'GPU 서버 코로케이션' 으로 이름과 본문을 바꿨습니다 —
    // 사양 수치는 dmnsolution 과 같은 사실을 쓰되 문장은 다르게 유지하세요(중복 콘텐츠 방지).
    slug: 'aidc',
    icon: '⚡',
    cat: 'AIDC / 코로케이션',
    name: 'GPU 서버 코로케이션',
    seoH1: 'GPU 서버 코로케이션 — 랙당 최대 40kW 고전력 상면 임대',
    seoH2: '보유 GPU 서버를 입주시키고, 보안 관제와 방화벽까지 한 곳에서 맡기세요',
    summary: '내 GPU 서버를 그대로 입주 · 랙당 20~40kW 고전력 상면 · 보안 관제 · 방화벽 연계.',
    desc: 'GPU 서버 코로케이션은 이미 구매한 GPU 서버를 LunarFlux AI 의 고전력 상면에 입주시켜 운영하는 서비스입니다. 사무실이나 일반 IDC 랙(3~4kW)에서는 전력과 발열 때문에 GPU 서버를 여러 대 두기 어렵습니다. 랙당 20~40kW 전력과 GPU 발열에 맞춘 공조로 이 문제를 풀고, 필요하면 차세대 방화벽 Lunarflux Guard 와 24시간 AI 보안 관제를 같은 계약 안에서 연계해 AI 서버의 보안까지 함께 관리합니다. 장비를 사기 전이라면 GPU 가상서버로 먼저 시작할 수도 있습니다.',
    tags: ['GPU 서버 코로케이션', 'GPU 서버 상면 임대', '고전력 랙', '40kW', 'AI 서버 보안'],
    highlights: [
      { title: '보유 장비 그대로 입주', desc: '고객이 가진 랙마운트 GPU 서버를 반입해 랙 실장 · 케이블링 · 전원 연결까지 맞춰 드립니다. 서버 수와 필요 전력에 따라 랙 단위로 견적합니다.' },
      { title: '랙당 20~40kW 전력', desc: 'GPU 서버 여러 대를 한 랙에 모아도 전력이 모자라지 않도록 일반 랙의 약 10배 수준인 랙당 최대 40kW 까지 공급합니다.' },
      { title: '발열에 맞춘 공조', desc: '찬 공기와 더운 공기가 섞이지 않게 통로를 나누고(컨테인먼트) 항온항습기로 온도를 유지해, GPU 가 오래 최대 부하로 돌아도 열로 속도가 떨어지지 않게 합니다.' },
      { title: '끊기지 않는 전원', desc: '전원을 A/B 두 계통으로 받고 UPS 가 항상 대기해, 며칠씩 이어지는 학습 작업이 정전으로 처음부터 다시 시작되는 일을 막습니다.' },
      { title: '대용량 데이터 회선', desc: '기본 1Gbps 로 시작해 10G/40G 로 늘릴 수 있어 수백 GB 데이터셋 업로드와 서버 간 분산 학습에 맞춥니다.' },
      { title: '보안 관제 · 방화벽 연계', desc: '24시간 관제 · 출입 통제 · CCTV 녹화로 장비를 지키고, 원하면 Lunarflux Guard 차세대 방화벽과 AI 보안 관제를 붙여 AI 서버로 들어오는 공격까지 막습니다.' },
    ],
    specs: [
      '임대 단위: 랙 단위 (전력 용량 · 장비 수량별 맞춤 견적)',
      '랙당 전력: 20~40kW',
      '입주 대상: 고객 보유 GPU 서버 등 랙마운트 장비',
      '전원: A/B 이중화 PDU · UPS 상시 대기',
      '공조: 냉·온 통로 컨테인먼트 · 고효율 항온항습',
      '회선: 기본 1Gbps, 10G/40G 확장',
      '물리 보안: 24시간 관제 · 출입 통제 · CCTV 24시간 녹화',
      '보안 연계(선택): Lunarflux Guard 차세대 방화벽 · 24시간 AI 보안 관제',
    ],
    useCases: [
      '사 둔 GPU 서버를 사무실 전력 · 소음 · 발열 문제 없이 운영하고 싶을 때',
      '클라우드 GPU 요금이 부담돼 자체 장비로 옮기려는 AI 스타트업',
      'LLM 학습 · 파인튜닝 서버를 외부 공격에서 보호해야 하는 기업',
      '연구실 GPU 서버를 한곳에 모아 관리하려는 대학 · 연구소',
      'GPU 가상서버로 먼저 검증한 뒤 자체 장비로 넘어가려는 팀',
    ],
    cta: 'GPU 서버 코로케이션 상담 신청',
  },
  {
    slug: 'managed-service',
    icon: '⚙️',
    cat: '서버 운영 / MSP',
    name: '위탁운영 매니지먼트',
    seoH1: '서버 위탁운영 및 매니지드 서비스 (MSP)',
    seoH2: '보안 패치, 모니터링, 장애 대응을 포함한 서버 통합 관리',
    summary: 'OS 패치·장애대응·성능튜닝 전담. 실시간 모니터링 + 월 SLA 리포트.',
    desc: '서버 운영의 모든 것을 전문 엔지니어에게 맡기세요. OS 보안 패치, 장애 대응, 성능 튜닝부터 정기 리포트까지 완전 위탁 운영 서비스를 제공합니다.',
    tags: ['Zabbix', 'Ansible', 'Grafana', 'Nagios', 'Shell'],
    highlights: [
      { title: 'OS 패치 & 보안 업데이트', desc: 'Linux/Windows 보안 취약점 패치 정기 적용. CVE 모니터링 포함.' },
      { title: '24시간 장애 대응', desc: '이상 감지 시 즉시 알림 + 엔지니어 대응. 4시간 이내 복구 SLA.' },
      { title: 'Zabbix 실시간 모니터링', desc: 'CPU·메모리·디스크·네트워크 수치 실시간 수집. 임계값 초과 시 자동 알림.' },
      { title: '월간 SLA 리포트', desc: '가용성·장애 내역·성능 트렌드 월 1회 리포트 제공.' },
    ],
    specs: [
      '모니터링: Zabbix + Grafana 대시보드 제공',
      '패치 주기: 긴급 패치 24시간 이내, 정기 패치 월 1회',
      '장애 대응 SLA: 4시간 이내 복구',
      '자동화: Ansible 기반 반복 작업 자동화',
      '알림: 이메일·Slack·SMS 선택 가능',
      '리포트: 월간 PDF 리포트 이메일 발송',
    ],
    useCases: [
      'IT 인력이 없는 중소기업',
      '서버 운영 비용 절감이 필요한 기업',
      '24시간 가용성이 필요한 서비스',
      '보안 컴플라이언스 준수 필요',
      '다수 서버 일괄 관리',
    ],
    cta: '위탁운영 상담 신청',
  },
  {
    slug: 'ha',
    icon: '🔄',
    cat: '서버 운영 / HA',
    name: '운영서버 이중화 (HA)',
    seoH1: '운영서버 이중화 (HA) 시스템 구축',
    seoH2: 'Active-Active 무중단 서비스 및 로드밸런싱 설계',
    summary: 'Active-Active/Standby 구성. 자동 페일오버 30초 이내, 99.99% SLA.',
    desc: '서버 장애 시 서비스 중단을 최소화하는 고가용성(HA) 구성을 제공합니다. Active-Active 또는 Active-Standby 방식으로 설계하며, 자동 페일오버로 30초 이내 전환을 보장합니다.',
    tags: ['Keepalived', 'HAProxy', 'Pacemaker', 'DRBD', 'Corosync'],
    highlights: [
      { title: 'Active-Active 구성', desc: '두 서버가 동시에 트래픽 처리. 부하 분산 + 장애 대응 동시 구현.' },
      { title: '자동 페일오버 30초', desc: '주 서버 장애 감지 시 30초 이내 자동으로 보조 서버로 전환.' },
      { title: 'L4/L7 로드밸런서', desc: 'HAProxy 기반 트래픽 분산. 헬스체크로 비정상 서버 자동 제외.' },
      { title: 'VIP (가상 IP) 관리', desc: 'Keepalived로 가상 IP 유지. 클라이언트 변경 없이 투명한 전환.' },
    ],
    specs: [
      '구성 방식: Active-Active / Active-Standby 선택',
      '페일오버 시간: 30초 이내 자동 전환',
      'SLA: 99.99% 가용성 보장',
      '로드밸런서: HAProxy L4/L7',
      'HA 클러스터: Pacemaker + Corosync',
      '스토리지 동기화: DRBD 실시간 블록 복제',
    ],
    useCases: [
      '무중단 서비스가 필요한 쇼핑몰',
      '금융·결제 시스템',
      '실시간 게임 서버',
      '기업 핵심 업무 시스템',
      '의료·공공 서비스 인프라',
    ],
    cta: 'HA 구성 상담 신청',
  },
  {
    slug: 'db-cluster',
    icon: '🗄️',
    cat: '서버 운영 / DB',
    name: 'DB 이중화 매니지먼트',
    seoH1: '데이터베이스(DB) 이중화 및 성능 튜닝',
    seoH2: 'Galera Cluster 기반 무중단 데이터베이스 인프라 매니지먼트',
    summary: 'Galera Cluster·Master-Slave 구성·모니터링·자동복구 위탁관리.',
    desc: '데이터베이스 이중화 설계부터 일상 운영까지 전담합니다. Galera Cluster 또는 Master-Slave 구성으로 데이터 유실을 방지하고, 슬로우 쿼리 분석으로 성능을 지속 최적화합니다.',
    tags: ['Galera', 'ProxySQL', 'Percona', 'MariaDB', 'MySQL'],
    highlights: [
      { title: 'Galera Cluster', desc: 'Multi-Master 동기 복제. 어느 노드에서나 쓰기 가능, 자동 동기화.' },
      { title: 'ProxySQL 로드밸런싱', desc: 'DB 앞단에서 읽기/쓰기 분리. 장애 노드 자동 제외 및 재연결.' },
      { title: '슬로우 쿼리 분석', desc: '성능 저하 쿼리 자동 감지 및 최적화 권고. 정기 분석 리포트 제공.' },
      { title: '자동 복구', desc: '노드 장애 시 클러스터 자동 재합류. 데이터 정합성 자동 검증.' },
    ],
    specs: [
      'DB 엔진: MariaDB / MySQL / Percona',
      '클러스터: Galera Multi-Master (3노드 이상 권장)',
      '복제: Master-Slave 비동기 / GTID 동기',
      '프록시: ProxySQL 읽기/쓰기 분리',
      '백업: Xtrabackup 물리 백업 일 1회',
      '모니터링: 쿼리 응답시간·슬로우쿼리·복제 지연 감시',
    ],
    useCases: [
      '대용량 트래픽 쇼핑몰 DB',
      '실시간 데이터 처리 서비스',
      '멀티 리전 서비스 데이터 동기화',
      'ERP / CRM 시스템 DB',
      '게임 캐릭터 데이터 보호',
    ],
    cta: 'DB 이중화 상담 신청',
  },
  {
    slug: 'system-recovery-migration',
    icon: '🛠️',
    cat: '서버 운영 / 서버',
    name: '서버 장애 복구 및 이전',
    seoH1: '서버 긴급 장애 복구 및 클라우드 이전 (마이그레이션)',
    seoH2: '레거시 시스템 마이그레이션 및 서버 긴급 트러블슈팅',
    summary: 'LunarFlux AI와 별도로, 외부 고객이 운영 중인 서버·온프레·클라우드 VM에 대해 원격·현장 기술지원.',
    desc: '외부 고객이 운영 중인 서버·네트워크·애플리케이션에 대해, 서비스가 필요한 고객이 요청하면 IDC 임대 여부와 관계없이 기술 지원을 제공합니다. 장애 복구, 시스템 이전, 성능·로그 분석 기반 트러블슈팅, 긴급 진단까지 단건 또는 단기 프로젝트 형태로 대응합니다.',
    tags: ['온프레미스', '클라우드 VM', '긴급 복구', '이전', '원격·현장'],
    highlights: [
      { title: '장애 복구 & 데이터 복원', desc: '부팅 불능, 디스크 손상, DB 손상 등 원인 분석 후 복구 경로 수립. 백업이 있는 경우 RTO에 맞춘 복원 지원.' },
      { title: '시스템 이전', desc: '물리·가상 서버의 OS·앱·DB 이전, DNS·방화벽 전환 컷오버 계획. 다운타임 최소화 절차 제안.' },
      { title: '트러블슈팅', desc: '간헐 장애, 느린 응답, 메모리 누수, 네트워크 단절 등 로그·지표 기반 원인 추적 및 조치.' },
      { title: '요청 시 외부 운영 서버 지원', desc: 'LunarFlux AI 코로케이션/임대 서버가 아니어도, 서비스가 필요한 고객이 요청하면 지원합니다. NDA·접근 범위 사전 합의 후 원격 VPN 또는 방문 지원.' },
    ],
    specs: [
      '대상: Linux/Windows 서버, 가상 머신·퍼블릭 클라우드 VM, 온프레미스 랙 장비',
      '지원 형태: 긴급 단건, 정액 N일, 월 정액 어드바이저리(협의)',
      '대응: 원격 우선, 필요 시 전국 현장 방문(일정·비용 별도)',
      '산출물: 조치 내역서, 이전 체크리스트, 사후 권고안(선택)',
      '보안: 고객 VPN·점프서버·임시 계정 등 고객 정책 준수',
      'SLA: 긴급 건 상담 후 상호 합의된 시간 내 착수',
    ],
    useCases: [
      '자사 IDC/사무실 서버 다운 후 긴급 복구',
      '레거시 앱 서버 클라우드로 이전',
      '인수합병 후 이종 환경 통합 이전',
      '내부 IT 부재로 장애 원인 분석이 어려운 경우',
      '랜섬웨어·침해 이후 복구 및 재발 방지 점검',
    ],
    cta: '복구·이전 상담 신청',
  },
  {
    slug: 'lunarflux-guard',
    icon: '🧱',
    cat: '보안 / 네트워크',
    name: 'Lunarflux Guard · NGFW',
    seoH1: '차세대 방화벽 NGFW · WAF · AI 보안 통합 어플라이언스',
    seoH2: 'IDC·호스팅 사업자를 위한 에이전트리스 온프레미스 통합 보안',
    summary: 'NGFW·WAF·로컬 AI를 한 대에. 에이전트리스 L2 투명 인라인.',
    desc: '네트워크 방화벽과 웹 방화벽, 로컬 AI 분석을 하나의 어플라이언스에서 융합합니다. L2 투명 인라인으로 삽입되어 IP 변경이나 네트워크 재설계가 필요 없고, 보호 대상 서버에는 아무것도 설치하지 않습니다.',
    tags: ['NGFW', 'WAF', 'HTTPS 복호화', '에이전트리스', '로컬 AI'],
    highlights: [
      { title: '에이전트리스 인라인', desc: '보호 대상 서버·VM에 무설치. L2 투명 브리지로 삽입되어 IP 변경과 네트워크 재설계가 없습니다.' },
      { title: 'HTTPS 복호화 · API 보호', desc: '암호화된 HTTPS 트래픽을 복호화해 검사하고, API 스키마를 자동 수집해 포트·앱 불일치와 비정상 호출을 탐지합니다.' },
      { title: '자체 WAF 105규칙', desc: '21개 카테고리 룰셋에 POST 본문 검사까지. 평문 HTTP를 재조립해 요청 body 기반 공격을 잡습니다.' },
      { title: '외부 전송 0 · 로컬 AI', desc: '위협 브리핑과 권고를 온프레미스 sLLM이 생성합니다. 고객 트래픽과 로그가 외부로 나가지 않습니다.' },
    ],
    specs: [
      '형태: 온프레미스 단일 가상 어플라이언스',
      '배치: L2 투명 인라인 브리지 2-arm, 권장 4 vCPU · 8GB 이상',
      '엔진: IDS/IPS 51,977 시그니처, 자체 WAF 105규칙 21카테고리, App-ID, DNS 보안, 지오블로킹',
      '검사: HTTPS 복호화, API 스키마 자동 수집, 포트·앱 불일치 탐지',
      '관제: AI 상황 브리핑, 활성 인시던트 상관분석, 위협 출발지 지도, Ask the SOC',
      '운영: 테넌트별 RBAC(default-deny), SIEM 내보내기(CEF/JSON · syslog), 인증서 만료 감시',
      '안전장치: candidate→commit 원자적 적용·롤백, 보호 IP 3중 가드, 기본 fail-open',
    ],
    useCases: [
      'IDC·호스팅 사업자의 다중 고객사 수용',
      '웹서버에 에이전트를 설치할 수 없는 환경',
      '악성 봇·스캐너·웹 공격 차단',
      '트래픽·로그의 외부 반출이 제한된 기관',
      '네트워크 재설계 없이 보안 계층 추가',
    ],
    cta: 'Lunarflux Guard 도입 상담',
  },
  {
    slug: 'ai-security',
    icon: '🛡️',
    cat: '보안 / 운영',
    name: 'AI 보안 관제',
    seoH1: '24/7 무인 자율 AI 보안 관제 솔루션',
    seoH2: '지능형 위협 탐지 및 SIEM 기반 침해 사고 자동 대응',
    summary: '365일 24시간 무인 관제. 위협 자동 탐지·분류·대응과 비용 절감을 동시에. 공공·금융·중견기업 특화.',
    desc: '24시간 365일 자율 AI 보안 관제 서비스입니다. AI가 보안 위협을 실시간으로 탐지·분류·대응하며, 기존 인력 관제 대비 90% 이상 비용을 절감하면서 엔터프라이즈급 보안을 실현합니다. 공공기관, 금융사, 중견기업에 특화된 컴플라이언스 대응을 포함합니다.',
    tags: ['24/7', '자동 대응', '컴플라이언스', 'Wazuh', 'SIEM'],
    highlights: [
      { title: '24/7 무인 자율 관제', desc: '야간·주말·공휴일 포함 365일 중단 없는 자동 관제. 보안 인력 없이도 엔터프라이즈급 운영.' },
      { title: '위협 자동 탐지·분류', desc: 'AI가 위협 이벤트를 심각도 순으로 자동 분류. 오탐을 최소화해 중요 경보만 전달.' },
      { title: '자동 대응 플레이북', desc: '탐지된 위협에 따라 격리·차단·알림을 자동 실행. 50+ 시나리오 사전 정의.' },
      { title: '컴플라이언스 리포트', desc: '일간·주간·월간 보안 현황 리포트. 감사 대응용 증적 자동 생성.' },
    ],
    specs: [
      '관제 범위: 서버·네트워크·클라우드·앱 통합',
      '탐지 방식: 시그니처 + AI 행위 기반 하이브리드',
      '자동 대응: IP 차단, 계정 격리, 알림 발송',
      'SLA: 심각 위협 5분 이내 탐지·대응',
      '로그 보관: 90일 이상 (연장 가능)',
      '리포트: 일간·주간·월간 PDF 자동 발송',
    ],
    useCases: [
      '보안 전담 인력이 없는 중소·중견기업',
      '24시간 관제가 필요한 금융·의료기관',
      '공공기관 정보보안 컴플라이언스 대응',
      '클라우드 인프라 통합 보안 관제',
      '랜섬웨어·침해사고 사후 재발 방지',
    ],
    cta: 'AI 보안 관제 상담 신청',
  },
  {
    slug: 'ai-stream-security',
    icon: '🛰️',
    cat: '보안 / 네트워크',
    name: 'AI 스트림 이상탐지',
    seoH1: '스트리밍 맞춤형 AI 기반 이상 트래픽 탐지',
    seoH2: '스트리밍 인프라 타겟 DDoS 및 세션 하이재킹 실시간 차단',
    summary: 'RTMP/HLS 트래픽 머신러닝 분석. DDoS·세션 하이재킹 실시간 자동차단.',
    desc: '스트리밍 인프라를 겨냥한 사이버 공격을 AI가 실시간으로 탐지하고 자동 차단합니다. RTMP/HLS 트래픽 패턴을 머신러닝으로 분석해 기존 룰 기반 보안이 놓치는 이상 행위를 검출합니다.',
    tags: ['Python ML', 'MediaMTX', 'Fail2ban', 'eBPF', 'XDP'],
    highlights: [
      { title: 'RTMP/HLS 트래픽 분석', desc: '스트리밍 프로토콜 레벨에서 패킷 분석. 비정상 세션 패턴 즉시 탐지.' },
      { title: 'DDoS 자동 차단', desc: '초당 요청 수 급증 시 IP 자동 차단. XDP/eBPF 커널 레벨 필터링.' },
      { title: '세션 하이재킹 탐지', desc: '스트림 키 도용·무단 재송출 행위 감지 및 즉시 세션 종료.' },
      { title: '인젝션 공격 방어', desc: 'HLS 메타데이터·RTMP AMF 인젝션 시도 탐지 및 차단.' },
    ],
    specs: [
      '분석 대상: RTMP, HLS, WebRTC, SRT, RTSP',
      '탐지 방식: 머신러닝 이상탐지 + 룰 기반 하이브리드',
      '자동 대응: IP 차단, 세션 강제 종료, 알림 발송',
      '응답 시간: 이상 감지 후 5초 이내 차단',
      '로그: 전체 이벤트 로그 90일 보관',
      '대시보드: 실시간 트래픽 시각화 제공',
    ],
    useCases: [
      '라이브 스트리밍 플랫폼 보안',
      'OTT 서비스 불법 유출 방지',
      '기업 화상회의 인프라 보호',
      '스포츠 중계 무단 재송출 차단',
      '방송사 스트리밍 인프라 보안',
    ],
    cta: 'AI 보안 상담 신청',
  },
  {
    slug: 'deepfake-detection',
    icon: '🔍',
    cat: '보안 / AI·데이터',
    name: '딥페이크 탐지 서비스',
    seoH1: '라이브 스트림 딥페이크 탐지 및 AI 검출',
    seoH2: 'AI 합성 영상 및 보이스 클로닝 실시간 탐지 솔루션',
    summary: '라이브 스트림 내 AI 합성 영상·음성 실시간 검출. 방송사·기업 미디어 대상.',
    desc: '실시간 라이브 스트림에서 딥페이크 합성 영상과 AI 생성 음성을 자동으로 검출합니다. 방송 사고, 허위 정보 유포, 사기 피해를 사전에 방지합니다.',
    tags: ['PyTorch', 'ONNX', 'FaceForensics', 'DeepFaceLab', 'TensorRT'],
    highlights: [
      { title: '실시간 영상 분석', desc: '라이브 스트림 프레임을 실시간 분석. 딥페이크 탐지 정확도 95% 이상.' },
      { title: 'AI 음성 합성 탐지', desc: 'TTS·보이스 클로닝으로 생성된 합성 음성 식별. 보이스피싱 대응.' },
      { title: '자동 알림 & 차단', desc: '딥페이크 감지 시 즉시 운영자 알림 + 선택적 스트림 차단.' },
      { title: '다중 모델 앙상블', desc: 'FaceForensics++ 학습 모델 + 자체 파인튜닝. 오탐지율 최소화.' },
    ],
    specs: [
      '분석 방식: 프레임 단위 CNN + 시계열 LSTM 분석',
      '지원 포맷: RTMP, HLS, MP4, WebRTC',
      '탐지 정확도: 95% 이상 (실제 딥페이크 영상 기준)',
      '처리 속도: 1080p 기준 실시간 처리 (GPU 가속)',
      '음성 탐지: GAN 생성 음성, TTS, 보이스 클로닝',
      '리포트: 탐지 이벤트 스크린샷 + 타임스탬프 기록',
    ],
    useCases: [
      '뉴스·방송사 실시간 스트리밍 감시',
      '기업 임원 화상 회의 보안',
      '금융 비대면 본인인증 위변조 탐지',
      '온라인 교육 플랫폼 신뢰성 확보',
      '선거·정치 콘텐츠 조작 탐지',
    ],
    cta: '딥페이크 탐지 상담 신청',
  },
  {
    slug: 'network-security',
    icon: '🌐',
    cat: '보안 / 네트워크',
    name: '네트워크 보안 · IDS/IPS',
    seoH1: '기업 내부망 네트워크 보안 및 지능형 IDS/IPS',
    seoH2: '머신러닝 기반 이상 트래픽 자동 차단 및 네트워크 보안',
    summary: '지능형 침입탐지·방지. 이상 트래픽 ML 분석과 룰 기반 하이브리드 운영.',
    desc: '네트워크 경계와 내부 세그먼트에서 침입 시도를 실시간으로 탐지하고 차단합니다. 시그니처 IDS와 행위 기반 이상탐지를 결합해 알려지지 않은 공격 흐름까지 포착합니다.',
    tags: ['Suricata', 'Zeek', 'eBPF', '머신러닝', '자동 차단'],
    highlights: [
      { title: 'IDS/IPS 통합 운영', desc: '탐지 정책과 차단 정책을 단일 콘솔에서 관리. 오탐 최소화를 위한 튜닝 지원.' },
      { title: '이스트-웨스트 가시성', desc: '내부 망 횡적 이동·스캐닝·비정상 프로토콜 사용을 가시화.' },
      { title: 'ML 보조 탐지', desc: '트래픽 통계·플로우 특성 기반 이상 점수화. 기존 룰을 보완하는 2차 검증.' },
      { title: '자동 연동', desc: '방화벽·관제(SIEM)와 연동해 의심 IP·세션 격리 및 알림 자동화.' },
    ],
    specs: [
      '지원: 온프레미스 IDC, 하이브리드 클라우드, VLAN/세그먼트 단위',
      '탐지: 시그니처 + 행위·볼륨 이상 + IOC 매칭(선택)',
      '로그: 전체 이벤트 보관 기간 협의(기본 90일)',
      '대응: 알림, 차단 연동, 월간 튜닝 리포트',
      '컴플라이언스: 감사 로그·정책 변경 이력 보존',
    ],
    useCases: [
      'IDC·본사 망 경계 보강',
      '서버 팜 내부 횡적 이동 탐지',
      '스트리밍·게임 등 대역폭 민감 환경',
      '관제(SOC)와 연계한 상관분석',
      '제로트러스트 도입 전 네트워크 가시화',
    ],
    cta: '네트워크 보안 상담 신청',
  },
  {
    slug: 'zero-trust',
    icon: '🔐',
    cat: '보안 / 네트워크',
    name: '제로트러스트 아키텍처',
    seoH1: '최소 권한 기반 제로트러스트 보안 아키텍처',
    seoH2: 'MFA, 접근통제, 네트워크 마이크로세그멘테이션 설계 컨설팅',
    summary: '신뢰 경계 재설계. ID·디바이스·맥락 기반 최소권한과 지속 검증.',
    desc: '"내부는 안전하다"는 가정을 버리고, 모든 접근을 검증합니다. 정책 설계부터 MFA·세그먼트·조건부 접근까지 단계적 도입 로드맵을 제시합니다.',
    tags: ['IAM', '세그먼트', 'MFA', '조건부 접근', '최소권한'],
    highlights: [
      { title: '성숙도 진단', desc: '현재 인증·네트워크·데이터 흐름을 점검하고 갭 분석 리포트 제공.' },
      { title: '네트워크 마이크로세그먼트', desc: '업무·서버·관리망 분리와 정책 기반 동서·남북 통제 설계.' },
      { title: 'ID·디바이스 통합', desc: '계정 생명주기, MFA, 관리 단말 준수 상태를 접근 결정에 반영.' },
      { title: '지속 검증', desc: '세션·위험 점수에 따른 재인증·권한 축소·세션 종료 정책.' },
    ],
    specs: [
      '범위: 설계·PoC·파일럿·전사 확산(단계 협의)',
      '산출물: 아키텍처 다이어그램, 정책 매트릭스, 이행 일정',
      '연동: 기존 IdP·VPN·방화벽·엔드포인트와 통합 시나리오',
      '교육: 보안·IT 담당자 대상 운영 가이드',
      '유지: 분기별 정책 리뷰 및 예외 관리 프로세스',
    ],
    useCases: [
      '재택·하이브리드 근무 환경 확대',
      '공공·금융 등 접근통제 강화 요구',
      '랜섬웨어 이후 내부망 재설계',
      'M&A·계열사 통합 시 통합 ID·망 분리',
      '클라우드·온프레 혼합 환경 단일 정책',
    ],
    cta: '제로트러스트 상담 신청',
  },
  {
    slug: 'cloud-posture',
    icon: '☁️',
    cat: '보안 / 클라우드',
    name: '클라우드 보안 형상 진단',
    seoH1: '클라우드 보안 형상 진단 (CSPM) 및 권한 정리',
    seoH2: 'AWS·Azure·GCP 설정 오류와 과다 권한 점검',
    summary: 'AWS·Azure·GCP의 설정 오류와 과다 권한을 점검하고 개선 순서를 제시합니다.',
    desc: '클라우드 계정에 쌓인 설정 오류, 외부로 열린 스토리지, 과도하게 부여된 권한을 점검합니다. 위험도와 조치 난이도를 함께 따져 실행 가능한 순서로 개선안을 전달합니다.',
    tags: ['CSPM', 'AWS', 'Azure', 'GCP', '권한 정리'],
    highlights: [
      { title: '노출 지점 식별', desc: '공개 버킷, 열린 보안그룹, 미암호화 볼륨처럼 밖에서 접근 가능한 자원을 찾아냅니다.' },
      { title: '권한 과다 정리', desc: '쓰이지 않는 권한과 지나치게 넓은 역할을 최소권한 기준으로 다시 설계합니다.' },
      { title: '기준 매핑', desc: '점검 항목을 내부 규정·인증 기준에 연결해 근거가 남는 리포트로 만듭니다.' },
      { title: '실행 순서 제안', desc: '전부 고치라는 목록이 아니라, 위험도와 작업량을 함께 본 우선순위를 제시합니다.' },
    ],
    specs: [
      '대상: AWS · Azure · GCP 계정 및 구독 단위',
      '점검: 설정 오류 · 외부 노출 · 권한 과다 · 암호화 · 감사 로깅',
      '산출물: 위험도별 항목표, 조치 절차, 경영진 요약본',
      '수행: 1회 진단 또는 정기 재진단(주기 협의)',
      '연동: 진단 결과를 기존 관제·SIEM 으로 전달 가능',
    ],
    useCases: [
      '클라우드 이전 직후 보안 기준선 확보',
      '인증·감사 대응 전 사전 점검',
      '계정이 늘어 관리 범위를 파악하기 어려운 조직',
      '조직 개편·퇴사 이후 권한 정리',
      '멀티 클라우드 간 설정 편차 확인',
    ],
    cta: '클라우드 보안 진단 상담',
  },
  {
    slug: 'cloud-workload',
    icon: '📦',
    cat: '보안 / 클라우드',
    name: '클라우드 워크로드 보호',
    seoH1: '컨테이너·쿠버네티스 워크로드 보안 (CWPP)',
    seoH2: '이미지 취약점 점검과 런타임 이상 행위 대응',
    summary: '컨테이너·쿠버네티스·VM의 취약점과 런타임 이상 행위를 함께 관리합니다.',
    desc: '배포 전 이미지의 취약점을 걸러내고, 운영 중인 워크로드에서 예상 밖의 프로세스·통신이 일어나는지 감시합니다. 빌드 단계와 런타임을 나눠 보지 않고 한 흐름으로 다룹니다.',
    tags: ['CWPP', '컨테이너', 'Kubernetes', '이미지 스캔', '런타임'],
    highlights: [
      { title: '이미지 취약점 점검', desc: '배포 전 컨테이너 이미지의 알려진 취약점과 위험한 설정을 걸러냅니다.' },
      { title: '런타임 이상 감시', desc: '워크로드에서 예상 밖의 프로세스 실행이나 외부 통신이 발생하면 탐지합니다.' },
      { title: '쿠버네티스 설정 점검', desc: '권한 과다 서비스 계정, 특권 컨테이너, 네트워크 정책 공백을 확인합니다.' },
      { title: '파이프라인 연결', desc: '점검을 배포 과정에 붙여 문제가 운영에 올라가기 전에 잡습니다.' },
    ],
    specs: [
      '대상: 컨테이너 이미지 · 쿠버네티스 클러스터 · 클라우드 VM',
      '점검: 이미지 취약점 · 설정 오류 · 특권 상승 · 네트워크 정책',
      '런타임: 프로세스·파일·아웃바운드 통신 이상 탐지',
      '연동: CI/CD 파이프라인 단계 삽입, 관제·SIEM 전달',
      '산출물: 취약점 목록, 조치 가이드, 재점검 결과 비교',
    ],
    useCases: [
      '컨테이너로 서비스를 옮긴 직후 보안 점검',
      '쿠버네티스 운영 중 권한 구조 정리',
      '배포 파이프라인에 보안 단계 추가',
      '외부 이미지·오픈소스 사용 비중이 높은 팀',
      '런타임 이상 행위 탐지 체계 도입',
    ],
    cta: '워크로드 보호 상담',
  },
  {
    slug: 'llm-security-audit',
    icon: '📋',
    cat: '보안 / AI·데이터',
    name: 'LLM 보안 감사',
    seoH1: '생성형 AI / LLM 프롬프트 보안 및 거버넌스 감사',
    seoH2: '데이터 유출 방지 및 안전한 생성형 AI 도입 컨설팅',
    summary: '내부·대외 LLM 사용의 유출·프롬프트 인젝션·거버넌스 점검.',
    desc: '생성형 AI 도입 시 데이터 유출, 프롬프트 인젝션, 비인가 모델 사용, 감사 추적 부재 등 리스크를 점검합니다. 정책·기술·운영 관점의 개선 과제를 우선순위와 함께 제시합니다.',
    tags: ['프롬프트 보안', '데이터 분류', '거버넌스', '로깅', 'Red Team'],
    highlights: [
      { title: '사용 현황 인벤토리', desc: '어떤 업무에서 어떤 모델·API·RAG 데이터가 쓰이는지 목록화.' },
      { title: '위협 시나리오 점검', desc: '프롬프트 인젝션, 시스템 프롬프트 유출, PII/기밀 유입·유출 시뮬레이션.' },
      { title: '통제 설계', desc: '마스킹, DLP 연동, 승인 워크플로, 모델/버전 고정, 감사 로그 필수 항목 정의.' },
      { title: '경영·규제 대응', desc: '내부 규정·개인정보·산업 가이드에 맞춘 권고안 및 로드맵.' },
    ],
    specs: [
      '형태: 킥오프 인터뷰 → 기술 점검 → 결과 보고서 → 재점검(옵션)',
      '범위: 챗봇, 코파일럿, RAG, 외부 API, 온프레미스 모델',
      '산출물: 위험 등급 매트릭스, 조치 권고, 샘플 정책 문서',
      '기간: 환경 규모에 따라 2~6주(협의)',
      '비밀유지: NDA 및 데이터 취급 범위 사전 합의',
    ],
    useCases: [
      '법무·보안팀의 생성형 AI 거버넌스 수립',
      '고객 응대·내부 지식검색 챗봇 론칭 전 검증',
      '금융·의료 등 민감 데이터 환경',
      '협력사·해외 API 사용에 대한 감사 대응',
      'Enterprise 플랜에 포함된 LLM 보안 패키지 확장',
    ],
    cta: 'LLM 보안 감사 신청',
  },
  {
    slug: 'ultrastream',
    icon: '📡',
    cat: '스트리밍',
    name: 'UltraStreamingEngine',
    seoH1: '초저지연(LL-HLS) 라이브 스트리밍 솔루션',
    seoH2: 'WebRTC 및 1~2초 지연시간의 고화질 영상 송출 인코더',
    summary: 'MediaMTX 기반 RTMP/HLS/WebRTC. LL-HLS 1~2초 레이턴시, ABR 4단계.',
    desc: 'LunarFlux AI의 UltraStreamingEngine으로 초저지연 라이브 방송 인프라를 구축하세요. RTMP 수신부터 HLS 변환, WebRTC 배포까지 하나의 파이프라인으로 처리합니다.',
    tags: ['MediaMTX', 'FFmpeg', 'WebRTC', 'LL-HLS', 'SRT'],
    highlights: [
      { title: 'LL-HLS 초저지연', desc: '1~2초 레이턴시 라이브 스트리밍. 기존 HLS(10~30초) 대비 10배 빠름.' },
      { title: 'ABR 4단계 적응형', desc: '1080p/720p/480p/360p 자동 화질 전환. 시청자 네트워크 환경 최적화.' },
      { title: '멀티 프로토콜 지원', desc: 'RTMP·HLS·WebRTC·SRT·RTSP 동시 지원. OBS/인코더 즉시 연동.' },
      { title: '무제한 동시 시청', desc: 'CDN 연동으로 동시 시청자 수 제한 없이 확장. 대규모 이벤트 대응.' },
    ],
    specs: [
      '수신 프로토콜: RTMP, SRT, RTSP',
      '배포 프로토콜: HLS, LL-HLS, WebRTC, DASH',
      '인코딩: FFmpeg ABR 4단계 (1080p~360p)',
      '레이턴시: LL-HLS 1~2초, WebRTC 0.5초 이하',
      '동시 채널: 플랜에 따라 1~무제한',
      '부가 기능: 스트림 키 관리, 자동 재연결, 녹화',
    ],
    useCases: [
      '이커머스 라이브 쇼핑 방송',
      '온라인 콘서트·공연 중계',
      '스포츠 경기 실시간 중계',
      '기업 내부 방송·타운홀',
      '온라인 교육 강의 스트리밍',
    ],
    cta: '스트리밍 상담 신청',
    comparison: {
      label: '타사 스트리밍 엔진 비교',
      items: [
        { label: '초저지연', ours: 'LL-HLS 1~2초', others: ['3~8초', '2~5초', '3~10초'] },
        { label: 'WebRTC 지원', ours: '네이티브 지원', others: ['플러그인 필요/유료', '네이티브 지원(EE)', '네이티브 지원(Pro)'] },
        { label: '멀티 프로토콜', ours: 'RTMP·HLS·WebRTC·SRT·RTSP 동시', others: ['RTMP·HLS·RTSP', 'RTMP·HLS·WebRTC', 'RTMP·HLS·RTSP'] },
        { label: 'ABR 트랜스코딩', ours: 'FFmpeg 4단계 (1080p~360p)', others: ['내장 인코더 제한적', 'Adaptive Bitrate 제공', '별도 FFmpeg 연동'] },
        { label: 'LL-HLS', ours: '네이티브 지원', others: ['미지원', 'EE 버전 유료', '미지원'] },
        { label: 'SRT 프로토콜', ours: '네이티브 지원', others: ['플러그인 필요', '네이티브 지원(EE)', '네이티브 지원(Pro)'] },
        { label: '라이선스', ours: '인공지능 기능', others: ['상용 (라이선스 필요)', '상용 (EE 라이선스)', 'GNU GPLv3'] },
        { label: '인코더 연동', ours: 'OBS, FFMpeg, Wirecast 즉시', others: ['OBS 지원', 'OBS 지원', 'OBS 지원'] },
        { label: '확장성', ours: 'CDN 연동 무제한 시청자', others: ['서버당 제한', '유료 클러스터링', '서버당 제한'] },
        { label: '녹화 기능', ours: '스트림 자동 녹화 + VOD 변환', others: ['녹화 추가 비용', '녹화 지원(EE)', '녹화 추가 비용'] },
        { label: '운영 난이도', ours: '단일 바이너리', others: ['JVM 설치 필요', '복잡한 구성', 'JVM 설치 필요'] },
        { label: '월 비용 (10만 시청)', ours: 'CDN 비용만 지불', others: ['₩500만~₩2,000만+', '₩300만~₩1,000만+', '₩200만~₩800만+'] },
      ],
    },
  },
  {
    slug: 'vod-multistream',
    icon: '🎬',
    cat: '스트리밍',
    name: 'VOD 관리 + 멀티 리스트림',
    seoH1: 'VOD 아카이빙 및 멀티플랫폼 동시 송출 솔루션',
    seoH2: '라이브 방송 VOD 변환 및 유튜브·트위치·네이버 다중 스트리밍',
    summary: 'VOD 저장·썸네일 자동생성. 유튜브·트위치·네이버 동시 송출 자동화.',
    desc: '라이브 방송을 자동으로 녹화·저장하고 VOD로 관리합니다. 동시에 유튜브·트위치·네이버TV 등 여러 플랫폼에 자동 동시 송출하여 최대 노출 효과를 얻으세요.',
    tags: ['MariaDB', 'Cloudflare', 'FFmpeg', 'YouTube API', 'Twitch'],
    highlights: [
      { title: 'VOD 자동 저장', desc: '라이브 방송 종료 시 자동 녹화본 저장. 고화질 MP4 + 세그먼트 보관.' },
      { title: '썸네일 자동생성', desc: 'FFmpeg으로 구간별 썸네일 자동 추출. 수동 작업 불필요.' },
      { title: '멀티플랫폼 동시 송출', desc: '유튜브·트위치·네이버TV·아프리카TV 동시 스트리밍. 키 관리 자동화.' },
      { title: 'CDN 배포', desc: 'Cloudflare Stream 연동으로 전 세계 빠른 VOD 재생. 트래픽 과금 최소화.' },
    ],
    specs: [
      'VOD 저장: MP4 H.264/H.265, 최대 4K',
      '썸네일: 방송 구간별 자동 추출, JPG/WebP',
      '동시 송출: 최대 10개 플랫폼 동시 재스트림',
      '지원 플랫폼: YouTube, Twitch, Naver, AfreecaTV, Facebook',
      'CDN: Cloudflare 연동, 글로벌 배포',
      '저장 용량: 플랜에 따라 50GB~무제한',
    ],
    useCases: [
      '유튜브·트위치 동시 방송 크리에이터',
      '쇼핑몰 라이브 커머스 아카이빙',
      '방송사 다중 채널 동시 배포',
      '교육 콘텐츠 다플랫폼 배포',
      '기업 웨비나 녹화·배포',
    ],
    cta: 'VOD / 리스트림 상담 신청',
  },
  {
    slug: 'ai-agent',
    icon: '🤖',
    cat: '보안 / 운영',
    name: 'AI 자율 관제 에이전트',
    seoH1: 'LLM 기반 SOC 자율 보안 관제 에이전트',
    seoH2: '보안 이벤트 분석부터 SOAR 자동 차단까지 AI 무인 관제',
    summary: 'LLM 기반 SOC 에이전트. 위협탐지→분석→대응 자동화로 24/7 무인 관제.',
    desc: 'LLM(대규모 언어 모델)을 활용한 차세대 SOC 자동화 에이전트입니다. 보안 이벤트를 스스로 분석하고, 대응 방안을 결정하며, 실행까지 자동화합니다. 24시간 무인 관제를 실현합니다.',
    tags: ['Claude API', 'Wazuh', 'SOAR', 'SIEM', 'LangChain'],
    highlights: [
      { title: 'LLM 기반 위협 분석', desc: 'Claude API로 보안 이벤트 자연어 분석. 맥락을 이해하는 지능형 대응.' },
      { title: 'SOAR 자동화', desc: '위협 탐지 → 분석 → 격리 → 보고까지 전 과정 자동화. 사람 개입 최소화.' },
      { title: 'Wazuh SIEM 연동', desc: '통합 보안 이벤트 수집·분석. 수천 개 규칙 기반 + AI 이상탐지 하이브리드.' },
      { title: '24/7 무인 관제', desc: '야간·주말 포함 연중무휴 자동 관제. 중요 이벤트만 담당자에게 에스컬레이션.' },
    ],
    specs: [
      'AI 엔진: Claude API + 자체 파인튜닝 모델',
      'SIEM: Wazuh 기반 로그 수집·분석',
      '자동화: SOAR 플레이북 50+ 시나리오',
      '커버리지: 서버·네트워크·앱·클라우드 통합 관제',
      '에스컬레이션: 임계 위협 시 즉시 담당자 알림',
      '리포트: 일간·주간·월간 보안 현황 리포트',
    ],
    useCases: [
      '보안 인력이 부족한 중견기업',
      '24시간 관제가 필요한 금융·의료',
      '클라우드 인프라 보안 자동화',
      '컴플라이언스 감사 로그 자동화',
      '멀티 클라우드 통합 보안 관제',
    ],
    cta: 'AI 관제 에이전트 상담 신청',
  },
]

export const SERVICE_SLUGS = [
  'server-rental',
  'managed-service',
  'ha',
  'db-cluster',
  'system-recovery-migration',
  'lunarflux-guard',
  'cloud-posture',
  'cloud-workload',
  'ai-security',
  'ai-stream-security',
  'deepfake-detection',
  'network-security',
  'zero-trust',
  'llm-security-audit',
  'ultrastream',
  'vod-multistream',
  'ai-agent',
  'aidc',
  'ai-hosting',
] as const

export type ServiceSlug = (typeof SERVICE_SLUGS)[number]

export function getServiceBySlug(slug: ServiceSlug): ServiceData | undefined {
  return servicesData.find(s => s.slug === slug)
}

export function findServiceBySlug(slug: string): ServiceData | undefined {
  return servicesData.find(s => s.slug === slug)
}

/**
 * 판매를 내린 서비스. 상세 페이지 파일은 남겨 두되 사이트 어디에서도 링크하지
 * 않고 검색엔진에도 내보내지 않습니다 — 메뉴·홈·사이트맵(xml·페이지)·관련 서비스
 * 에서 빠지고, 상세 페이지에는 noindex 가 붙습니다.
 *
 * 2026-12-13: 스트리밍(ultrastream, vod-multistream). AI 코로케이션 · AI 보안
 * 전문 회사로 개편하며 내렸습니다. 다시 팔려면 여기서 빼고, Nav 메뉴 항목을
 * 되살리고, 상세 페이지의 `robots` 를 지우세요.
 */
export const UNLISTED_SLUGS: readonly ServiceSlug[] = ['ultrastream', 'vod-multistream']

export function isListedService(slug: string): boolean {
  return !(UNLISTED_SLUGS as readonly string[]).includes(slug)
}

/** 사이트에 노출하는 서비스만. 목록을 그릴 때는 servicesData 대신 이것을 쓰세요. */
export const listedServices: ServiceData[] = servicesData.filter(s => isListedService(s.slug))

/** '서버 운영 / DB' → '서버 운영' */
function categoryRoot(cat: string): string {
  return cat.split('/')[0].trim()
}

/**
 * 기준 서비스와 관련도가 높은 순으로 다른 서비스를 반환합니다.
 *
 * 점수: 같은 세부 카테고리 +3, 같은 대분류(IDC 등) +2, 공통 태그 1개당 +2.
 * 동점이면 servicesData의 원래 순서를 유지합니다 — 정적 빌드 결과가
 * 매번 동일해야 하므로 정렬은 완전히 결정적이어야 합니다.
 */
export function getRelatedServices(slug: string, limit = 4): ServiceData[] {
  const base = findServiceBySlug(slug)
  const others = listedServices.filter(s => s.slug !== slug)
  if (!base) return others.slice(0, limit)

  const baseTags = new Set(base.tags)
  const baseRoot = categoryRoot(base.cat)

  return others
    .map((service, order) => {
      let score = 0
      if (service.cat === base.cat) score += 3
      else if (categoryRoot(service.cat) === baseRoot) score += 2
      score += service.tags.filter(tag => baseTags.has(tag)).length * 2
      return { service, score, order }
    })
    .sort((a, b) => b.score - a.score || a.order - b.order)
    .slice(0, limit)
    .map(entry => entry.service)
}
