> Markdown copy of "Learning and Limitations of Heuristic Pricing: Evidence from a Reform" by Avner Strulov-Shlain. Conditionally accepted, Journal of Marketing Research (2026).
> Automatically converted from the LaTeX source; tables, equations and figures may contain conversion errors. The authoritative text is the PDF: https://shavner.github.io/papers/pdf/strulov-shlain-2026-learning-limitations-heuristic-pricing.pdf
> Paper page: https://shavner.github.io/papers/learning-limitations-heuristic-pricing/

# Learning and Limitations of Heuristic Pricing: Evidence from a Reform 

Avner Strulov-Shlain[^1]

## Abstract

<div class="abs">

<div class="singlespace">

Do firms set prices to maximize a demand model, or satisfice and follow heuristics held to a good-enough standard? Similar prices result from either. An Israeli reform helps to separate them: it banned prices ending in non-existent denominations (like .99), forcing supermarkets to re-price. Within a class of left-digit-bias demand models—downward sloping, with discontinuities at round numbers—a firm optimizing even under parameter uncertainty would move to the next-best ending, .90, and avoid the dominated .00. Instead, about 20% of prices moved to .00. Which prices moved there was idiosyncratic, and the move reversed to .90 only over the following year, at a rate predicted by the demand shortfall each firm observed against its own past sales. Several tests find no evidence that the .90-versus-.00 ranking reversed. The evidence favors firms that knew .99 worked without having a model that ranked unfamiliar endings. Forced exploration eventually brought profits closer to the feasible optimum than they were pre-reform. The adjustment suggests that firms can find prices close to optimal through experience while remaining slow to adapt when their familiar rule becomes unavailable.

</div>

**JEL Codes:** D22, D83, L11, L81, M31

**Keywords:** pricing, heuristics, learning, left-digit bias, firm behavior, behavioral firms, satisficing

</div>

> “There was a 2%–3% decrease in revenues in Jan–Feb … No one can explain why that happens … I’m in business for 25 years, and had never seen such months.” (CEO of Mega supermarket chain, March 2014)

## 1  <span id="sec:Introduction" data-label="sec:Introduction"></span>Introduction

Learning to set prices is important but complicated, as the opening quote illustrates. The standard assumption in economics is that firms understand demand and choose prices to maximize profits. A long tradition instead argues that firms satisfice—following rules of thumb until performance is good enough <span class="citation" cites="Simon1955-br Romer2006-fb">(<a href="#ref-Simon1955-br" role="doc-biblioref">Simon 1955</a>; <a href="#ref-Romer2006-fb" role="doc-biblioref">Romer 2006</a>)</span>. In a stable environment, the two processes may produce similar prices. A rule refined through experience can approximate the solution to a demand model, and its use can be rationalized by the cost of doing better. A change in the available choices may distinguish the processes: a firm with a demand model can evaluate unfamiliar prices, while a firm that has learned only that its current rule works may need to try them. Separating these explanations is thus important both for the decision-making firm and for researchers studying what will happen when conditions change.

The separating setting is a reform that restricted available price endings. In 2013, Israel banned prices ending in denominations of coins that no longer exist, which removed the .99 ending[^2] that supermarkets had relied on for decades. The reform tells the two views apart because they predict different behavior once .99 is gone. Within the demand-model class studied here, a firm that optimizes even under parameter uncertainty would move to the next-best ending, .90, and avoid the dominated .00; a firm that had learned .99 works without learning why may have no way to rank the untried endings until it tries them.[^3] The empirical evidence favors the second description: about 20% of prices moved to the dominated .00s, and adjustment away from .00 took almost a year.

Under *model-based optimization*, firms use a demand model to rank candidate prices and choose the one with the highest expected profit. The model links demand across prices, allowing firms to evaluate prices they have not tried. Firms may be uncertain about its parameters, and acquiring or acting on information may be costly, so behavior can be optimal up to information and attention frictions <span class="citation" cites="Hortacsu2021-mt Sims2003-ri gabaix2014sparsity">(<a href="#ref-Hortacsu2021-mt" role="doc-biblioref">Hortaçsu et al. 2024</a>; <a href="#ref-Sims2003-ri" role="doc-biblioref">Sims 2003</a>; <a href="#ref-gabaix2014sparsity" role="doc-biblioref">Gabaix 2014</a>)</span>.

Under the alternative, which I call *heuristic pricing*, firms follow a rule (e.g., “price just below the round number”) and satisfice: they check whether it meets a standard of good enough, without using a model of demand to rank alternatives they have not tried.[^4] Because the optimum is not observable, the standard is built from benchmarks the firm can actually see such as how the product used to sell, or how it sells at the firm’s other stores. Throughout, I use *benchmark* for an observable comparison of this kind and *aspiration* for the performance threshold applied to it; the data measure the precision of the benchmark, not the aspiration cutoff itself. This is also how firms are observed to form aspirations—they track their own past performance and turn to comparisons with rivals mainly when performance falls short <span class="citation" cites="Cyert1963-bt Lant1992-al Blettner2015-aa Borgers2000-wu">(<a href="#ref-Cyert1963-bt" role="doc-biblioref">Cyert and March 1963</a>; <a href="#ref-Lant1992-al" role="doc-biblioref">Lant 1992</a>; <a href="#ref-Blettner2015-aa" role="doc-biblioref">Blettner et al. 2015</a>; <a href="#ref-Borgers2000-wu" role="doc-biblioref">Börgers and Sarin 2000</a>)</span>.

Heuristic pricing, as used here, updates action rules from local feedback without such cross-action generalization. Because the comparison evaluates only the action taken, learning is local: it can tell the firm whether its current rule clears the benchmark, but says nothing about actions never tried.[^5] This is what makes exploration necessary: what counts as “good enough” is bounded by what the firm has already tried, so the standard can improve only when the firm tries or observes something better. Firms therefore choose actions and improve until performance clears an accessible benchmark, then stop. This is satisficing in Simon’s original sense.

To illustrate the core identification idea of heuristics versus model-based optimization, consider a thought experiment. Imagine three options with an objective ranking of $a \succ b \succ c$. In steady state, the decision maker chooses $a$, consistent with the ranking. Now suppose option $a$ is removed from the choice set. If the decision maker had a model informing the full ranking, they would immediately switch to $b$. But if they had arrived at $a$ adaptively—learning that $a$ works well without understanding *why* or how well alternatives work—they may not know that $b \succ c$. In that case, they might initially try $c$, and only through experimentation learn to switch to $b$. Trying $c$ after seemingly knowing it is the worse option reveals the lack of ranking between $b$ and $c$.[^6]

The reform studied in this paper mirrors this thought experiment. Under a demand structure driven by left-digit bias, consumers’ distorted price perception, which leads to discontinuous drops in demand at round prices, prices that would have ended with low digits in the absence of bias (e.g., 5.00 or 5.29) are better set with a .99 (e.g., 4.99). In the notation of the thought experiment, .99 prices represent option $a$, .90 prices option $b$, and .00 prices option $c$, with $a \succ b \succ c$.

When .99s were banned, model-based pricing predictions still implied that .00 prices should be avoided. The magnitude of left-digit bias that made .99s highly attractive also makes .90s dominate .00s, even though the trade-off between .90 and .00 is stronger.[^7] If firms understood the demand structure, they would have immediately shifted to .90s. Instead, at the time of the reform, 20% of prices ended in .00. In the years that followed, the share of .00s declined as firms gained post-reform experience. Products whose prices shifted from .99 to .90 tended to remain at .90, while those that shifted to .00 typically reverted to .90 over time. About a year after the reform, firms had largely converged to .90.

Product identity predicts which prices initially moved to .00 better than the observed firm and store characteristics do.[^8] Subsequent correction is more closely related to realized demand: product-stores with larger shortfalls move to .90 faster, especially when their pre-reform sales provide a precise benchmark. Switches cluster on chain schedules.

A back-and-forth between the price endings that ends at .00 is rare (30 of 2,223 product-stores), unlike what a pre-designed A/B test would produce. The patterns are consistent with feedback-driven adaptive learning.

One alternative explanation is that demand changed due to media and consumer attention, and left-digit bias became temporarily less important, thus justifying the move to .00. Three complementary tests do not support it (although they cannot disprove every such change in demand): the estimated elasticity is similar across periods, the .90-versus-.00 gap is similar across the two halves of 2014, and a pre-reform demand model projects forward with only modest drift.[^9] Across instrumental-variable strategies, demand at .00 is estimated to be lower than at .90: by 5.8% in the preferred specification (3.3% to 8.6% across the specifications that instrument the price alone) and by 10.6% to 20.4% when the ending choice is instrumented, on 17 scanner products and in the post-reform periods where .00 is common enough to be informative. I therefore regard a reform-induced reversal in the demand ranking as possible but less likely than stable left-digit biased demand. Section 4 works through other alternatives one by one, and Table A4 summarizes them. None of the alternatives is logically impossible, but each fits the transition less well or requires more auxiliary assumptions than satisficing. For example, full knowledge within the specified demand class does not explain why firms used .00, and complete ignorance does not explain why they used .99 before the reform and .90 after.

A simple calibration quantifies possible profit consequences. Using estimated demand parameters and observed price distributions, I compare actual pricing to a counterfactual of full optimization. Before the reform, estimated forgone gross profits were about 0.8%. At the reform’s onset they rose to about 0.9%, then declined by the end of 2014. The decline brings them to about 0.6% against the reform-constrained benchmark (the best price achievable on the dime-only grid) and back to approximately 0.8% against a common always-cents benchmark that incorporates the penalty of coarser pricing (Appendix N). The level depends on demand and cost assumptions; the spike and subsequent decline hold across the demand specifications and parameter grid examined.

This paper does *not* claim that heuristic pricing is necessarily suboptimal. Estimating demand is costly, as is figuring out the optimal action given demand, or even what an optimal profit might be, so rules of thumb held to a good-enough standard may be a reasonable response. The point is descriptive about firm behavior: firms *can* find not-terrible prices without having to know the objective function, and at the same time that can leave them short of the frictionless optimum. This has implications for both researchers and practitioners. For researchers, positive economics may describe steady-state behavior reasonably well even if not perfectly, but predictions about responses to shocks require caution. For practitioners, it highlights the value of exploration and the risks of relying on heuristics when conditions change or when the idea of what is possible (and hence the stopping rule) is vague.

The main contribution is to show that near-optimal steady-state pricing need not rest on knowledge of the optimum. Firms that had priced well for decades could not rank the endings left to them when .99 was banned, and found the better one only by trying the worse one. The partial correction took about a year and, within the model, left forgone feasible profits at or below their pre-reform level. This paper builds on <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>, which estimated significant left-digit bias and persistent misoptimization for US supermarkets, in order to learn about the nature of misoptimization and learning.

The paper advances the satisficing literature. Within it, aspiration-based rules have mostly been argued for either by procedural evidence or based on model fit <span class="citation" cites="Artinger2022-sa">(<a href="#ref-Artinger2022-sa" role="doc-biblioref">Artinger et al. 2022</a>)</span>. For example, in pricing, used-car dealers set an aspired price and mark it down at fixed intervals <span class="citation" cites="Artinger2016-hp">(<a href="#ref-Artinger2016-hp" role="doc-biblioref">Artinger and Gigerenzer 2016</a>)</span>. A recent paper <span class="citation" cites="Salant2026-wr">(<a href="#ref-Salant2026-wr" role="doc-biblioref">Salant and Spenkuch 2026</a>)</span> provides the cleanest empirical test for satisficing over maximization from comparative statics in how noisily chess players evaluate moves of differing complexity, holding choice sets fixed. The reform provides a complementary identification: what an aspiration-based pricing rule does when its action is outlawed (Section 4.1 maps the reform onto their framework). That literature leaves open how aspiration levels are formed and adjusted. The current paper identifies a measurable benchmark as the product’s own sales history, and its precision further governs the speed of correction.

Related work on firm learning has studied firms confronting a changed environment: learning about competitors’ play <span class="citation" cites="DLP">(<a href="#ref-DLP" role="doc-biblioref">Doraszelski et al. 2018</a>)</span>, about a new demand structure <span class="citation" cites="huang2018learning">(<a href="#ref-huang2018learning" role="doc-biblioref">Huang et al. 2022</a>)</span>, or about macroeconomic and regulatory shifts. The reform differs from settings in which firms must learn a new demand structure. It reduced the feasible set without reversing the estimated .90-versus-.00 ranking. A firm with a structured demand model would therefore face a relatively direct re-ranking problem, yet aggregate adjustment took about a year.

The dynamic itself is not specific to price endings. A shock reveals that a firm does not know its own demand, and the firm turns to experimentation: ZipRecruiter ran a first demand experiment to learn it was leaving dozens of percent of profit on the table <span class="citation" cites="Dube2019-xh">(<a href="#ref-Dube2019-xh" role="doc-biblioref">Dubé and Misra 2023</a>)</span>; a Mexican payments firm randomized merchant fees after a competitor’s undercut revealed it did not know its own fee elasticity <span class="citation" cites="Gertler2025-vx">(<a href="#ref-Gertler2025-vx" role="doc-biblioref">Gertler et al. 2025</a>)</span>; a Venezuelan lender experimented with credit limits once its heuristics no longer fit market conditions; and Philippine banks did the same under a regulator-mandated uniform digital-payment price.[^10] In each case above a firm initiated an experiment. The reform instead forced exploration on firms that did not recognize the problem, which allows us to learn about both their prior knowledge and learning process.

This paper contributes to the literature on firm misoptimization by focusing on the source of it. A growing body of work documents persistent deviations from profit maximization <span class="citation" cites="Bloom2007-yf cho2010flat dellavigna2017uniform goldfarb2011thinks Gertler2025-vx Hortacsu2021-mt Huang2021-rl Salant2026-wr shapiro2019generalizable shlain2019ldb">(<a href="#ref-Bloom2007-yf" role="doc-biblioref">Bloom and Van Reenen 2007</a>; <a href="#ref-cho2010flat" role="doc-biblioref">Cho and Rust 2010</a>; <a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>; <a href="#ref-goldfarb2011thinks" role="doc-biblioref">Goldfarb and Xiao 2011</a>; <a href="#ref-Gertler2025-vx" role="doc-biblioref">Gertler et al. 2025</a>; <a href="#ref-Hortacsu2021-mt" role="doc-biblioref">Hortaçsu et al. 2024</a>; <a href="#ref-Huang2021-rl" role="doc-biblioref">Huang 2021</a>; <a href="#ref-Salant2026-wr" role="doc-biblioref">Salant and Spenkuch 2026</a>; <a href="#ref-shapiro2019generalizable" role="doc-biblioref">Shapiro et al. 2021</a>; <a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>. Further, whether firms maximize at all is a long-standing question <span class="citation" cites="Romer2006-fb">(<a href="#ref-Romer2006-fb" role="doc-biblioref">Romer 2006</a>)</span>. One relevant pattern is that firms set prices and wages in coarse units rather than fine ones <span class="citation" cites="AparicioRigobon2023 dube2017monopsony Reyes2024-cw">(<a href="#ref-AparicioRigobon2023" role="doc-biblioref">Aparicio and Rigobon 2023</a>; <a href="#ref-dube2017monopsony" role="doc-biblioref">Dube et al. 2025</a>; <a href="#ref-Reyes2024-cw" role="doc-biblioref">Reyes 2026</a>)</span>—the phenomenon this paper studies at the level of price endings where it is justified. These findings raise a puzzle: how can firms persistently fail to optimize when the stakes are high? One answer is that firms face constraints that prevent optimization. Another, suggested here, is that firms may not actually know the objective function and have to rely on a benchmark. They arrive at reasonable strategies through trial and error, but may lack the knowledge to fully solve more complicated problems, to know what the feasible optimum is, and to immediately adapt when conditions change.[^11] This interpretation explains both the steady-state behavior (close to optimal but not at it) and the transition dynamics (slow adjustment with initial mistakes) without new assumptions.

The paper proceeds as follows. Section 2 describes the setting, data, and left-digit biased demand. Section 3 presents the results on pricing patterns and demand response. Section 4 interprets the findings. Section 5 discusses implications.

## 2  Setting and Data<span id="sec:Setting-and-Data" data-label="sec:Setting-and-Data"></span>

### 2.1  Reform details

On October 17, 2013, the Israeli Ministry of Economics announced that, starting January 1, 2014, it would begin enforcing an existing law banning consumer pricing in denominations of coins that no longer exist.[^12] Israel had abolished the 1-Agora and 5-Agorot coins (the Shekel consists of 100 Agorot) in 1991 and 2008, respectively.[^13] Yet prior to 2014, the majority of prices ended in denominations different from 10-Agorot multiples—most commonly with 9- and 5-endings. Therefore, most prices had to change due to the reform.

This policy was motivated by consumer concerns that they were being misled by non-existent prices (e.g., a posted price of 4.99 that is actually rounded to 5.00 at checkout; prices in Israel are VAT-inclusive). Consumers either paid the total basket price electronically or the rounded price (to the nearest 10 Agorot) when paying in cash.

The reform was covered in the national press, at the announcement in October 2013 and again around enactment in January 2014, framed as a consumer-protection measure against misleading price endings[^14]; the opening quote, from a March 2014 interview with the CEO of the second-largest chain, is one example of the coverage that followed. Whether this publicity temporarily changed how consumers respond to price endings is treated as an empirical question rather than an assumption: Section 3 tests demand stability around the reform directly.

### 2.2  Data

I use supermarket pricing data to learn about the pricing dynamics, and scanner data to learn about demand. Data are drawn from three sources: two are shelf price datasets from before and after the policy change, and the third is scanner data containing revenues and quantities sold. In all datasets, the unit of observation is a product in a store in a given period, though the sampling period differs by source—every 2–4 weeks in the ICC data, monthly in the CBS data, and weekly in the scanner data.

Pricing data.

The main pricing dataset was collected by the Israel Consumer Council (ICC), a consumer advocacy group. ICC employees visited supermarket stores every 2–4 weeks between early 2013 and early 2015 and recorded the prices of a predetermined list of products, meant to be a common basket of goods. A “product” in this context corresponds to a UPC, uniquely defined by producer, weight, and size. The data were collected to help inform consumers which nearby store offered the lowest-price bundle in a given week. Consequently, stores and chains are identified by name and address, and the recorded price is the shelf price of the first unit purchased—a promotion such as “second item 50% off” is not reflected, so ICC prices largely represent non-sale prices.

The ICC sampling interval was not constant: surveyors visited every 4 weeks between January and September 2014 and every 2 weeks otherwise, so timing estimates inherit a coarser grid during most of the first post-reform year.[^15] Appendix A explains why collection ended in February 2015.

A second pricing dataset, from the Central Bureau of Statistics (CBS), is collected to create a truly representative basket to calculate national consumer inflation indices. It is similar to ICC but defines “products” at the product-type level—for example, a carton of omega-3-enriched brown medium eggs (any brand). This dataset forms a balanced panel and is sampled monthly, but store identities are anonymized and chain identifiers are absent. Because the CBS samples an extensive share of non-supermarkets in order to reflect a representative consumption basket, I restrict it to supermarkets and apply the same selection rules used for the ICC data. More details are provided in Appendix A.

Scanner data.

StoreNext Ltd. provided daily and weekly product-store scanner extracts for 2013–2015, which I aggregate to store-weeks. After cleaning, the combined extracts contain 17 products. Store and chain identifiers cannot be matched across extracts, so the reported counts are upper bounds (Appendix A). Scanner prices equal revenue divided by units and can average over prices paid within a period <span class="citation" cites="einav2010recording shlain2019ldb">(<a href="#ref-einav2010recording" role="doc-biblioref">Einav et al. 2010</a>; <a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>. Appendix A describes the products, aggregation, cleaning, and a worked example; Section 3 reports cleaning sensitivity.

Sample construction.

I construct a “Main” sample from each unbalanced source. The pricing samples retain consistently observed products and sufficiently sampled stores and carry prices backward across remaining gaps. Backward completion dates changes at the earliest period consistent with the data, so estimated adjustment speed is an upper bound. For scanner data I round to admissible denominations and retain admissible observations or sufficiently long same-price spells. Appendix A gives the exact thresholds and raw-data checks.

Table A1 in Appendix A reports the raw and main samples. The main ICC sample includes 21 products across 143 stores, the CBS sample 171 product types in 99 stores, and the main scanner sample 17 products and about 185,000 observations. Pre-reform .99 shares are 45–47% in the two pricing datasets and 23% in the scanner data; the latter records quantity-weighted transaction prices and therefore also absorbs promotions.

In some analyses of the scanner data, I restrict to a “long price spells” sample, focusing on price spells lasting at least two weeks to exclude likely promotional activity.

I use ICC to study price-ending shares, paths, and variance decompositions because it identifies chains. CBS provides an independent replication of the aggregate shares and first-transition analysis. StoreNext includes quantities, allowing me to estimate demand and study shortfalls and correction.

### 2.3  Left-digit bias and pricing predictions<span id="sec:Pricing-under-left-digit" data-label="sec:Pricing-under-left-digit"></span>

A key feature of supermarket demand is left-digit bias: the tendency of consumers to over-weight the leftmost digit of a price. Under such bias, consumers perceive prices with different leftmost digits as more different than they are in absolute terms, and prices with the same left digit as less different. This leads to downward-sloping demand curves with discontinuous drops at round-number thresholds. The implication for pricing is that firms should avoid setting prices just above those discontinuities. The literature supports this mechanism. <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span> provides large-scale evidence from 25 U.S. supermarket chains and thousands of products supporting significant left-digit bias. [^16]

To derive pricing predictions, I use the model from <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>, where biased consumers face monopolistic firms. A price $p$ is perceived as a weighted average of the true price and a focal reference point: 

$$
\begin{equation}
\hat{p}=\hat{p}\left(p;\theta\right)=\left(1-\theta\right)p+\theta\left(\left\lfloor p\right\rfloor +\Delta\right)
\end{equation}
$$

 where $\left\lfloor p \right\rfloor$ is the floor of the price, $\Delta$ is a constant focal price ending, and $\theta$ represents the degree of left-digit bias. For instance, if $\theta = 0.2$, then a 1-cent change from 4.99 to 5.00 is perceived as a 20.8-cent jump, while a change from 5.00 to 5.01 is perceived as just 0.8 cents.

Demand is a function of perceived prices, while consumers pay the true price when purchasing. Assuming constant elasticity demand: 

$$
\begin{equation}
D\left(p;\theta\right)=A\hat{p}^{\epsilon}=A\left(\left(1-\theta\right)p+\theta\left(\left\lfloor p\right\rfloor +\Delta\right)\right)^{\epsilon}\tag{2}
\end{equation}
$$

 Gross profits are then $\Pi\left(p;\theta\right)=D\left(p;\theta\right)\left(p-c\right)$, assuming marginal cost $c$. As shown in <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>, this model predicts bunching of prices just below round numbers—i.e., prices ending in 99 or 90—depending on available denominations.

When should .00s be avoided?

A key prediction concerns the *Next-Lowest Price* $P$: the lowest price above a just-below price $q$ that could be optimal for some cost level. The just-below price ends with 99 before the reform and 90 after. If $P$ exceeds the round number (i.e., $P > \lfloor P \rfloor$), then .00 prices are never optimal—they are strictly dominated by either the just-below price or a higher price. Solving for the threshold level of left-digit bias $\theta_0$ at which .00s become dominated yields low values. For an extreme elasticity of $-7$ and price level around 2, $\theta_0$ is approximately 0.0041. For more typical elasticities of $-1$ to $-4$, the threshold is even lower. In contrast, typical left-digit bias estimates are between 0.1 and 0.5 <span class="citation" cites="ListPope Kraft2026-ga Sayag2024-nt shlain2019ldb">(<a href="#ref-ListPope" role="doc-biblioref">List et al. 2023</a>; <a href="#ref-Kraft2026-ga" role="doc-biblioref">Kraft and Rao 2026</a>; <a href="#ref-Sayag2024-nt" role="doc-biblioref">Sayag et al. 2024</a>; <a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>, and typical elasticities are about $-1$ to $-4$ <span class="citation" cites="butters2019don dellavigna2017uniform hausman1994competitive hitsch2017prices nevo2001measuring">(<a href="#ref-butters2019don" role="doc-biblioref">Butters et al. 2025</a>; <a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>; <a href="#ref-hausman1994competitive" role="doc-biblioref">Hausman et al. 1994</a>; <a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2021</a>; <a href="#ref-nevo2001measuring" role="doc-biblioref">Nevo 2001</a>)</span>. This calibration implies that for any reasonable levels of left-digit bias and price elasticity, *if firms optimize against the true demand function*, we should observe no .00 pricing when .99s are available.

Predictions after the reform.

After the reform, the just-below price changed from .99 to .90, and the next higher admissible price from .00 to .10. These changes make just-below pricing less profitable (the gap between 4.90 and 5.00 is larger than between 4.99 and 5.00 which cuts into margins) and upward adjustments necessarily larger. Re-solving for $\theta_0^{\text{Post}}$ under these conditions raises the threshold, but it remains low: below 0.01 at the elasticity of about $-2$ estimated below (0.006 at the price level of 3 shown in Figure 1, and 0.009 at a price level of 2), and about 0.02 to 0.03 at an elasticity of $-4$, the upper end of the empirically relevant range. Either way it is well below empirically observed levels of left-digit bias.

Figure 1 shows the post-reform threshold values $\theta_0(\epsilon)$ at a price level of 3, alongside empirical estimates from <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span> and the current paper (to be introduced later). The same logic that made .99s attractive before the reform also makes .90s dominate .00s after the reform.

<figure id="fig:threshold-bias" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/threshold-bias-no-00-s3.png" alt="Figure 1: White-to-Gray: Minimal levels of left-digit bias \(\theta_{0}\left(\epsilon\right)\) above which .00 is never optimal" />
<figcaption>Figure 1: White-to-Gray: Minimal levels of left-digit bias $\theta_{0}\left(\epsilon\right)$ above which .00 is never optimal<span id="fig:threshold-bias" data-label="fig:threshold-bias"></span></figcaption>
</figure>

What we learn from .00s.

The prediction that .00s should be avoided provides a useful diagnostic that distinguishes the two views of pricing introduced in Section 1. If firms understand that they face left-digit biased demand—even approximately, and even if they underestimate it—they should avoid .00s both before and after the reform. Observing substantial .00 prices after the reform, when .90s are available, suggests that firms did not fully understand the demand structure, or did not know how to optimize, or were not interested in fully optimizing. They may have known that .99s worked well without knowing *why*, and therefore could not immediately infer that .90s would dominate .00s: with .99 gone the standard of selling as the product used to sell can only be consulted *after* an ending is tried. This is the heuristic view. In contrast, the model-based view, with or without parameter uncertainty, predicts immediate shying away from .00s.

Within this demand class, parameter uncertainty does not explain substantial .00 pricing when .90 is available. Such pricing suggests that firms had learned that .99 worked without acquiring a demand model that ranked its replacements.

## 3  Results<span id="sec:Price-Patterns" data-label="sec:Price-Patterns"></span>

This section presents the empirical findings on pricing patterns and demand response. I organize the results around four questions: How did price endings change after the reform? At what level are ending decisions made—product, chain, or store? What determined the initial transition to .00, and what drove the correction that followed? What was the demand consequence of choosing .00s over .90s, and did demand itself change around the reform? I close by quantifying the profit consequences, and defer interpretation to Section 4.

### 3.1  Price-ending shares over time

Figure 2 shows the shares of prices ending in .99, .90, and .00 by period in the ICC price data. The shaded area is the window between the announcement (October 2013) and enactment (January 2014) of the policy change. Figure A-2 in the appendix replicates the pattern in the CBS price data.

<figure id="fig:MainShares" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/MainFigure_simple.png" alt="Figure 2: Shares of price endings over time, ICC data" />
<figcaption aria-hidden="true">Figure 2: Shares of price endings over time, ICC data<span id="fig:MainShares" data-label="fig:MainShares"></span></figcaption>
</figure>

Before the reform.

The share of products priced at .99 was high and stable, while .00 and .90 were rare. In both pricing datasets, the share of .99 before the policy announcement was about 45% and remained stable. In contrast, the shares of .00 and .90 were low: 1.2% and 1.7% in the ICC data, and 2.0% and 3.3% in CBS.[^17] This pattern is consistent with the normative prescription from Section 2.3: under left-digit biased demand, .99 should be common and .00 rare.

Transition period.

Immediately after the policy was announced, but before it was enacted, firms began changing prices. Chains had 2.5 months to update prices, and 77% of product-stores in the ICC data experienced a price change in December 2013.

After the reform.

When the policy took effect in January 2014, about 45% of prices in the ICC data (39% in CBS) ended in .90, and about 20% in .00 in both. The 20% share of .00s seems high: the model predicts that .00s should be avoided, yet one-fifth of prices were set at this dominated ending[^18]. Soon thereafter, the share of .00s began a gradual and persistent decline. A year after the reform, the .00 share had fallen to about 5% in ICC data and 12% in CBS data; the share of .90s exceeded 65% in the ICC data and was about 50% in CBS, in both cases higher than the pre-reform share of .99s.

Between-chain heterogeneity.

While the aggregate decline in .00s is gradual, chains exhibit more stepwise adjustments. Appendix Figure A-3 shows price-ending shares after the policy change for the six largest chains. For most chains, the .00 share drops in a stepwise fashion; for “Mega in the City” and “Rami Levy” (the second- and third-largest chains), the shares fall to nearly zero. “Shufersal” (the largest chain), with its subsidiaries “Deal” (discount stores) and “Shelli” (urban stores), reduces .00s to about 10% over the summer of 2014 (“Shelli” by July, “Deal” by August). “Wine Pavilion” and “Shufersal Deal” also appear to reduce .00s by 2015, though the data end too early to confirm this conclusively.[^19]

### 3.2  Price-ending paths at the product-store level

Price-ending paths at the product-store level are informative about the adaptation process and price change decisions. Consider a product in a store initially priced at a .99. For tractability, I classify price endings into three states—90, 00, or Other—and keep track of the path each product-store follows. The state history is categorized into path histories as described by the automaton in Appendix Figure A-1.

<figure id="fig:Paths" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/Area_panel.png" alt="Figure 3: Price ending paths of products that ended with .99 before the policy change" />
<figcaption aria-hidden="true">Figure 3: Price ending paths of products that ended with .99 before the policy change<span id="fig:Paths" data-label="fig:Paths"></span></figcaption>
</figure>

Figure 3 reports the shares of different price-ending paths in the ICC data. Three patterns emerge:

*First, products that switch to .90 tend to stay at .90.* This is evident from the large, stable “90, never 00” segment, directly above the bottom area, versus the thin “00 after 90” segment among the dashed areas near the top. Once a product is priced at a .90, it is unlikely to move to .00.

*Second, products that switch to .00 tend to move to .90.* The shrinking “00, never 90” segment at the top contrasts with the growing “90 after 00” segment in the middle. Products that initially changed to .00 are 11 times more likely to end at .90 than at .00 in the last period of the data.

*Third, products that switch between endings eventually settle at .90.* About one in six product-stores exhibit both transitions, switching between .90 and .00. This pattern is consistent with deliberate “RCT-like” exploration, but ending at .00 after such switching is rare (30 of 2,223 product-stores).

### 3.3  Decision-making level of price endings<span id="subsec:level" data-label="subsec:level"></span>

At what level are ending decisions made—product, chain, or store? Variance decompositions show that chains and products explain most of the variation in prices and ending levels, with little role for stores. The transition process into specific price endings is studied more carefully in Sections 3.4 and 3.5, which show it is organized between products rather than by chain.

In the ICC data, I decompose the cross-sectional variance of prices and of the price-*ending* choice, into nested components, separately in each biweek and restricting to the seven largest chains so that chain and store identity are distinguishable[^20]: *between-product*; product + *chain-level*, a chain’s common price or ending for a given product, shared across its stores; *+store-main*, a store’s uniform shift across its own products; and *+product$\times$store*, the residual store-by-product deviation. Because products differ enormously in price level, product identity mechanically accounts for about 90% of the variance in the price *level*; the informative question is how the *within*-product variation splits between chains and stores. Figure 4 shows the decomposition for three states: the price level, the round (.0x) ending, and the just-below (.9x) ending.

Two facts emerge. First, within a product the chain is the operative unit (not the store), but there is still a lot of idiosyncrasy remaining. The chain-level component accounts for roughly one-half to two-thirds of the within-product variance in the price level in most biweeks, and for somewhat less in the just-below ending (about two-fifths on average), while a store’s uniform price position (store-main) is small throughout (4% to 7% on average, and never above 14%). Chains price and choose endings for a given product across their own stores, and the store-level variation that does exist is specific to a product in a store rather than a shift the store applies across its own products. Second, chain coordination on price endings *strengthens* as firms learn after the reform: the chain-level share of the round-ending choice rises from about two-fifths at the reform’s onset to about three-fifths by the end of 2014 (it falls back toward two-fifths in the last two biweeks of the sample, in early 2015).

<figure id="fig:variance-decomp" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/variance_decomposition_biweekly.png" alt="Figure 4: Variance of prices and price endings, decomposed by level, biweekly" />
<figcaption aria-hidden="true">Figure 4: Variance of prices and price endings, decomposed by level, biweekly<span id="fig:variance-decomp" data-label="fig:variance-decomp"></span></figcaption>
</figure>

Chain-level assignment leaves little store-level margin for local competition. Stores above and below the median number of competitors within 5 km differ only slightly in their initial .00 shares, and within Shufersal Deal the difference is smaller and, if anything, runs the other way (Appendix M.1, Figure A-13).[^21] Competition may still matter across chains, but the seven-chain analysis in Appendix M.1 is only suggestive.

### 3.4  The transition to .00<span id="subsec:into00" data-label="subsec:into00"></span>

Observed covariates explain little of the initial move to .00 once product identity is accounted for. The same store often set one product at .90 and another at .00.

In a stacked regression across the ICC, CBS, and StoreNext samples ($N = 6{,}468$), the pre-reform share of .99s predicts the first-transition outcome ($-0.264$, $p < 0.001$) but with product fixed effects the effect vanishes ($+0.023$, not significant); pre-reform sales, mean price, chain size, and the 5-km competitor count behave the same way. *Products* that leaned on .99 avoided .00, while within a product, stores that leaned more on .99 were no less likely to round to .00. A variance decomposition of the same outcome supports these findings: product identity explains about 74% of the explained variance out-of-sample in ICC and about half in CBS; the store share collapses from 28% to 5% under 10-fold cross-validation, so the in-sample store signal is mostly overfit; chain identity contributes about a tenth; and the observed covariates account for only 6% of the explained variance. Appendix E reports the full regressions and the decomposition.

One remaining concern is that products that changed into .90 vs .00 are different in some other ways. That is hard to rule out without random assignment. However, I check for pre-trends in demand for these subsets of products during 2013 and find no difference (Appendix D).

Systematic patterns appear in the correction (the transition out of .00), to which I turn next.

### 3.5  The transition out of .00<span id="subsec:driver" data-label="subsec:driver"></span>

Unlike avoiding .00 in the first place, moving away from .00 does not require understanding left-digit bias, only a benchmark precise enough to detect that .00 under-performs compared to .99 while .90 does not. Pricing in the decades before the reform provided firms with an estimate of how much they sell at their familiar just-below prices, but not at .90 or .00. I therefore test whether correction is faster where the .00 shortfall is larger and easier to detect: where the benchmark is more precise, and where the penalty is larger.

Larger shortfalls at .00 predict a faster move back to .90. Among 537 product-stores with a .00 episode (474 of which switch), a one-standard-deviation larger demand shortfall over the episode’s first four weeks raises the switching hazard by 10% ($p = 0.036$). Per log point of shortfall (1.6 standard deviations), the probability of switching within eight weeks rises by 6.0 points ($p = 0.01$), and among switchers the switch comes about two weeks earlier ($p < 0.01$; both $p$-values use the normal approximation). The shortfall is measured relative to .90-priced peers in the same chain $\times$ product $\times$ week cell; its construction and the full estimates are in Appendix H. Because it is measured during the episode rather than randomly assigned, I read these as predictive evidence about feedback, not as a causal effect.

Switches cluster within stores in the same biweek, consistent with chains implementing corrections in batches. Decomposing each switch into cross-product spillover channels, the strongest predictor is other products switching in the same store in the same biweek ($+6.3$ percentage points), followed by the same store in recent biweeks ($+3.9$); a chain’s other stores switching contemporaneously adds $+0.6$, while gradual within-chain diffusion over recent biweeks is smaller and not significant ($+0.15$, $p = 0.18$). Appendix G reports the decomposition.

The response is concentrated where the shortfall is easier to detect. Interacting it with the precision of a product-store’s pre-reform demand (measured as the inverse dispersion of its demand residuals) gives a positive and significant interaction ($\mathrm{HR} = 1.20$, $p = 0.001$), and the pre-reform .99-share stops predicting once precision is included. Precision is not a proxy for firm quality: if it were, precise product-stores should have avoided .00 in the first place, and the same measure does not predict who moved to .00 (Appendix H). Correction is therefore associated with detectable demand feedback rather than with knowledge of the penalty. The precision result identifies feedback-driven learning; the initial use of a dominated ending and the limited generalization across actions provide the additional separation from the structured model-based view.[^22]

The recovery has some regularities across products. Products that relied most on just-below pricing before the reform re-establish .90 fastest (rank correlation with the mean first-.90 date, $-0.55$; $-0.80$ among product-stores that eventually switch). In contrast, correcting first where .00 is dominated over the widest range of costs—the ordering a model-based firm would follow—is not supported ($\rho = +0.19$, $p = 0.40$), though with 21 products that null is imprecise. Recovery order is more closely related to prior .99 use than to the dominance threshold. With only 21 products, however, the threshold test is imprecise. Appendix I reports the timing regressions, the scanner-data version at product-specific elasticities, and the same test applied to initial adoption.

The switches were executed on chain schedules. Within a product, chain identity accounts for 44% of the variance in the date a product-store first reaches .90, against the 11% expected if stores moved on chain-independent schedules; a permutation test reshuffling chain labels within a product rejects chance at $p < 0.001$. Stores in the same chain reach .90 within a median of about nine weeks of one another, against a recovery spanning roughly a year. The same synchronization holds in the scanner data. Appendix F reports the permutation distributions.

The order in which products first adopted .00 is unrelated to the order in which they recover ($\rho=0.07$, $p = 0.76$).

### 3.6  Demand response to price endings

The patterns above show that firms moved away from .00s over time, and faster for products that fared relatively worse. But did .00s actually hurt demand? The model, firms’ pricing behavior before the reform, as well as prior evidence from similar settings predict they should, and yet perhaps the reform was accompanied by a change in consumer behavior (e.g., through media coverage or broader changes in the market).[^23] The scanner data allow a direct test of whether .00s are associated with lower demand after the reform.

The ideal design to identify the causal effect of price endings on demand would randomize price endings.[^24] The reform creates a quasi-experimental version of two designs. Consider a product priced at 5.99 in 2013. The first design is within-store: the same product alternating between 5.90 and 6.00 after the reform in one store. The second is an across-store design in which one store sets 6.00 and another 5.90 for the same product previously priced at 5.99 in both. The identifying assumption is that transitions are as good as random conditional on the controls. Weak observed predictors support this assumption but do not establish it. I therefore examine pre-trends and use instrumental variables under the exclusion restrictions described below.

Using StoreNext scanner data, I estimate: 

$$
\begin{equation}
\log Q_{ist}=\alpha^{90}\kappa_{ist}^{90}+\alpha^{00}\kappa_{ist}^{00}+\alpha^{99}\kappa_{ist}^{99}+\beta_{ic(s)}\log P_{ist}+X_{ist}'\beta+\epsilon_{ist}\tag{3}
\end{equation}
$$

 where $i$ denotes product, $s$ store, $t$ week, and $c$ chain. $Q$ is units sold and $P$ is the average price. For each product-store in 2013, I define the modal .99 price $p_{is}^{\text{Modal99}}$. The $\alpha$’s are price-ending fixed effects: $\kappa_{ist}^{99}=1$ if, in week $t$, the price equals $p_{is}^{\text{Modal99}}$; in 2014, $\kappa_{ist}^{90}=1$ if the price is 9 Agorot lower than $p_{is}^{\text{Modal99}}$ and $\kappa_{ist}^{00}=1$ if it is 1 Agora higher. $X$ includes controls: product-by-store fixed effects, an on-sale proxy, same-price spell-length decile-by-product fixed effects, month-by-product fixed effects, and year-by-product fixed effects.

Even with the evidence in Section 3.4, the ending dummies $\kappa^{90}_{ist}, \kappa^{00}_{ist}$ may be correlated with unobserved product-store demand: a firm might assign .00 endings to products with idiosyncratic high demand to “camouflage” the bad ending, or to products where own-demand elasticity is unusually low. To mitigate this concern, I run three instrumental-variable regressions. The first is a Hausman price IV: instrument $\log P_{ist}$ via the leave-out average price in the same chain-product-time. The second instruments $\kappa^{90}_{ist}$ and $\kappa^{00}_{ist}$ via the leave-out chain shares of each ending in the same product $\times$ week cell.[^25] The third uses both IVs jointly.

A concern for the Hausman price IV is spatially correlated demand: if prices vary geographically within a chain, other stores’ prices could reflect regional demand shocks rather than common costs. Two features limit this concern here. Chains price a given product similarly across their stores (Section 3.3), so the leave-out price carries chain policy rather than local conditions; and the ending IVs isolate the discrete chain-level ending component, which is further removed from a focal store’s local demand. The ending instruments do not eliminate chain-wide product-specific demand shocks: identification still requires those shocks not to drive other stores’ contemporaneous ending choices.[^26]

Table 1 reports the three IV strategies in three column blocks, with six specifications under the Hausman price IV (varying sample restrictions) and two specifications under each of the other two. Under the Hausman price IV alone, the demand gap between a .90 ending and a 10-Agorot-higher .00 ending for the same product ranges from $+3.3\%$ to $+8.6\%$, with the preferred specification at $+5.8\%$ (column 5 of Table 1; $p = 0.061$). The gap is positive in all six columns and significant at the 5% level in three of them (columns 2, 4, and 6). Under the endings IVs alone, the gap rises to $+16.8\%$ to $+20.4\%$, both significant at $p < 0.001$. Under both IVs together, the gap is $+10.6\%$ to $+15.2\%$ ($p = 0.012$ and $p < 0.001$). The implied $\hat\theta$, computed from the more conservative Hausman gaps (the mapping and inputs are in Appendix C), ranges from $0.08$ to $0.38$ across the six columns and is $0.22$ in the preferred specification. Every column lies above the $\theta_0$ threshold below which .00 could be optimal: the smallest is roughly an order of magnitude above the threshold at the estimated elasticity (below $0.01$), and it also exceeds the threshold at an elasticity of $-4$ (about $0.02$ to $0.03$; Section 2.3).

Instrumenting the ending choice produces larger gaps. This could reflect attenuation, selection into .00, or differences in the comparisons identified by the instruments. I use the smaller Hausman-only estimates for the calibration. The preferred estimate is 5.8% ($p = 0.061$); evidence of a positive gap is strongest in the specifications that instrument the ending choice.

<div id="tab:Price-ending-fixed-effects-new">

<table>
<caption>Table 1: Price-ending effects — three IV strategies</caption>
<tbody>
<tr>
<td style="text-align: left;"></td>
<td colspan="10" style="text-align: center;">Quantity (log-units)</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
<td style="text-align: center;">(4)</td>
<td style="text-align: center;">(5)</td>
<td style="text-align: center;">(6)</td>
<td style="text-align: center;">(7)</td>
<td style="text-align: center;">(8)</td>
<td style="text-align: center;">(9)</td>
<td style="text-align: center;">(10)</td>
</tr>
<tr>
<td style="text-align: left;">$\alpha^{90}$</td>
<td style="text-align: center;">$-$0.037</td>
<td style="text-align: center;">$-$0.017</td>
<td style="text-align: center;">$-$0.029</td>
<td style="text-align: center;">0.006</td>
<td style="text-align: center;">$-$0.037</td>
<td style="text-align: center;">$-$0.018</td>
<td style="text-align: center;">0.057</td>
<td style="text-align: center;">0.075</td>
<td style="text-align: center;">0.006</td>
<td style="text-align: center;">0.028</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.011)</td>
<td style="text-align: center;">(0.012)</td>
<td style="text-align: center;">(0.024)</td>
<td style="text-align: center;">(0.033)</td>
<td style="text-align: center;">(0.024)</td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.028)</td>
<td style="text-align: center;">(0.028)</td>
<td style="text-align: center;">(0.035)</td>
<td style="text-align: center;">(0.034)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[0.168]</td>
<td style="text-align: center;">[0.217]</td>
<td style="text-align: center;">[0.865]</td>
<td style="text-align: center;">[0.113]</td>
<td style="text-align: center;">[0.425]</td>
<td style="text-align: center;">[0.042]</td>
<td style="text-align: center;">[0.007]</td>
<td style="text-align: center;">[0.871]</td>
<td style="text-align: center;">[0.402]</td>
</tr>
<tr>
<td style="text-align: left;">$\alpha^{00}$</td>
<td style="text-align: center;">$-$0.071</td>
<td style="text-align: center;">$-$0.057</td>
<td style="text-align: center;">$-$0.082</td>
<td style="text-align: center;">$-$0.077</td>
<td style="text-align: center;">$-$0.095</td>
<td style="text-align: center;">$-$0.104</td>
<td style="text-align: center;">$-$0.111</td>
<td style="text-align: center;">$-$0.129</td>
<td style="text-align: center;">$-$0.100</td>
<td style="text-align: center;">$-$0.124</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.018)</td>
<td style="text-align: center;">(0.018)</td>
<td style="text-align: center;">(0.028)</td>
<td style="text-align: center;">(0.032)</td>
<td style="text-align: center;">(0.027)</td>
<td style="text-align: center;">(0.029)</td>
<td style="text-align: center;">(0.032)</td>
<td style="text-align: center;">(0.031)</td>
<td style="text-align: center;">(0.035)</td>
<td style="text-align: center;">(0.034)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[0.001]</td>
<td style="text-align: center;">[0.004]</td>
<td style="text-align: center;">[0.015]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[0.004]</td>
<td style="text-align: center;">[$<$0.001]</td>
</tr>
<tr>
<td style="text-align: left;">$\alpha^{99}$</td>
<td style="text-align: center;">$-$0.066</td>
<td style="text-align: center;">$-$0.065</td>
<td style="text-align: center;">$-$0.058</td>
<td style="text-align: center;">$-$0.091</td>
<td style="text-align: center;">$-$0.062</td>
<td style="text-align: center;">$-$0.066</td>
<td style="text-align: center;">$-$0.068</td>
<td style="text-align: center;">$-$0.066</td>
<td style="text-align: center;">$-$0.061</td>
<td style="text-align: center;">$-$0.062</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.016)</td>
<td style="text-align: center;">(0.017)</td>
<td style="text-align: center;">(0.014)</td>
<td style="text-align: center;">(0.025)</td>
<td style="text-align: center;">(0.014)</td>
<td style="text-align: center;">(0.014)</td>
<td style="text-align: center;">(0.013)</td>
<td style="text-align: center;">(0.013)</td>
<td style="text-align: center;">(0.014)</td>
<td style="text-align: center;">(0.015)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
</tr>
<tr>
<td style="text-align: left;">90 vs 00</td>
<td style="text-align: center;">0.033</td>
<td style="text-align: center;">0.041</td>
<td style="text-align: center;">0.053</td>
<td style="text-align: center;">0.082</td>
<td style="text-align: center;">0.058</td>
<td style="text-align: center;">0.086</td>
<td style="text-align: center;">0.168</td>
<td style="text-align: center;">0.204</td>
<td style="text-align: center;">0.106</td>
<td style="text-align: center;">0.152</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.018)</td>
<td style="text-align: center;">(0.018)</td>
<td style="text-align: center;">(0.031)</td>
<td style="text-align: center;">(0.037)</td>
<td style="text-align: center;">(0.031)</td>
<td style="text-align: center;">(0.030)</td>
<td style="text-align: center;">(0.037)</td>
<td style="text-align: center;">(0.038)</td>
<td style="text-align: center;">(0.042)</td>
<td style="text-align: center;">(0.042)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[0.064]</td>
<td style="text-align: center;">[0.025]</td>
<td style="text-align: center;">[0.083]</td>
<td style="text-align: center;">[0.025]</td>
<td style="text-align: center;">[0.061]</td>
<td style="text-align: center;">[0.004]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[$<$0.001]</td>
<td style="text-align: center;">[0.012]</td>
<td style="text-align: center;">[$<$0.001]</td>
</tr>
<tr>
<td style="text-align: left;">99 vs 00</td>
<td style="text-align: center;">0.004</td>
<td style="text-align: center;">$-$0.008</td>
<td style="text-align: center;">0.024</td>
<td style="text-align: center;">$-$0.014</td>
<td style="text-align: center;">0.034</td>
<td style="text-align: center;">0.038</td>
<td style="text-align: center;">0.043</td>
<td style="text-align: center;">0.063</td>
<td style="text-align: center;">0.039</td>
<td style="text-align: center;">0.062</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">(0.025)</td>
<td style="text-align: center;">(0.031)</td>
<td style="text-align: center;">(0.034)</td>
<td style="text-align: center;">(0.028)</td>
<td style="text-align: center;">(0.030)</td>
<td style="text-align: center;">(0.033)</td>
<td style="text-align: center;">(0.032)</td>
<td style="text-align: center;">(0.036)</td>
<td style="text-align: center;">(0.035)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[0.841]</td>
<td style="text-align: center;">[0.750]</td>
<td style="text-align: center;">[0.437]</td>
<td style="text-align: center;">[0.676]</td>
<td style="text-align: center;">[0.234]</td>
<td style="text-align: center;">[0.205]</td>
<td style="text-align: center;">[0.192]</td>
<td style="text-align: center;">[0.052]</td>
<td style="text-align: center;">[0.277]</td>
<td style="text-align: center;">[0.077]</td>
</tr>
<tr>
<td style="text-align: left;">Hausman IV (chain $\times$ price)</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
</tr>
<tr>
<td style="text-align: left;">Endings IV</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
<td style="text-align: center;">X</td>
</tr>
<tr>
<td style="text-align: left;">Spell-length filter</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$2</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$2</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$2</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$2</td>
</tr>
<tr>
<td style="text-align: left;">99 pre prevalence</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$1</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
<td style="text-align: center;">$\geq$5</td>
</tr>
<tr>
<td style="text-align: left;">90/00 post prevalence</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$\geq$5 both</td>
<td style="text-align: center;">$\geq$5 either</td>
<td style="text-align: center;">$\geq$5 either</td>
<td style="text-align: center;">$\geq$5 either</td>
<td style="text-align: center;">$\geq$5 either</td>
<td style="text-align: center;">$\geq$5 either</td>
<td style="text-align: center;">$\geq$5 either</td>
</tr>
<tr>
<td style="text-align: left;">First-stage $F$ (min)</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">280</td>
<td style="text-align: center;">281</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
</tr>
<tr>
<td style="text-align: left;">$N$</td>
<td style="text-align: center;">176,996</td>
<td style="text-align: center;">149,784</td>
<td style="text-align: center;">176,996</td>
<td style="text-align: center;">176,996</td>
<td style="text-align: center;">176,996</td>
<td style="text-align: center;">149,784</td>
<td style="text-align: center;">176,181</td>
<td style="text-align: center;">148,167</td>
<td style="text-align: center;">176,322</td>
<td style="text-align: center;">148,376</td>
</tr>
</tbody>
</table>

</div>

The *levels* of the three ending coefficients are mostly negative, which reflects the comparison group rather than the endings themselves. The omitted weeks are those at other prices within the product-store; these include promotional weeks whose demand lift exceeds what the price elasticity alone predicts, so weeks at the regular, modal-based prices look low by comparison. This contamination is common to all three ending dummies and differences out of the pairwise contrasts, which is why the 90-vs-00 and 99-vs-00 gaps are the objects of interest. Under the ending IVs $\alpha^{90}$ turns positive, consistent with the direction of selection noted above: uninstrumented .90 weeks understate demand at .90.

The gap varies with the data-cleaning rule, in a direction broadly consistent with attenuation from short-spell and ambiguous-price observations. The cleaning rule drops a meaningful share of observations; re-running the chain-interacted Hausman IV specification at five thresholds gives $+5.6\%$ and $+6.1\%$ under the two stricter rules (27% and 32% of observations kept), $+3.3\%$ under the default, and $+3.1\%$ and $+0.5\%$ under the two looser ones (54% and 97% kept). The pattern is not monotone. The strictest and the unfiltered estimates are also not distinguishable from zero. Appendix O reports all five with standard errors.

### 3.7  Was demand stable around the reform?

A reasonable alternative explanation is that consumer attention to right digits temporarily shifted with the reform’s media coverage, which would contaminate the estimated penalty. I approach this in three ways.

First, and most simply, I estimate the penalty period by period. As time moves further from the reform, the observations at .00 become more and more selected (as shown above), so this is imperfect. Still, splitting the post-reform period into 2014H1, 2014H2, and 2015 and re-estimating gap-by-period under the endings-IV specification gives $+0.207$ ($p < 0.001$) in 2014H1, $+0.181$ ($p = 0.003$) in 2014H2, and $+0.034$ ($p = 0.77$) in 2015. The stability claim rests on the two precisely estimated cells: the 2014H1 and 2014H2 gaps do not differ ($p = 0.74$), so there is no evidence for the gap getting stronger as the reform’s news cycle recedes. The 2015 cell is uninformative about the structural penalty: by then few product-stores still use .00, and those that remain are a selected set, the product-stores whose .00 endings were not underperforming.

Second, I train a demand model on 2013 only ($\log Q$ on $\log p$, a sale flag, month-of-year and Jewish-holiday controls, and product$\times$store fixed effects, with no ending terms) and project it forward (details in Appendix J.3). Pooled monthly residuals average $0.00$ on the 2013 hold-out and drift to $-0.05$ by 2015. This modest drift is consistent with broad economic stability, though it does not by itself prove that every demand parameter was unchanged. Split by ending class, prices that moved to .00 sold $0.13$ log points below the model’s prediction in the first half of 2014—in the range of the ending-IV estimates of Table 1—and the difference disappears over 2014–15 as underperforming .00s are abandoned. Survivorship provides a plausible explanation for the disappearance because firms retained .00 where their own data showed less shortfall; the residual exercise cannot separately identify survivorship from a change in the penalty.

Third, the price elasticity itself is likewise stable. Estimating it separately by period (2013, 2014H1, 2014H2, 2015) under the period-interacted Hausman IV gives $-1.99$, $-1.98$, $-1.99$, and $-2.00$: the largest gap is $0.02$, about 1% of the level. Over this range, the dominance thresholds and forgone-profit calculations are unchanged (Appendix J).

Taken together, these tests provide no evidence that a temporary attention shift reversed the .90-versus-.00 ranking, which is what the qualitative results require. They cannot exclude every change in consumer attention, but the stability of the elasticity, the substantial and similar .90-versus-.00 gaps in the two precisely estimated periods, and the modest out-of-sample drift make a ranking reversal less plausible than economic stability. Interestingly, the press treated round-ups as the objectionable move, presenting a change from 5.99 to 6.00 as firms using the reform to raise prices (footnote 13). Publicity of that kind would make consumers more sensitive to .00 rather than less, which is the opposite of what the attention alternative requires. The estimated gap is, if anything, larger in the half-year when coverage was heaviest ($+0.207$ in 2014H1 against $+0.181$ in 2014H2), though the two do not differ statistically ($p = 0.74$). Because the penalty is estimated from transition-period variation, a temporarily lower effective bias would move the estimated penalty and the computed transition losses together; under that reading, both would understate the corresponding steady-state penalty.[^27][^28]

### 3.8  Quantifying forgone profits<span id="subsec:forgone-profits" data-label="subsec:forgone-profits"></span>

I quantify the profit consequences of these patterns by comparing observed pricing to a counterfactual of full optimization.

Without cost data I cannot do the comparison using the data directly, as I do not observe markups. Instead, I use a two-product logit demand model with left-digit bias, calibrated to match the estimated price elasticity and left-digit bias from the data. For each of many simulated cost draws, I compute the profit-maximizing price and compare it to the price implied by a descriptive “rule-of-thumb” heuristic that matches observed pricing patterns. The heuristic extends <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>: firms compute a naive optimal price ignoring left-digit bias, then round to .99/.90s or .00s with probabilities estimated month-by-month from the data. Forgone gross profits equal the percentage gap between profits under heuristic pricing and profits under optimal pricing. The forgone profits are calculated relative to the best the firm can do in each month: before the reform firms can price to the cent, afterwards only to the dime. Therefore the calculated gap reflects the gap relative to the feasible optimum in the model. A complete description of the demand model, calibration, heuristic specification, and computation appears in Appendix P; robustness analyses augmenting it appear in Appendix N. This is a conservative exercise: it yields smaller losses than <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>.

<figure id="fig:cft" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/cft_ruleofthumb.png" alt="Figure 5: Estimated counterfactual forgone gross profits month by month" />
<figcaption aria-hidden="true">Figure 5: Estimated counterfactual forgone gross profits month by month<span id="fig:cft" data-label="fig:cft"></span></figcaption>
</figure>

Figure 5 shows the results. Before the reform, forgone profits hover around 0.8%—firms were not at the optimum, but not far from it.[^29] At the reform’s onset, forgone profits rise to about 0.9% as firms initially chose dominated .00s. Over the following year, forgone profits gradually decline as firms learn. Against the reform’s coarser price grid, i.e., the feasible optimum, forgone profits ended 2014 at about 0.6%, below the pre-reform 0.8%; against a common always-cents benchmark, they returned to about the pre-reform level by end-2014.[^30] The remaining gap is small enough that firms may find it hard to detect.

The level of forgone profit is sensitive to the demand parameters, but the qualitative pattern is stable across the specifications examined. Across a 3$\times$4 grid crossing $\theta \in \{0.11, 0.22, 0.36\}$ with a mean elasticity of $\{-1.5, -2.0, -2.5, -4.0\}$, the post-reform decline occurs in every cell. Under the regime-constrained benchmark the series ends 2014 below its pre-reform level in all twelve cells. Under the always-cents-unconstrained benchmark it ends within about 5% of the pre-reform level in six cells and 7% to 30% above it in the other six, which are the higher-elasticity and lower-$\theta$ cells (Figure A-14 in the appendix). The headline Figure 5 is the $(\theta = 0.22, \varepsilon = -2.0)$ cell of this grid; $\theta = 0.22$ equals the value implied by the preferred demand specification, lies inside the estimated range of $0.08$–$0.38$, and is similar to estimates from the US market <span class="citation" cites="shlain2019ldb">(<a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>. Forgone profit rises with $|\varepsilon|$—the $-4.0$ cell is several times the $-2.0$ level—and under constant-elasticity (log-log) demand the levels are larger still with the same time-series pattern. Smoothing the period-by-period heuristic parameters produces a similar post-reform path (Appendix N). The exercises consistently show a rise in forgone profits at the reform followed by a decline. Their level depends on the demand and cost assumptions.

## 4  Interpretation<span id="sec:Interpretation" data-label="sec:Interpretation"></span>

Why did firms choose .00 when .90 was available? Within the demand class in Section 2.3, the left-digit bias that made .99 attractive before the reform should also have led firms to avoid .00 afterward. And the demand tests provide no evidence that the reform reversed the .90-versus-.00 ranking. Instead, many prices moved to .00 and returned to .90 over about a year. Larger demand shortfalls predict faster correction, especially where pre-reform sales provide a precise benchmark. I consider whether this pattern reflects heuristic pricing, incorrect beliefs, deliberate experimentation, or decision costs. Table A4 compares these and the other explanations discussed in Appendix L.

### 4.1  Heuristics versus model-based optimization<span id="subsec:heur-model" data-label="subsec:heur-model"></span>

Section 1 defined the two views. Both produce .99 and no .00 in steady state, so pre-reform behavior is consistent with either, but they separate once .99 is banned, because they differ in whether a firm can rank an ending it has never used.[^31]

The version of model-based optimization tested here is a firm that maximizes expected profits given a demand model that slopes downward, allows discontinuities at round numbers, and whose uncertainty concerns parameters but not the model’s form.[^32] The model’s structure means that one parameter update re-ranks all endings at once. The reform rejects the first of its two predictions and provides weaker evidence against the second. Parameter beliefs in the range consistent with pre-reform .99-use imply avoiding .00 from the start; instead a fifth of prices moved there. And because the model links all prices, correction should proceed in the order of expected forgone profit and re-rank related products together; instead it followed prior .99-reliance more closely than the threshold ordering, and proceeded product by product, although the 21-product test is too imprecise to reject that ordering on its own (Section 3.5). Allowing frictions does not repair either prediction: a firm that knows demand but cannot afford to optimize continuously settles near the model’s prescription, not at a dominated ending.

Under heuristic pricing, firms retain a rule while it meets their performance standard and try another when it falls short. After .99 was banned, a firm could try .00 without knowing its relative value, then abandon it when sales fell below the familiar benchmark.[^33] With .99 banned, no benchmark exists for either replacement until one is tried, so the initial choice carries no information about relative value, which is why observed covariates predict it so poorly. Once tried, the firm is able to use its experience to recognize that .00 sells below what the product used to sell, and changes the ending.

A natural objection is that firms care about performance and would surely notice a mistake this large. They do care, but they can notice mistakes only through comparisons they can actually run, and they do not know what the maximum is. A rule such as “price just below the round number” can accommodate a demand discontinuity without requiring the firm to estimate its size. Such a comparison says nothing about .90 versus .00 before either is tried. Detection is stronger where the benchmark is more precise, which is what the reversion patterns show (Section 3.5).[^34]

The reform’s evidence aligns with the comparative statics of satisficing when alternatives differ in how noisily their values are assessed. In the framework of <span class="citation" cites="Salant2026-wr">Salant and Spenkuch (<a href="#ref-Salant2026-wr" role="doc-biblioref">2026</a>)</span>, each alternative carries a value and an evaluation noise that grows with the object’s complexity, and a satisficer accepts the first alternative whose perceived value clears an aspiration; they test it among chess players, where complexity varies across moves while choice sets stay fixed. The reform maps onto similar primitives, with unfamiliarity (more than complexity) concentrated in the untried option. A .90 keeps the left digit, so its value follows from decades at .99 by a small extrapolation; a .00 crosses the threshold, so its value turns on the size of a discontinuity the firm rarely observed. With the aspiration anchored on the product’s own history, the framework delivers the reform’s patterns: take-up of the dominated ending governed by how hard it is to evaluate rather than by the profit gap (initial adoption is unrelated to the threshold ordering; Section 3.5), correction through a local audit of the action taken, faster where the firm’s own benchmark is more precise (Table A3), and search that stops once .90 clears the benchmark. Further alternation between endings rarely ends at .00 (Section 3). The identification is complementary: <span class="citation" cites="Salant2026-wr">Salant and Spenkuch (<a href="#ref-Salant2026-wr" role="doc-biblioref">2026</a>)</span> vary evaluation complexity holding the choice set fixed, while the reform removes the satisfactory action holding demand fixed—a margin on which the aspiration itself must adjust, and which a fixed-aspiration design does not reach.

### 4.2  Could wrong beliefs explain the patterns?<span id="subsec:wrong-beliefs" data-label="subsec:wrong-beliefs"></span>

A model-based reader may want to rescue the framework by allowing firms to hold incorrect beliefs. Perhaps firms underestimated left-digit bias enough, leading some to believe .00s were acceptable. However, using the Method of Simulated Moments as in <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span> (details in Appendix Q), I estimate that firms priced as if they believed $\theta = 0.01$–$0.02$ (at the estimated elasticity of $-2$): much smaller than the preferred demand-side estimate of $\theta = 0.22$ and below the full range of $0.08$–$0.38$, but still positive. Within the specified demand class, even these underestimated beliefs are inconsistent with .00s post-reform: at the same elasticity the threshold is below 0.01, so the perceived-bias estimates sit inside the no-.00 region of Figure 1. If firms carried those stable parameter beliefs across the reform and optimized against them, they would have avoided .00s after the reform just as they did before.

In addition, there is no sufficient chain-wide heterogeneity. All chains used many .99s before, all had excess .00s after the reform, and additive chain identity explains little of which products initially received .00. In other words, there is no evidence of some chains “getting it right” and others acting randomly. Data suggest that firms held *precise* beliefs about their familiar price and only *diffuse* beliefs about the untried .00; the reform’s abundant .00 pricing sharpened the latter, which is what predicts how fast each detected the .00 mistake and pushed firms closer to the feasible optimum.

A separate issue is that an excess of *both* 00- and .90s immediately after the reform is difficult to reconcile with a single stable left-digit-bias parameter in this model: a belief low enough to permit the .00 mass implies far less bunching at .90 than observed, and a belief high enough to produce the .90 bunching implies avoiding .00 entirely.

A model with a separate subjective demand intercept for each ending can rationalize the path. Firms could initially assign .00 a high value and revise it after poor sales. The data do not rule this out. But if each ending’s value is unrestricted and learned only after that ending is tried, the model makes few predictions about untried choices and is behaviorally close to model-free learning.[^35]

### 4.3  Could the .00 mass be deliberate experimentation?<span id="subsec:exploration" data-label="subsec:exploration"></span>

Firms may have believed the reform changed demand and assigned .00 deliberately to learn. The observed assignment and updating do not look like a centrally designed experiment intended to learn quickly. Repeated .90/.00 comparisons rarely end at .00 (30 of 2,223 product-stores); product identity organizes assignments across competing chains; available cross-store contrasts do not produce rapid chain-wide updating; and testing usually stops once .90 is tried. This remains compatible with experimentation under slow information aggregation. Likewise, a chain-wide headquarters belief shock combined with centralized experimental assignment would predict a stronger additive chain component than the data show (Appendix L).

Adaptive bandit learning fits the trial and error <span class="citation" cites="Rothschild1974 denBoer2015">(<a href="#ref-Rothschild1974" role="doc-biblioref">Rothschild 1974</a>; <a href="#ref-denBoer2015" role="doc-biblioref">Boer 2015</a>)</span>, but a classic independent-arm bandit is a maximizing procedure on the unstructured side of this paper’s distinction: evidence about one ending does not re-rank another. Structured pricing models instead link candidate prices, and Thompson sampling assigns substantial probability to .00 only if firms believe it may have high value <span class="citation" cites="HarrisonKeskinZeevi2012 RussoVanRoy2014 SchulzFranklinGershman2020 MisraSchwartzAbernethy2019">(<a href="#ref-HarrisonKeskinZeevi2012" role="doc-biblioref">Harrison et al. 2012</a>; <a href="#ref-RussoVanRoy2014" role="doc-biblioref">Russo and Van Roy 2014</a>; <a href="#ref-SchulzFranklinGershman2020" role="doc-biblioref">Schulz et al. 2020</a>; <a href="#ref-MisraSchwartzAbernethy2019" role="doc-biblioref">Misra et al. 2019</a>)</span>. The evidence therefore favors relatively unstructured learning over reoptimization within the maintained structured-demand class.

### 4.4  Could decision costs rationalize choices?<span id="subsec:decision-costs" data-label="subsec:decision-costs"></span>

Another alternative accepts the behavior but argues that if attention is scarce and pricing is complicated, then following rules of thumb and settling for good enough may itself be the optimal procedure, and the observed losses are the price of economizing on decisions rather than evidence of missing knowledge.[^36] This is the rational-inattention view <span class="citation" cites="Sims2003-ri MackowiakWiederholt2009 matvejka2015rationally">(<a href="#ref-Sims2003-ri" role="doc-biblioref">Sims 2003</a>; <a href="#ref-MackowiakWiederholt2009" role="doc-biblioref">Maćkowiak and Wiederholt 2009</a>; <a href="#ref-matvejka2015rationally" role="doc-biblioref">Matějka 2015</a>)</span>. There are two versions of this view. One asks whether decision costs can rationalize the specific choice of .00 over .90; the evidence says no. The other asks whether the firm’s broader policy—price by rule of thumb rather than estimate demand—is optimal given what learning demand actually costs. That question requires knowing costs I do not observe, and the paper does not answer it.

Observed implementation costs do not favor .00 over .90. The reform required chains to reprice almost every product, and setting .90 appears no more costly to implement than setting .00. Menu costs and coarse adjustment therefore do not by themselves explain selection of .00 under the maintained payoff ranking. The product-specific initial choices, response to short-run demand shortfalls, benchmark-precision result, and discrete chain switches also weigh against a single attention bottleneck, though product-specific evaluation costs remain possible (Appendix L).

The No Improving Action Switches condition of <span class="citation" cites="CaplinDean2015">Caplin and Dean (<a href="#ref-CaplinDean2015" role="doc-biblioref">2015</a>)</span> formalizes this. Under the payoffs implied by the structured subjective-demand class and stable beliefs across the reform, switching to .00 reduced profits, so a costly-information model built on those payoffs does not select it. Models with different or reform-shifted subjective payoffs remain available and inherit the flexible-belief requirements of Section 4.2.

Thus, the remaining explanation is that learning demand is at least *perceived* to be costly. Whether declining to learn it was the right call depends on costs that are not observable here, and the paper takes no position. The claim is that a model of demand with enough structure and consistent with the data was not learned. The claim is not that it should have been learned.

## 5  Discussion<span id="sec:Discussion" data-label="sec:Discussion"></span>

This paper studies how supermarket chains adjusted prices following a reform that restricted available price endings. The evidence suggests firms arrived at their pricing strategies through adjusting heuristics rather than by learning demand and optimizing. When the reform removed .99s, many firms initially chose dominated .00s before gradually learning to shy away from them. The adjustment took about a year, during which forgone profits rose by roughly 0.15 percentage points relative to the 0.8% pre-reform level—small as a share of gross profits, but non-trivial given thin grocery net margins (see Section 3.8).

### 5.1  Implications for research

A model that approximates steady-state prices can still predict the wrong response to a shock if firms adjust rules through feedback rather than re-estimate demand. Pre-reform bunching at .99 and the calibrated forgone-profit gap of about 0.8% make optimization against left-digit-biased demand a useful approximation to steady-state pricing. The same model does not reproduce the full price distribution without perceived bias differing from estimated consumer bias, and stable parameter beliefs within it do not predict the transition to .00. Optimization-based predictions may therefore be less reliable during transitions: if firms adjust rules through local feedback without re-estimating demand, a model that assumes re-optimization can mispredict both the speed and the direction of price adjustment. Counterfactuals for policy changes, entry, mergers, and demand shocks should allow conduct and learning to change with the feasible optimum <span class="citation" cites="Bhattacharya2026-qp">(<a href="#ref-Bhattacharya2026-qp" role="doc-biblioref">Bhattacharya et al. 2026</a>)</span>.

### 5.2  Implications for policy

A policy that changes what firms can do should not be evaluated as if firms re-optimize at once. A regulator observing the .00 mass should not have read it as evidence that firms were optimizing against a new demand environment; in fact, it reveals that firms did not know how the new endings would perform. A practical corollary: when the regulator can see firm-level data cheaply, publishing summary statistics on how firms are adapting may itself speed adjustment, by sharpening the benchmarks firms use to evaluate their own rules.

### 5.3  Implications for practice

Heuristic pricing can work well in stable environments but adapt slowly after a choice-set change. The mechanism implies that a demand representation that ranks newly available actions could shorten adjustment, while deliberate experimentation may reduce losses by improving the benchmarks used to evaluate current rules <span class="citation" cites="hanna2014learning Schwartzstein2014-ii Gagnon-Bartsch_undated-rd Dube2019-xh ListPope">(<a href="#ref-hanna2014learning" role="doc-biblioref">Hanna et al. 2014</a>; <a href="#ref-Schwartzstein2014-ii" role="doc-biblioref">Schwartzstein 2014</a>; <a href="#ref-Gagnon-Bartsch_undated-rd" role="doc-biblioref">Gagnon-Bartsch et al. 2026</a>; <a href="#ref-Dube2019-xh" role="doc-biblioref">Dubé and Misra 2023</a>; <a href="#ref-ListPope" role="doc-biblioref">List et al. 2023</a>)</span>. In this episode, forced exploration returned forgone profits to about the pre-reform level by the end of 2014 against a common always-cents benchmark, and below the pre-reform level against the dime-only grid firms actually faced. Either way, the year-long transition absorbed a non-trivial share of grocery net margins before firms reconverged. Firms may shorten adjustment by testing alternatives before their familiar pricing rule becomes unavailable, or by estimating demand in a way that allows them to compare unfamiliar prices.

### 5.4  Limitations

Several limitations apply. First, this is a single case study in one industry and country. The specific patterns depend on the particular reform and demand structure. Whether similar dynamics occur in other settings is an empirical question.

Second, the magnitudes depend on assumptions. The forgone profit estimates rely on structural assumptions about demand and costs. The qualitative pattern of baseline deviation, spike at reform, gradual improvement is more robust than specific magnitudes. Relatedly, the demand estimates rest on 17 products: they support a pooled penalty estimate, not product-level generalization to a supermarket’s full assortment (Appendix K).

Third, as with most observational evidence, the paper cannot logically exclude every alternative. That limitation does not make the alternatives equally probable. Section 4 and Table A4 show that the natural alternatives either fit the combined evidence less well or require additional, largely unrestricted beliefs to explain the initial .00 mass, the eventual return to .90s, and the product-store patterns. For that reason, I view rules of thumb evaluated against observable benchmarks as the most plausible explanation, while acknowledging that the NIAS and dominance arguments are conditional on the structured demand class and stable subjective payoffs and that the IV estimates retain exclusion restrictions for chain-wide product-specific shocks.

Finally, some may object that price endings are too minor to matter, making this case unrepresentative of firm decision-making more broadly. The estimated gap shows that endings matter for the affected scanner-sample products, and related evidence finds they matter in other settings <span class="citation" cites="ListPope shlain2019ldb">(<a href="#ref-ListPope" role="doc-biblioref">List et al. 2023</a>; <a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>. Whether firms treat similarly consequential margins in the same way remains an external-validity question.

### 5.5  Conclusion

Surveys and interviews of businesspeople support heuristic-based pricing <span class="citation" cites="Bewley2025-xh Haynes1964-bo">(<a href="#ref-Bewley2025-xh" role="doc-biblioref">Bewley 2025</a>; <a href="#ref-Haynes1964-bo" role="doc-biblioref">Haynes 1964</a>)</span>. This paper identifies a specific learning mechanism: firms can use local experience to find pricing rules that work without learning the demand structure that makes them work.

Before the reform, firms had found prices close to, but not at, the model’s optimum. When .99 was removed, many tried .00 and returned to .90 only after observing poor sales. By the end of 2014, calibrated forgone profits relative to the feasible optimum were below their pre-reform level. The experience suggests that trial and error can produce effective pricing rules without teaching firms how to evaluate unfamiliar alternatives. When conditions change, firms may have to learn again.

## 

<div class="center">

*Online Appendix, Not For Publication*

</div>

<div class="center">

Learning and Limitations of Heuristic Pricing: Evidence from a Reform

</div>

<div class="center">

Avner Strulov-Shlain

</div>

## A  Data Appendix<span id="sec:Data-appendix" data-label="sec:Data-appendix"></span>

Prices and their dynamics are the core focus of this paper. This appendix describes how prices are represented in each dataset and the cleaning procedures used to construct the final samples.

<div id="tab:summary-stats-2">

<table>
<caption>Table A1: Summary Statistics of Prices Data</caption>
<tbody>
<tr>
<td style="text-align: left;"></td>
<td colspan="2" style="text-align: center;">ICC</td>
<td colspan="2" style="text-align: center;">CBS</td>
<td colspan="2" style="text-align: center;">StoreNext</td>
</tr>
<tr>
<td style="text-align: left;">Variable</td>
<td style="text-align: center;">Raw</td>
<td style="text-align: center;">Main</td>
<td style="text-align: center;">Raw</td>
<td style="text-align: center;">Main</td>
<td style="text-align: center;">Raw</td>
<td style="text-align: center;">Main</td>
</tr>
<tr>
<td style="text-align: left;">No. of Products</td>
<td style="text-align: center;">67</td>
<td style="text-align: center;">21</td>
<td style="text-align: center;">233</td>
<td style="text-align: center;">171</td>
<td style="text-align: center;">19</td>
<td style="text-align: center;">17</td>
</tr>
<tr>
<td style="text-align: left;">No. of Stores</td>
<td style="text-align: center;">659</td>
<td style="text-align: center;">143</td>
<td style="text-align: center;">155</td>
<td style="text-align: center;">99</td>
<td style="text-align: center;">295-580</td>
<td style="text-align: center;">295-573</td>
</tr>
<tr>
<td style="text-align: left;">No. of Chains</td>
<td style="text-align: center;">38</td>
<td style="text-align: center;">20</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">12-23</td>
<td style="text-align: center;">12-23</td>
</tr>
<tr>
<td style="text-align: left;">Sampling Periods</td>
<td style="text-align: center;">41</td>
<td style="text-align: center;">40</td>
<td style="text-align: center;">48</td>
<td style="text-align: center;">48</td>
<td style="text-align: center;">156</td>
<td style="text-align: center;">156</td>
</tr>
<tr>
<td style="text-align: left;">First Observation</td>
<td style="text-align: center;">02/2013</td>
<td style="text-align: center;">03/2013</td>
<td style="text-align: center;">01/2012</td>
<td style="text-align: center;">01/2012</td>
<td style="text-align: center;">01/2013</td>
<td style="text-align: center;">01/2013</td>
</tr>
<tr>
<td style="text-align: left;">Last Observation</td>
<td style="text-align: center;">02/2015</td>
<td style="text-align: center;">02/2015</td>
<td style="text-align: center;">12/2015</td>
<td style="text-align: center;">12/2015</td>
<td style="text-align: center;">12/2015</td>
<td style="text-align: center;">12/2015</td>
</tr>
<tr>
<td style="text-align: left;">Mean Weekly Units Sold</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">–</td>
<td style="text-align: center;">56.69</td>
<td style="text-align: center;">66.09</td>
</tr>
<tr>
<td style="text-align: left;">Mean Price</td>
<td style="text-align: center;">12.99</td>
<td style="text-align: center;">6.95</td>
<td style="text-align: center;">10.48</td>
<td style="text-align: center;">10.04</td>
<td style="text-align: center;">12.36</td>
<td style="text-align: center;">11.06</td>
</tr>
<tr>
<td style="text-align: left;">Price SD</td>
<td style="text-align: center;">1.59</td>
<td style="text-align: center;">0.89</td>
<td style="text-align: center;">1.88</td>
<td style="text-align: center;">1.3</td>
<td style="text-align: center;">6.2</td>
<td style="text-align: center;">4.56</td>
</tr>
<tr>
<td style="text-align: left;">Pre 99 Share</td>
<td style="text-align: center;">0.38</td>
<td style="text-align: center;">0.45</td>
<td style="text-align: center;">0.36</td>
<td style="text-align: center;">0.47</td>
<td style="text-align: center;">0.13</td>
<td style="text-align: center;">0.23</td>
</tr>
<tr>
<td style="text-align: left;">Post 90 Share</td>
<td style="text-align: center;">0.52</td>
<td style="text-align: center;">0.59</td>
<td style="text-align: center;">0.39</td>
<td style="text-align: center;">0.48</td>
<td style="text-align: center;">0.29</td>
<td style="text-align: center;">0.39</td>
</tr>
<tr>
<td style="text-align: left;">Post 00 Share</td>
<td style="text-align: center;">0.12</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">0.09</td>
<td style="text-align: center;">0.12</td>
<td style="text-align: center;">0.15</td>
<td style="text-align: center;">0.15</td>
</tr>
<tr>
<td style="text-align: left;">Observations</td>
<td style="text-align: center;">472,572</td>
<td style="text-align: center;">116,995</td>
<td style="text-align: center;">292,471</td>
<td style="text-align: center;">156,336</td>
<td style="text-align: center;">846,392</td>
<td style="text-align: center;">185,775</td>
</tr>
</tbody>
</table>

</div>

### A.1  ICC

ICC data are collected by surveyors who visit a set of predetermined stores with a product list; each product corresponds to a UPC. The surveyors record the shelf price of the item, and the total basket price was posted on the ICC website. The micro-data were generously provided to me by the ICC. The product list may change from week to week, but a core set of products remained constant. Surveyors visited stores every 2–4 weeks: every 4 weeks between January and September 2014 due to budget cuts, and every 2 weeks otherwise.

In January 2015 Israel passed the “food law,” mandating full price transparency starting May 2015 <span class="citation" cites="AterRigbi">(<a href="#ref-AterRigbi" role="doc-biblioref">Ater and Rigbi 2023</a>)</span>. This made the ICC’s collection redundant and led to its cancellation, which is why the ICC panel ends in February 2015.

An important feature is that prices are recorded for the first unit purchased. A promotion such as “second item 50% off” is not reflected in the recorded price, so the ICC prices mostly represent non-sale prices.

Price imputation and sample selection.

The ICC data are not a balanced panel: the product list changes over time, stores enter and exit, and the sampling rate is inconsistent. I therefore clean the data toward balance in three steps. First, I restrict the sample to products that are sampled in all periods. Second, I restrict to stores sampled at least $T$ times within each policy-relevant period, with $T = 4$, $3$, and $5$ for the pre-announcement (3/13–10/13), announcement-to-enactment (10/13–12/13), and post-enactment (1/14–2/15) periods respectively in the Main ICC sample; for the post-only analysis I require 15 observations in the post period and an observation in the final period (February 2015). Third, I balance the panel by completing missing price observations for a product in a store backwards. That is, if a product’s prices in three consecutive sampling periods are $\{3.9, \text{Missing}, 4.2\}$, I complete them to $\{3.9, 4.2, 4.2\}$. Completing backwards sets an upper limit on measured learning rates.[^37]

This cleaning sharpens the patterns and is necessary for exploiting the panel structure of the data, but does not qualitatively alter the main results. Figure A-5 in Appendix B reproduces Figure 2 using the raw ICC data, without sample selection or price imputation.

### A.2  CBS

The second pricing dataset is collected by Israel’s Central Bureau of Statistics (CBS) to construct the Consumer Price Index. It is similar in nature to the ICC data: surveyors collect displayed prices for a list of products from stores every month. Three differences matter. Because the CBS aims to reflect a representative shopping basket, it collects an extensive share of its data from non-supermarkets (markets, specialty shops, and convenience stores); each product is sampled from a somewhat different set of stores; and a “product” is a product-type rather than a UPC. For example, “cottage cheese” may differ in size, manufacturer, and fat content across stores, and within a store over time. To make the data comparable to the ICC sample, I restrict it in the same way and keep supermarkets only.

Against these limitations, the CBS panel is balanced, sampled monthly from 2012 through the end of 2015, and covers an order of magnitude more products than the ICC data (171 product-types in the final sample). Summary statistics appear in Table A1. Most of the pricing-pattern analysis uses the ICC data, since its chain identifiers allow the between-chain analysis that is of central interest; the basic analysis is run on both datasets and gives very similar results.

### A.3  StoreNext

The StoreNext data are scanner data recording store-product-period revenue and units sold, together with anonymous store and chain identifiers. Prices in these data are therefore quantity-weighted averages of the prices paid during the period, equal to revenue over units.

The sample combines two extracts. The first covers 10 UPCs from 295 supermarket stores over 2013–2015, of which six are usable: one UPC has a single price throughout the sample (canned corn), one is a product introduced only after the reform (400g hummus), and two are cottage cheeses with unusual pricing behavior (see <span class="citation" cites="hendel2017consumers">(<a href="#ref-hendel2017consumers" role="doc-biblioref">Hendel et al. 2017</a>)</span>). The second adds weekly data on 13 further products from 287 national supermarket stores over the same period, giving 19 products in total and 17 after cleaning. The two extracts likely cover overlapping stores, but store identifiers are unique to each source and cannot be matched across them, so the store and chain counts reported for StoreNext in Table A1 are upper bounds: the true number of stores lies between 295 and 580 and is likely much closer to 295, and the number of chains is likely closer to 12 than to 23. The merge can split one real chain across two identifiers but cannot pool distinct chains, so a coded chain is a subset of a true chain. StoreNext is the only research-accessible scanner data source for Israel, so I address the measurement problem through cleaning rather than through an alternative source.

This introduces measurement error. To see the issue, consider a true series of prices for a chocolate bar in one store on four consecutive days in 2015, where the price is revenue divided by units sold. On Sunday the price was 10.9025 (4 units sold), on Monday exactly 10.90 (1 unit), and on Tuesday 10.902308 (13 units). Sunday’s figure is an average of 3 units at 10.90 and 1 unit at 10.91; Tuesday’s of 10 units at 10.90 and 3 at 10.91. A same-day price difference of 1 Agora is extremely unlikely, and 10.91 was not an admissible price in 2015. When the average is this close to 10.90 the true price is easy to guess, but prices also fluctuate by a few Agorot from day to day in ways that are unlikely to be genuine price updates and harder to resolve. For a sense of the magnitude: weekly data from a national US retailer show 90% of prices “to-the-cent” <span class="citation" cites="shlain2019ldb">(<a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>, while the *daily* Israeli data show only 55%.

I aggregate the data to the weekly level in order to merge it with a second excerpt covering 13 additional products, and keep records from 2013 through 2015.

Given the measurement issues, I round prices to the nearest admissible price—at the 1-Agora level in 2013 and the 10-Agorot level in 2014–2015. To be confident that the weekly price represents the price consumers actually paid, I keep observations whose price is admissible absent rounding (34.6% of prices) or that belong to a same-price spell of at least three weeks (35.8%), retaining 47.26% of the product-store observations that pass the balanced-sample filter described below.[^38] A further 2 percentage points are lost in estimation to fixed-effect cells too small to identify and to observations where the leave-out chain price is undefined, so the demand regressions use about 45% of that panel. In the resulting main sample, 72% of observations have admissible prices and 84% belong to same-price spells of at least two weeks. Descriptives appear in the “StoreNext Main” column of Table A1. Two spell thresholds appear in the paper and serve different purposes: the three-week threshold above is an inclusion rule for the main scanner sample, while the “long price spells” sample used in some analyses of Section 3 applies a looser two-week restriction to exclude likely promotional activity.

Balanced-sample construction.

To create a balanced sample of product-stores, I keep product-store pairs with any sales in at least 80% of total weeks, and in 90% of the weeks of the pre-reform year 2013. For each price sequence of a product in a store I then compute the length of same-price spells, treating two consecutive weeks as the same price if they differ by at most 2 Agorot—unless the change is between a .99 and a .00, which I treat as distinct prices.

## B  Additional Figures and Pricing Patterns <span id="sec:Additional-pricing-patterns" data-label="sec:Additional-pricing-patterns"></span>

### B.1  Price-Ending Path Classification

Figure A-1 illustrates the state-machine used to classify price-ending paths at the product-store level, referenced in Section 3.

<figure id="fig:Automaton" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/Automaton.png" alt="Figure A-1: Automaton tracking price endings path" />
<figcaption aria-hidden="true">Figure A-1: Automaton tracking price endings path<span id="fig:Automaton" data-label="fig:Automaton"></span></figcaption>
</figure>

### B.2  CBS replication of the main shares figure

Figure A-2 replicates Figure 2 in the CBS data. The patterns are qualitatively similar.

<figure id="fig:MainCBS" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/MainFigure_CBSdata_Simple.png" alt="Figure A-2: Shares of price endings over time, CBS data" />
<figcaption aria-hidden="true">Figure A-2: Shares of price endings over time, CBS data<span id="fig:MainCBS" data-label="fig:MainCBS"></span></figcaption>
</figure>

### B.3  Price-ending shares by chain

Figure A-3 shows price-ending shares after the policy change for the six largest chains. For most chains, the .00 share drops in a stepwise fashion, consistent with chain-coordinated rollout rather than gradual store-by-store adjustment. The discrete drops support the interpretation in Section 3.3 that chains implemented product-specific corrections centrally; they do not by themselves locate where the underlying inference occurred.

<figure id="fig:MainByChain" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/byChain_Post.png" alt="Figure A-3: Shares of price endings post-reform by chain" />
<figcaption aria-hidden="true">Figure A-3: Shares of price endings post-reform by chain<span id="fig:MainByChain" data-label="fig:MainByChain"></span></figcaption>
</figure>

### B.4  Pre-reform 99-share vs. post-reform 00-share

Figure A-4 shows the relationship between the pre-reform share of .99s and the share of .00s before, immediately after, and a year after the reform, with each dot a product in the ICC data. The early-post panel exhibits the positive correlation that Section 3.4 reconciles with the binary first-transition regression’s negative coefficient (see the predictor regressions in Appendix E). Panel (b) shows a *positive* correlation between a product’s pre-reform .99-share and its early .00-share, which may appear to contradict the negative coefficient in the first-transition regressions of Appendix E. Yet, the two condition on different sets and are compatible. Products that relied most on .99 had the most prices forced to move at the reform, so more of their prices ended up at .00 *in levels*, which is what panel (b) plots. The regressions instead condition on the at-risk set: among the prices that had to move, those same products were *less* likely to choose .00. The raw correlation reflects exposure to the reform; the regression coefficient reflects the conditional propensity.

<figure id="fig:99to" data-latex-placement="H">
<figure id="fig:00pre">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/00pre.png" alt="Figure A-4a: Correlation between share of 99 pre and 00 pre (3-10/2013)" />
<figcaption aria-hidden="true">Figure A-4a: Correlation between share of 99 pre and 00 pre (3-10/2013)<span id="fig:00pre" data-label="fig:00pre"></span></figcaption>
</figure>
<figure id="fig:00early">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/00early.png" alt="Figure A-4b: Correlation between share of 99 pre and 00 immediately after policy change (1-2/2014)" />
<figcaption aria-hidden="true">Figure A-4b: Correlation between share of 99 pre and 00 immediately after policy change (1-2/2014)<span id="fig:00early" data-label="fig:00early"></span></figcaption>
</figure>
<figure id="fig:00late">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/00late.png" alt="Figure A-4c: Correlation between share of 99 pre and 00 a year after policy change (1-2/2015)" />
<figcaption aria-hidden="true">Figure A-4c: Correlation between share of 99 pre and 00 a year after policy change (1-2/2015)<span id="fig:00late" data-label="fig:00late"></span></figcaption>
</figure>
<figcaption>Figure A-4: Correlation between pre-shares of 99 and shares of 00 across periods.<span id="fig:99to" data-label="fig:99to"></span></figcaption>
</figure>

### B.5  Raw-data robustness

Figure A-5 shows the main pricing patterns using the raw ICC sample, without the panel-balancing cleaning described in the Data Appendix.

<figure id="fig:Price-ending-patterns-RAW" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/MainFigure_simple_rawdata.png" alt="Figure A-5: Price ending patterns using the full ICC sample" />
<figcaption aria-hidden="true">Figure A-5: Price ending patterns using the full ICC sample<span id="fig:Price-ending-patterns-RAW" data-label="fig:Price-ending-patterns-RAW"></span></figcaption>
</figure>

## C  Demand specification — the 10-column table <span id="app:demand-table" data-label="app:demand-table"></span>

Table 1 reports the demand specification in Equation 3 across three instrumental-variable strategies. The first column block (columns 1–6) varies sample restrictions under the chain-interacted Hausman price IV. The second block (columns 7–8) replaces the Hausman IV with leave-out chain shares of each ending as instruments for $\kappa^{90}$ and $\kappa^{00}$, with a pooled $\log P$ instead of chain-interacted prices. The third block (columns 9–10) combines both IVs.

From gaps to $\hat\theta$.

The implied bias parameter inverts the perceived-price ratio at the .00 boundary. With bias $\theta$, the perceived ratio of an integer price $x$ (a .00 ending) to the 10-Agorot-lower .90 price is $x / (x - 0.1 - 0.9\theta)$, so the log-demand gap at elasticity $\epsilon$ is $|\epsilon| \ln\!\left[x / (x - 0.1 - 0.9\theta)\right] \approx |\epsilon|\,(0.1 + 0.9\theta)/x$. Inverting, $\hat\theta = \left[x\,(1 - e^{-\mathrm{gap}/|\epsilon|}) - 0.1\right]/0.9$. Evaluated at the mean .00 price in 2014 ($x = 10.4$) and the estimated elasticity ($\epsilon = -1.99$), the six Hausman-IV gaps ($0.033$–$0.086$) imply $\hat\theta$ of $0.079$, $0.125$, $0.193$, $0.356$, $0.221$, and $0.379$ for columns 1–6. The range is $[0.08, 0.38]$: the preferred column 5 gives $0.22$, the two columns with the largest gaps (4 and 6) give $0.36$ and $0.38$, and columns 1–3 lie between $0.08$ and $0.19$. The ending-IV gaps ($0.11$–$0.20$) would imply $\hat\theta$ of $0.49$ to $1.02$ at the same inputs, above $0.7$ in three of the four columns; the text therefore uses the conservative Hausman set, and the ending-IV columns are better read as bounds on the demand response than as point estimates of $\theta$.

Robustness to Jewish-holiday timing.

A natural concern is that Hebrew-calendar-driven seasonal variation might contaminate the estimated penalty. Adding seven year-specific Jewish-holiday window indicators to columns 4 and 7 changes the coefficients by less than 0.004 in absolute value, and the 90-vs-00 gap by about 0.001 or less. The heavy fixed-effect saturation absorbs essentially all of the variation that holiday flags could capture.

## D  Pre-reform parallel-trends tests <span id="app:pretrends" data-label="app:pretrends"></span>

One concern with the demand specification in Section 3 is that product-stores that eventually used .00 endings vs. .90 endings may have had differential demand trends in 2013. To test this, I run two coefficient-plot specifications on 2013-only data with a class-by-week interaction and product$\times$store fixed effects, store-clustered standard errors. Under the “eventual ending” classification (.90_only vs. switcher), the weekly coefficients range over $[-0.10, +0.20]$ and fluctuate around zero with no drift (Figure A-6a); because both cells are large, however, half of the weekly coefficients differ from the baseline week at the 10% level: scattered, precisely estimated level differences rather than a visible trend. Under the “first-transition” classification (first_00 vs. first_90, the classification used in the paths figure), 88% of weeks have $p > 0.10$ and the coefficient range is $[-0.33, +0.34]$, with wider confidence intervals from the smaller first_00 cell (Figure A-6b).

Formal tests agree with this reading. A linear differential trend (class $\times$ week index) is small and insignificant under both classifications: $-0.0008$ log points per week (SE $0.0006$, $p = 0.22$; about $-0.04$ over the year) for eventual ending, and $+0.0007$ ($0.0027$, $p = 0.80$) for first transition. A joint Wald test that all class-by-week interactions are zero is rejected in both ($F = 4.9$ and $6.5$, $p < 0.001$): individual week-to-week level differences are precisely estimated, but they do not accumulate into a trend. The classes also differ in pre-period levels (eventual ending $+0.11$, $p < 0.001$; first transition $-0.36$, $p = 0.009$), which the product$\times$store fixed effects in every demand specification absorb. Neither classification shows a differential trend. The sharper answer to the underlying selection concern is in any case the instrumented estimates: the 90-vs-00 gap *widens* under the ending IVs (Table 1), the opposite of what adverse selection into .00 would produce.

<figure id="fig:pretrends" data-latex-placement="H">
<figure id="fig:pretrends-eventual">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/pretrends_coefplot_90_vs_switcher.png" alt="Figure A-6a: By eventual post-reform ending (.90_only minus switcher)" />
<figcaption aria-hidden="true">Figure A-6a: By eventual post-reform ending (.90_only minus switcher)<span id="fig:pretrends-eventual" data-label="fig:pretrends-eventual"></span></figcaption>
</figure>
<figure id="fig:pretrends-first">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/pretrends_coefplot_first_00_vs_90.png" alt="Figure A-6b: By first non-.99 transition (first_00 minus first_90)" />
<figcaption aria-hidden="true">Figure A-6b: By first non-.99 transition (first_00 minus first_90)<span id="fig:pretrends-first" data-label="fig:pretrends-first"></span></figcaption>
</figure>
<figcaption>Figure A-6: Pre-reform parallel-trends tests, two classifications<span id="fig:pretrends" data-label="fig:pretrends"></span></figcaption>
</figure>

## E  Predictors of first transition to .00 <span id="app:predictors" data-label="app:predictors"></span>

The variance decomposition in Section 3.4 attributes 55% of the explained variance in the binary first-transition outcome to product identity in-sample (74% under cross-validation). This appendix reports the underlying regressions and decomposition.

### E.1  Stacked cross-dataset regression

I run the first-transition specification on three datasets (ICC, CBS, StoreNext) and stacked across them with dataset fixed effects. The outcome is the binary indicator first_00 $\in \{0, 1\}$ defined for product-stores with pre-reform .99-share $\geq 0.5$ whose first non-.99 ending is in $\{.00, .90\}$. The predictor is the continuous share of .99 endings in the pre-reform period. The coefficient on `share_99_pre`: $-0.264$ (stacked, no fixed effects, $p < 0.001$); $-0.325$ (stacked, store fixed effects, $p < 0.001$); $-0.531$ (stacked, chain fixed effects, $p < 0.001$); but $+0.023$ (stacked, product fixed effects, not significant). The negative coefficient vanishes once product fixed effects are added. The same reversal holds dataset by dataset, not only in the pooled fit. In the ICC sample alone the coefficient on `share_99_pre` is $-0.43$ without product fixed effects and $+0.05$ (not significant) with them. The negative association is therefore a between-product regularity present in each sample rather than an artifact of pooling across datasets with different product definitions.

### E.2  Full predictor regression

For the StoreNext sample augmented with pre-reform sales, the predictor regression yields the following coefficients (store-clustered standard errors). Without product fixed effects: pre-reform mean price $+0.052$ ($p < 0.01$); `share_99_pre` $-1.06$ ($p < 0.05$); $\log(n_{\text{stores chain}})$ $-0.10$ (not significant); pre-reform $\log$(sales) $0.017$ (not significant). With product fixed effects: pre-reform mean price $+0.20$ (not significant); `share_99_pre` $-2.55$ ($p < 0.01$); other coefficients absorbed or not significant. With product and chain fixed effects, none of the predictors is significant. For the ICC sample with 5-km competitor count, none of the predictors survives product fixed effects either.

### E.3  Shapley-Owen variance decomposition with cross-validation <span id="app:shapley-cv" data-label="app:shapley-cv"></span>

A Shapley-Owen decomposition <span class="citation" cites="Shapley1953-tn Owen1977-xw">(<a href="#ref-Shapley1953-tn" role="doc-biblioref">Shapley 1953</a>; <a href="#ref-Owen1977-xw" role="doc-biblioref">Owen 1977</a>)</span> uniquely allocates $R^2$ across the predictor blocks by averaging marginal $R^2$ contributions across all $n!$ orderings; the same construction is standard in inequality decomposition <span class="citation" cites="shorrocks2013decomposition">(<a href="#ref-shorrocks2013decomposition" role="doc-biblioref">Shorrocks 2013</a>)</span> and in the variance-decomposition literature. In the ICC sample of 2,887 product-stores at risk, the predictors account for an in-sample $R^2$ of 0.468 and a 10-fold CV $R^2$ of 0.335; on the CBS sample of 3,540 product-stores, 0.522 and 0.391. Two value functions are reported: in-sample $R^2$ and held-out $R^2$ under 10-fold cross-validation. The CV value function fits each predictor subset on 9 folds and predicts the held-out fold; observations whose FE level was not seen during training are assigned the training-sample mean of the outcome. By construction, each set of Shapley values sums (to machine precision) to the corresponding full-model $R^2$.

The candidate predictors are: product fixed effects, store fixed effects, chain fixed effects (ICC only; CBS has no chain identifier), the continuous pre-reform mean price, and the continuous pre-reform .99 share. Outcomes are run separately: the binary first-transition indicator (at-risk panel), the continuous 2013 price (full panel), and the continuous 2014 price (full panel).

<div id="tab:shapley-cv">

<table>
<caption>Table A2: Shapley-Owen variance decomposition: in-sample and 10-fold CV</caption>
<tbody>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td colspan="2" style="text-align: center;">Product</td>
<td colspan="2" style="text-align: center;">Store</td>
<td colspan="2" style="text-align: center;">Chain</td>
<td colspan="2" style="text-align: center;">price_pre</td>
<td colspan="2" style="text-align: center;">share_99_pre</td>
</tr>
<tr>
<td style="text-align: left;">Dataset</td>
<td style="text-align: left;">Outcome</td>
<td style="text-align: right;">$N$</td>
<td style="text-align: right;">$R^2_{\text{in}}$</td>
<td style="text-align: right;">$R^2_{\text{CV}}$</td>
<td style="text-align: center;">in</td>
<td style="text-align: center;">CV</td>
<td style="text-align: center;">in</td>
<td style="text-align: center;">CV</td>
<td style="text-align: center;">in</td>
<td style="text-align: center;">CV</td>
<td style="text-align: center;">in</td>
<td style="text-align: center;">CV</td>
<td style="text-align: center;">in</td>
<td style="text-align: center;">CV</td>
</tr>
<tr>
<td style="text-align: left;">ICC</td>
<td style="text-align: left;">first_00</td>
<td style="text-align: right;">2,887</td>
<td style="text-align: right;">0.468</td>
<td style="text-align: right;">0.335</td>
<td style="text-align: center;">0.257</td>
<td style="text-align: center;">0.248</td>
<td style="text-align: center;">0.132</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.052</td>
<td style="text-align: center;">0.043</td>
<td style="text-align: center;">0.012</td>
<td style="text-align: center;">0.012</td>
<td style="text-align: center;">0.015</td>
<td style="text-align: center;">0.015</td>
</tr>
<tr>
<td style="text-align: left;">ICC</td>
<td style="text-align: left;">price_2013</td>
<td style="text-align: right;">8,741</td>
<td style="text-align: right;">0.991</td>
<td style="text-align: right;">0.990</td>
<td style="text-align: center;">0.986</td>
<td style="text-align: center;">1.017</td>
<td style="text-align: center;">0.003</td>
<td style="text-align: center;">$-$0.027</td>
<td style="text-align: center;">0.001</td>
<td style="text-align: center;">$-$0.001</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.001</td>
<td style="text-align: center;">0.000</td>
</tr>
<tr>
<td style="text-align: left;">ICC</td>
<td style="text-align: left;">price_2014</td>
<td style="text-align: right;">8,741</td>
<td style="text-align: right;">0.990</td>
<td style="text-align: right;">0.989</td>
<td style="text-align: center;">0.498</td>
<td style="text-align: center;">0.508</td>
<td style="text-align: center;">0.002</td>
<td style="text-align: center;">$-$0.018</td>
<td style="text-align: center;">0.001</td>
<td style="text-align: center;">$-$0.001</td>
<td style="text-align: center;">0.489</td>
<td style="text-align: center;">0.499</td>
<td style="text-align: center;">0.000</td>
<td style="text-align: center;">0.000</td>
</tr>
<tr>
<td style="text-align: left;">CBS</td>
<td style="text-align: left;">first_00</td>
<td style="text-align: right;">3,540</td>
<td style="text-align: right;">0.522</td>
<td style="text-align: right;">0.391</td>
<td style="text-align: center;">0.293</td>
<td style="text-align: center;">0.197</td>
<td style="text-align: center;">0.216</td>
<td style="text-align: center;">0.183</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">0.006</td>
<td style="text-align: center;">0.005</td>
<td style="text-align: center;">0.007</td>
<td style="text-align: center;">0.007</td>
</tr>
<tr>
<td style="text-align: left;">CBS</td>
<td style="text-align: left;">price_2013</td>
<td style="text-align: right;">8,039</td>
<td style="text-align: right;">0.727</td>
<td style="text-align: right;">0.694</td>
<td style="text-align: center;">0.668</td>
<td style="text-align: center;">0.659</td>
<td style="text-align: center;">0.058</td>
<td style="text-align: center;">0.034</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.001</td>
<td style="text-align: center;">0.001</td>
</tr>
<tr>
<td style="text-align: left;">CBS</td>
<td style="text-align: left;">price_2014</td>
<td style="text-align: right;">8,039</td>
<td style="text-align: right;">0.797</td>
<td style="text-align: right;">0.760</td>
<td style="text-align: center;">0.372</td>
<td style="text-align: center;">0.356</td>
<td style="text-align: center;">0.045</td>
<td style="text-align: center;">0.023</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">n/a</td>
<td style="text-align: center;">0.379</td>
<td style="text-align: center;">0.380</td>
<td style="text-align: center;">0.001</td>
<td style="text-align: center;">0.000</td>
</tr>
</tbody>
</table>

</div>

<figure id="fig:shapley-bars" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/19c_shapley_bars.png" alt="Figure A-7: Shapley-Owen variance decomposition of the first-transition outcome" />
<figcaption aria-hidden="true">Figure A-7: Shapley-Owen variance decomposition of the first-transition outcome<span id="fig:shapley-bars" data-label="fig:shapley-bars"></span></figcaption>
</figure>

Sequential (first-claim) decomposition.

The Shapley shares average each block’s marginal contribution over all orderings, which divides variance that more than one block could explain. A complementary way to bound the observed covariates’ explanatory power is to give them first claim: enter `price_pre` and `share_99_pre` alone, then add the fixed effects. Ordered first—their most favorable position—the two covariates reach an in-sample $R^2$ of 0.06 in ICC and 0.03 in a stacked fit across datasets, against a further 0.22 from adding product fixed effects.[^39] Because a block’s first-position $R^2$ is an upper bound on its Shapley share, this confirms rather than qualifies the Shapley result: the observed covariates are weak predictors of the first-transition outcome even under the ordering most generous to them, and their Shapley shares in Table A2 (0.012 and 0.015 in ICC) are correspondingly smaller.

Substantive takeaways.

The cross-validated decomposition sharpens the conclusion in Section 3.4: product identity is the dominant predictor across all six (dataset $\times$ outcome) cells, and is robust to cross-validation (in-sample and CV Shapley shares agree to within a few percentage points). Store identity in ICC is a substantial in-sample contributor to `first_00` (0.132) but collapses to 0.017 out-of-sample: the in-sample Store “signal” is essentially overfit, driven by thin within-store data ($\sim$12 observations per store on the at-risk sample). CBS has fewer stores with more observations each, and Store survives CV (0.216 vs. 0.183). The continuous covariates `share_99_pre` and `price_pre` are negligible predictors of `first_00` once product is in the model. For `price_2014`, lagged price (`price_pre`) accounts for about half the explained variance in both datasets ($\sim$0.49 in ICC, $\sim$0.38 in CBS); within-product-store price persistence is strong even across the reform discontinuity. The reported Shapley shares sum exactly to the full-model $R^2$ in every cell, satisfying the efficiency property.

### E.4  Product-level heatmaps of the transition

To make the product-level organization of the transition concrete, a store-by-week heatmap of the price-ending state for a single product shows, at a glance, the chain-synchronized execution (stores of a chain flipping together), the product-specific choice of ending, and the one-way .00-to-.90 correction. Figure A-8 shows four contrasting products. Mineral water is the heaviest .00 adopter (119 adopting product-stores) and corrects to .90 over 2014–15; white sugar also adopts .00 heavily (90 product-stores) but mostly keeps it (32 correct), a never-recoverer case consistent with the selection evidence in Appendix J.3; cucumber has one of the highest pre-reform .99-reliance levels (0.94) and goes essentially straight to .90; and Coca-Cola, with almost no pre-reform .99-reliance (0.05), barely moves its endings at all. Heatmaps for all 21 ICC products—price levels, price endings, and within-product demeaned prices—are available in the replication package; the contrast between products that moved to .00 and products that went directly to .90 is visible product by product rather than chain by chain.

<figure id="fig:dg-heatmaps" data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/24_dg_ending_mineral_water.png" alt="Mineral water (heavy .00 adoption, corrected)" />
<figcaption aria-hidden="true">Mineral water (heavy .00 adoption, corrected)</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/24_dg_ending_white_sugar.png" alt="White sugar (heavy .00 adoption, mostly kept)" />
<figcaption aria-hidden="true">White sugar (heavy .00 adoption, mostly kept)</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/24_dg_ending_cucumber.png" alt="Cucumber (high .99-reliance, direct to .90)" />
<figcaption aria-hidden="true">Cucumber (high .99-reliance, direct to .90)</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/24_dg_ending_coke.png" alt="Coca-Cola (low .99-reliance, little movement)" />
<figcaption aria-hidden="true">Coca-Cola (low .99-reliance, little movement)</figcaption>
</figure>
<figcaption>Figure A-8: Price-ending states by store and week, selected products<span id="fig:dg-heatmaps" data-label="fig:dg-heatmaps"></span></figcaption>
</figure>

## F  Chain synchronization of switch timing <span id="app:sync" data-label="app:sync"></span>

This appendix reports the permutation test behind the synchronization result in Section 3.5. For each timing outcome, the statistic is the within-product between-chain share of the variance in the first-occurrence date. The null distribution reshuffles chain labels among a product’s stores (2,000 draws), holding the dates fixed: it answers how much between-chain share would arise if stores reached the ending on chain-independent schedules. Figure A-9 shows four versions. Panel (a) is the version in Section 3.5: the first-.90 date among all 897 .00-adopters, with never-recoverers assigned the end of the sample—an observed share of 0.44 against a null centered at 0.11. Panel (b) restricts to the 704 product-stores that recover (0.37). Panel (c) applies the same test to the first-.00 date: the initial move was also executed on chain schedules (0.38). Panel (d) replicates the recovery result in the StoreNext scanner data (0.27 against a null centered at 0.05). All four reject chance at $p < 0.001$. Panel (c) also bears on how much information the timing of the initial move carries. The moves into .00 were concentrated at the reform’s onset and near-simultaneous across products, executed as part of the general re-pricing: within a product, a chain’s stores mostly moved together. The few later moves into .00 are scattered product-store events. Timing therefore distinguishes chains from one another but says little about *which* products received .00—that structure is between products (Appendix E).

<figure id="fig:sync-permutation" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/sync_permutation_test.png" alt="Figure A-9: Chain synchronization of switch timing: permutation tests" />
<figcaption aria-hidden="true">Figure A-9: Chain synchronization of switch timing: permutation tests<span id="fig:sync-permutation" data-label="fig:sync-permutation"></span></figcaption>
</figure>

## G  Cross-product spillover decomposition <span id="app:spillover" data-label="app:spillover"></span>

As a complementary, product-level view of the chain-coordinated recovery documented in Section 3.5, I decompose switching into four spillover channels. The dependent variable is the binary indicator that a (chain $\times$ store $\times$ product) cell that has hit .00 makes its first transition to .90 in the focal biweek. The four predictors count, for each focal observation, the number of *other* products experiencing a switch event in the indicated cell.

Three of the four channels are significant at $p < 0.001$ in the combined specification, and at $p < 0.01$ when entered one at a time. The largest is same-biweek within-store at $+6.3$ percentage points (combined spec), followed by within-store recent at $+3.9$ and same-biweek chain at $+0.6$; the within-chain *recent* channel is small and not significant ($+0.15$, $p = 0.18$) once the lag windows are indexed to calendar biweeks rather than observed sampling periods.[^40] The same-biweek within-store channel reflects store managers re-pricing several products at once (the product-by-store execution noted in Section 3.3), while the same-biweek chain channel reflects synchronized rollouts. Chain influence operates through same-biweek coordinated moves rather than gradual within-chain diffusion, consistent with chain-coordinated, feedback-driven correction rather than reversion that is independent across a product’s stores.

## H  Detection: benchmark precision and reversion <span id="app:detection" data-label="app:detection"></span>

This appendix reports the estimates behind the detection result in Section 3.5, that the demand shortfall at .00 predicts faster reversion most where the firm’s pre-reform demand benchmark is precise, together with an ex-ante placebo for the precision measure. The benchmark sample is the 516 .00 episodes in the cleaned StoreNext panel with at least two shortfall observations in the first four weeks and at least six pre-reform observations; 88% eventually switch to .90. Column 0 of Table A3 drops the pre-reform observation requirement and so runs on all 537 episodes. Because the shortfall is constructed from observations during the first four weeks of the episode and censored at the switch, the hazard estimates are predictive associations rather than a design that randomly assigns an ex-ante signal. *Benchmark precision* is the negative log of the standard deviation of a product-store’s pre-reform demand residuals (from the same baseline model used to construct the shortfall), standardized. *Just-below adherence* is the pre-reform share of endings with a 9 tens-digit, standardized; *data richness* is the log count of pre-reform observations, standardized.

Table A3 shows the pattern in four steps. Column 0 is the feedback effect on the full episode sample, before any precision requirement: the shortfall alone carries a hazard-ratio of $1.10$ per standard deviation ($p = 0.036$, $N = 537$). Columns 1–2 report the Cox proportional-hazards estimates on the benchmark sample: the shortfall and precision enter additively in column 1, and their interaction in column 2 is positive and significant ($0.185$, $p = 0.001$; a hazard ratio of $1.20$ per standard deviation of each). Column 3 runs the horse race: interacting the shortfall simultaneously with precision, just-below adherence, and data richness, only the precision interaction survives ($p = 0.003$); the adherence and richness interactions are essentially zero. Column 4 replicates the interaction in a linear-probability model of switching within 16 weeks. First, precision’s *main* effect is negative: firms with a precise benchmark are, absent a bad signal, slower to abandon .00. Precision therefore matters through the signal rather than as a general propensity to switch. Second, the moderator is the precision of the benchmark rather than the share of just-below pricing itself; what matters is how well the firm can tell a shortfall from noise.

Columns 5–6 test the remaining confound: that benchmark precision proxies unobserved firm quality—attentive, well-run operations that both avoid mistakes and correct them faster. Under that explanation, precise product-stores should have avoided .00 at the reform to begin with. The first-transition sample shows no such protection. Among product-stores predominantly at .99 pre-reform whose first post-reform ending is .00 or .90 ($N = 283$), the precision coefficient on choosing .00 is zero without controls (column 5) and *positive* within product and chain (column 6), the opposite sign to the quality explanation. The positive coefficient leans on a single product (leave-one-product-out estimates span $-0.008$ to $+0.059$), and precision does not predict when a product-store first moved off .99 ($+0.2$ days per standard deviation, $p = 0.68$). A precise benchmark mattered only after the fact, once realized demand at .00 could be compared against it. In the language of Section 4.1, the evaluation noise behind the initial mistake is a property of the untried option rather than of the firm’s knowledge of its familiar price.

<div id="tab:detection">

<table>
<caption>Table A3: Demand shortfall $\times$ benchmark precision: the .00 $\to$ .90 reversion and the ex-ante placebo</caption>
<tbody>
<tr>
<td style="text-align: left;"></td>
<td colspan="4" style="text-align: center;">Cox PH (hazard of first .90)</td>
<td style="text-align: center;">LPM (switch $\leq$ 16w)</td>
<td colspan="2" style="text-align: center;">LPM (first .00)</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0)</td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
<td style="text-align: center;">(4)</td>
<td style="text-align: center;">(5)</td>
<td style="text-align: center;">(6)</td>
</tr>
<tr>
<td style="text-align: left;">Shortfall (z)</td>
<td style="text-align: center;">0.096</td>
<td style="text-align: center;">0.088</td>
<td style="text-align: center;">0.117</td>
<td style="text-align: center;">0.089</td>
<td style="text-align: center;">0.043</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.046)</td>
<td style="text-align: center;">(0.046)</td>
<td style="text-align: center;">(0.054)</td>
<td style="text-align: center;">(0.059)</td>
<td style="text-align: center;">(0.012)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;">[0.036]</td>
<td style="text-align: center;">[0.055]</td>
<td style="text-align: center;">[0.030]</td>
<td style="text-align: center;">[0.133]</td>
<td style="text-align: center;">[0.005]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Benchmark precision (z)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">$-$0.234</td>
<td style="text-align: center;">$-$0.221</td>
<td style="text-align: center;">$-$0.152</td>
<td style="text-align: center;">$-$0.003</td>
<td style="text-align: center;">0.004</td>
<td style="text-align: center;">0.046</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.067)</td>
<td style="text-align: center;">(0.067)</td>
<td style="text-align: center;">(0.074)</td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.058)</td>
<td style="text-align: center;">(0.013)</td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.001]</td>
<td style="text-align: center;">[0.001]</td>
<td style="text-align: center;">[0.039]</td>
<td style="text-align: center;">[0.903]</td>
<td style="text-align: center;">[0.952]</td>
<td style="text-align: center;">[0.009]</td>
</tr>
<tr>
<td style="text-align: left;">Shortfall $\times$ precision</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.185</td>
<td style="text-align: center;">0.174</td>
<td style="text-align: center;">0.062</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.058)</td>
<td style="text-align: center;">(0.058)</td>
<td style="text-align: center;">(0.014)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.001]</td>
<td style="text-align: center;">[0.003]</td>
<td style="text-align: center;">[0.001]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Just-below adherence (z)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.217</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.074)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.003]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Data richness (z)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.223</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.071)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.002]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Shortfall $\times$ adherence</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.003</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.053)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.962]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Shortfall $\times$ richness</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.029</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.072)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">$[$p-value$]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[0.689]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Product + chain FE</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">Yes</td>
<td style="text-align: center;">No</td>
<td style="text-align: center;">Yes</td>
</tr>
<tr>
<td style="text-align: left;">$N$</td>
<td style="text-align: center;">537</td>
<td style="text-align: center;">516</td>
<td style="text-align: center;">516</td>
<td style="text-align: center;">516</td>
<td style="text-align: center;">516</td>
<td style="text-align: center;">283</td>
<td style="text-align: center;">283</td>
</tr>
</tbody>
</table>

</div>

## I  Recovery ordering across products <span id="app:ordering" data-label="app:ordering"></span>

This appendix reports the evidence behind the ordering result in Section 3.5: which products re-establish .90 first, and whether that order matches what a model-based firm would do.

The recovery has a systematic product-level order. Products that relied most heavily on just-below pricing before the reform recover faster and more fully: across products, the rank correlation between the pre-reform .99-share and the mean first-.90 date after a .00 is $-0.55$ ($p = 0.011$) when every .00-adopter is included, and $-0.80$ ($p < 0.001$) among the subset of product-stores that eventually change to .90. In a suggestive regression of first-.90 timing on standardized product characteristics ($N=21$, adjusted $R^2=0.77$), the .99-share coefficient is $-8.8$ weeks per standard deviation ($p<0.001$), about twice the price coefficient ($-4.8$, $p=0.002$), with pre-reform price-change frequency insignificant ($+0.3$, $p=0.83$).

The ordering an optimizer would follow is not supported, though the test is asking a lot from the data. If firms corrected where the mistake was costliest, products for which .00 is dominated over the widest range (the lowest threshold $\theta_0$) should recover first. However, the rank correlation between the recovery order and $\theta_0$ is $+0.19$ ($p = 0.40$) when $\theta_0$ is computed at a common elasticity in the ICC data, and $-0.08$ ($p = 0.77$) from each product’s *estimated* demand elasticity in the scanner data. With 21 products (15 in the scanner data) these correlations are imprecise, so the sharper statement is that .99-reliance dominates the threshold ordering, not that the latter is rejected.[^41] The immediate-adoption version of the test points the same way: the product-level share of at-risk product-stores whose *first* post-reform ending was .00 is unrelated to $\theta_0$ (rank correlations $+0.01$, $p = 0.96$, ICC; $-0.17$, $p = 0.55$, scanner data at product elasticities) but falls with pre-reform .99-reliance ($-0.53$, $p = 0.043$) echoing the propensity result of Section 3.4.

## J  Demand stability — additional tests <span id="app:stability" data-label="app:stability"></span>

### J.1  Period-interacted gap under the ending-IV specification

Splitting the post-reform period into 2014H1, 2014H2, and 2015 and re-estimating gap-by-period under the endings-IV specification gives $+0.207$ (SE $0.057$, $p < 0.001$) in 2014H1, $+0.181$ ($0.060$, $p = 0.003$) in 2014H2, and $+0.034$ ($0.117$, $p = 0.77$) in 2015. Pairwise, the 2014H1 and 2014H2 gaps do not differ ($+0.026$, $p = 0.74$), and the noisy 2015 gap differs significantly from neither ($p = 0.29$ vs. 2014H2; $p = 0.19$ vs. 2014H1). The 2015 cell is imprecise because, by then, few product-stores still use .00, and those that remain are a selected set (see Appendix J.3).

### J.2  Elasticity stability: a structural-break test

The demand *elasticity* is likewise stable around the reform. On the cleaned StoreNext panel ($N = 217{,}879$), I estimate $\log Q$ on the ending dummies and $\log P$ interacted with four periods (2013, 2014H1, 2014H2, 2015), with product-store and month-of-year$\times$product fixed effects, instrumenting $\log P$ with the period-interacted leave-out chain average price and clustering by store. The period elasticities are $-1.99$ (SE $0.04$), $-1.98$ ($0.04$), $-1.99$ ($0.04$), and $-2.00$ ($0.04$); the OLS variants are $-1.85$ to $-1.88$. Because the period estimates are extremely precise and highly correlated, a joint Wald test rejects exact equality ($\chi^2(3) = 37.0$, $p < 0.001$), with pairwise differences of $0.00$–$0.02$. The rejection has no economic content: the largest difference is about 1% of the elasticity’s level, and no calculation in the paper (the $\theta_0$ thresholds, the implied $\hat\theta$, or the forgone-profit series) changes when the elasticity moves from $-1.98$ to $-2.00$.

### J.3  2013-trained out-of-sample residual test<span id="app:oos" data-label="app:oos"></span>

A different way to ask the demand-stability question is to train a demand model on 2013 and project it forward. I randomly split 2013 into 80% training (55,296 observations) and 20% held out. The training fit is $\log Q \sim \log p + \text{sale flag} + \text{month-of-year} + \text{Jewish-holiday flags} \mid \text{product} \times \text{store}$, with no price-ending terms; the sale flag marks weeks priced at least 3% below the neighboring weeks on both sides. I then compute residuals—actual minus predicted log quantity—on the 2013 hold-out (13,823 observations) and on all of 2014–15 (151,194 observations). Because the model already conditions on price, sales, seasonality, and product-store identity, the residuals are compared as simple means by price-ending class, with no further controls, clustering by store.

Figure A-10 plots monthly mean residuals, split by ending class in panel (a) and pooled in panel (b). The pooled series shows that the model projects forward well: hold-out months average $0.00$, and the 2014–15 months drift to $-0.05$ by 2015. The by-ending series shows the transition. In 2013, prices ending in .00–.09 are relatively rare (11% of observations), so the class mean is imprecise; demand at .00 was largely unknown, in the data and to the firms. In the first half of 2014 the .00–.09 mean drops to $0.13$ log points below prediction, and it is estimated precisely, exactly because of the mass transition to .00: for many product-stores the move was a bad idea (quantities came in below what their own 2013 history predicted), and the firms had not yet realized it. Relative to the .90–.99 class, the residual gap is $+0.02$ (SE $0.02$) on the hold-out, $+0.13$ ($0.02$) in 2014H1, $-0.06$ ($0.02$) in 2014H2, and $-0.08$ ($0.02$) in 2015. As the correction proceeds, the product-stores still at .00 become an increasingly selected set: the surviving .00s are the ones that were not underperforming. The standard errors widen again, and the later class means measure survivorship rather than the penalty.

Two notes on inference and robustness. Standard errors cluster by store and treat the residuals as data. A store-block bootstrap of the full pipeline—redrawing stores with replacement, re-splitting 2013, retraining, and recomputing the class means, 200 replications—gives standard deviations of $0.023$ for the hold-out gap and $0.021$ for the 2014H1 gap, against analytic standard errors of $0.021$ and $0.020$: the training-stage estimation error adds little, about 10% and 6% to the two standard errors. (The product-store fixed-effect noise is within store, so the clustering absorbs it; the delta-method contribution of the trained slope coefficients is $0.002$–$0.005$.) Across replications the hold-out gap averages $+0.008$, close to the $+0.02$ point estimate; the 2014H1 bootstrap interval is $[+0.09, +0.17]$. The gap is also not an artifact of price dynamics: replacing the sale flag with same-price spell-length bins ($1$, $2$, $3$, $4+$ weeks) interacted with the direction of the spell’s price relative to the previous spell gives a 2014H1 gap of $+0.10$ (SE $0.02$) with a hold-out benchmark of $-0.01$ (on the unfiltered panel, which the one-week bins require). The analogous substitution in an endings-IV specification on the cleaned sample, putting direction-by-length spell types in place of the spell-length-decile and sale-flag fixed effects, raises the gap from $+0.06$ (SE $0.02$) to $+0.09$ (SE $0.02$). This specification is not column 7 of Table 1, whose gap is larger.

<figure id="fig:oos-residuals" data-latex-placement="H">
<figure id="fig:oos-byending">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/41h_oos_residuals_by_ending.png" alt="Figure A-10a: By price-ending class" />
<figcaption aria-hidden="true">Figure A-10a: By price-ending class<span id="fig:oos-byending" data-label="fig:oos-byending"></span></figcaption>
</figure>
<figure id="fig:oos-pooled">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/41h_oos_avg_residual.png" alt="Figure A-10b: All endings pooled" />
<figcaption aria-hidden="true">Figure A-10b: All endings pooled<span id="fig:oos-pooled" data-label="fig:oos-pooled"></span></figcaption>
</figure>
<figcaption>Figure A-10: 2013-trained out-of-sample monthly residuals<span id="fig:oos-residuals" data-label="fig:oos-residuals"></span></figcaption>
</figure>

## K  Heterogeneity in $\theta$ <span id="app:theta-het" data-label="app:theta-het"></span>

One concern is whether the left-digit-bias estimate masks heterogeneity in $\theta$ across products and price levels. Three analyses address this.

### K.1  Cross-product heterogeneity

Running the demand specification separately on each of the 14 (of 17) StoreNext products with sufficient sample size gives gaps ranging from $-0.12$ to $+0.25$, with 10 of the 14 estimates not statistically different from zero individually at the 5% level. Seventeen products is too few for reliable per-product estimation; the pooled estimate is the right summary.

### K.2  Variation with price level

Splitting product-stores into tertiles by within-product price level and re-estimating the demand specification with tertile-interacted ending dummies, the gap is $+0.054$ in the low tertile, $+0.041$ in the middle, and $-0.017$ in the high tertile. Pairwise tests: low vs. mid $p = 0.71$; mid vs. high $p = 0.046$; low vs. high $p = 0.07$. The high tertile gap is significantly lower than the middle, opposite to the prediction that left-digit bias is stronger at higher price levels.

### K.3  Strulov-Shlain (2023)-style binned residuals

A different visualization: residualize $\log Q$ against a flexible price function + week-of-year + product$\times$store + window fixed effects on a joint sample of 2013-pre-October and 2014-pre-October, then plot mean residuals by 10-cent bin within each window. The .0X bin moves from a slightly positive residual in 2013-pre-October ($+0.013$) to a strongly negative residual in 2014-pre-October ($-0.097$); the .9X bin moves from essentially zero ($-0.001$) to negative ($-0.046$); the .5X bin moves from $-0.007$ to $-0.017$. These are the only three bins whose residual falls; the other seven all rise, by $0.01$ to $0.09$ (Figure A-11). The dimes whose composition flipped between the two windows (.0X, .9X, .5X) are the ones that show the post-reform demand discontinuity, which is what the model predicts.

<figure id="fig:ss23-binned" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/07_theta_ss23_binned_residuals.png" alt="Figure A-11: Strulov-Shlain (2023)-style binned residuals, 2013 pre-Oct vs 2014 pre-Oct" />
<figcaption aria-hidden="true">Figure A-11: Strulov-Shlain (2023)-style binned residuals, 2013 pre-Oct vs 2014 pre-Oct<span id="fig:ss23-binned" data-label="fig:ss23-binned"></span></figcaption>
</figure>

## L  Alternative explanations of the .00 mass: details <span id="app:alternatives" data-label="app:alternatives"></span>

Table A4 compares the candidate explanations of the transition to .00. It sat at the head of Section 4 in the submitted version and is reproduced here in full, with a verbal summary retained in the main text.

<div id="tab:model-summary">

| Explanation | What it would predict | What the data show | Where |
|:---|:---|:---|:---|
| Full-information optimization | No .00 endings at any point; an immediate switch to .90 | 20% of prices ended in .00 at the onset | §3 |
| Stable but wrong parameter beliefs (bias underestimated) | One stable parameter belief fits pricing before and after the reform; still no .00 if it rationalizes decades of .99-use | Within the specified demand class, perceived $\hat\theta = 0.01$–$0.02$ lies inside the no-.00 region; one stable parameter does not produce both the .90 bunching and the .00 mass | §4.2 |
| Structured optimization under parameter uncertainty | Avoid .00 from the start within the specified demand class; tend to correct in order of forgone profit; a shared-parameter update carries across related products | The .00 mass at the onset; recovery order follows pre-reform .99-reliance more closely than $\theta_0$; the order products adopted .00 is unrelated to the order they left it ($\rho = 0.07$) | §4.1 |
| Non-monotonic demand with ending-specific intercepts | .00 can be subjectively optimal if it has a favorable intercept; updating each ending only after it is tried can generate product-by-product reversion | Can rationalize the path, but only by leaving the ranking of endings essentially unrestricted; with action-specific values learned from own outcomes, the model makes few predictions about untried choices and is behaviorally close to model-free learning | §4.2 |
| Chain-wide belief heterogeneity | A chain-wide propensity organizes which products move to .00 | Additive chain identity explains about a tenth of the predictable variation, although chains implement product-specific choices consistently across stores | §3.3 |
| Deliberate experimentation | A designed assignment; relatively quick use of in-house information; repeated testing | A back-and-forth that ends at .00 is rare (30 of 2,223 product-stores); competing chains often move the same products to .00; months to act on comparisons available within weeks; little repeated testing | §4.3 |
| Wholesale-cost shift | The .00 mass mirrors the cost distribution | No .00 under the simulated cost levels and grains; the mass unwinds without an observed corresponding cost change | App. L |
| Manufacturer-dictated endings | .00 imposed from upstream, and unlikely to unwind product by product on its own | The sampled products have no observed vertical price restrictions; the .00 mass unwinds within a year | App. L |
| Consumer placation / price image / reputation concerns | Consumers favor .00; adoption spans a chain’s assortment | .00 is associated with substantially lower demand under the ending IVs; adoption has little chain-wide structure and is abandoned product by product | App. L |
| Confusion about competitors, not demand | Corrections move with rivals’ endings | Recovery is predicted by each product-store’s demand shortfall and the product’s prior .99-reliance | App. L |
| Decision or attention costs | Adjustment costs are important; choices may cluster at the relevant decision node; a potentially wide good-enough band | Repricing was common; no chain-wide or store-wide node concentrates the initial .00 choices; reversion is predicted by shortfalls | §4.4 |
| Random implementation errors | Approximately symmetric, stationary, scattered errors | A one-sided 20% mass at the reform, a largely one-way flow back to .90, and a correction predicted by demand feedback | App. L |
| *Rules of thumb audited against accessible benchmarks* | An idiosyncratic onset; a correction at a rate predicted by what each firm can detect; local learning; stopping once good enough | Fits the combined patterns without assigning unrestricted latent values to each untried ending | §4.1 |

Table A4: Alternative explanations of the transition to .00, and how each fits the evidence

</div>

Deliberate experimentation: the full inventory.

Section 4.3 summarizes four features of the data that are hard to reconcile with a centrally designed experiment. First, the assignment does not look designed: there is limited movement from .90 to .00 overall, and a back-and-forth that ends at .00 is rare (30 of 2,223 product-stores). Second, the assignment has little additive chain structure yet is correlated across chains: product identity carries the bulk of the explained variance in which product-stores moved to .00, so competing chains moved to .00 for the same products. Independent experimenters choosing their own test sets would not necessarily pick the same products. Third, information revealed in one product-store did not translate quickly throughout the chain. The cross-store contrast needed to evaluate the .00 shortfall existed within weeks of the reform (the variation the shortfall measure of Section 3.5 uses), yet chain-wide reversion took months and tracked the precision of the firm’s own benchmark. The spillover decomposition shows switches clustering in same-week batches within a store, though not covering all of a store’s switches, with no detectable gradual diffusion across a chain’s stores (Appendix G). Fourth, repeated exploration rarely ended at .00 (30 of 2,223 product-stores): once .90 cleared the benchmark, firms did not continue to test alternatives. A belief shock at headquarters would instead organize exploration at the chain level.

Structured versus unstructured learning.

A classic bandit treats arms as independent: what a firm learns about .00 tells it nothing about .90 until .90 is tried. That is the absence of a model generalizing across actions, and it is the opposite of a demand model, which links all endings, so a firm holding one would not try a dominated .00 in the first place. The operations-research literature on pricing while learning makes the same point: a model-based learner experiments only among candidate optima, and its worst case is converging to an *uninformative* price, never a *dominated* one <span class="citation" cites="HarrisonKeskinZeevi2012">(<a href="#ref-HarrisonKeskinZeevi2012" role="doc-biblioref">Harrison et al. 2012</a>)</span>. A Bayesian bandit or Thompson sampling, which samples an arm in proportion to the posterior probability that it is best <span class="citation" cites="RussoVanRoy2014">(<a href="#ref-RussoVanRoy2014" role="doc-biblioref">Russo and Van Roy 2014</a>)</span>, moves mass onto .00 only if firms are genuinely unsure of its value. Whether information about one action updates the value of others is what separates structured from unstructured learning <span class="citation" cites="SchulzFranklinGershman2020">(<a href="#ref-SchulzFranklinGershman2020" role="doc-biblioref">Schulz et al. 2020</a>)</span>, and even the mild structure that demand slopes downward lets a tried price inform untried ones <span class="citation" cites="MisraSchwartzAbernethy2019">(<a href="#ref-MisraSchwartzAbernethy2019" role="doc-biblioref">Misra et al. 2019</a>)</span>.

Decision costs: the organizational evidence.

The initial .00 choices do not cluster in a single organizational node (Section 3.4), which makes a single chain-wide or store-wide attention bottleneck harder to sustain while leaving product-specific evaluation costs available. Attention was also necessarily devoted to the transition, since firms had to change almost all prices, and a firm not attending to differences between products could have priced everything at .90, which is a cheap rule. Chains shifted away from .00 at particular moments (Figure A-3), and that discreteness is hard to reconcile with menu costs or other adjustment frictions, which would smooth the decline. Choosing .00 also cost more downstream: that path incurred a second round of price adjustment plus a demand penalty on affected products, about 6% in the preferred specification (Table 1).[^42]

The rest of this appendix gives the evidence behind the rows of Table A4 that Section 4 eliminates without discussion.

Wholesale-cost shift.

One possibility is that the reform indirectly shifted wholesale costs (or rounded wholesale prices to dimes), so that the .00 mass reflects the cost distribution rather than a heuristic mistake. Within the maintained demand model, .00 remains dominated across the cost distributions examined. I simulate $N = 1{,}000$ cost draws from the baseline Weibull(4, 6) distribution per cell and compute the optimal post-reform price under the pre-reform perceived bias $\hat\theta \approx 0.02$ and baseline logit demand, varying both the cost level and grain. Across all sixteen cells, no optimal price ends in .00 and the .90 share is in $[50.3\%, 53.0\%]$, with no monotone dependence on cost level or grain (Figure A-12). Thus the simulated cost shifts do not reproduce the observed 20% .00 mass.

<figure id="fig:wholesale" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/10_wholesale_cost_robustness.png" alt="Figure A-12: Optimal-price ending shares as a function of wholesale-cost level and grain" />
<figcaption aria-hidden="true">Figure A-12: Optimal-price ending shares as a function of wholesale-cost level and grain<span id="fig:wholesale" data-label="fig:wholesale"></span></figcaption>
</figure>

Manufacturer-dictated endings.

A second possibility is that manufacturers dictated .00 endings through vertical pricing agreements. Three facts rule this out. The products in the sample are not subject to vertical price restrictions.[^43] Prices and price endings vary from period to period, even across stores of the same chain (Figure A-8). And a manufacturer-imposed .00 ending would not unwind on its own, whereas the .00 mass is undone within a year, driven by retailers.

Consumer placation and price image.

A third possibility is that firms chose .00 endings to soothe consumers during a confusing policy change. The demand estimates say the opposite: under the strongest IV specifications $\alpha^{00}$ is $-0.1$ to $-0.13$, so consumers respond to .00 far more negatively than to .90, and a firm choosing .00 imposed a real demand penalty on itself rather than soothing anyone. Placation would predict the reverse: firms moving toward the endings consumers prefer.[^44] A portfolio version—chains adopting round prices across products to signal simplicity or transparency—fails on the same evidence, plus one more piece. A price-image strategy is a chain-level portfolio choice, so it would cluster .00 adoptions by chain across each chain’s assortment, whereas the transitions to .00 are organized between products, with endings varying product by product within the same store (Section 3.4). An image worth a demand penalty of about 6% per flagged product would also not be abandoned product by product, at a rate predicted by each product’s own shortfall, while the consumer-protection context was unchanged. Further, if firms were steering by press risk, the coverage told them to avoid round-ups: the December 2013 article presents 5.99 becoming 6.00 as an example of firms using the reform to raise prices (footnote 13). A fifth of prices moved to .00 anyway.

Confusion about competitors, not demand.

A fourth possibility is strategic: firms chose .00 anticipating that competitors would too, then unwound when they did not. Three facts push against it. Chains moved similarly to one another early on, with only modest between-chain heterogeneity in the .00 spike and in the speed of recovery (Figure A-3). The rate of each product’s recovery is predicted *within* its chain by that product’s own pre-reform heuristic strength and its own realized demand shortfall (Section 3.5), not by rivals’ endings; a strategic unwinding would instead have each product’s correction co-move with competitors’ moves. And the environment was otherwise stable (no entry, no exit, unchanged assortments), so the natural reading is confusion about own demand rather than about strategic interaction.

Random implementation errors.

A fifth possibility is mechanical: firms optimize but implement prices with occasional error, as a trembling hand. A simple symmetric, stationary error process fits the observed pattern poorly: the data show a 20% mass concentrated on one ending at the reform, a largely one-way flow from .00 back to .90, and a correction predicted by demand feedback and prior .99-adherence. A fixed-size tremble on the coarser post-reform grid would also tend to raise post-reform forgone profits, whereas the calibrated series ends below its pre-reform level. More structured or state-dependent error processes are possible, but require additional assumptions to match these asymmetries.

## M  Chain heterogeneity and a volatility-learning robustness check <span id="app:volatility" data-label="app:volatility"></span>

### M.1  Chain heterogeneity in convergence speed <span id="app:chain-het" data-label="app:chain-het"></span>

Across the seven chains that converge and have at least three stores, regressing weeks-to-convergence on chain characteristics gives the following. Alone, $\log(n_{\text{stores chain}})$ has coefficient $+21.8$ (SE 5.3, exact $p = 0.009$; restricted wild-bootstrap $p = 0.008$). In the combined model with positioning and $\log$(average price), the coefficient is $+21.5$ (SE 4.7, $p = 0.019$ at three residual degrees of freedom; wild-bootstrap $p = 0.077$); the discount-vs-premium positioning dummy is not significant ($p = 0.36$), nor is $\log$(average price) ($p = 0.88$). The pattern is suggestive: bigger chains take longer to converge. With seven chains, this should be read as suggestive rather than as a sharp identifying test.

<figure id="fig:spatial" data-latex-placement="H">
<figure id="fig:spatial-all">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/Spatial_Post_5k.png" alt="Figure A-13a: Shares of 00 and 90 for stores above and below median of spatial competition" />
<figcaption aria-hidden="true">Figure A-13a: Shares of 00 and 90 for stores above and below median of spatial competition<span id="fig:spatial-all" data-label="fig:spatial-all"></span></figcaption>
</figure>
<figure id="fig:spatial-sd">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/Spatial_Post_5k_Shufersal.png" alt="Figure A-13b: Shares of 00 and 90 for “Shufersal Deal” stores above and below median of spatial competition" />
<figcaption aria-hidden="true">Figure A-13b: Shares of 00 and 90 for “Shufersal Deal” stores above and below median of spatial competition<span id="fig:spatial-sd" data-label="fig:spatial-sd"></span></figcaption>
</figure>
<figcaption>Figure A-13: Spatial competition and shares of price ending<span id="fig:spatial" data-label="fig:spatial"></span></figcaption>
</figure>

### M.2  Pre-reform price-change frequency and learning speed

At the ICC *product* level, pre-reform price-change frequency correlates with faster convergence: for each product I compute the pre-reform price-change frequency (share of biweek-pairs with a price change) and the post-reform time-to-50%-.90-share, giving a Spearman correlation of $\rho = -0.57$ ($N = 39$ product-level observations). This product-level pattern does *not*, however, survive at the product-store level under the congruent first-.90 outcome used in Section 3.5: measuring each product-store’s recovery by its own first-.90 date rather than by a 39-product censored “weeks-to-50%-.90” aggregate, the relationship is null, and the multivariate recovery-order regression in Section 3.5 assigns pre-reform change frequency no role ($+0.3$ weeks per standard deviation, $p = 0.83$). I therefore do not treat volatility-driven learning speed as an established finding; the robust product-level predictor of recovery order is pre-reform .99-adherence.

## N  June-2013 ksi spike diagnostic and smoothing variants <span id="app:ksi-spike" data-label="app:ksi-spike"></span>

### N.1  The June-2013 ksi spike is a model-flexibility artifact

The monthly supply-side parameter series (the median across the 16 first-stage specifications) shows a ksi spike from $\sim$0 in April 2013 to $\sim$0.173 in June 2013, while the aggregate price-ending shares are stable over the same period. The MSM input is dime-binned; at the dime level, June 2013 has a 3–4 percentage-point shift from the .9X dime to the .0X and .5X dimes, which the MSM absorbs as a ksi spike even though the cent-level structure is unchanged. A stripped-down rule-of-thumb model fit to (a) April 2013 actual, (b) April + 3pp synthetic shift to .00, (c) June 2013 actual gives ksi $\in \{0.002, 0.092, 0.134\}$, against $0.173$ in the full first stage for June. The stripped-down model therefore reproduces roughly three-quarters of the spike. The synthetic 3-point shift alone reproduces about half. I read the spike as largely a model-flexibility artifact rather than a signal about firm rounding behavior.

### N.2  Robustness across the $(\theta, \varepsilon)$ grid <span id="app:robustness-grid" data-label="app:robustness-grid"></span>

Figure A-14 shows the forgone-profit time series across a 3$\times$4 grid of $(\theta, \varepsilon)$ values, under the regime-constrained benchmark (headline metric) and the always-cents-unconstrained benchmark. The elasticity rows are calibrated so the simulated *mean* elasticity across the cost draws equals $-1.5$, $-2.0$, $-2.5$, and $-4.0$; the whole grid uses the same unweighted aggregation, so the $(\theta = 0.22, \varepsilon = -2.0)$ constrained cell reproduces Figure 5 exactly. Under the constrained benchmark the post-reform decline below the pre-reform level occurs in every cell. Under the unconstrained benchmark the series ends 2014 within about 5% of its pre-reform level in six cells and 7% to 30% above it in the other six; the largest gap is at $(\theta = 0.11, \varepsilon = -4.0)$.

<figure id="fig:robustness-grid" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/robustness_grid_paths_3x3.png" alt="Figure A-14: Forgone profits across the \((\theta, \varepsilon)\) grid, constrained and unconstrained benchmarks" />
<figcaption>Figure A-14: Forgone profits across the $(\theta, \varepsilon)$ grid, constrained and unconstrained benchmarks<span id="fig:robustness-grid" data-label="fig:robustness-grid"></span></figcaption>
</figure>

### N.3  Whittaker smoother on the (xi, ksi, d) MSM time series

A post-hoc first-difference-penalized smoother (Whittaker, $\lambda = 5$) on the monthly median MSM parameter series absorbs roughly 75% of the June-minus-April 2013 ksi spike ($+0.173 \to +0.043$) under a uniform penalty, and a comparable share under a looser-post-2013-11 penalty. The smoothed parameter series, when fed back through the counterfactual pipeline, produces a forgone-profit time series with essentially the same pre- and post-reform pattern as the raw-median input. The constrained vs. unconstrained benchmark comparison (Figure A-15a, at $\varepsilon = -2.0$ calibration, shown alongside Figure A-15b) places the cost of the dime-precision constraint alone at about $0.25$ percentage points throughout the post-reform period.

<figure id="fig:smoothing-pair" data-latex-placement="H">
<figure id="fig:cft-unconstrained">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/cft_ruleofthumb_with_unconstrained.png" alt="Figure A-15a: Constrained vs. unconstrained forgone profits" />
<figcaption>Figure A-15a: Constrained vs. unconstrained forgone profits<span id="fig:cft-unconstrained" data-label="fig:cft-unconstrained"></span></figcaption>
</figure>
<figure id="fig:msm-smoother">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/12_msm_smoother.png" alt="Figure A-15b: Raw vs Whittaker-smoothed MSM parameter series" />
<figcaption aria-hidden="true">Figure A-15b: Raw vs Whittaker-smoothed MSM parameter series<span id="fig:msm-smoother" data-label="fig:msm-smoother"></span></figcaption>
</figure>
<figcaption>Figure A-15: Counterfactual smoothing variants<span id="fig:smoothing-pair" data-label="fig:smoothing-pair"></span></figcaption>
</figure>

<figure id="fig:cft-smoothed" data-latex-placement="H">
<img src="https://shavner.github.io/papers/learning-limitations-heuristic-pricing/img/cft_ruleofthumb_smoothed_overlay.png" alt="Figure A-16: Counterfactual forgone profits with smoothed MSM parameters" />
<figcaption aria-hidden="true">Figure A-16: Counterfactual forgone profits with smoothed MSM parameters<span id="fig:cft-smoothed" data-label="fig:cft-smoothed"></span></figcaption>
</figure>

## O  Cleaning sensitivity <span id="app:cleaning" data-label="app:cleaning"></span>

Re-running the chain-interacted Hausman IV specification at five cleaning thresholds gives larger gaps under the two stricter rules than under the two looser ones, with the default in between.

<div id="tab:cleaning-sensitivity">

| Cleaning rule | 90-vs-00 gap (SE) | $[$p-value$]$ | $N$ | share kept |
|:---|:--:|:--:|:--:|:--:|
| Strict (spell $\geq$ 4 weeks) | $+5.6\%$ (4.6) | \[0.223\] | 106k | 27% |
| Strict (admissible-price only) | $+6.1\%$ (2.1) | \[0.004\] | 124k | 32% |
| **Default (spell $>$ 2 or admissible)** | $\mathbf{+3.3\%}$ **(1.8)** | **\[0.064\]** | **177k** | **45%** |
| Loose (spell $\geq$ 2 or admissible) | $+3.1\%$ (1.4) | \[0.025\] | 213k | 54% |
| Loosest (no filter) | $+0.5\%$ (1.1) | \[0.632\] | 380k | 97% |

Table A5: Cleaning sensitivity: gap by cleaning threshold

</div>

The default cleaning rule sits between the stricter and the looser rules. The smaller gaps as short-spell and ambiguous-price observations are admitted are consistent with attenuation, although sample composition also changes and the strictest-rule estimate is too imprecise to rank against its neighbor. I therefore use the default estimate as a cautious estimate rather than treating the sensitivity exercise as proof of the direction of bias.

## P  Forgone Profits Computation<span id="sec:forgone-profits-appendix" data-label="sec:forgone-profits-appendix"></span>

This appendix provides details on the computation of forgone profits reported in Section 3.

### P.1  Demand Model

I model demand using a two-product logit with left-digit bias. Consumer $j$ chooses product $i \in \{1, 2, \text{outside}\}$ to maximize: 

$$
\begin{equation}
u_{ij} = \delta_i - \alpha \hat{p}_i + \varepsilon_{ij}
\end{equation}
$$

 where $\delta_i$ is the product intercept, $\alpha > 0$ is price sensitivity, $\hat{p}_i = (1-\theta)p_i + \theta(\lfloor p_i \rfloor + \Delta)$ is the perceived price incorporating left-digit bias, and $\varepsilon_{ij}$ is Type-I extreme value. The outside option has $\delta_0 = 0$ and $p_0 = 0$.

Market shares follow the standard logit form: 

$$
\begin{equation}
s_i(p_1, p_2; \theta) = \frac{\exp(\delta_i - \alpha \hat{p}_i)}{1 + \exp(\delta_1 - \alpha \hat{p}_1) + \exp(\delta_2 - \alpha \hat{p}_2)}
\end{equation}
$$



I use logit rather than constant-elasticity (log-log) demand because it produces more conservative estimates of forgone profits. Under log-log demand, losses from suboptimal pricing are larger; qualitative patterns are similar.

### P.2  Calibration

Parameters are calibrated as follows:

- **Product intercepts**: $\delta_1 = 1$, $\delta_2 = 0.5$. These are normalized; the key is that products differ in baseline appeal.

- **Price sensitivity**: $\alpha = 0.18$, set so the simulated *mean* own-price elasticity across the cost draws—the average of $-\alpha\,p\,(1-s)$—equals the estimated $-2.0$. Forgone profit is then averaged unweighted across the draws. (An earlier version reported a weighted average with an $(\varepsilon+2)^{-2}$ kernel; because that kernel is near-singular at $-2.0$ it made the reported level depend on a thin subset of draws, so the current calibration instead centers the draw distribution itself at $-2.0$ and averages plainly. At $\alpha = 0.18$ the mean, median, and kernel-weighted forgone-profit series coincide.) The period-interacted IV estimates in Appendix J put the elasticity at $-1.99$; the robustness grid in Appendix N.2 spans $-1.5$ to $-4$.

- **Left-digit bias**: $\theta = 0.22$, equal to the value implied by the preferred demand specification, inside the demand-side range of $0.08$–$0.38$ estimated in Section 3, and similar to estimates from the US market <span class="citation" cites="shlain2019ldb">(<a href="#ref-shlain2019ldb" role="doc-biblioref">Strulov-Shlain 2023</a>)</span>; the robustness grid in Appendix N.2 also covers $0.11$ and $0.36$.

- **Focal ending**: $\Delta = 0$.

- **Cost distribution**: Costs are drawn from a Weibull distribution with shape parameter $k = 4$ and scale parameter $\lambda = 6$. This distribution is chosen so that the resulting price distribution (under optimal pricing) roughly matches the observed price range and distribution shape.

### P.3  Simulation Procedure

Cost draws.

I draw 1,000 costs from the Weibull distribution and round them to cents; these are the costs of product 1. Product-2 costs are a random 100 of the same draws. Crossing the two gives about 44,000 distinct (cost$_1$, cost$_2$) pairs, and the simulation evaluates a random 500 of them.

Optimal pricing.

For each cost pair, I solve for the prices $(p^*_1, p^*_2)$ that maximize total profits given both prices: 

$$
\begin{equation}
(p^*_1, p^*_2) = \arg\max_{p_i,p_j} \; s_i(p_i, p_{j}; \theta) \cdot (p_i - c_i) + s_j(p_i, p_{j}; \theta) \cdot (p_j - c_j)
\end{equation}
$$



The solution is computed twice for each cost pair:

1.  **Pre-reform**: prices can be set to the cent (e.g., 2.99, 3.00, 3.01, ...)

2.  **Post-reform**: prices restricted to dimes (e.g., 2.90, 3.00, 3.10, ...)

Profits under optimal pricing.

For each cost draw $i$: 

$$
\begin{equation}
\Pi^*_i = s_1(p^*_1, p^*_2; \theta) \cdot (p^*_1 - c_{1i}) + s_2(p^*_1, p^*_2; \theta) \cdot (p^*_2 - c_{2i})
\end{equation}
$$



### P.4  Rule-of-Thumb Heuristic

The descriptive model of actual pricing is a “rule-of-thumb” heuristic with three parameters estimated each month: $\omega_t = (\omega^{99/90}_t, \omega^{00}_t, r_t)$.

Step 1: Naive price.

Given cost $c$ and price elasticity $\varepsilon$ (computed from the logit model at average prices), compute the naive optimal price ignoring left-digit bias: 

$$
\begin{equation}
p^{\text{naive}} = \frac{c \cdot \varepsilon}{1 + \varepsilon}
\end{equation}
$$

 This is Lerner’s rule for a firm facing constant-elasticity demand.

Step 2: Rounding decision.

Let $p^{\text{round}} = \text{round} (p^{\text{naive}})$ be the nearest integer to the naive price (higher or lower). If $|p^{\text{naive}} - p^{\text{round}}| \leq r_t$ (the naive price is “close” to a round number):

- With probability $\omega^{99/90}_t$: set price to $p^{\text{round}} - 0.01$ (pre-reform) or $p^{\text{round}} - 0.10$ (post-reform)

- With probability $\omega^{00}_t$: set price to $p^{\text{round}}$

- With probability $1 - \omega^{99/90}_t - \omega^{00}_t$: keep $p^{\text{naive}}$

If the naive price is not close to a round number, keep $p^{\text{naive}}$.

Estimating $\omega_t$.

For each month $t$, I estimate $(\omega^{99/90}_t, \omega^{00}_t, r_t)$ by matching the model-implied price distribution to the observed distribution. The procedure is:

1.  Take the empirical shares of .99/.90s and .00s in month $t$

2.  For candidate parameter values, simulate the heuristic pricing for each cost draw

3.  Compute the implied shares of each price ending

4.  Choose parameters to minimize the distance between implied and empirical shares

This procedure assumes the cost distribution is stable over time (estimated once from pre-reform data using the method in Appendix Q) while the heuristic parameters $\omega_t$ vary month-by-month.

### P.5  Computing Forgone Profits

For each month $t$ and cost draw $i$:

1.  Compute optimal prices $(p^*_{1i}, p^*_{2i})$ and optimal profit $\Pi^*_i$

2.  Apply the heuristic with estimated $\hat{\omega}_t$ to get rule-of-thumb prices $(p^r_{1i}, p^r_{2i})$

3.  Compute rule-of-thumb profit: $\Pi^r_i = s_1(p^r_{1i}, p^r_{2i}; \theta) \cdot (p^r_{1i} - c_{1i}) + s_2(\cdot) \cdot (p^r_{2i} - c_{2i})$

Forgone profits in month $t$ are the unweighted mean, across the cost draws, of the per-draw profit shortfall: 

$$
\begin{equation}
\text{Forgone}_t = \frac{1}{N}\sum_i \left(1 - \frac{\Pi^r_i}{\Pi^*_i}\right)
\end{equation}
$$



This measures the percentage of potential profits lost due to heuristic (rather than optimal) pricing. The own-price coefficient $\alpha$ is set (Appendix P, Calibration) so that the mean own-price elasticity across the draws equals the estimated $-2.0$; at that calibration the unweighted mean above coincides with its median and with an elasticity-weighted mean, so the reported level does not depend on the aggregation choice.

## Q  Perceived Left-Digit Bias Estimation<span id="sec:Perceived-left-digit-bias" data-label="sec:Perceived-left-digit-bias"></span>

This appendix provides a detailed description of the Method of Simulated Moments (MSM) procedure used to estimate the “perceived” left-digit bias parameter $\theta$ implied by observed pricing behavior. The goal is to find the value of $\theta$ that, if firms were optimizing against left-digit biased demand with that belief, would best rationalize the observed distribution of prices. This procedure follows <span class="citation" cites="shlain2019ldb">Strulov-Shlain (<a href="#ref-shlain2019ldb" role="doc-biblioref">2023</a>)</span>.

### Q.1  Setup and Notation

Model.

Firms face constant-elasticity demand with left-digit bias. The perceived price is: 

$$
\begin{equation}
\hat{p}(p;\theta) = (1-\theta)p + \theta(\lfloor p \rfloor + \Delta)
\end{equation}
$$

 where $p$ is the actual price, $\lfloor p \rfloor$ is the floor (largest integer less than or equal to $p$), $\Delta$ is the focal price ending (set to 0 throughout), and $\theta \in [0,1]$ is the left-digit bias parameter. Demand is $D(p;\theta) = A\hat{p}(p;\theta)^{\epsilon}$ where $\epsilon < -1$ is the price elasticity.

Firm optimization.

A profit-maximizing firm with marginal cost $c$ solves: 

$$
\begin{equation}
\max_p \Pi(p; \theta, c) = D(p;\theta) \cdot (p - c)
\end{equation}
$$



The first-order condition for an interior optimum (away from the discontinuity at round numbers) yields the relationship between optimal price and cost: 

$$
\begin{equation}
\tag{12}
c(p; \theta, \epsilon) = p + \frac{\hat{p}(p;\theta)}{\epsilon(1-\theta)} = p\frac{1+\epsilon}{\epsilon} + \frac{\theta}{1-\theta}\frac{\lfloor p \rfloor + \Delta}{\epsilon}
\end{equation}
$$



This equation maps each non-just-below price $p$ to the unique cost $c$ for which $p$ is optimal (given $\theta$ and $\epsilon$).

Key implication: bunching and missing prices.

Under left-digit bias ($\theta > 0$), firms should bunch at “just-below” prices (e.g., X.99) and avoid prices just above round numbers. The *Next-Lowest Price* $P_q$ is the lowest price above a just-below price $q$ that is optimal for some cost. For any just-below price $q$ (e.g., 2.99), there exists a threshold $P_q > \lfloor q \rfloor + 1$ such that:

- Prices in the interval $(\lfloor q \rfloor + 1, P_q)$ are never optimal for any cost (these are “missing” prices)

- The just-below price $q$ is optimal for costs in some interval $[\underline{c}_q, \bar{c}_q]$

- Prices at or above $P_q$ become optimal for sufficiently high costs

The Next-Lowest Price $P_q$ is found by solving for the price $P > \lfloor q \rfloor + 1$ such that there exists a cost $c$ where the firm is indifferent between $q$ and $P$, and $P$ satisfies the first-order condition at that cost. This is given implicitly by Equation 15.

### Q.2  Data and Moments

Price data.

The estimation uses the empirical distribution of prices from the ICC dataset. Let $\{p_1, p_2, \ldots, p_N\}$ denote the observed prices (one observation per product-store-period).

Price grid.

Define a price grid $\mathcal{P} = \{\rho_1,\ldots,\rho_K\}$ covering the relevant range. For example, $\mathcal{P} = \{2.00, 2.10, 2.20, \ldots, 3.90, 4.00\}$ at the dime level.

Empirical moments.

For each price $\rho_k \in \mathcal{P}$, compute the empirical share: 

$$
\begin{equation}
S_k^{\text{data}} = \frac{\sum_i\mathbb{1}\{p_i \in[\rho_k,\rho_{k+1})\}}{N}
\end{equation}
$$



These empirical shares are the moments to be matched.

### Q.3  Estimation Algorithm

The algorithm proceeds in two stages: (1) estimate the shape of the underlying price/cost distribution using prices unaffected by bunching, and (2) use the model to predict price shares as a function of $(\theta, \epsilon)$ and find the parameters that best match the data.

#### Q.3.1  Stage 1: Estimate the Price Distribution Shape

Identify unaffected prices.

Under the model, prices ending in X.99 exhibit excess mass (bunching), and prices just above round numbers (e.g., X.00 to X.28) are missing. Prices in the middle of each dollar range (e.g., X.29 to X.89) should be unaffected by left-digit bias and reflect the underlying cost distribution.

Fit a smooth distribution.

Using only the unaffected prices, fit a parametric distribution to the empirical CDF. I use a logistic polynomial: 

$$
\begin{equation}
\hat{F}_p(p) = \frac{1}{1 + \exp(-(\beta_0 + \beta_1 p + \beta_2 p^2 + \cdots))}
\end{equation}
$$



Specifically:

1.  Select prices in the “unaffected” range: for each dollar interval $[n, n+1)$, use prices from $n.29$ to $n.89$ (or a similar range that excludes bunching at X.99 and missing prices near X.00).

2.  Compute the empirical CDF at these prices.

3.  Regress the logit of the empirical CDF on a polynomial in price: $\text{logit}(\hat{F}_p^{\text{emp}}) = \beta_0 + \beta_1 p + \beta_2 p^2 + \ldots$

4.  Use the fitted coefficients to define $\hat{F}_p(p)$ for all prices in $\mathcal{P}$.

This gives a smooth estimate of what the price distribution *would* look like in the absence of left-digit bias.

#### Q.3.2  Stage 2: Predict Price Shares Given $(\theta, \epsilon)$

For each candidate parameter pair $(\theta, \epsilon)$:

Step 2.1: Identify just-below prices and compute Next-Lowest Prices.

For each just-below price $q$ in the data (e.g., $q \in \{1.99, 2.99, 3.99, \ldots\}$):

1.  Solve for the Next-Lowest Price $P_q$ using the indifference condition. Specifically, find $P_q > \lfloor q \rfloor + 1$ such that: 

$$
\begin{equation}
\tag{15}
    P_q + \frac{\hat{p}(P_q;\theta)}{\epsilon(1-\theta)} = \frac{\hat{p}(P_q;\theta)^{\epsilon} \cdot P_q - \hat{p}(q;\theta)^{\epsilon} \cdot q}{\hat{p}(P_q;\theta)^{\epsilon} - \hat{p}(q;\theta)^{\epsilon}}
\end{equation}
$$

 Solve numerically (e.g., using bisection or Newton’s method).

2.  Record $P_q$. For example, if $\theta = 0.03$ and $\epsilon = -3$, solving for $q = 2.99$ might yield $P_{2.99} = 3.27$.

Step 2.2: Construct the predicted price grid.

The model predicts three types of prices:

1.  **Just-below prices** $\{q_1, q_2, \ldots\}$: these have excess mass due to bunching

2.  **Missing prices**: prices in $(\lfloor q_i \rfloor + 1, P_{q_i})$ for each $q_i$ should have zero mass

3.  **Regular prices**: prices at or above $P_{q_i}$ (up to the next just-below price) follow the smooth distribution

Construct the augmented price grid $\mathcal{P}'$ that includes:

- All just-below prices $\{q_i\}$

- All Next-Lowest Prices $\{P_{q_i}\}$

- All regular prices between $P_{q_i}$ and $q_{i+1}$

Step 2.3: Map prices to costs.

For each price $p \in \mathcal{P}'$, compute the cost $\underline{c}_p$ such that $p$ is the profit-maximizing price: 

$$
\begin{equation}
\underline{c}_p = p\frac{1+\epsilon}{\epsilon} + \frac{\theta}{1-\theta}\frac{\lfloor p \rfloor + \Delta}{\epsilon}
\end{equation}
$$



Step 2.4: Recover the cost distribution.

The cost distribution is derived from the price distribution using the change-of-variables implied by the first-order condition. Since $\hat{F}_p$ gives the CDF of prices (from Stage 1), and the FOC maps prices to costs, we have: 

$$
\begin{equation}
\hat{F}_c(c) = \hat{F}_p\left( p(c) \right)
\end{equation}
$$

 where $p(c)$ inverts the FOC. Substituting: 

$$
\begin{equation}
\hat{F}_c(\underline{c}_p) = \hat{F}_p\left(\underline{c}_p \cdot \frac{\epsilon}{1+\epsilon} - \frac{\theta}{1-\theta}\frac{\lfloor p \rfloor + \Delta}{1+\epsilon}\right)
\end{equation}
$$



Step 2.5: Compute predicted price shares.

For each price $p_i$ in the augmented grid $\mathcal{P}'$: 

$$
\begin{equation}
\hat{S}_{p_i}(\theta, \epsilon) = \hat{F}_c(\underline{c}_{p_{i+1}}) - \hat{F}_c(\underline{c}_{p_i})
\end{equation}
$$



This gives the predicted share of prices at $p_i$: it equals the mass of costs for which $p_i$ is optimal.

For **just-below prices** $q$: the predicted share includes all costs in the bunching region: 

$$
\begin{equation}
\hat{S}_q(\theta, \epsilon) = \hat{F}_c(\underline{c}_{P_q}) - \hat{F}_c(\underline{c}_q)
\end{equation}
$$

 where $\underline{c}_q$ is the lowest cost for which $q$ is optimal, and $\underline{c}_{P_q}$ corresponds to the Next-Lowest Price.

For **missing prices** (between $\lfloor q \rfloor + 1$ and $P_q$): set $\hat{S}_p = 0$.

Step 2.6: Aggregate to the empirical price grid.

The augmented grid $\mathcal{P}'$ may have prices (like $P_q = 3.27$) that don’t correspond to actual price points in the data. Aggregate predicted shares to match the empirical grid $\mathcal{P}$:

- Assign the share at $P_q$ to the nearest price ending in 9 below it. For example, if $P_{2.99} = 3.27$, assign its share to 3.19 (or the next admissible 9-ending price).

- Sum shares for prices that map to the same grid point.

#### Q.3.3  Stage 3: Minimize Distance

Objective function.

Choose $(\theta, \epsilon)$ to minimize the sum of squared differences between predicted and empirical shares: 

$$
\begin{equation}
(\hat{\theta}, \hat{\epsilon}) = \arg\min_{\theta, \epsilon} \sum_{p \in \mathcal{P}^*} \left( \hat{S}_p(\theta, \epsilon) - S_p^{\text{data}} \right)^2
\end{equation}
$$



where $\mathcal{P}^*$ excludes the prices used to fit the distribution in Stage 1 (to avoid using the same data twice).

Optimization.

Use grid search or numerical optimization over $(\theta, \epsilon)$. Typical ranges: $\theta \in [0.001, 0.5]$, $\epsilon \in [-7, -1.5]$.

### Q.4  Implementation Details

Focal ending.

Set $\Delta = 0$ throughout (the focal point is like ignoring the end digits. In practice the perceived parameters are largely insensitive to this choice).

Polynomial degree.

A cubic or quartic polynomial typically suffices for $\hat{F}_p$.

Price range.

Focus on prices in a range where the density is reasonably high (e.g., \$2–\$15 for supermarket products). Exclude outliers.

Pre- vs. post-reform.

For pre-reform estimation, just-below prices end in .99 and missing prices are .00 to approximately .28 (depending on $\theta$). For post-reform, just-below prices end in .90 and missing prices are .00 to approximately .09.

Elasticity.

In some specifications, $\epsilon$ is fixed at an externally estimated value (e.g., from demand estimation) and only $\theta$ is estimated. In others, both are estimated jointly.

### Q.5  Interpretation

The estimated $\hat{\theta}$ represents the level of left-digit bias that *firms behave as if they believe consumers have*. This “perceived” bias can differ from the true bias estimated from demand data:

- If $\hat{\theta} < \theta^{\text{true}}$, firms underestimate left-digit bias and price as if the demand discontinuity is smaller than it actually is.

- If $\hat{\theta} > \theta^{\text{true}}$, firms overestimate the bias.

In this paper, I find $\hat{\theta} \approx 0.01$–$0.02$ from pre-reform pricing (with the elasticity fixed at $-2$), while demand-side estimates suggest $\theta^{\text{true}} \approx 0.08$–$0.38$ ($0.22$ in the preferred specification). Firms underestimate left-digit bias, substantially so relative to the preferred estimate, but their perceived bias is still positive. If we wish to keep the model with incorrect beliefs as a good positive description of how they price, we would interpret their actions as if they recognize that just-below pricing works, but not how well. However, as Section 5 concludes, such a model would be rejected in favor of heuristic-based pricing.

## References

<div id="refs" class="references csl-bib-body hanging-indent" role="list">

<div id="ref-Almunia2024-vt" class="csl-entry" role="listitem">

Almunia, Miguel, Jonas Hjort, Justine Knebelmann, and Lin Tian. 2024. “Strategic or Confused Firms? Evidence from ‘Missing’ Transactions in Uganda.” *Review of Economics and Statistics* 106 (1): 256–65.

</div>

<div id="ref-AndersonSimester" class="csl-entry" role="listitem">

Anderson, Eric T., and Duncan I. Simester. 2003. “Effects of \$9 Price Endings on Retail Sales: Evidence from Field Experiments.” *Quantitative Marketing and Economics* 1 (1): 93–110.

</div>

<div id="ref-AparicioRigobon2023" class="csl-entry" role="listitem">

Aparicio, Diego, and Roberto Rigobon. 2023. “Quantum Prices.” *Journal of International Economics* 143: 103770.

</div>

<div id="ref-Artinger2016-hp" class="csl-entry" role="listitem">

Artinger, Florian M., and Gerd Gigerenzer. 2016. “Heuristic Pricing in an Uncertain Market: Ecological and Constructivist Rationality.” Unpublished manuscript.

</div>

<div id="ref-Artinger2022-sa" class="csl-entry" role="listitem">

Artinger, Florian M., Gerd Gigerenzer, and Perke Jacobs. 2022. “Satisficing: Integrating Two Traditions.” *Journal of Economic Literature* 60 (2): 598–635.

</div>

<div id="ref-AterRigbi" class="csl-entry" role="listitem">

Ater, Itai, and Oren Rigbi. 2023. “Price Transparency, Media, and Informative Advertising.” *American Economic Journal: Microeconomics* 15 (1): 1–29.

</div>

<div id="ref-Basu1997" class="csl-entry" role="listitem">

Basu, Kaushik. 1997. “Why Are so Many Goods Priced to End in Nine? And Why This Practice Hurts the Producers.” *Economics Letters* 54 (1): 41–44.

</div>

<div id="ref-Basu2006" class="csl-entry" role="listitem">

Basu, Kaushik. 2006. “Consumer Cognition and Pricing in the Nines in Oligopolistic Markets.” *Journal of Economics & Management Strategy* 15 (1): 125–41.

</div>

<div id="ref-Bewley2025-xh" class="csl-entry" role="listitem">

Bewley, Truman F. 2025. *Price Setting*. Polity Press.

</div>

<div id="ref-Bhattacharya2026-qp" class="csl-entry" role="listitem">

Bhattacharya, Vivek, Gastón Illanes, Avner A. Kreps, José D. Salas, and David Stillerman. 2026. *A Large-Scale Evaluation of Merger Simulations*. Working Paper No. 35473. National Bureau of Economic Research.

</div>

<div id="ref-BizerSchindler" class="csl-entry" role="listitem">

Bizer, George Y., and Robert M. Schindler. 2005. “Direct Evidence of Ending-Digit Drop-Off in Price Information Processing.” *Psychology and Marketing* 22 (10): 771–83.

</div>

<div id="ref-Blettner2015-aa" class="csl-entry" role="listitem">

Blettner, Daniela P., Zi-Lin He, Songcui Hu, and Richard A. Bettis. 2015. “Adaptive Aspirations and Performance Heterogeneity: Attention Allocation Among Multiple Reference Points.” *Strategic Management Journal* 36 (7): 987–1005.

</div>

<div id="ref-Bloom2007-yf" class="csl-entry" role="listitem">

Bloom, Nicholas, and John Van Reenen. 2007. “Measuring and Explaining Management Practices Across Firms and Countries.” *The Quarterly Journal of Economics* 122 (4): 1351–408.

</div>

<div id="ref-denBoer2015" class="csl-entry" role="listitem">

Boer, Arnoud V. den. 2015. “Dynamic Pricing and Learning: Historical Origins, Current Research, and New Directions.” *Surveys in Operations Research and Management Science* 20 (1): 1–18. <https://doi.org/10.1016/j.sorms.2015.03.001>.

</div>

<div id="ref-Borgers2000-wu" class="csl-entry" role="listitem">

Börgers, Tilman, and Rajiv Sarin. 2000. “Naive Reinforcement Learning with Endogenous Aspirations.” *International Economic Review* 41 (4): 921–50.

</div>

<div id="ref-busse2013estimating" class="csl-entry" role="listitem">

Busse, Meghan R, Nicola Lacetera, Devin G Pope, Jorge Silva-Risso, and Justin R Sydnor. 2013. “Estimating the Effect of Salience in Wholesale and Retail Car Markets.” *American Economic Review* 103 (3): 575–79.

</div>

<div id="ref-butters2019don" class="csl-entry" role="listitem">

Butters, R Andrew, Daniel W Sacks, and Boyoung Seo. 2025. “Why Do Retail Prices Fall During Seasonal Demand Peaks?” *The RAND Journal of Economics* 56 (1): 35–54.

</div>

<div id="ref-CaplinDean2015" class="csl-entry" role="listitem">

Caplin, Andrew, and Mark Dean. 2015. “Revealed Preference, Rational Inattention, and Costly Information Acquisition.” *American Economic Review* 105 (7): 2183–203.

</div>

<div id="ref-cho2010flat" class="csl-entry" role="listitem">

Cho, Sungjin, and John Rust. 2010. “The Flat Rental Puzzle.” *The Review of Economic Studies* 77 (2): 560–94.

</div>

<div id="ref-Conlisk1996-br" class="csl-entry" role="listitem">

Conlisk, John. 1996. “Why Bounded Rationality?” *Journal of Economic Literature* 34 (2): 669–700.

</div>

<div id="ref-Cyert1963-bt" class="csl-entry" role="listitem">

Cyert, Richard M., and James G. March. 1963. *A Behavioral Theory of the Firm*. Prentice-Hall.

</div>

<div id="ref-dellavigna2017uniform" class="csl-entry" role="listitem">

DellaVigna, Stefano, and Matthew Gentzkow. 2019. “Uniform Pricing in US Retail Chains.” *The Quarterly Journal of Economics* 134 (4): 2011–84.

</div>

<div id="ref-DLP" class="csl-entry" role="listitem">

Doraszelski, Ulrich, Gregory Lewis, and Ariel Pakes. 2018. “Just Starting Out: Learning and Equilibrium in a New Market.” *American Economic Review* 108 (3): 565–615.

</div>

<div id="ref-dube2017monopsony" class="csl-entry" role="listitem">

Dube, Arindrajit, Alan Manning, and Suresh Naidu. 2025. “Monopsony and Employer Misoptimization Explain Why Wages Bunch at Round Numbers.” *American Economic Review* 115 (8): 2689–721.

</div>

<div id="ref-Dube2019-xh" class="csl-entry" role="listitem">

Dubé, Jean-Pierre, and Sanjog Misra. 2023. “Personalized Pricing and Consumer Welfare.” *Journal of Political Economy* 131 (1): 131–89.

</div>

<div id="ref-einav2010recording" class="csl-entry" role="listitem">

Einav, Liran, Ephraim Leibtag, and Aviv Nevo. 2010. “Recording Discrepancies in Nielsen Homescan Data: Are They Present and Do They Matter?” *Quantitative Marketing and Economics* 8 (2): 207–39.

</div>

<div id="ref-gabaix2014sparsity" class="csl-entry" role="listitem">

Gabaix, Xavier. 2014. “A Sparsity-Based Model of Bounded Rationality.” *The Quarterly Journal of Economics* 129 (4): 1661–710.

</div>

<div id="ref-Gagnon-Bartsch_undated-rd" class="csl-entry" role="listitem">

Gagnon-Bartsch, Tristan, Matthew Rabin, and Joshua Schwartzstein. 2026. “Channeled Attention and Stable Errors.” *The Quarterly Journal of Economics*.

</div>

<div id="ref-gedenk1999impact" class="csl-entry" role="listitem">

Gedenk, Karen, and Henrik Sattler. 1999. “The Impact of Price Thresholds on Profit Contribution Should Retailers Set 9-Ending Prices?” *Journal of Retailing* 75 (1): 33–57.

</div>

<div id="ref-Gertler2025-vx" class="csl-entry" role="listitem">

Gertler, Paul, Sean Higgins, Ulrike Malmendier, and Waldo Ojeda. 2025. *Do Behavioral Frictions Prevent Firms from Adopting Profitable Opportunities?* Working Paper No. 33387. National Bureau of Economic Research.

</div>

<div id="ref-ginzberg1936customary" class="csl-entry" role="listitem">

Ginzberg, Eli. 1936. “Customary Prices.” *The American Economic Review* 26 (2): 296–96.

</div>

<div id="ref-goldfarb2011thinks" class="csl-entry" role="listitem">

Goldfarb, Avi, and Mo Xiao. 2011. “Who Thinks about the Competition? Managerial Ability and Strategic Entry in US Local Telephone Markets.” *American Economic Review* 101 (7): 3130–61.

</div>

<div id="ref-hanna2014learning" class="csl-entry" role="listitem">

Hanna, Rema, Sendhil Mullainathan, and Joshua Schwartzstein. 2014. “Learning Through Noticing: Theory and Evidence from a Field Experiment.” *The Quarterly Journal of Economics* 129 (3): 1311–53.

</div>

<div id="ref-HarrisonKeskinZeevi2012" class="csl-entry" role="listitem">

Harrison, J. Michael, N. Bora Keskin, and Assaf Zeevi. 2012. “Bayesian Dynamic Pricing Policies: Learning and Earning Under a Binary Prior Distribution.” *Management Science* 58 (3): 570–86. <https://doi.org/10.1287/mnsc.1110.1426>.

</div>

<div id="ref-hausman1996valuation" class="csl-entry" role="listitem">

Hausman, Jerry A. 1996. “Valuation of New Goods Under Perfect and Imperfect Competition.” In *The Economics of New Goods*. University of Chicago Press.

</div>

<div id="ref-hausman1994competitive" class="csl-entry" role="listitem">

Hausman, Jerry, Gregory Leonard, and J Douglas Zona. 1994. “Competitive Analysis with Differenciated Products.” *Annales d’Economie Et de Statistique*, 159–80.

</div>

<div id="ref-Haynes1964-bo" class="csl-entry" role="listitem">

Haynes, W Warren. 1964. “Pricing Practices in Small Firms.” *Southern Economic Journal* 30 (4): 315.

</div>

<div id="ref-hendel2017consumers" class="csl-entry" role="listitem">

Hendel, Igal, Saul Lach, and Yossi Spiegel. 2017. “Consumers’ Activism: The Cottage Cheese Boycott.” *The RAND Journal of Economics* 48 (4): 972–1003.

</div>

<div id="ref-hilger2018heuristic" class="csl-entry" role="listitem">

Hilger, Nathaniel. 2018. “Heuristic Thinking in the Market for Online Subscriptions.” *Available at SSRN 3296698*.

</div>

<div id="ref-hitsch2017prices" class="csl-entry" role="listitem">

Hitsch, Günter J, Ali Hortacsu, and Xiliang Lin. 2021. “Prices and Promotions in US Retail Markets: Evidence from Big Data.” *Quantitative Marketing and Economics* 19 (3): 289–368.

</div>

<div id="ref-Hortacsu2021-mt" class="csl-entry" role="listitem">

Hortaçsu, Ali, Olivia R Natan, Hayden Parsley, Timothy Schwieg, and Kevin R Williams. 2024. “Organizational Structure and Pricing: Evidence from a Large U.S. Airline.” *The Quarterly Journal of Economics* 139 (2): 1149–99.

</div>

<div id="ref-Huang2021-rl" class="csl-entry" role="listitem">

Huang, Yufeng. 2021. “Pricing Frictions and Platform Remedies: The Case of Airbnb.” Unpublished manuscript. June.

</div>

<div id="ref-huang2018learning" class="csl-entry" role="listitem">

Huang, Yufeng, Paul B Ellickson, and Mitchell J Lovett. 2022. “Learning to Set Prices.” *Journal of Marketing Research* 59 (2): 411–34.

</div>

<div id="ref-Kraft2026-ga" class="csl-entry" role="listitem">

Kraft, Andreas, and Raghunath Singh Rao. 2026. “Market Effects of Inattention: Theory and Evidence from Left-Digit Bias.” *Journal of Marketing Research* 63 (5): 831–52.

</div>

<div id="ref-Lacetera" class="csl-entry" role="listitem">

Lacetera, Nicola, Devin G. Pope, and Justin R. Sydnor. 2012. “Heuristic Thinking and Limited Attention in the Car Market.” *American Economic Review* 102 (5): 2206–36.

</div>

<div id="ref-Lant1992-al" class="csl-entry" role="listitem">

Lant, Theresa K. 1992. “Aspiration Level Adaptation: An Empirical Exploration.” *Management Science* 38 (5): 623–44.

</div>

<div id="ref-Li2023-pn" class="csl-entry" role="listitem">

Li, Hongbin, and Xinyao Qiu. 2025. “Heuristics in Self-Evaluation: Evidence from the Centralized College Admission System in China.” *Review of Economics and Statistics* 107 (6): 1724–33.

</div>

<div id="ref-ListPope" class="csl-entry" role="listitem">

List, John A, Ian Muir, Devin Pope, and Gregory Sun. 2023. “Left-Digit Bias at Lyft.” *The Review of Economic Studies* 90 (6): 3186–237.

</div>

<div id="ref-MackowiakWiederholt2009" class="csl-entry" role="listitem">

Maćkowiak, Bartosz, and Mirko Wiederholt. 2009. “Optimal Sticky Prices Under Rational Inattention.” *American Economic Review* 99 (3): 769–803.

</div>

<div id="ref-matvejka2015rationally" class="csl-entry" role="listitem">

Matějka, Filip. 2015. “Rationally Inattentive Seller: Sales and Discrete Pricing.” *The Review of Economic Studies* 83 (3): 1125–55.

</div>

<div id="ref-MisraSchwartzAbernethy2019" class="csl-entry" role="listitem">

Misra, Kanishka, Eric M. Schwartz, and Jacob Abernethy. 2019. “Dynamic Online Pricing with Incomplete Information Using Multiarmed Bandit Experiments.” *Marketing Science* 38 (2): 226–52. <https://doi.org/10.1287/mksc.2018.1129>.

</div>

<div id="ref-nevo2001measuring" class="csl-entry" role="listitem">

Nevo, Aviv. 2001. “Measuring Market Power in the Ready-to-Eat Cereal Industry.” *Econometrica* 69 (2): 307–42.

</div>

<div id="ref-Owen1977-xw" class="csl-entry" role="listitem">

Owen, Guilliermo. 1977. “Values of Games with a Priori Unions.” In *Lecture Notes in Economics and Mathematical Systems*. Lecture Notes in Economics and Mathematical Systems. Springer Berlin Heidelberg.

</div>

<div id="ref-RamiLevy2015" class="csl-entry" role="listitem">

Rami Levy Chain Stores Hashikma Marketing 2006 Ltd. 2015. *Periodic Report for 2014*. Annual report filed with the Tel Aviv Stock Exchange, March 30,.

</div>

<div id="ref-repetto2017price" class="csl-entry" role="listitem">

Repetto, Luca, and Alex Solis. 2020. “The Price of Inattention: Evidence from the Swedish Housing Market.” *Journal of the European Economic Association* 18 (6): 3261–304.

</div>

<div id="ref-Reyes2024-cw" class="csl-entry" role="listitem">

Reyes, Germán. 2026. “Coarse Wage Setting and Behavioral Firms.” *Review of Economics and Statistics* 108 (5): 1349–62.

</div>

<div id="ref-Romer2006-fb" class="csl-entry" role="listitem">

Romer, David. 2006. “Do Firms Maximize? Evidence from Professional Football.” *Journal of Political Economy* 114 (2): 340–65.

</div>

<div id="ref-Rothschild1974" class="csl-entry" role="listitem">

Rothschild, Michael. 1974. “A Two-Armed Bandit Theory of Market Pricing.” *Journal of Economic Theory* 9 (2): 185–202. <https://doi.org/10.1016/0022-0531(74)90066-0>.

</div>

<div id="ref-RussoVanRoy2014" class="csl-entry" role="listitem">

Russo, Daniel, and Benjamin Van Roy. 2014. “Learning to Optimize via Posterior Sampling.” *Mathematics of Operations Research* 39 (4): 1221–43. <https://doi.org/10.1287/moor.2014.0650>.

</div>

<div id="ref-Salant2026-wr" class="csl-entry" role="listitem">

Salant, Yuval, and Jörg L Spenkuch. 2026. “Complexity and Satisficing: Theory with Evidence from Chess.” *Review of Economic Studies* 93 (2): 1296–322.

</div>

<div id="ref-Sayag2024-nt" class="csl-entry" role="listitem">

Sayag, Doron, Avichai Snir, and Daniel Levy. 2024. “Price Setting Rules, Rounding Tax, and Inattention Penalty.” *arXiv \[Econ.GN\]*, November.

</div>

<div id="ref-SchulzFranklinGershman2020" class="csl-entry" role="listitem">

Schulz, Eric, Nicholas T. Franklin, and Samuel J. Gershman. 2020. “Finding Structure in Multi-Armed Bandits.” *Cognitive Psychology* 119: 101261. <https://doi.org/10.1016/j.cogpsych.2020.101261>.

</div>

<div id="ref-Schwartzstein2014-ii" class="csl-entry" role="listitem">

Schwartzstein, Joshua. 2014. “Selective Attention and Learning.” *Journal of the European Economic Association* 12 (6): 1423–52.

</div>

<div id="ref-shapiro2019generalizable" class="csl-entry" role="listitem">

Shapiro, Bradley T, Günter J Hitsch, and Anna E Tuchman. 2021. “TV Advertising Effectiveness and Profitability: Generalizable Results from 288 Brands.” *Econometrica* 89 (4): 1855–79.

</div>

<div id="ref-Shapley1953-tn" class="csl-entry" role="listitem">

Shapley, Lloyd S. 1953. “A Value for n-Person Games.” In *Contributions to the Theory of Games, Volume II*. Princeton University Press.

</div>

<div id="ref-shorrocks2013decomposition" class="csl-entry" role="listitem">

Shorrocks, Anthony F. 2013. “Decomposition Procedures for Distributional Analysis: A Unified Framework Based on the Shapley Value.” *The Journal of Economic Inequality* 11 (1): 99–126. <https://doi.org/10.1007/s10888-011-9214-z>.

</div>

<div id="ref-Shufersal2015" class="csl-entry" role="listitem">

Shufersal Ltd. 2015. *Periodic Report for 2014*. Annual report filed with the Tel Aviv Stock Exchange, February 25,.

</div>

<div id="ref-Simon1955-br" class="csl-entry" role="listitem">

Simon, Herbert A. 1955. “A Behavioral Model of Rational Choice.” *The Quarterly Journal of Economics* 69 (1): 99–118.

</div>

<div id="ref-Sims2003-ri" class="csl-entry" role="listitem">

Sims, Christopher A. 2003. “Implications of Rational Inattention.” *Journal of Monetary Economics* 50 (3): 665–90.

</div>

<div id="ref-Snir2017-or" class="csl-entry" role="listitem">

Snir, Avichai, Daniel Levy, and Haipeng (allan) Chen. 2017. “End of 9-Endings, Price Recall, and Price Perceptions.” *Economics Letters* 155 (June): 157–63.

</div>

<div id="ref-Sokolova2020-wi" class="csl-entry" role="listitem">

Sokolova, Tatiana, Satheesh Seenivasan, and Manoj Thomas. 2020. “The Left-Digit Bias: When and Why Are Consumers Penny Wise and Pound Foolish?” *Journal of Marketing Research* 57 (4): 771–88.

</div>

<div id="ref-shlain2019ldb" class="csl-entry" role="listitem">

Strulov-Shlain, Avner. 2023. “More Than a Penny’s Worth: Left-Digit Bias and Firm Pricing.” *Review of Economic Studies* 90 (5): 2612–45.

</div>

<div id="ref-Sutton2018-qr" class="csl-entry" role="listitem">

Sutton, Richard S, and Andrew G Barto. 2018. *Reinforcement Learning, Second Edition: An Introduction*. MIT Press.

</div>

<div id="ref-ThomasMorwitz" class="csl-entry" role="listitem">

Thomas, Manoj, and Vicki Morwitz. 2005. “Penny Wise and Pound Foolish: The Left-Digit Effect in Price Cognition.” *Journal of Consumer Research* 32 (1): 54–64.

</div>

<div id="ref-Victory2015" class="csl-entry" role="listitem">

Victory Supermarket Chain Ltd. 2015. *Periodic Report for 2014*. Annual report filed with the Tel Aviv Stock Exchange, March 25,.

</div>

</div>

[^1]: Strulov-Shlain: University of Chicago Booth School of Business, avner.strulov-shlain@chicagobooth.edu.  
    I am thankful to Stefano DellaVigna for endless encouragement and support, and to Jean-Pierre Dube for honest discussions and detailed feedback. Ned Augenblick, Zarek Brot-Goldberg, Ben Handel, and Dmitry Taubinsky provided many thoughtful comments. Christy Kang provided excellent research assistance. This research greatly improved thanks to discussions with Nick Barberis, Modibo Camara, Ben Enke, Alex Frankel, Wes Hartmann, Johannes Hermle, Ella Honka, Ali Hortacsu, Alex Imas, Avi Goldfarb, Tesary Lin, Sanjog Misra, Sarah Moshary, Muriel Niederle, Brad Shapiro, and Richard Thaler. All errors are my own. I am indebted to Itai Ater, Roni Rojkin (ICC), Saul Lach, and Merav Yiftach (CBS) for greatly assisting me with data collection and thus making this project viable.

[^2]: For brevity I will write .XX, such as .99, to designate .XX ending prices. e.g., .99 means prices like 2.99 or 5.99 and .00 are prices like 2.00 or 7.00.

[^3]: The relevant version of the model-based view restricts demand to be downward sloping, with potential discontinuities at round numbers. An unrestricted model—including one with an independent demand intercept for every ending—can rationalize any behavior, including a move to .00, but then provides no separating prediction; Section 4.2 treats this surviving alternative explicitly.

[^4]: Heuristics and satisficing are often treated as rivals, but they answer different questions <span class="citation" cites="Simon1955-br Artinger2022-sa">(<a href="#ref-Simon1955-br" role="doc-biblioref">Simon 1955</a>; <a href="#ref-Artinger2022-sa" role="doc-biblioref">Artinger et al. 2022</a>)</span>: a heuristic is a statement about *actions* (“price just below the round number”), satisficing a statement about *standards* or aspirations of what counts as good enough (“we should make this much in sales”). In Simon’s original formulation both elements were present—an aspiration level and search among alternatives—and later literature split them apart and studied each separately against optimization <span class="citation" cites="Artinger2022-sa">(<a href="#ref-Artinger2022-sa" role="doc-biblioref">Artinger et al. 2022</a>)</span>.

[^5]: Cost-plus pricing, for example, belongs to the heuristic view if the markup is adjusted through trial and error against realized performance, and to the model-based view if the markup is derived from beliefs about demand. The line between the views is not the firm’s optimization budget but whether a demand model ranks the alternatives.

[^6]: This is akin to <span class="citation" cites="CaplinDean2015">Caplin and Dean (<a href="#ref-CaplinDean2015" role="doc-biblioref">2015</a>)</span> NIAS necessary condition for “any arbitrary finite dataset to be consistent with a model of costly information acquisition”: a rationally inattentive decision maker cannot choose an option it knows to be worse than another. Failing this condition implies the data are inconsistent with models of costly information acquisition (also known as Rational Inattention).

[^7]: There is indeed a trade-off introduced by the reform: pricing below the round price threshold (e.g., 4.90 vs. 4.99) incurs a larger revenue loss, and the discontinuity becomes “smoother.” Yet, left-digit bias that justified many .99s also supports the use of .90s, but not .00s.

[^8]: A Shapley-Owen decomposition attributes 55% of the explained variance in the first-transition outcome to product identity, 28% to store identity, and 11% to chain identity; in a cross-validated version the store share falls to 5% while the product share rises to 74%.

[^9]: The average price elasticity is stable over time, at about $-2$ on average.

[^10]: The Venezuelan and Philippine cases are documented in work in progress by Higgins and Kluender (credit limits at the buy-now-pay-later provider Cashea) and by Gonzales, Higgins, Tóth, Tsai, and Wang (bank pricing of digital payments in the Philippines); drafts had not circulated at the time of writing.

[^11]: This is corroborated anecdotally by the reasons firms wished to collaborate with academics in the cases of <span class="citation" cites="Gertler2025-vx">Gertler et al. (<a href="#ref-Gertler2025-vx" role="doc-biblioref">2025</a>)</span> and <span class="citation" cites="Dube2019-xh">Dubé and Misra (<a href="#ref-Dube2019-xh" role="doc-biblioref">2023</a>)</span>.

[^12]: With the exception of “continuous” products—gas, water, and electricity. The rules also do not apply to business-to-business pricing.

[^13]: <https://web.archive.org/web/20201127080757/https://www.boi.org.il/en/Currency/CurrentCurrencySeries/Pages/Default.aspx#Top>

[^14]: e.g., see some examples of price changes in this article from December 2013 (in Hebrew) <https://web.archive.org/web/20131220045135/ynet.co.il/articles/0,7340,L-4466463,00.html>, which works through examples of the price changes. The examples it presents as objectionable are round-ups: a 5.99 price becoming 6.00 is described as firms using the reform to raise prices. <span id="fn:article" data-label="fn:article"></span>

[^15]: Results reported in weeks that rely on ICC dates inherit this resolution; the scanner data are weekly throughout the sample.

[^16]: Early work on psychological pricing reached mixed conclusions <span class="citation" cites="Basu1997 gedenk1999impact ginzberg1936customary">(<a href="#ref-Basu1997" role="doc-biblioref">Basu 1997</a>; <a href="#ref-gedenk1999impact" role="doc-biblioref">Gedenk and Sattler 1999</a>; <a href="#ref-ginzberg1936customary" role="doc-biblioref">Ginzberg 1936</a>)</span> and suggested multiple potential explanations (e.g., <span class="citation" cites="Basu2006 BizerSchindler AndersonSimester">(<a href="#ref-Basu2006" role="doc-biblioref">Basu 2006</a>; <a href="#ref-BizerSchindler" role="doc-biblioref">Bizer and Schindler 2005</a>; <a href="#ref-AndersonSimester" role="doc-biblioref">Anderson and Simester 2003</a>)</span>). Experimental and empirical studies on 9 and 99 endings also yielded mixed evidence <span class="citation" cites="AndersonSimester BizerSchindler Sokolova2020-wi ThomasMorwitz">(<a href="#ref-AndersonSimester" role="doc-biblioref">Anderson and Simester 2003</a>; <a href="#ref-BizerSchindler" role="doc-biblioref">Bizer and Schindler 2005</a>; <a href="#ref-Sokolova2020-wi" role="doc-biblioref">Sokolova et al. 2020</a>; <a href="#ref-ThomasMorwitz" role="doc-biblioref">Thomas and Morwitz 2005</a>)</span>. And related work has established the presence of such bias in non-price contexts as well <span class="citation" cites="Lacetera busse2013estimating Li2023-pn Kraft2026-ga">(<a href="#ref-Lacetera" role="doc-biblioref">Lacetera et al. 2012</a>; <a href="#ref-busse2013estimating" role="doc-biblioref">Busse et al. 2013</a>; <a href="#ref-Li2023-pn" role="doc-biblioref">Li and Qiu 2025</a>; <a href="#ref-Kraft2026-ga" role="doc-biblioref">Kraft and Rao 2026</a>)</span>, and extended the idea to broader demand environments <span class="citation" cites="hilger2018heuristic ListPope repetto2017price">(<a href="#ref-hilger2018heuristic" role="doc-biblioref">Hilger 2018</a>; <a href="#ref-ListPope" role="doc-biblioref">List et al. 2023</a>; <a href="#ref-repetto2017price" role="doc-biblioref">Repetto and Solis 2020</a>)</span>.

[^17]: In the ICC data, the second- and third-most frequent price endings were 49 (6.0%) and 89 (3%).

[^18]: A uniform pricing distribution implies 10%, and a uniform-if-not-90 implies less than 7%.

[^19]: Appendix Figure A-5 shows qualitatively similar shares in the raw ICC data, without sample selection or imputation.

[^20]: beyond the largest seven, chains only have one or two stores in the data.

[^21]: The result is qualitatively similar at other radii; a 5-km radius keeps the comparison meaningful within densely populated areas rather than separating urban from rural stores.

[^22]: The mechanism mirrors learning through noticing <span class="citation" cites="hanna2014learning">(<a href="#ref-hanna2014learning" role="doc-biblioref">Hanna et al. 2014</a>)</span>: firms detect a shortfall they can see, rather than solving a demand model.

[^23]: <span class="citation" cites="Snir2017-or">Snir et al. (<a href="#ref-Snir2017-or" role="doc-biblioref">2017</a>)</span> study consumer perceptions to the reform, and find consistency in .90s serving as “psychological prices” instead of the .99s.

[^24]: Randomization at the consumer level would also be ideal but is difficult in brick-and-mortar settings. In online marketplaces, <span class="citation" cites="ListPope">List et al. (<a href="#ref-ListPope" role="doc-biblioref">2023</a>)</span> exploit an RD design based on the smooth distribution of prices around .00s, and <span class="citation" cites="Dube2019-xh">Dubé and Misra (<a href="#ref-Dube2019-xh" role="doc-biblioref">2023</a>)</span> randomize prices in a field experiment.

[^25]: If product $i$ in store $s$ on date $t$ has ending $.90$, the leave-out instrument for $\kappa^{90}_{ist}$ is the share of other stores in the same chain selling product $i$ on date $t$ that also use $.90$. This extends the leave-out-mean construction of <span class="citation" cites="hausman1996valuation">Hausman (<a href="#ref-hausman1996valuation" role="doc-biblioref">1996</a>)</span> from continuous prices to the discrete ending choice. The identifying assumption is that ending choice is set centrally at the chain $\times$ product $\times$ week level; other stores’ contemporaneous choices reflect chain policy and are uncorrelated with the focal store’s idiosyncratic demand shock.

[^26]: StoreNext store identifiers are anonymized, so a distance-based leave-out that excludes nearby same-chain stores is not feasible; the residual assumption is that chain-level cost shocks are uncorrelated with local demand shocks. Second, although mid-sample moves *into* .00 are largely store-idiosyncratic, the instrument rests on the *level* of the ending choice at a point in time, which is chain-dominated throughout (Section 3.3); the leave-out share captures that chain-level component.

[^27]: A related channel is payment method: cash transactions were already rounded to the nearest 10 Agorot at the register before the reform (Section 2), so the reform changed posted prices rather than the amounts cash buyers paid. Any payment-mix channel would therefore have to operate through the perception of posted prices, which is what the ending coefficients capture.

[^28]: Firms may choose .00 endings to placate consumers during a confusing policy change. Section 4 develops this point and the related price-image alternative.

[^29]: Whether a loss of this size is “large” or “small” depends on context. It is smaller than many estimates of pricing inefficiencies in other settings, but grocery margins are thin. In their reports for 2013 and 2014, the publicly traded Israeli chains Shufersal, Rami Levy, and Victory show gross margins of 21–25% of sales and, in profitable years, net margins of roughly 2–4%; Shufersal, the largest, posted a net loss in 2014 <span class="citation" cites="Shufersal2015 RamiLevy2015 Victory2015">(<a href="#ref-Shufersal2015" role="doc-biblioref">Shufersal Ltd. 2015</a>; <a href="#ref-RamiLevy2015" role="doc-biblioref">Rami Levy Chain Stores Hashikma Marketing 2006 Ltd. 2015</a>; <a href="#ref-Victory2015" role="doc-biblioref">Victory Supermarket Chain Ltd. 2015</a>)</span>. Gross profit was therefore about 6 to 14 times net profit, so 0.6% of gross profits is roughly 4–8% of net profit, and the 0.15-percentage-point rise at the reform roughly 1–2%.

[^30]: This second benchmark, the always-cents-optimal counterfactual, places the cost of the reform constraint alone at about $0.25$ percentage points throughout the post-reform period, on top of the heuristic cost (Appendix N, Figure A-15a).

[^31]: The two views are not exhaustive. A firm that mixes solving a model on some margins and applying rules on others is allowed: what the reform identifies is whether the specific margin of the ending choice was handled by a model or a rule. Other possibilities (deliberate experimentation, decision costs, cost shifts, manufacturer-dictated endings, price image, and random implementation errors) are taken up in Sections 4.3–4.4 and Appendix L.

[^32]: An unrestricted model—e.g., one with a free intercept for every ending—can rationalize any behavior and therefore predicts nothing here. This is further developed in Section 4.2.

[^33]: This description aligns with model-free reinforcement learning <span class="citation" cites="Sutton2018-qr">(<a href="#ref-Sutton2018-qr" role="doc-biblioref">Sutton and Barto 2018</a>)</span> with an endogenous aspiration level <span class="citation" cites="Borgers2000-wu">(<a href="#ref-Borgers2000-wu" role="doc-biblioref">Börgers and Sarin 2000</a>)</span>: actions are reinforced or abandoned depending on whether realized payoffs clear a standard that itself adapts to experience. The agent does not use a model to generalize across actions. Nonetheless, under most reinforcement learning procedures, dominated actions are not sampled.

[^34]: That correction is faster where the benchmark is more precise separates models in which firms respond to feedback from those in which they do not. It does not separate heuristic pricing from learning models generally, since any learner extracting a signal from noisy data responds faster where the data are less noisy (see the note to Table A3). The precision result establishes that firms were reacting to realized demand at all.

[^35]: The particular misspecification in which consumers favor round prices is less flexible and fits the evidence poorly: decades of pre-reform .99-pricing and the negative estimated response to .00 are both inconsistent with it.

[^36]: This route also faces a regress: if deciding is costly, deciding how much to decide is costly too <span class="citation" cites="Conlisk1996-br">(<a href="#ref-Conlisk1996-br" role="doc-biblioref">Conlisk 1996</a>)</span>.

[^37]: Completing forward is a robustness test; results did not change in a meaningful way.

[^38]: For same-price spells I code “the” price as the modal price of the spell.

[^39]: The stacked fit is not shown in Table A2, which reports ICC and CBS separately.

[^40]: ICC sampling ran at roughly four-week intervals during January–September 2014, so windows defined over observed periods would span twice the calendar time there.

[^41]: Adding $\theta_0$ to the timing regression does not change this. The .99-share coefficient is unchanged ($-8.8$, $p < 0.001$); the common-$\epsilon$ $\theta_0$ enters with a conditional coefficient of $-3.2$ ($p = 0.04$) whose sign is the *opposite* of the threshold prediction. Since $\theta_0$ at a common elasticity is a deterministic decreasing transform of the pre-reform price, that term picks up price curvature rather than threshold content. The product-elasticity version, which varies independently, contributes nothing ($-2.5$, $p = 0.42$).

[^42]: The pattern is analogous to Ugandan firms that sometimes misreport taxes in the direction that raises their own liability <span class="citation" cites="Almunia2024-vt">(<a href="#ref-Almunia2024-vt" role="doc-biblioref">Almunia et al. 2024</a>)</span>: a costly-action model must explain why the error favors a readily avoidable alternative.

[^43]: No private-label products are included in the StoreNext sample; manufacturer-suggested retail prices are legally scrutinized in Israel.

[^44]: If anything, the news article in footnote 13 presents a change from 5.99 to 6.00 as an example of firms using the reform to raise prices.
