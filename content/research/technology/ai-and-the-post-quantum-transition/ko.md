---
title: "AI가 앞당긴 양자보안 시대 — 새로운 IT 투자 사이클의 시작인가?"
date: 2026-12-07
summary: "AI가 기존 암호의 수학적 약점을 찾았을 가능성이 제기되면서 일부 기업이 양자내성암호 전환 목표를 2027년으로 당겼다. 배포된 암호가 뚫렸다는 공개 증거는 없다. 전환을 강제하는 것은 양자컴퓨터가 아니라 규정의 기한과 지금 수집해 나중에 해독하는 위험이다."
tags: [pqc, cryptography, cybersecurity, quantum, it-spending]
draft: false
---

*AI가 수학에서 앞서 나가면 암호 교체는 기술의 문제가 아니라 일정의 문제가 된다*

지난주 시장을 움직인 뉴스는 보안이었다. AI가 기존 암호체계를 무력화할 수 있는 새로운 수학적 방법을 찾아냈을 가능성이 제기됐다. 12월 3일 Cloudflare는 양자내성암호(PQC) 전환 완료 목표를 2029년에서 2027년으로 앞당겼고, 12월 5일 장 마감 뒤에는 OpenAI와 Anthropic이 자체 시스템의 전환을 2027년 상반기까지 끝내겠다고 발표했다.

정리하면 양자컴퓨터가 충분히 발전해야 생길 것으로 봤던 보안 위협이 AI 때문에 앞당겨질 수 있다는 우려다. 사이버보안과 양자컴퓨팅 관련 기업의 주가는 급등했고, 암호자산 관련 종목은 급락했다.

이 글은 지난주 공개된 연구와 정부 발표를 시간 순서로 정리하고, 확인된 사실과 확인되지 않은 추정을 나눈 다음, 이 변화가 IT 투자로 이어질 수 있는 경로와 그것을 확인할 방법을 검토한다. 날짜는 미국 기준이다.

## 1. 지난주 시장이 반응한 것은 무엇인가

| 날짜 | 확인한 사실 | 시장에서 읽을 부분 |
|---|---|---|
| 11월 30일 | Anthropic이 격자 관련 논문 4편과 Lean 4 형식화를 공개했다. 저장소는 내부 연구용 Claude가 결과를 발견했다고 밝힌다. [연구 저장소 원문](https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/README.md) | AI가 암호학 연구에 기여한 공개 사례다. |
| 12월 1일 | 영국 NCSC는 공개 논문의 이론적 양자 공격에 필요한 자원이 막대하며, 배포 중인 ML-KEM과 ML-DSA에 실질적 위협을 주지 않는다고 평가했다. 기존 전환 권고는 유지했다. [NCSC 성명](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research.pdf) | 새 이론과 배포 환경에서의 공격 가능성 사이에 큰 차이가 있다. |
| 12월 2일 | 백악관 국가사이버국장실(ONCD), NSA, CISA는 미국 AI 기업이 현재 쓰이는 일부 암호에 영향을 주는 발견을 보고했다고 밝혔다. 정부 평가는 즉각적이고 광범위한 위협이 없다는 것이었다. NSA는 국가안보시스템의 전환을 즉시 가속하라고 권고했다. [미 정부 공동성명](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA 권고](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) | 적용 범위가 특정된 정부 권고다. 민간 지출 규모는 별도 문제다. |
| 12월 2일 | PQC 전환을 지지하는 공동성명에 Amazon, Anthropic, Apple, Cloudflare, Google, Meta, Microsoft, OpenAI, Oracle 등 9개 기업이 이름을 올렸다. [OpenAI 게시본](https://openai.com/index/joint-statement-post-quantum-cryptography/) | 광범위한 지지 표명이다. 회사별 발주액이나 전환 완료 날짜는 이 성명에서 확인되지 않는다. |
| 12월 3일 | Cloudflare는 자체 위험 분석과 NSA 발표를 근거로 전환 완료 목표를 2029년에서 2027년으로 앞당겼다. [Cloudflare 연구진의 업데이트](https://blog.cloudflare.com/pq-is-still-safe/) · [Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/) | 전환 일정이 실제로 바뀐 공개 사례다. |
| 12월 5일 | OpenAI와 Anthropic은 각각 미공개 모델을 시험하는 과정에서 인터넷을 보호하는 일부 암호의 수학적 약점을 발견했다고 발표했다. 양사는 접근을 제한하고 방법과 정확한 발견 일정을 공개하지 않았다. 이번 발견이 NIST PQC 표준에 영향을 주지 않으며 11월 30일 공개 연구와 별개라고 밝혔다. 자체 시스템의 완료 목표는 2027년 상반기이며 핵심 시스템은 이보다 먼저 전환할 계획이다. [양사 성명](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [WSJ 보도](https://www.wsj.com/tech/ai/anthropic-and-openai-lock-down-cryptographic-research-after-fresh-findings-9b53f95a) | 금요일 장 마감 이후 나온 성명이다. 그 주 주가를 설명할 때는 앞서 공개된 정보와 시간 순서를 구분해야 한다. |

Cloudflare의 CEO Matthew Prince는 관련 내용을 사전에 전달받았으며, 사안이 중대하지만 아직 세부 내용을 공개할 수 없다는 취지로 발언했다. 미국 정부 역시 AI 기업들이 현재 사용 중인 일부 암호체계의 안전성에 영향을 미치는 발견을 했다고 밝혔지만, 즉각적이고 광범위한 위협이 발생한 것은 아니라는 입장이다. [Fortune의 Prince 인터뷰](https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/) · [양사 성명](https://openai.com/index/joint-statement-recent-advances-cryptography/)

## 2. 12월 5일 공동성명이 밝힌 것

이번 사건의 실체를 판단하는 데 가장 중요한 자료는 12월 5일 OpenAI와 Anthropic의 공동성명이다. 성명의 요지는 다음과 같다.

- 양사가 미공개 AI 모델을 시험하는 과정에서 각각 독립적으로 기존 암호체계의 취약점을 발견했다.
- 취약점은 소프트웨어 구현상의 오류가 아니라 암호체계를 구성하는 수학적 원리 자체에 있다.
- 발견한 취약점은 현재 NIST의 양자내성암호 표준에는 영향을 미치지 않는다.
- 발견 방법과 구체적인 연구 결과는 공개하지 않는다.
- 수년 후로 예정했던 자체 시스템의 양자내성암호 전환을 2027년 상반기까지 완료한다.

공개되지 않은 것도 분명하다. 어떤 암호의 어떤 성질이 깨졌는지, 그 방법이 일반 컴퓨터에서 실행 가능한지, 비용이 얼마나 드는지는 밝히지 않았다. 외부에서 검증할 수 없는 정보다. 이 글은 성명과 정부 평가에 적힌 내용까지만 사실로 다룬다.

## 3. 기존 보안체계의 무엇이 문제인가

인터넷 뱅킹을 이용할 때 웹 브라우저와 은행 서버 사이에서는 두 가지 보안 절차가 이루어진다. 첫째는 접속한 웹사이트가 가짜가 아니라 실제 은행의 사이트인지 확인하는 것이다. 둘째는 비밀번호, 계좌번호, 거래 내역을 다른 사람이 알아볼 수 없도록 암호화하는 것이다. 이를 위해 브라우저와 서버는 둘만 아는 비밀 암호키를 만들어 쓴다. 이 키가 있으면 중간에 데이터를 가로채도 내용을 알아볼 수 없다.

양자컴퓨터 때문에 먼저 교체해야 하는 것은 데이터를 암호화하는 기술 자체가 아니라, 상대방이 진짜인지 확인하는 기술과 양쪽이 안전하게 비밀 키를 만드는 기술이다. 이 두 과정에 널리 쓰이는 공개키 암호가 충분히 강력한 양자컴퓨터에 무력화될 수 있기 때문이다.

| 기술 | 의존하는 수학 | 실제 역할 |
|---|---|---|
| RSA | 큰 정수의 소인수분해와 관련된 문제 | 서명, 일부 기존 시스템의 키 운반 |
| ECC | 타원곡선 이산로그 문제 | ECDH 계열 키 합의, ECDSA 계열 서명 |
| ML-KEM | 모듈 격자 문제 | 두 시스템이 공유 비밀을 설정하는 키 캡슐화. 서명은 별도 알고리즘이 담당한다 |
| ML-DSA | 모듈 격자 문제 | 인증서, 소프트웨어 배포 등에 쓰는 전자서명 |
| SLH-DSA | 해시 함수의 보안 성질 | 격자와 다른 수학에 의존하는 상태 비저장 전자서명. 서명이 커질 수 있어 용도별로 비용을 평가한다 |

기존 컴퓨터로는 RSA와 ECC의 핵심 수학 문제를 현실적인 시간 안에 풀기 어렵다. 그러나 충분히 발전한 양자컴퓨터는 이를 풀 수 있을 것으로 예상된다. 이번 사건은 양자컴퓨터가 완성되기 전에 AI가 새로운 수학적 해법을 찾아낼 가능성을 보여준 것이다.

## 4. 양자내성암호는 무엇인가

**양자내성암호(Post-Quantum Cryptography, PQC)**는 미래의 고성능 양자컴퓨터로도 해독하기 어렵도록 설계된 암호이며, 일반 컴퓨터에서 작동한다. 지금 알려진 일반 컴퓨터와 양자컴퓨터의 공격을 모두 견디도록 설계된 암호체계로 이해하면 된다.

![RSA·ECC와 PQC의 역할 비교](charts/pqc-map-ko.png)

*그림 1. 암호가 맡는 역할은 그대로이고, 그 역할을 떠받치는 수학이 바뀐다.*

왜 더 어려운 문제인지 살펴보자. 대표적인 양자내성암호는 격자 기반 암호(Lattice-based Cryptography)다. 격자란 바둑판처럼 일정한 규칙에 따라 점들이 배열된 구조를 말한다. 점들이 정확한 위치에 있으면 어떤 규칙으로 배열됐는지 쉽게 알아낼 수 있다. 일부 점이 조금씩 어긋나도 단순한 그림에서는 원래 규칙을 찾아낼 수 있다. 그러나 수백 개의 변수가 서로 얽혀 있고 여기에 작은 오차까지 의도적으로 더하면, 원래 규칙이나 숨은 값을 찾아내기는 매우 어려워진다.

![격자점과 잡음으로 어긋난 점](charts/lattice-ko.png)

*그림 2. 낮은 차원에서는 규칙이 보인다. 차원이 높아지고 잡음이 더해지면 숨은 값을 되찾기 어려워진다.*

ML-KEM은 이 성질을 이용한다. 암호를 만드는 과정은 비교적 쉽지만, 공개된 정보만으로 숨은 비밀값을 찾아내기는 어렵도록 설계돼 있다. 현재까지는 양자컴퓨터를 쓰더라도 이 문제를 효율적으로 푸는 방법이 알려져 있지 않다. 다만 격자와 관련된 새로운 수학적 해법이 나왔다고 해서 ML-KEM의 보안이 곧바로 무너지는 것은 아니다. 그 해법이 실제 암호 시스템의 차원과 보안 수준을 감당할 수 있는지는 따로 검증해야 한다.

## 5. AI의 수학적 발견과 양자컴퓨터는 위험이 발생하는 경로가 다르다

현재의 보안 기술은 서로 다른 두 가지 위협에 노출돼 있다. 하나는 양자컴퓨터의 발전이고, 다른 하나는 AI를 활용한 새로운 수학적 해법의 발견이다. 여기에 미래의 해독을 목적으로 지금부터 정보를 모으는 위험이 더해진다.

RSA와 ECC는 일반 컴퓨터로 풀기 어려운 수학 문제를 기반으로 만들어졌다. 그러나 양자컴퓨터를 쓰면 이 문제를 빠르게 푸는 방법이 이미 알려져 있다. 쇼어 알고리즘이다. 지금은 양자컴퓨터의 성능이 모자라 실제 보안 시스템을 무력화하기 어렵다. 따라서 문제는 암호를 어떻게 풀 것인가가 아니라, 풀 수 있을 만큼 강력한 양자컴퓨터가 언제 나오는가이다. 모든 암호가 같은 위험에 노출되는 것도 아니다. 데이터를 직접 암호화하는 AES 같은 기술은 양자컴퓨터의 영향을 상대적으로 덜 받으며, 키 길이를 늘리는 방식으로 대응할 수 있다.

AI가 가져오는 위험은 경로가 다르다. 사람이 풀기 어렵다고 판단했던 수학 문제를 AI가 분석하면서 새로운 풀이를 찾아낼 가능성이 있기 때문이다. 양자내성암호 역시 풀기 어렵다고 알려진 수학 문제 위에 서 있다. AI가 그 문제를 효율적으로 푸는 방법을 찾아낸다면 양자내성암호도 안전하지 않을 수 있다.

다만 새로운 해법이 나왔다고 해서 지금 쓰는 암호가 당장 무력화되는 것은 아니다. 이론적으로만 가능한 해법일 수도 있고, 일반 컴퓨터가 아니라 강력한 양자컴퓨터가 있어야 실행할 수 있는 해법일 수도 있다. Anthropic이 11월 30일 공개한 연구는 이론적인 양자컴퓨터 활용 방법에 관한 것이었다. 반면 12월 5일 알려진 발견은 구체적인 내용이 공개되지 않아 일반 컴퓨터만으로 실제 암호를 해독할 수 있는지 판단하기 어렵다.

**결국 양자내성암호를 도입하는 것만으로 보안 문제가 영구적으로 해결되지는 않는다.** 앞으로도 새로운 수학적 발견에 따라 암호를 다시 교체해야 할 수 있다. 기업은 새 암호를 도입하는 데 그치지 않고, 더 안전한 기술이 나왔을 때 기존 시스템을 빠르게 교체할 수 있도록 설계해야 한다. 이를 암호 민첩성(Crypto Agility)이라고 한다.

## 6. 암호를 풀 양자컴퓨터가 없는데 왜 지금 교체해야 하는가

지금 암호화된 정보를 수집해 보관했다가 나중에 해독하는 것이 가능하기 때문이다. 이를 HNDL(Harvest Now, Decrypt Later)이라고 한다.

![HNDL을 활용한 미래 공격](charts/hndl-ko.png)

*그림 3. 지금 가로챈 암호문은 당장 읽을 수 없어도 보관할 수 있다. 해독은 나중에 가능해진다.*

병원이 환자의 의료정보를 최소 10년간 비밀로 유지해야 한다고 해보자. 누군가 지금 암호화된 의료정보를 가로채 저장해 두었다가 5년 뒤 해독한다면, 여전히 보호해야 할 정보가 노출된다. 더구나 병원이 보안 시스템을 교체하는 데 3년이 걸린다면 그 3년 동안 오가는 정보도 같은 위험에 놓인다. 나중에 아무리 안전한 시스템을 들여도 이미 빠져나간 정보를 되돌릴 수는 없다. 지켜야 하는 기간이 길고 교체에 걸리는 시간이 길수록 노출 구간은 길어진다.

또 다른 위험은 전자서명의 위조다. 기존 전자서명을 위조할 수 있게 되면 악성 프로그램을 정상적인 소프트웨어 업데이트처럼 배포할 수 있고, 중요한 전자문서가 진짜인지 확인하기 어려워진다.

이 둘을 합치면 기업이 강력한 양자컴퓨터가 등장할 때까지 기다릴 수 없는 이유가 된다. 지금부터 양자내성암호로 전환하면서, 새로운 위협이 나와도 암호를 신속하게 교체할 수 있는 구조를 함께 만들어야 한다. 양자보안 관련 IT 투자가 양자컴퓨터의 상용화보다 훨씬 앞서 시작될 수 있는 이유이고, 일회성 교체가 아니라 지속적인 투자 사이클로 이어질 수 있는 이유이기도 하다.

## 7. 양자내성암호 전환은 어떻게 새로운 IT 투자로 이어지는가

미국은 이미 구체적인 일정을 제시해 두었다. NIST는 2026년 10월 최종 지침(IR 8547)에서 양자컴퓨터에 취약한 기존 공개키 암호를 2030년 이후 단계적으로 폐기하고, 2035년 이후에는 NIST 표준과 지침에서 사용을 허용하지 않겠다고 밝혔다. 연방의 고가치 자산(HVA)과 고영향 시스템에는 더 빠른 기한이 적용된다. 키 설정은 2030년 12월 31일까지, 전자서명은 2031년 12월 31일까지다. 이 기한은 행정명령 14412와 OMB 메모 M-26-15에서 나온 것으로, 민간 기업이 자체적으로 정한 2027년 목표와는 성격이 다르다. [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final)

전환은 새 보안 프로그램을 설치하는 것으로 끝나지 않는다. 기업이 운영하는 수많은 시스템과 장비를 점검하고 새 암호를 적용하는 과정이 필요하다.

**첫째, 기존 보안 시스템을 조사해야 한다.** 서버, 네트워크 장비, 인터넷 접속 시스템, 전자문서, 소프트웨어 업데이트 체계에 어떤 암호가 쓰이는지 파악해야 한다. 외부 업체에서 받는 서비스도 조사 대상이다.

**둘째, 어떤 시스템부터 교체할지 정해야 한다.** 모든 시스템을 동시에 바꾸기는 어렵다. 지켜야 하는 기간이 길고 노출이 큰 쪽부터 교체하게 된다.

| 산업 | 주요 투자 필요 영역 |
|---|---|
| 정부·국방 | 국가기밀, 정부 통신망 |
| 금융 | 인터넷 뱅킹, 결제 시스템, 고객정보 |
| 의료 | 장기간 보호해야 하는 환자의 의료정보 |
| 통신 | 통신망과 네트워크 장비 |
| 제조업 | 장기간 사용하는 생산설비와 산업용 장비 |
| IT·클라우드 | 데이터센터, 서버, 소프트웨어 보안 |

**셋째, 새 기술이 기존 시스템에서 제대로 작동하는지 확인해야 한다.** 데이터 전송 속도가 느려지지 않는지, 기존 장비와 호환되는지, 문제가 생겼을 때 되돌릴 수 있는지를 시험해야 한다.

**넷째, 실제 시스템과 장비를 교체해야 한다.** 소프트웨어 업데이트로 해결되는 경우도 있지만, 오래된 장비는 새 암호를 지원하지 못해 장비 자체를 바꿔야 한다. 전환 과정에서 기존 방식과 새 방식을 함께 운영해야 할 수도 있다. 이 과정에서 보안 소프트웨어, 네트워크 장비, 보안 인력, IT 컨설팅과 시스템 관리 서비스 수요가 늘어날 수 있다.

## 8. 시장 반응

시장 반응은 극명하게 갈렸다. 보안 관련 기업이 주목받은 반면, 양자컴퓨터로 인한 탈취 우려가 제기된 암호자산 관련 기업은 약세를 보였다.

![11월 27일 종가를 100으로 환산한 LAES, NET, 나스닥 종합, COIN의 가격 추이](charts/market-ko.png)

*그림 4. 같은 뉴스에 보안주와 암호자산 관련주가 반대로 움직였다. 지수는 거의 변하지 않았다.*

| 종목·지수 | 11월 27일 종가 | 12월 4일 종가 | 주간 가격 변동 |
|---|---:|---:|---:|
| SEALSQ (LAES) | $1.37 | $3.37 | +146.0% |
| Cloudflare (NET) | $296.79 | $384.01 | +29.4% |
| 나스닥 종합 | 24,129.50 | 24,186.78 | +0.2% |
| Coinbase (COIN) | $107.04 | $91.32 | −14.7% |

공급 측면에서 어떤 제품과 사업이 실제로 존재하는지 정리하면 다음과 같다. 수혜 범위나 주가의 적정 수준은 이 글에서 다루지 않는다.

| 공급 분야 | 확인한 제품과 사업 | 매출에 대해 확인할 수 있는 범위 |
|---|---|---|
| 네트워크·클라우드 — Cloudflare (NET) | 방문자와 Cloudflare 사이의 PQC 키 설정을 배포했고, 인증서·토큰까지 포함한 전환을 추진한다. [제품 및 일정](https://blog.cloudflare.com/project-quantum-leap/) | PQC를 추가 비용 없이 제공한다고 밝혔다. 2026년 3분기 총매출 약 **7.83억 달러**에서 PQC 매출은 별도로 확인되지 않는다. 경제적 효과는 유료 계약 확보·유지에 나타날 수 있다. [SEC 10-Q](https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm) |
| 방화벽·VPN — Palo Alto Networks (PANW), Fortinet (FTNT) | PAN-OS 12.1은 IPsec용 PQC 키 설정을 문서화했다. FortiOS도 PQC 준비 기능을 문서화했다. [PAN-OS 지원 목록](https://docs.paloaltonetworks.com/compatibility-matrix/reference/supported-cipher-suites/cipher-suites-supported-in-pan-os-12-1/cipher-suites-supported-in-pan-os-12-1-ipsec) · [FortiOS 제품 문서](https://docs.fortinet.com/document/fortigate/latest/administration-guide/482471/post-quantum-readiness) | 조기 장비 교체와 업그레이드는 수혜 경로다. 제품 문서만으로는 PQC 별도 매출이나 유료 계약 규모를 산출할 수 없다. |
| HSM·시스템 전환 — Thales, IBM | Thales Luna HSM 7은 펌웨어 7.9.0 이상에서 ML-KEM·ML-DSA를 지원한다. IBM Quantum Safe Explorer는 코드의 암호 사용을 분석해 목록을 만든다. [Thales SDK](https://thalesdocs.com/gphsm/luna/7/docs/network/Content/PDF_Network/SDK%20Reference.pdf) · [IBM 제품 문서](https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=quantum-safe-explorer-overview) | 기존 HSM을 소프트웨어로 업그레이드할 수 있으면 하드웨어 교체 규모는 줄어든다. IBM에는 목록 작성과 통합 서비스 경로가 있다. 양사의 PQC 별도 인식 매출은 확인되지 않는다. |
| 보안 반도체 — SEALSQ (LAES) | QS7001 보안 칩과 QVault TPM 프로그램을 공개했다. 9개월 잠정 실적과 인증 일정을 발표했다. [회사 실적·제품 발표](https://www.sealsq.com/investors/news-releases/sealsq-corp-announces-9m-2026-preliminary-revenue-of-16.3-million-up-65-year-on-year) | 9개월 **잠정 총매출 1,630만 달러**. 상반기 발표의 1억 달러 이상 PQC 파이프라인은 2029년까지의 잠재 기회다. 두 자료로 PQC 제품의 인식 매출 규모를 산출할 수 없다. [상반기 발표](https://www.sealsq.com/investors/news-releases/sealsq-reports-h1-2026-financial-and-operational-results-revenue-increases-131-to-11.2-million-fy2026-guidance-reaffirmed) |
| 양자컴퓨터·네트워크 — IonQ (IONQ) | 양자컴퓨팅 외에 네트워킹과 보안 사업을 보유한다. [IonQ SEC 10-Q](https://www.sec.gov/Archives/edgar/data/1824920/000119312526449829/ionq-20260930.htm) | 보안 사업에 대한 노출은 존재한다. 고객의 ML-KEM 배포가 양자컴퓨터 주문으로 이어지는 기술적 연결고리는 없으며, 회사 전체 매출에서 PQC 전환 수요를 따로 산출할 수 없다. |

## 9. 결론: 바뀐 것은 방향이 아니라 속도다

지난주에 바뀐 것은 전환의 방향이 아니라 속도다. 미국 표준은 이미 2030년 이후 기존 공개키 암호의 단계적 폐기와 2035년 이후 사용 금지를 제시하고 있었고, 연방의 고가치 자산과 고영향 시스템에는 2030년 말과 2031년 말이라는 기한이 있었다. 여기에 민간 몇 곳이 자체 목표를 2027년으로 당겼고, NSA는 국가안보시스템의 전환을 즉시 가속하라고 권고했다.

바뀌지 않은 것도 분명하다. 배포된 암호가 실제로 뚫렸다는 공개 증거는 없다. NCSC는 공개 논문의 공격이 배포 중인 ML-KEM과 ML-DSA에 실질적 위협이 아니라고 평가했고, 미국 정부도 즉각적이고 광범위한 위협은 없다고 했다. 12월 5일 발표된 발견은 대상도 방법도 공개되지 않았다. 외부에서 검증할 수 없는 정보에 투자 판단의 무게를 싣기는 어렵다.

그럼에도 이 전환이 IT 지출로 이어질 가능성은 그 발견의 진위와 비교적 독립적이다. 지출을 강제하는 것은 양자컴퓨터의 완성이 아니라 규정의 기한과 HNDL이기 때문이다. 지금 가로채 둔 암호문은 나중에 풀리고, 오래 지켜야 하는 데이터일수록 전환이 늦어질수록 노출 구간이 길어진다. 전환 작업도 프로그램 설치로 끝나지 않는다. 암호 사용 현황 조사, 우선순위 결정, 호환성 시험, 장비 교체가 차례로 따라오고, 새 수학이 나올 가능성에 대비한 암호 민첩성은 일회성 교체가 아니라 상시 요구사항이 된다. 이것이 이번 사건을 한 주짜리 뉴스가 아니라 투자 사이클의 문제로 볼 수 있는 근거다.

확인할 것은 세 가지다. 첫째, 발표가 아니라 실제 운영 환경에서의 배포다. 둘째, 기존 계획을 넘어선 예산이다. 연방 예산과 기업의 보안 예산에서 PQC가 별도 항목으로 잡히는지 보면 된다. 셋째, 공급사의 유료 계약과 인식 매출이다. 이 셋이 함께 확인되면 방어적 IT 투자 사이클로 볼 근거가 생긴다. 가장 먼저 확인할 수 있는 자리는 공급사들의 다음 분기 실적과 2027년 연방 예산 편성이다.

반대 방향의 신호도 같이 봐야 한다. Cloudflare는 PQC를 추가 비용 없이 제공한다고 밝혔다. 주요 공급사가 PQC를 기본 기능으로 묶으면 전환이 실제로 일어나도 공급사의 매출로는 잡히지 않는다. 전환 기한이 뒤로 밀리거나, 비공개 발견이 좁은 범위의 이론적 결과로 정리되는 경우도 마찬가지다. 전환의 규모와 투자 기회의 규모는 같지 않다.

지난주의 가격 움직임 자체는 근거가 아니다. 1달러대 소형주가 한 주에 146% 오른 것은 뉴스에 대한 반응이지 매출의 증거가 아니다. **지금 판단의 기준이 되는 것은 AI가 무엇을 발견했는가가 아니라 2030년과 2031년이라는 날짜다.** 기한은 이미 정해져 있고, 지난주의 사건은 그 기한을 앞당기는 쪽으로 작용했다.

## 데이터와 방법

- 주가와 지수는 일별 종가이고 기준일은 11월 27일 종가다. 배당을 제외한 가격 변동률이다. 표의 네 종목·지수는 보안과 암호자산 양쪽의 반응을 보기 위한 표본이며 업종 전체를 대표하지 않는다.
- 사건 정리의 날짜는 미국 기준이다. 12월 5일 성명은 미국 시장이 닫힌 뒤에 나왔으므로, 그 주의 주가를 설명할 때는 그 전에 공개된 정보와 구분해야 한다.
- 12월 5일 발표된 발견은 대상과 방법이 공개되지 않았다. 일반 컴퓨터만으로 실제 암호를 해독할 수 있는지는 공개 자료로 판단할 수 없다. 이 글은 양사 성명과 정부 평가에 적힌 내용까지만 사실로 다룬다.
- 2030년·2035년 일정은 NIST IR 8547의 내용이다. 2030년 12월 31일(키 설정)과 2031년 12월 31일(전자서명)은 연방의 고가치 자산과 고영향 시스템에 적용되는 기한이며, 행정명령 14412와 OMB M-26-15에서 나온다. 민간 기업이 자체적으로 정한 2027년 목표와는 성격이 다르다.
- 공급사 표의 제품과 기능은 각사 제품 문서와 공시에서 확인했다. 어느 회사도 PQC 매출을 별도로 공시하지 않으므로, 전환 수요가 매출에 얼마나 반영됐는지는 공개 자료로 산출할 수 없다.
- 격자 그림은 잡음이 왜 문제를 어렵게 만드는지 보이기 위한 비유다. ML-KEM의 실제 연산 과정을 나타낸 것이 아니다.

## 참고자료

1. [OpenAI·Anthropic 공동성명 — 암호학 관련 최근 진전](https://openai.com/index/joint-statement-recent-advances-cryptography/) · [PQC 전환 지지 공동성명](https://openai.com/index/joint-statement-post-quantum-cryptography/)
2. [미 정부 공동성명(ONCD·NSA·CISA)](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf) · [NSA 권고](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/)
3. [영국 NCSC — 최근 양자내성암호 연구에 대한 성명](https://www.ncsc.gov.uk/sites/default/files/2026-12/NCSC-statement-on-recent-post-quantum-cryptography-research.pdf)
4. [NIST IR 8547 — 양자내성암호 표준으로의 전환](https://csrc.nist.gov/pubs/ir/8547/final)
5. Cloudflare — [Project Quantum Leap](https://blog.cloudflare.com/project-quantum-leap/) · [PQ is still safe](https://blog.cloudflare.com/pq-is-still-safe/) · [Fortune의 Matthew Prince 인터뷰](https://fortune.com/2026/12/03/cloudflare-ceo-matthew-prince-ai-encryption-threat/)
6. [Anthropic 격자 연구 저장소](https://raw.githubusercontent.com/anthropics/formal-math/main/lattices/README.md) · [WSJ 보도](https://www.wsj.com/tech/ai/anthropic-and-openai-lock-down-cryptographic-research-after-fresh-findings-9b53f95a)
7. 공급사 자료 — [Cloudflare 10-Q](https://www.sec.gov/Archives/edgar/data/1477333/000147733326000061/cloud-20260930.htm) · [PAN-OS 12.1](https://docs.paloaltonetworks.com/compatibility-matrix/reference/supported-cipher-suites/cipher-suites-supported-in-pan-os-12-1/cipher-suites-supported-in-pan-os-12-1-ipsec) · [FortiOS](https://docs.fortinet.com/document/fortigate/latest/administration-guide/482471/post-quantum-readiness) · [Thales Luna SDK](https://thalesdocs.com/gphsm/luna/7/docs/network/Content/PDF_Network/SDK%20Reference.pdf) · [IBM Quantum Safe Explorer](https://www.ibm.com/docs/en/quantum-safe/quantum-safe-explorer/2.x?topic=quantum-safe-explorer-overview) · [SEALSQ 9개월 잠정 실적](https://www.sealsq.com/investors/news-releases/sealsq-corp-announces-9m-2026-preliminary-revenue-of-16.3-million-up-65-year-on-year) · [IonQ 10-Q](https://www.sec.gov/Archives/edgar/data/1824920/000119312526449829/ionq-20260930.htm)
