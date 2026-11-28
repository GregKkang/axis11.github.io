---
title: "How Dealer Gamma Amplified the Selloff"
date: 2026-11-28
summary: "Third-party estimates show a sharp shift into negative dealer gamma on 5 November and a large reduction in short gamma after the 20 November expiry. These positioning changes help interpret the speed of the selloff and the rebound that followed."
tags: [options, dealer-gamma, volatility, market-structure, sp500]
draft: false
---

*How options hedging can accelerate a selloff—and reinforce the rebound*

The recent US equity correction was striking for its speed as well as its depth. Concerns about AI investment returns, high long-term yields and corporate credit provided a fundamental backdrop. Options positioning offers another way to examine how the selling gathered momentum.

The relevant exposure is **dealer gamma**: how quickly an options dealer’s price sensitivity changes as the underlying market moves.

An earlier AXIS11 Research note, [How Far Does Dealer Gamma Move the Market?](/research/equities-bonds/dealer-gamma/), examined whether gamma could predict market direction. This note asks how dealer hedging may have amplified a decline already under way, and what changed as the market rebounded.

## 1. Why falling prices can trigger more selling

Options dealers typically manage directional exposure by delta-hedging with shares or index futures. Gamma determines how that hedge needs to change when the underlying price moves.

![How dealer gamma changes hedging](charts/01_hedging_en.png)

*Figure 1. With the sign reversed, the same fall produces buying rather than selling.*

**Long gamma:** the dealer buys as prices fall and sells as they rise. This hedging runs against the move and can dampen volatility.

**Short gamma:** the dealer sells as prices fall and buys as they rise. This hedging follows the move and can reinforce it.

Negative gamma can become larger as prices move towards concentrated option positions. Where it does, a decline calls for more hedge selling, potentially adding pressure to prices and triggering another adjustment.

The hedge adjustment does not require a fresh view on earnings or valuation. It responds to the changing risk of existing options positions.

## 2. On 5 November, estimated gamma swung sharply negative

The S&P 500 fell 4.4% on 5 November, against the backdrop of the US midterm results and concerns about slower AI data-centre investment. Dealer positioning suggests a mechanism through which that shock could have been magnified.

According to FinzData, SPX dealer gamma exposure (GEX) changed sharply between 4 and 5 November.

![SPX dealer gamma exposure](charts/02_gex_en.png)

*Figure 2. Dollar exposure per 1% move in the index. The positive gamma of 4 November reversed in a single session.*

FinzData’s estimate moved from **+$34bn on 4 November to −$89bn on 5 November**.

On the provider’s dollar-GEX convention, the 5 November closing estimate implies roughly $89bn of additional hedge selling for a further 1% index decline, **if dealers fully rehedged and that local sensitivity held**.

This is a theoretical sensitivity, not observed sales or a forecast of actual flow. Dealers adjust hedges at different times, and gamma changes with prices and other option inputs. The estimate points to potential amplification; it does not measure how much selling occurred.

SpotGamma’s intraday analysis identified another concentration: around 44,000 puts at the S&P 500’s 7,500 strike, estimated to have been sold by dealers. As the index moved through that area, those positions could increase hedge-selling pressure.

## 3. Less stabilising flow from 0DTE sellers

Trading in zero-days-to-expiration (0DTE) options—contracts expiring that day—may also have changed the market’s ability to absorb the shock.

When customers sell options and dealers take the other side, dealers acquire positive gamma. The resulting hedging can cushion small moves. That is one source of stabilising flow; it is not a fixed description of all 0DTE activity.

If those sellers step back as uncertainty rises, the stabilising flow can weaken.

SpotGamma attributed part of the loss of stability during the 5 November selloff to 0DTE sellers stepping back.

Downside put purchases can add negative gamma when dealers sell the contracts. Changes in implied volatility can also alter hedge requirements, depending on the positions held. Together, these channels offer a plausible explanation for more reactive hedging during the fall.

![How a selloff can reinforce itself](charts/03_feedback_en.png)

*Figure 3. A fundamental shock draws hedge selling, and that selling returns as a further fall.*

The mechanism is consistent with Barbon and Buraschi’s [Gamma Fragility](https://www.abarbon.com/assets/Barbon_Buraschi_2021_Gamma_Fragility.pdf), which links negative gamma and limited liquidity to more persistent price moves and greater risk of extreme outcomes.

## 4. The 20 November expiry removed part of the exposure

Selling intensified again in mid-November. On 20 November, the S&P 500 closed at 6,910, **11.6% below its October peak**, while the VIX reached 35.89.

The decline coincided with the monthly options expiry.

SpotGamma estimated that dealer gamma was then at its most negative in about three years, with roughly 30% of total gamma exposure tied to the 20 November expiry.

A separate estimate shows a substantial reduction after expiry.

![SPY dealer short gamma before and after expiry](charts/04_opex_en.png)

*Figure 4. Short gamma exposure either side of the expiry, in absolute terms.*

Libella estimated that SPY dealer short gamma fell from **$15.5bn to $6.6bn**, a reduction of about **57%**.

All else equal, less short gamma would imply less hedge selling in response to another decline.

Expiry alone does not create a rally. Its significance here is that it reduced one potential amplifier of further losses. The SPY estimate is separate from the SPX measures above and should not be used to reconcile their dollar totals.

## 5. Negative gamma can reinforce a rebound too

On 23 November, the S&P 500 rose 4.73%, alongside Nvidia’s CEO returning and a rebound in AI-related shares.

Dealer gamma estimates remained negative during the rebound. That is compatible with a sharp rise.

The same hedge response works in both directions: short-gamma dealers buy as prices rise, potentially reinforcing the rally.

Two positioning effects may therefore have operated together:

- The expiry reduced negative gamma exposure, weakening the structure that had been amplifying the falls.
- The negative gamma that remained may have generated additional hedge buying as the market rebounded.

Later in the week, some estimates indicated another shift.

![The SPX and the zero gamma level](charts/05_zero_gamma_en.png)

*Figure 5. Above the zero gamma level, dealer gamma moves into positive territory.*

On FirmTape's estimates, the S&P 500 closed above the zero gamma level — the point at which dealer gamma turns positive — on 25 and 27 November.

One possible interpretation is that short-gamma hedge buying reinforced the initial rebound, before a move into positive gamma made hedging more stabilising. The sequence is consistent with that mechanism, rather than proof of its contribution to the rally.

But on 27 November the gap between the S&P 500 and the zero gamma level was only about 26 points, roughly 0.4% of the index.

With such a small cushion above the estimated threshold, the rebound does not establish that the options market’s sensitivity to shocks has normalised.

## 6. What positioning adds to the fundamental explanation

The positioning evidence does not identify dealer gamma as the original cause of the correction. Concerns about AI capex, interest rates, profits and credit remain part of the fundamental assessment.

It does identify three changes relevant to how the market transmitted those concerns:

First, estimated dealer gamma swung sharply negative during the selloff.

Second, short gamma fell substantially after the 20 November expiry.

Third, the remaining negative gamma could have reinforced the rebound, before some estimates showed a return to positive gamma.

Together, these observations are consistent with dealer hedging changing the speed and size of moves. They do not quantify the portion of the correction or recovery attributable to it.

Mechanical hedging can make a decline larger than a fundamental shock alone would produce. It can also accelerate a rebound without an equivalent improvement in the outlook. This evidence supports examining those channels, but does not establish a fundamental “fair” size for either move.

**Neither the size of the fall nor the size of the rebound measures the change in fundamentals on its own.**

Monitoring dealer gamma helps assess how strongly the market may react to a shock—and how that reaction may change when prices cross key levels or options expire.

## Data and method

- Index and volatility figures are closing values. The 5 November fall is −4.4% against the previous close; the 20 November close of 6,910 is 11.6% below the October closing high of 6 October; the VIX closed at 35.89 on 20 November; the index rose 4.73% on 23 November. The October peak is on a closing basis, not an intraday high.
- All gamma figures are third-party estimates. GEX is FinzData's, short gamma exposure is Libella's and the zero gamma level is FirmTape's, each from a different model with different assumptions and inputs. None has been independently verified, and they are not treated as comparable with one another.
- GEX is the exposure a dealer would have to adjust for a 1% move in the index. It is not executed hedging volume, and it assumes a dealer hedges the whole position immediately.
- Some index values in the zero gamma chart do not match official closes. They come from one provider's session estimates, so the chart is read for the relative position of the index and the gamma level rather than for the levels themselves.
- The withdrawal of 0DTE sellers, the concentration of puts at the 7,500 strike and the share of gamma tied to the expiry are all cited from SpotGamma's analysis.

## Sources

1. FinzData — [Weekly Briefing, 9 November 2026](https://finzdata.com/research/weekly-briefing-2026-11-09.pdf)
2. SpotGamma — [The Mechanics Behind Thursday's Selloff](https://spotgamma.com/negative-gamma-selloff-november-opex/)
3. SpotGamma — [Violent Capitulation & Volatility: What's Next?](https://spotgamma.com/negative-gamma-selloff-vix-40/)
4. SpotGamma — [After the Panic: Is a Thanksgiving Rally Possible After Friday's OPEX?](https://spotgamma.com/thanksgiving-rally-opex-panic-low/)
5. Libella — [Macro and Volatility Update, 23 November 2026](https://libella-group.com/Libella_Macro_Vol_Update_23Nov2026.pdf)
6. FirmTape — [SPX Dealer Gamma Session Archive](https://firmtape.com/sessions)
7. Barbon & Buraschi — [Gamma Fragility](https://www.abarbon.com/assets/Barbon_Buraschi_2021_Gamma_Fragility.pdf)
8. Investing.com — [S&P 500 options expiration: will gamma roll-off ease the selloff?](https://www.investing.com/news/stock-market-news/sp-500-options-expiration-will-gamma-rolloff-ease-the-selloff-93CH-5041839)
