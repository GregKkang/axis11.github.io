---
title: "Dealer Gamma는 시장의 하락을 어떻게 증폭시켰는가?"
date: 2026-11-28
summary: "11월 5일 SPX Dealer Gamma는 하루 만에 +340억 달러에서 −890억 달러로 뒤집혔다. 11월 20일 만기 이후 Short Gamma 노출은 57% 줄었다. 하락과 반등의 속도를 수급 구조로 읽는다."
tags: [options, dealer-gamma, volatility, market-structure, sp500]
draft: false
---

*시장의 방향을 결정하는 것은 펀더멘털이지만, 시장이 움직이는 속도와 폭은 수급 구조에 의해 달라질 수 있다.*

최근 미국 증시의 조정에서 주목할 부분은 하락폭뿐 아니라 하락의 속도다. AI 투자 수익성에 대한 의구심, 높은 장기금리, 기업의 신용위험 등 시장 하락을 설명할 수 있는 요인들은 존재했다. 하지만 이러한 요인만으로 시장이 단기간에 그렇게 빠르게 하락한 이유를 모두 설명하기는 어렵다.

이번 조정에서 주목해야 할 또 하나의 변수는 옵션시장의 Dealer Gamma다.

이전 AXIS11 Research [Dealer Gamma는 시장을 어디까지 움직이는가](/research/equities-bonds/dealer-gamma/ko/)에서는 Dealer Gamma가 시장의 방향을 예측할 수 있는지를 분석했다. 이번에는 다른 관점에서 접근한다. Dealer Gamma가 시장 하락의 원인이었는지가 아니라, 이미 시작된 하락을 얼마나 증폭시킬 수 있었는지를 살펴본다.

## 1 시장 하락이 추가적인 매도를 만들어내는 구조

옵션을 거래하는 Dealer는 일반적으로 기초자산의 가격 변화에 따른 위험을 줄이기 위해 주식이나 지수선물을 이용해 Delta Hedging을 한다. 이 과정에서 Dealer가 보유한 Gamma의 방향에 따라 헤지 거래가 시장에 미치는 영향은 달라진다.

![Dealer Gamma에 따른 헤지 거래의 차이](charts/01_hedging_ko.png)

*그림 1. Gamma의 방향에 따라 같은 하락이 매수로도, 매도로도 이어진다.*

Dealer가 Positive Gamma를 보유하고 있다면 주가가 하락할 때 매수하고, 상승할 때 매도한다. 시장의 움직임과 반대 방향으로 거래하기 때문에 변동성을 완화하는 역할을 한다.

반대로 Negative Gamma를 보유하고 있다면 주가가 하락할 때 매도하고, 상승할 때 매수한다. 시장의 움직임과 같은 방향으로 거래하기 때문에 기존의 가격 움직임을 강화한다.

문제는 시장이 하락하는 과정에서 Dealer의 Negative Gamma 노출이 더욱 커질 수 있다는 것이다. 주가 하락이 추가적인 헤지 매도를 유발하고, 이러한 매도가 다시 주가 하락으로 이어지는 순환 구조가 형성된다.

이러한 매도는 기업의 실적이나 밸류에이션에 대한 새로운 판단에서 발생하는 것이 아니다. 기존 옵션 포지션의 위험을 관리하기 위해 발생하는 기계적인 매도다.

## 2 11월 5일 급락: 하루 만에 바뀐 Dealer Gamma

11월 5일 S&P 500은 하루 만에 4.4% 하락했다. 미국 중간선거 결과와 AI 데이터센터 투자 둔화에 대한 우려가 하락의 배경이었다. 그러나 옵션시장의 포지션을 살펴보면 하락이 왜 그렇게 빠르게 진행되었는지를 이해할 수 있다.

FinzData에 따르면 11월 4일과 5일 사이 SPX Dealer Gamma Exposure(GEX)는 큰 폭으로 변화했다.

![SPX Dealer Gamma Exposure](charts/02_gex_ko.png)

*그림 2. 지수 1% 변동당 달러 노출액. 11월 4일의 Positive Gamma가 하루 만에 뒤집혔다.*

11월 4일 340억 달러의 Positive Gamma를 기록했던 SPX Dealer 포지션은 다음 날 890억 달러의 Negative Gamma로 전환되었다.

GEX의 단위가 지수 1% 변동당 달러 노출액이라는 점을 고려하면, 11월 5일 종가 기준 포지션에서는 지수가 추가로 1% 하락할 경우 이론적으로 890억 달러 상당의 헤지 매도 수요가 발생할 수 있었다.

물론 이는 실제 매도 규모가 아니다. Dealer가 모든 포지션을 즉각적으로 헤지하지는 않으며, 지수가 움직이는 과정에서 Gamma도 계속 변화한다. 그럼에도 시장 하락을 증폭시킬 수 있는 구조가 형성되어 있었다는 점은 중요하다.

SpotGamma의 장중 분석에서도 이러한 현상이 확인된다. 당시 S&P 500의 7,500 행사가에는 Dealer가 매도한 것으로 추정되는 약 44,000계약의 Put 옵션이 집중되어 있었다. 지수가 해당 구간을 통과하면서 헤지 매도 압력이 확대될 수 있는 환경이었다.

## 3 시장의 충격 흡수 장치가 사라졌다

이번 급락에서는 0DTE(Zero Days to Expiration) 옵션의 거래 변화도 주목할 필요가 있다.

평상시 투자자들이 만기 당일의 옵션을 매도하고 Dealer가 이를 매수하면 Dealer는 Positive Gamma를 확보하게 된다. 이러한 포지션은 시장의 작은 가격 충격을 흡수하는 역할을 할 수 있다.

그러나 시장의 불확실성이 높아지고 옵션 매도 전략을 이용하는 투자자들이 거래를 줄이면 이러한 완충 기능도 약화된다.

SpotGamma는 11월 5일 급락 당시 0DTE 옵션 매도자들의 거래 위축이 시장의 안정성을 약화시킨 것으로 분석했다.

여기에 투자자들의 하락 위험을 회피하기 위한 Put 옵션 매수, 내재변동성 상승에 따른 추가적인 헤지 수요까지 더해지면서 시장 하락을 증폭시키는 구조가 형성되었다.

![시장 하락의 자기강화 구조](charts/03_feedback_ko.png)

*그림 3. 펀더멘털 충격이 헤지 매도를 부르고, 그 매도가 다시 하락으로 돌아오는 경로.*

이러한 현상은 Barbon과 Buraschi의 논문 [Gamma Fragility](https://www.abarbon.com/assets/Barbon_Buraschi_2021_Gamma_Fragility.pdf)에서 제시한 시장 불안정성의 구조와도 일치한다. Negative Gamma가 높은 상황에서 시장의 유동성까지 낮아지면 가격 움직임의 지속성과 극단적인 변동 위험이 커질 수 있다는 것이다.

## 4 11월 20일 옵션 만기: 매도 압력의 변화

11월 중순 이후 시장은 다시 급격한 하락세를 보였다. 11월 20일 S&P 500은 6,910까지 하락하며 10월 고점 대비 11.6%의 조정을 기록했다. VIX는 35.89까지 상승했다.

주목할 점은 이날이 월간 옵션 만기일(OPEX)이었다는 것이다.

SpotGamma에 따르면 당시 Dealer Gamma는 약 3년 만에 가장 부정적인 수준에 있었으며, 전체 Gamma Exposure의 약 30%가 11월 20일 만기와 관련되어 있었다.

실제로 옵션 만기 이후 Dealer의 Negative Gamma 노출은 크게 감소했다.

![옵션 만기 전후 SPY Dealer Short Gamma](charts/04_opex_ko.png)

*그림 4. 만기 하루 전후의 Short Gamma 노출. 절대 규모 기준.*

Libella의 추정에 따르면 SPY Dealer의 Short Gamma 노출은 155억 달러에서 66억 달러로 약 57% 감소했다.

이는 시장이 추가로 하락하더라도 Dealer의 헤지 과정에서 발생하는 매도 압력이 이전보다 작아질 수 있다는 것을 의미한다.

옵션 만기가 시장 상승을 보장하는 것은 아니다. 하지만 시장 하락을 증폭시켰던 요인 중 하나가 상당 부분 약화되었다는 점에서 의미가 있다.

## 5 지난주 반등 역시 Dealer Gamma로 설명할 수 있는가

11월 23일 S&P 500은 4.73% 상승했다. Nvidia CEO의 복귀 소식과 AI 관련 기업들의 반등이 주요 상승 요인이었다.

흥미로운 점은 이러한 급격한 반등이 발생했음에도 Dealer Gamma가 여전히 Negative 영역에 있었다는 것이다.

Negative Gamma는 시장 하락에만 영향을 미치는 것이 아니다. 시장이 상승할 때에는 Dealer가 추가적으로 매수해야 하기 때문에 상승 움직임도 증폭시킨다.

지난주의 반등은 다음 두 가지 수급 변화가 동시에 작용했을 가능성이 있다.

- 옵션 만기로 Negative Gamma 노출이 감소하면서 기존의 하락 증폭 구조가 약화되었다.
- 남아 있던 Negative Gamma 포지션은 시장 반등 과정에서 추가적인 헤지 매수 수요를 발생시켰을 가능성이 있다.

그리고 지난주 후반에는 또 하나의 변화가 관찰되었다.

![SPX와 Zero Gamma Level의 변화](charts/05_zero_gamma_ko.png)

*그림 5. 지수가 Zero Gamma Level을 넘어서면 Dealer Gamma는 Positive 영역으로 들어간다.*

FirmTape의 추정치에 따르면 11월 25일과 27일 S&P 500은 Dealer Gamma가 Positive로 전환되는 기준점인 Zero Gamma Level을 상회했다.

이는 반등 초기에는 Negative Gamma에 따른 헤지 매수가 상승폭을 확대하고, 이후에는 Positive Gamma로의 전환이 시장 안정성 회복에 기여했을 가능성을 시사한다.

다만 11월 27일 기준 S&P 500과 Zero Gamma Level의 차이는 약 26포인트에 불과했다. 지수의 약 0.4%에 해당하는 수준이다.

시장이 반등했다고 해서 옵션시장의 구조적인 불안정성이 완전히 해소되었다고 판단하기는 아직 어렵다.

## 6 결론: 시장의 방향과 움직임의 크기는 구분해야 한다

이번 시장 조정의 원인을 Dealer Gamma라고 할 수는 없다. AI 투자에 대한 우려, 높은 금리, 기업의 수익성 및 신용위험 등 펀더멘털에 대한 불확실성은 여전히 존재한다.

그러나 이번 조정 과정에서 관찰된 세 가지 변화는 주목할 만하다.

첫째, 시장 급락과 함께 Dealer Gamma가 급격하게 Negative 영역으로 전환되었다.

둘째, 11월 20일 옵션 만기 이후 Negative Gamma 노출이 상당 부분 감소했다.

셋째, 지난주 반등 과정에서도 Negative Gamma에 의한 헤지 매수가 상승을 증폭시켰을 가능성이 있으며, 이후 일부 추정 모형에서는 Positive Gamma로의 전환이 관찰되었다.

이러한 흐름은 Dealer Gamma가 시장의 방향을 결정하기보다는 시장 움직임의 속도와 폭에 영향을 미친다는 기존의 분석과 일치한다.

이번 급락이 펀더멘털의 악화 정도에 비해 지나치게 빠르고 큰 폭으로 진행되었다면, 그 일부는 옵션시장의 기계적인 헤지 거래로 설명될 수 있을 것이다. 마찬가지로 최근의 급격한 반등도 펀더멘털이 개선된 정도 이상으로 확대되었을 가능성이 있다.

시장의 하락폭이 펀더멘털의 악화 정도를 의미하지 않듯이, 반등의 크기 역시 펀더멘털의 개선 정도를 의미하지는 않는다.

Dealer Gamma를 모니터링해야 하는 이유는 시장의 방향을 예측하기 위해서가 아니라, 시장이 외부 충격에 얼마나 민감하게 반응할 수 있는지를 이해하기 위해서다.

## 자료와 방법

- 지수와 변동성지수 수치는 종가 기준이다. 11월 5일 하락률은 전일 종가 대비 −4.4%, 11월 20일 종가는 6,910이며 10월 종가 고점(10월 6일) 대비 −11.6%다. 11월 20일 VIX 종가는 35.89, 11월 23일 지수 상승률은 +4.73%다. 10월 고점은 장중 고가가 아닌 종가 기준이다.
- Gamma 관련 수치는 모두 외부 업체의 추정치다. GEX는 FinzData, Short Gamma 노출은 Libella, Zero Gamma Level은 FirmTape의 모형 결과이며, 산출 가정과 기초 데이터가 업체마다 다르다. 독립적으로 검증하지 않았고 서로 비교 가능한 값으로 다루지도 않았다.
- GEX의 단위는 지수가 1% 움직일 때 Dealer가 조정해야 하는 노출액이다. 실제 체결된 헤지 거래량이 아니며, Dealer가 포지션 전체를 즉시 헤지한다는 가정에서 계산된다.
- Zero Gamma Level 차트의 일부 지수 값은 공식 종가와 일치하지 않는다. 같은 업체의 세션별 추정치를 사용했으므로 수준 자체보다 지수와 Gamma Level의 상대적 위치를 중심으로 읽었다.
- 0DTE 옵션 거래 위축, 7,500 행사가의 Put 집중, 만기 관련 Gamma 비중은 모두 SpotGamma의 분석을 인용한 것이다.

## 참고자료

1. FinzData — [Weekly Briefing, 2026년 11월 9일](https://finzdata.com/research/weekly-briefing-2026-11-09.pdf)
2. SpotGamma — [The Mechanics Behind Thursday's Selloff](https://spotgamma.com/negative-gamma-selloff-november-opex/)
3. SpotGamma — [Violent Capitulation & Volatility: What's Next?](https://spotgamma.com/negative-gamma-selloff-vix-40/)
4. SpotGamma — [After the Panic: Is a Thanksgiving Rally Possible After Friday's OPEX?](https://spotgamma.com/thanksgiving-rally-opex-panic-low/)
5. Libella — [Macro and Volatility Update, 2026년 11월 23일](https://libella-group.com/Libella_Macro_Vol_Update_23Nov2026.pdf)
6. FirmTape — [SPX Dealer Gamma Session Archive](https://firmtape.com/sessions)
7. Barbon & Buraschi — [Gamma Fragility](https://www.abarbon.com/assets/Barbon_Buraschi_2021_Gamma_Fragility.pdf)
8. Investing.com — [S&P 500 options expiration: will gamma roll-off ease the selloff?](https://www.investing.com/news/stock-market-news/sp-500-options-expiration-will-gamma-rolloff-ease-the-selloff-93CH-5041839)
