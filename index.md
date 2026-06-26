# Quant Modelling [HFT] — Course Index

> Study notes for the **Quantitative Modelling / High-Frequency Trading** course.
> Built from the class slide decks (`ppts/`) and the official exam blueprint (`exam-structure-imgs/`).

## Exam at a glance

| Part | Type | Questions | Marks each | Total | Tests |
|------|------|-----------|-----------|-------|-------|
| **A** | Single Choice (SCQ) | 30 | 1 | 30 | market concepts, data-analysis concepts, signal intuition, research workflow, quant terminology |
| **B** | Multiple Choice (MCQ) | 15 | 2 | 30 | signal identification, feature engineering, alpha-generation & signal-evaluation concepts, research methodology |
| **C** | Numerical & Analytical MCQ | 20 | 2 | 40 | return calcs, moving averages, rolling statistics, hit-rate, average-return, signal-generation logic, volume-spike detection, strategy evaluation |
| | | **65** | | **100** | **Duration: 120 minutes** |

All questions are multiple-choice. **Part C is the heaviest (40 marks) and is purely numerical** — formulas and worked calculations matter most.

## Exam topic blueprint → module map

The exam groups topics into five themes. Each maps to one or more course modules (note pages):

1. **Financial Markets & Market Data** — Markets overview, participants, asset classes, microstructure basics, OHLCV → **Module 2**
2. **Quantitative Analysis Fundamentals** — Returns, rolling statistics, moving averages, volatility, data visualization → **Module 3**
3. **Alpha Signals** — Momentum, mean reversion, volume-based signals, feature engineering, signal construction → **Module 4** (+ 6)
4. **Quant Research & Evaluation** — Backtesting, hit rate, average return, signal stability, signal decay, transaction costs, look-ahead bias → **Module 5** (+ 10)
5. **Quant Research Workflow** — Hypothesis formation, alpha generation, signal evaluation, research validation, research iteration → **Module 1** (+ 4)

---

## Modules (note pages)

### Module 1 — Introduction to Quant Research & Workflow
*Source: Lecture 1 · Exam theme: Quant Research Workflow*

- **Quant vs traditional trading**: data, probability and testing replace intuition and news.
- **What a quant researcher does**: collect data → analyze patterns → build signals → backtest → deploy & monitor.
- **Alpha = a statistical edge**; no signal works 100% of the time, trading is probabilistic.
- The **5-stage research workflow**: Collect Data → Analyze Patterns → Build Signals → Backtest → Deploy.
- Industry: Jane Street, Citadel, Two Sigma, Jump Trading, WorldQuant.
- Why it is hard: markets evolve, competition is intense, signals decay, transaction costs bite.
- **Key takeaway**: Quant Trading = Data + Research + Probability + Discipline.

### Module 2 — Market Microstructure & OHLCV Data
*Source: Lesson 2 · Exam theme: Financial Markets & Market Data*

- **OHLCV** = Open, High, Low, Close, Volume — the standard bar dataset.
- **Bid / Ask / Spread**: bid = highest buyer price, ask = lowest seller price, spread = ask − bid = a transaction cost.
- **Liquidity**: ability to trade size without moving price.
- **Market vs limit orders**: market = execution priority (cross the spread), limit = price priority (rest in the book).
- **Slippage & market impact**: large orders walk the book; execution quality matters.
- Market participants & asset classes; how a BUY is matched against resting sell orders.

### Module 3 — Financial Time Series for Traders
*Source: Lecture 3 · Exam theme: Quantitative Analysis Fundamentals (numerics-heavy)*

- **Prices vs returns**: returns normalize movement and allow fair comparison.
- **Simple return** $r_t = (P_t - P_{t-1})/P_{t-1}$; **log return** $r_t = \ln(P_t/P_{t-1})$.
- **Volatility** = standard deviation of returns; higher vol = higher uncertainty.
- **Moving averages** smooth noisy prices (e.g. 20-day vs 50-day); basis of trend signals.
- **Rolling statistics**: rolling mean / std / volatility over a sliding window.
- Trend-following vs mean reversion intuition; distinguishing **signal from noise**.

### Module 4 — Alpha Signals & Quant Research
*Source: Lecture 4 · Exam theme: Alpha Signals + Workflow*

- **Alpha** = predictive edge beyond benchmark returns.
- **Signal families**: Momentum, Mean Reversion, Breakout, Volume, Cross-Sectional.
- **Momentum rule**: BUY when short MA > long MA, else SELL.
- **Mean reversion**: extreme moves may revert (oversold bounce).
- **Feature engineering**: turn raw data (price, volume) into predictive features (returns, vol, volume ratio).
- **Signal evaluation**: Hit Rate, Average Return per trade, **Information Coefficient (IC)**, Signal Stability, **Signal Decay**.
- **Research pipeline**: Idea → Hypothesis → Data → Features → Signals → Backtest → Validation → Iteration.

### Module 5 — Backtesting Systems & Biases
*Source: Lecture 5 · Exam theme: Quant Research & Evaluation*

- **Backtesting** = apply rules to historical data to measure return & risk before deployment.
- **Good backtest ≠ good strategy** — biases inflate results.
- **Look-ahead bias** (most dangerous): using future info. Fix in code: `signal.shift(1) * returns`.
- **Survivorship bias**: studying only winners (e.g. surviving funds / current index members).
- **Data leakage**: future information sneaks into training/features.
- **Transaction costs & slippage**: gross return − costs − slippage = net return.
- **Backtest checklist**: no look-ahead, no leakage, no survivorship, costs included, validation performed.

### Module 6 — Statistical Arbitrage & Pairs Trading
*Source: Lecture 6 · Exam theme: Alpha Signals (advanced)*

- **Arbitrage** (risk-free, theoretical) vs **statistical arbitrage** (probabilistic, statistics-driven).
- **Stationarity**: mean-reverting series oscillates around a stable mean; random walk does not.
- **Z-score** $z = (x-\mu)/\sigma$ — distance from mean in std-dev units; ±2 = extreme.
- **Trading logic**: z > 2 → sell, z < −2 → buy, exit near z = 0.
- **Pairs trading**: trade the *relationship*, not the price (Visa/Mastercard, Coke/Pepsi).
- **Correlation ≠ cointegration**; spread $= A - \beta B$; market-neutral strategies.

### Module 7 — Portfolio Construction & Risk Management
*Source: Session 7 · Exam theme: Evaluation / Risk*

- **Diversification** reduces concentration risk; benefit depends on **correlation** (corr = 1 → no benefit).
- **Portfolio allocation**: equal-weight vs weighted.
- **Risk metrics**: Volatility (std of returns), **Sharpe ratio** = return per unit risk, **Max Drawdown** (peak-to-trough), Win Rate (and why it misleads).
- **Position sizing** & exposure control: position size × stop-loss % = dollars risked.
- Combining strategies (momentum + mean reversion + pairs) to diversify ideas.

### Module 8 — Machine Learning for Trading
*Source: Session 8 · Exam theme: Feature Engineering / Validation*

- ML = learn patterns from historical data using **features** → predictions.
- **Good features**: relevant, stable, intuitive. **Bad features**: random, unstable, contain future info.
- **Train/test split**, never peek into the future; **overfitting** = memorizing noise (high train, low test).
- **Out-of-sample testing** & **walk-forward validation**.
- Evaluation: **R²** $= 1 - SS_{res}/SS_{tot}$; Linear regression vs decision trees.
- Why ML fails in finance: noise, regime changes, overfitting, transaction costs, signal decay.

### Module 9 — Quant Infrastructure & KDB+/q
*Source: Session 9 · Exam theme: Market Data Infrastructure*

- Markets emit massive **tick data** (every trade/quote/book update) — Excel can't handle it.
- **Tick vs OHLC**: tick = every event (microstructure), OHLC = periodic summary (charting).
- **Time-series data**: time is the primary key.
- **kdb+/q**: columnar database built for time-series speed; columnar reads only needed columns.
- **SQL ↔ q**: `WHERE`→`where`, `GROUP BY`→`by`, `AVG(price)`→`avg price`, `BETWEEN`→`within`.
- **VWAP** $= \sum(price \times size)/\sum(size)$; Python + q research workflow.

### Module 10 — Strategy Robustness & Validation
*Source: Session 10 · Exam theme: Quant Research & Evaluation*

- **Good Backtest ≠ Good Strategy** — the most important lesson.
- Why strategies fail: overfitting, **market regime changes**, transaction costs, competition, bad assumptions.
- **Market regimes**: bull / bear / crisis / sideways (COVID crash, rate hikes, AI boom).
- **Overfitting warning signs**: too many parameters/rules, too much optimization, unrealistically smooth equity curve.
- **Walk-forward testing**: repeatedly retrain & test on rolling windows — more realistic than one split.
- Final thought: *the goal is not strategies that worked, but strategies that continue to work.*

---

## Key formula sheet (Part C focus)

| Concept | Formula |
|---------|---------|
| Simple return | $r_t = \dfrac{P_t - P_{t-1}}{P_{t-1}}$ |
| Log return | $r_t = \ln\!\left(\dfrac{P_t}{P_{t-1}}\right)$ |
| Cumulative return | $\prod_t (1+r_t) - 1$ |
| Simple moving average | $\text{SMA}_n = \dfrac{1}{n}\sum_{i=0}^{n-1} P_{t-i}$ |
| Rolling volatility | $\sigma = \sqrt{\dfrac{1}{n-1}\sum_{i=1}^{n}(r_i - \bar r)^2}$ |
| Z-score | $z = \dfrac{x - \mu}{\sigma}$ |
| Sharpe ratio | $S = \dfrac{R_p - R_f}{\sigma_p}$ |
| Hit rate (win rate) | $\dfrac{\#\,\text{winning trades}}{\#\,\text{total trades}}$ |
| Average return per trade | $\dfrac{1}{N}\sum_{i=1}^{N} r_i$ |
| Max drawdown | $\dfrac{\text{Trough} - \text{Peak}}{\text{Peak}}$ |
| Net return | Gross return − costs − slippage |
| Volume ratio (spike) | $\dfrac{V_t}{\text{avg}(V)}$ |
| VWAP | $\dfrac{\sum (P_i \times V_i)}{\sum V_i}$ |
| Pairs spread | $\text{Spread} = A - \beta B$ |
| R² | $1 - \dfrac{SS_{res}}{SS_{tot}}$ |

## Deliverables

- `notes/01`–`10*.html` — one educational page per module (LaTeX equations, Mermaid diagrams).
- `practice/practice-test-1.html`, `practice-test-2.html` — full mock exams (Part A/B/C) with answers.
- `index.html` — landing page linking everything.
- `assets/styles.css` — shared design system.
