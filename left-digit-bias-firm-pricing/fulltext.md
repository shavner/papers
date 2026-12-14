> Markdown copy of "More than a Penny's Worth: Left-Digit Bias and Firm Pricing" by Avner Strulov-Shlain. The Review of Economic Studies 90(5): 2612–2645, 2023. https://doi.org/10.1093/restud/rdac082
> Automatically converted from the LaTeX source; tables, equations and figures may contain conversion errors. The authoritative text is the PDF: https://shavner.github.io/papers/pdf/strulov-shlain-2023-left-digit-bias-firm-pricing.pdf
> Paper page: https://shavner.github.io/papers/left-digit-bias-firm-pricing/

# More than a Penny’s Worth: Left-Digit Bias and Firm Pricing

Avner Strulov-Shlain [^1]  
University of Chicago, Booth School of Business  

## Abstract

<div class="abs">

Firms arguably price at 99-ending prices because of left-digit bias—the tendency of consumers to perceive a \$4.99 as much lower than a \$5.00. Analysis of retail scanner data on 3500 products sold by 25 US chains provides robust support for this explanation. I structurally estimate the magnitude of left-digit bias and find that consumers respond to a 1-cent increase from a 99-ending price as if it were more than a 20-cent increase. Next, I solve a portable model of optimal pricing given left-digit biased demand. I use this model and other pricing procedures to estimate the level of left-digit bias retailers perceive when making their pricing decisions. While all retailers respond to left-digit bias by using 99-ending prices, their behavior is consistently at odds with the demand they face. Firms price as if the bias were much smaller than it is, and their pricing is more consistent with heuristics and rule-of-thumb than with optimization given the structure of demand. I calculate that retailers forgo 1 to 4 percent of potential gross profits due to this coarse response to left-digit bias.

JEL codes: D90, D12, D22, L11, L20, L81.

</div>

<div class="onehalfspacing">

## 1  Introduction

Companies often interact with consumers who are affected by various biases and heuristics. In such situations, companies need to take these behaviors into account and decide how to respond. However, these behaviors are often not appreciated or formalized by researchers nor firms, which can lead to sub-optimal responses. This paper studies one such leading example.

A common practice by firms, documented for at least 80 years (<span class="citation" cites="ginzberg1936customary">(<a href="#ref-ginzberg1936customary" role="doc-biblioref">Ginzberg 1936</a>)</span>), is setting prices that end with 99.[^2] A leading explanation is that these prices are set as a response to left-digit biased consumers. Left-digit biased consumers are insensitive to the cents component of the price, and therefore demand is relatively inelastic when the left-digits do not change, but very elastic when they do. In turn, firms are correct to price at 99-ending prices.

Yet, as much as left-digit bias had been studied in the past, we know very little about its implications on firm behavior and welfare—in theory and in practice. For a start, we do not have an understanding of left-digit bias’ magnitude. i.e., what level of left-digit bias, if any, do consumers exhibit in their daily purchase decisions. This lack of quantification results in the common wisdom of “99-ending prices might be a good idea,” and not much beyond that. Further, we know relatively little about how firms price in practice and how that compares to the optimum; we often assume they optimize in a particular way. Perhaps firms converged to optimal behavior by decades of trial and error or internal research; alternatively, they might consistently deviate in specific ways.

The goal of this paper is to study firms’ response to left-digit bias in three steps: estimating consumers’ bias (demand), quantifying firms’ pricing procedures (supply), and studying the implications of the supply response given demand. First, I parameterize left-digit bias into consumers’ price perception, which allows me to incorporate left-digit bias into demand and estimate the magnitude of left-digit bias. Second, I solve for optimal pricing and heuristic pricing given left-digit bias. The prices set by firms reveal their beliefs about left-digit bias and the pricing procedures they use to set prices. Third, the first two steps allow me to compare how firms price in practice to how they should have priced, and study implications on welfare.

I use data from <span class="citation" cites="nielseniq_2020">NielsenIQ (<a href="#ref-nielseniq_2020" role="doc-biblioref">2020</a>)</span> on 25 retailers. While they all use 99-ending prices, their behavior is consistently at odds with the structure of demand since they frequently use low-ending prices. Firms price as if the bias were much smaller than it is, and their pricing is more consistent with heuristics and rule-of-thumb than with optimization given the structure of demand. I estimate roughly 1 to 4 percent of forgone profits from pricing with underappreciation of the bias and ambiguous effects on consumer surplus. The persistent underreaction and mischaracterization of the bias, and the costliness of this deviation— similar to uniform pricing (<span class="citation" cites="dellavigna2017uniform">(<a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>)</span>) and costlier than non-seasonal pricing (<span class="citation" cites="butters2019don">(<a href="#ref-butters2019don" role="doc-biblioref">Butters et al. 2019</a>)</span>)—is the main finding of the paper.

In order to study the effects on firms, I first define demand with left-digit biased consumers. As in <span class="citation" cites="DellaVignaJEL">DellaVigna (<a href="#ref-DellaVignaJEL" role="doc-biblioref">2009</a>)</span> and <span class="citation" cites="Lacetera">Lacetera et al. (<a href="#ref-Lacetera" role="doc-biblioref">2012</a>)</span>, left-digit bias is defined as a distortion in the perception of numbers. In the setting of grocery prices which are almost entirely under \$10 (i.e., a single dollar digit), the bias can be thought of as excess weight on just the dollar digit of the price versus the exact price. A price of \$4.99 is perceived as a mix between \$4.99 and “\$4 something.” This distortion causes a dampened perception of an only-cents change, but over-perception of a left-digit change. The bias is modeled with a single parameter $\theta$ ranging between 0 (no bias) and 1 (full bias).[^3] For example, with left-digit bias of $\theta=0.2$, the difference between \$4.99 and \$5.00 is perceived as more than 20 cents, while the difference between \$5.00 and \$5.01 is perceived as 0.8 of a cent. In turn, this perception distortion translates to less elastic demand when only cents change, and more elastic demand when the left-digit changes.

I find strong left-digit bias in demand data. I analyze aggregate demand from retail data using a panel of sales data of almost 3500 popular products (UPCs, or a Universal Product Code) sold by 25 national US supermarket chains. I estimate flexible models to find the residuals of quantity sold, i.e., unexplained demand, by price. These residuals exhibit a sawtooth pattern: as prices increase, residual demand is increasing within each dollar-digit and then dropping when the dollar digit changes. The sawtooth pattern is consistent with the above-mentioned distortion of left-digit bias. I then quantify the level of left-digit bias that explains these patterns and find that it is about 0.2 on average.

Left-digit bias affects optimal pricing because it effectively creates discontinuities in demand, which lead to a bunching response in pricing and missing prices. Intuitively, if demand discontinuously drops at round prices, prices that were otherwise set just above the discontinuity should be lowered to just below it. Therefore, there should be masses of prices just below round numbers and regions of missing prices with low price-endings. I solve a model of monopolistic pricing facing left-digit biased demand to quantify the response. The model prescribes levels of excess 99-endings and ranges of missing prices from primitives of left-digit bias, price elasticity, and marginal costs.

Firms’ pricing patterns imply under-response to the bias. Prima facie, firms respond to the bias with 30 to 40 percent of prices ending with 99. Yet, the level of response that these numbers represent is far from what is predicted by the model. With left-digit bias of 0.2, and any reasonable price elasticity, all prices should end with 99. Using identification stemming from the discontinuities in demand, I estimate retailers’ perceived elasticities and left-digit bias needed to rationalize the pricing behavior. I find that while the true bias on the consumer side is 0.20, firms perceive it to be as low as 0.01 to 0.03. Furthermore, *all* chains underestimate the bias they face. In an alternative interpretation of correct beliefs but with partial incorporation of the bias into pricing, I find that in these cases the bias is incorporated in 30 to 50 percent of pricing instances across chains. The best-fit rationalizations of pricing behavior are those that allow for both partial incorporation and underestimation of the bias, or further, a rule-of-thumb pricing where in 40 percent of cases both lower and higher prices are rounded to the nearest 99-ending prices.

Finally, I find the above-mentioned pricing procedures lead to welfare losses. I compare gross profits under optimal price setting—when elasticities and left-digit bias levels are known—to cases in which there is mischaracterization of the bias as estimated above. Under a broad set of scenarios and assumptions, I find that underappreciation of left-digit bias leads to substantial losses of gross profits. In contrast, the effect on consumer surplus is undetermined: prices are higher than if firms were responding optimally, but the sign of the average effect depends on non-testable assumptions.

The contribution of the paper is providing an internally valid and robust quantitative study of optimal and actual behavior of companies that face biased consumers. While the paper also contributes examination of the bias across thousands of products in two dozen chains, the main contribution of the paper is leveraging the demand estimates to quantify the gap between firms’ predicted response and their actual pricing response to the bias. It serves as an example of “behavioral firms” that make consistent mistakes about demand.

More broadly, the paper questions the reality of firms’ optimization. Big retail chains are making a costly mistake in pricing, one of their core activities. The assumption of optimization, extensively questioned for individuals in past decades, should be questioned for firms as well. Rather than optimizing, firms might be using heuristics or rely on partial learning.[^4] Firms respond in the right direction, but stop short of optimization.

Left-digit bias and 9-ending prices have been previously explored. Some papers focus on documenting the prevalence of prices ending with 9 (<span class="citation" cites="hackl201499 LevyEtAl">(<a href="#ref-hackl201499" role="doc-biblioref">Hackl et al. 2014</a>; <a href="#ref-LevyEtAl" role="doc-biblioref">Levy et al. 2011</a>)</span>) or reversion to 9 following currency changes (<span class="citation" cites="aalto2005markets elsehity2005price shlain2018sophistication">(<a href="#ref-aalto2005markets" role="doc-biblioref">Aalto-Setala 2005</a>; <a href="#ref-elsehity2005price" role="doc-biblioref">El Sehity et al. 2005</a>; <a href="#ref-shlain2018sophistication" role="doc-biblioref">Strulov-Shlain 2019</a>)</span>) as evidence of firms’ revealed preference for 9-ending prices due to their benefits. Experimental papers explore underlying mechanisms (e.g., <span class="citation" cites="carver2012product">(<a href="#ref-carver2012product" role="doc-biblioref">Carver and Padgett 2012</a>)</span>).[^5] Fewer papers examine the effects of 9-ending prices on demand, either in field experiments (e.g., <span class="citation" cites="AndersonSimester ashton2014left">(<a href="#ref-AndersonSimester" role="doc-biblioref">Anderson and Simester 2003</a>; <a href="#ref-ashton2014left" role="doc-biblioref">Ashton 2014</a>)</span>),[^6] or in observational data (e.g., <span class="citation" cites="StivingWiner">(<a href="#ref-StivingWiner" role="doc-biblioref">Stiving and Winer 1997</a>)</span>).[^7] These papers find that 9-ending prices increase demand, with some mixed results. This paper adds to the literature by providing rigorous and robust evidence for the bias and its magnitude across multiple chains, products, and years.[^8]

The paper also adds to the literature in behavioral IO in two ways. First, by studying a market where firms respond to biased consumers (See <span class="citation" cites="HEIDHUES2018517">(<a href="#ref-HEIDHUES2018517" role="doc-biblioref">Heidhues and Kőszegi 2018</a>)</span> for review), and second, by studying a case where the firms are also “behavioral,” in the sense that they are not profit-maximizing in a systematic way.[^9] The closest paper, by <span class="citation" cites="ListPope">List et al. (<a href="#ref-ListPope" role="doc-biblioref">2023</a>)</span>, follows a similar approach to mine. They look at left-digit bias for a highly sophisticated company offering two main products, and find substantial left-digit bias which is not taken into account in pricing decisions. The magnitude of left-digit bias and effects on revenues is similar to the magnitude I calculate. They then run a field experiment corroborating the counterfactual predictions of the effect of left-digit bias on revenues.

The structure of the paper is as follows. In Section 2, I define and document left-digit bias in demand data. Section 3 investigates how firms should price and quantifies how they actually price in practice. Section 4 studies the implications of the actual pricing patterns versus the expected pricing given demand. Finally, Section 5 concludes the paper.

## 2  Demand<span id="sec:Demand-estimation" data-label="sec:Demand-estimation"></span>

To understand how firms should price in response to left-digit biased consumers we first need to understand demand. I specify a model of left-digit biased consumers, showing left-digit bias’ effect on demand and its manifestation in the demand data. Next, in order to incorporate the bias in firms’ pricing problem, I structurally estimate the bias parameter as prescribed by the model.

### 2.1  Left-Digit Biased Consumers and Demand<span id="subsec:what-to-expect" data-label="subsec:what-to-expect"></span>

This section provides a simple parameterization of left-digit biased demand. The main idea is that consumers perceive prices with a distortion captured by a parameter $\theta$. I use a similar approach to the parametric modeling of left-digit bias by <span class="citation" cites="DellaVignaJEL">DellaVigna (<a href="#ref-DellaVignaJEL" role="doc-biblioref">2009</a>)</span>, <span class="citation" cites="Lacetera">Lacetera et al. (<a href="#ref-Lacetera" role="doc-biblioref">2012</a>)</span>, and <span class="citation" cites="busse2013estimating">Busse et al. (<a href="#ref-busse2013estimating" role="doc-biblioref">2013</a>)</span>. Like in <span class="citation" cites="Lacetera">Lacetera et al. (<a href="#ref-Lacetera" role="doc-biblioref">2012</a>)</span>, I assume that this distortion is a primitive of consumers’ behavior and not a function of firms’ actions, an assumption I discuss in Section 4.3.[^10] Although there can be multiple sources for left-digit bias, e.g., inattention or categorization, the bias parameter has an intuitive interpretation as the extra weight put on left-most digits.[^11]

Consider a product with a price $p$ between 1 and 9.99.[^12] Assume that a consumer perceives the price as $\hat{p}$. 

$$
\begin{equation}
\hat{p}=\hat{p}\left(p;\theta, \Delta \right)=\left(1-\theta\right)p+\theta\left(\left\lfloor p\right\rfloor +\Delta\right)
\end{equation}
$$

 Where $\lfloor\cdot\rfloor$ is the floor operator. The perceived price is a mix of the true price, with weight $1-\theta$, and the price with the correct left digits but a focal price ending $\Delta\in\left[0,1\right)$ with a weight $\theta$. The distortion increases with $\theta\in\left[0,1\right]$, the *left-digit bias* parameter. For example, if $p=4.99$, $\theta=0.5$, and $\Delta=0.19$, then $\hat{p}=0.5\cdot4.99 + 0.5\cdot\left(4.00 + 0.19\right) = 4.59$.[^13]

Left-digit bias creates two effects on perceived price changes: discontinuities when the left-most digits change, and attenuated perception of changes in right-most digits. First, a 0.01 price increase is perceived as being roughly $0.01+\theta$ if the left-most digit changes (e.g., 2.99 to 3.00); Second, a 0.01 price increase is perceived to be lower than in the standard model, being $0.01\left(1-\theta\right)$, if only one digit changes (e.g., 2.95 to 2.96). In turn, these price distortions strongly affect demand.

The focal price ending parameter, $\Delta$, does not affect pricing but has first order effects on welfare. $\Delta$ almost does not affect pricing because $\theta$ dominates these effects via the discontinuities. In contrast, $\Delta$ causes all prices to be perceived as lower ($\Delta = 0 \Rightarrow \hat{p}\leq{p} \forall p$) or larger (if $\Delta = 0.99$) than they are, hence shifting demand—causing consumers to over- or under-consume.

If a consumer has utility of the form $U\left(y,q\right)=y+\frac{\left(\frac{q}{A}\right)^{1+\frac{1}{\epsilon}}}{1+\frac{1}{\epsilon}}$ where $y$ is the residual income, $q$ is the quantity purchased of a good, and $A$ is translating quantity to numeraire value, then overall demand will be of the form[^14] 

$$
\begin{equation}
D\left(p;\theta, \Delta \right)=A\hat{p}^{\epsilon}=A\left(\left(1-\theta\right)p+\theta\left(\lfloor p\rfloor + \Delta\right) \right)^{\epsilon}\tag{2}.
\end{equation}
$$



The effects of left-digit bias on demand lead to an intuitive visual and empirical test. Figure 1(a) illustrates constant-elasticity demand curves with and without the bias, i.e., $\log Q=A+\epsilon\log\left(\hat{p} \right)$, for $\theta=0$ on the left panels and $\theta > 0$ on the right. On the left, without bias, demand is smooth. On the right, the slope is flatter within each dollar digit, and demand discontinuously drops when the dollar digit changes (highlighted by different colors). The dashed line is the fitted line from a log(quantity) on log(price) regression.

Figure 1(b) shows the residuals by price from these regressions. If there is no bias, as on the left panel of Figure 1(b), residuals are a flat line at 0 (if the fitted model is misspecified, it will exhibit some other general shape). On the right, left-digit biased demand residuals exhibit a sawtooth pattern with discrete drops when the dollar digits change. This shape is the key diagnostic of left-digit biased demand.

### 2.2  Data<span id="sec:Data" data-label="sec:Data"></span>

This project relies on supermarket prices and purchase behavior on a big set of products and chains, allowing a robust investigation of the bias and firms’ response to it.

Data are weekly store-product quantities and prices of about 3500 consumer packaged goods sold by 25 supermarket chains in the US from 2006 to 2019.

The exact price paid is a key variable, but it is not measured directly. The price in the data is a quantity-weighted average of all prices paid for a product in a store in a week. If the price changed mid-week, or different consumers paid different prices, the average price in the data is not a price any consumer actually paid. Therefore, while scanner data provide a broad coverage of products and a long panel, they require some data cleaning to determine which observations represent the exact price consumers paid. I discuss the main points here and elaborate on these issues in Appendix D which goes into details about the data cleaning procedure; in addition to some standard restrictions, I focus on chains and stores that report “clean” prices. These are chains that are likely to be changing their prices on a weekly frequency and in alignment with the frequency with which NielsenIQ collects the data, and are also such chains that do not have different prices for members versus non-members, nor use personalized pricing. To operationalize this goal, I select chains and stores with (an admittedly arbitrary rule of) a maximum of 2 percent of prices with 1, 2, or 3 in the cents digit following the logic that these prices rarely appear on the shelf. In addition, because we need price variation to see how demand sensitivity changes when left-most digits change, I explicitly require some variation in dollar digits at the product level (this is implicitly done by other papers since products whose price does not change do not contribute to demand estimation). Since some of these issues are not discussed elsewhere, I encourage researchers interested in or concerned about exact prices in scanner data to read Appendix D for a description of price construction procedures.

NielsenIQ Retail Scanner (RMS) and Consumer Panel (HMS) data are provided by the Kilts Center at the University of Chicago Booth School of Business. RMS records weekly UPC-store level quantity and revenues. After selecting a subset of 41 modules used by <span class="citation" cites="dellavigna2017uniform">DellaVigna and Gentzkow (<a href="#ref-dellavigna2017uniform" role="doc-biblioref">2019</a>)</span> and 34 chains with the potential of reporting accurate prices in such data, I start with 5.2 billion observations from 3602 stores, covering the period of 2006 to 2019. Summary statistics are described in Table 1. The final sample consists of 78 million observations of 3475 products, in 1502 stores, with a total of 1.18 billion units sold for \$4.3 billion. The main level of analysis is at the product-chain level, and there are 9107 such pairs. The average price is \$4.84 with an inferred transitory sales frequency of 16 percent. 41 percent of prices end with 99, and 87 percent end with 9 as the last digit. I elaborate on the variables construction process in Appendix D.

### 2.3  Reduced-Form Evidence<span id="subsec:Reduced-Form-Evidence" data-label="subsec:Reduced-Form-Evidence"></span>

The shape of demand residuals by price provides a test for left-digit biased demand (as in Figure 1). Specifically, focusing on the shape of demand residuals—net of factors such as seasonality, store and product characteristics, promotion mix, and price elasticities—allows to aggregate over more flexible demand structures, such as different elasticities and price distributions for different products.

Figure 2 shows a semi-parametric demand curve. The figure shows the result of regressing log-quantity on price dummies with a rich set of fixed effects (estimation details below). The figure shows estimates of the price fixed-effects for 37 “ground and whole bean coffee” products, which were found to have a similar price elasticity and hence can be plotted together on the same curve. The shape of the demand curve closely resembles that of Figure 1(a), showing drops in demand between dollar digits and an attenuated slope within each dollar digit. To examine all data, I aggregate the residuals net of product-chain level price elasticity which then allows me to combine evidence from products with different price elasticities (slopes).

Corroboration of the model—a sawtooth pattern of residuals—is shown in Figure 3 for 9107 product-chain pairs. The horizontal axis is price and the vertical axis is residualized demand, where each dot is a 10-cent bin of prices. Like the illustration in Figure 1(b), residualized demand is increasing within a dollar-digit and drops across digits. I now turn to a detailed explanation of the generating process of this figure and show that this is a robust pattern.

The test requires estimating the exact shape of demand curves, a process which raises three challenges. Like in other demand estimation exercises, we first care about the overall slope of how quantity changes in response to price changes. Second, unlike other exercises, we need exact demand by precise price since otherwise discontinuities will be blurred. Third, we also require enough variation to separate within-dollar slopes from between-dollars change in demand. These three requirements inform the estimation procedure and data construction, and are elaborated on in Appendix D. First, to estimate demand I use a now common approach of a flexible log-log estimation on a sample of clean prices (e.g., <span class="citation" cites="dellavigna2017uniform hausman1996valuation hitsch2017prices rossi2014even">DellaVigna and Gentzkow (<a href="#ref-dellavigna2017uniform" role="doc-biblioref">2019</a>; <a href="#ref-hausman1996valuation" role="doc-biblioref">Hausman 1996</a>; <a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>; <a href="#ref-rossi2014even" role="doc-biblioref">Rossi 2014</a>)</span>) justified by institutional knowledge of how retail chains set prices—well in advance, with quasi-random sales, and uniformly across stores. Second, the precise price measurement is addressed in the data cleaning process. Third, obtaining enough price variation across dollar digits is satisfied by data selection, and enough variation across price-endings is satisfied because chains use multiple price endings for all products in the sample.

The key remaining identifying assumption is that there is no sorting of *price-endings* according to demand shocks. If products are priced at high-ending prices when demand is expected to be high, and proportionally so at low-ending prices when demand is expected to be low, it will generate the aforementioned sawtooth pattern.[^15] Therefore, the analysis requires the explicit assumption that price-endings are not set in response to shifts in demand. Indeed, neither previous literature nor popular press recommends correlating the price-ending with demand fluctuations. Further, interviews I conducted with retail executives support this assumption: according to them, price levels are determined by costs, competition, and price sensitivity, and price endings are the result of occasional rounding. Therefore, the observed sawtooth pattern of the residuals are characteristics of left-digit biased demand—rather than a result of firms’ deliberate price-endings sorting according to demand shocks.

The above requirements and assumptions lead to the following regressions. I am using the following specification at the *product-chain* level, i.e., I run 9072 separate regressions: 

$$
\begin{align}
\tag{3}
log(Q+1)_{ist}= &\epsilon_{i}logP_{ist} + \alpha_{i0}logP_{c(i)st} + \alpha_{i1}logP_{1(i)st} + \alpha_{i2}logP_{2(i)st} +\\
  &\beta_{is}+\gamma_{i,year(t)}+\delta_{i,month(t)} + \psi_{i, week(t)} + \mu_{i}\text{Sale}_{ist} + \phi_{i}\text{Spell-length}_{ist} + e_{ist}\nonumber
\end{align}
$$

 where $i$ is product-chain, $s$ is store, and $t$ is period. $Q$ is number of units sold, and $P$ is the price. $\epsilon$ captures the product-chain elasticity as the coefficient on log-price. The $\alpha$s capture cross-elasticities, where $logP_{c(i)st}$ is the average log-price of other products of the same product category $c(i)$ in the same store $s$ at the same period $t$, and similarly $1(i)$ and $2(i)$ are the 1st and 2nd most popular items in the category of $i$ (excluding $i$ itself). $\beta$ is a store fixed effect capturing a time-invariant product average demand in a store; $\gamma$ is a year fixed effect capturing product-level shifts in demand; $\delta$ is month-of-year fixed effect capturing product specific seasonality; and $\psi$ is a week-of-month fixed effect capturing micro-seasonality within a month.[^16] Finally, $\mu$ and $\phi$ capture transitory and dynamic effects of transitory sales: $\text{Sale}_{ist}$ is an indicator for a transitory sale (whether a product’s price is lower than the inferred base price in week $t$ in store $s$); $\text{Spell-length}_{ist}$ is the number of consecutive weeks for which the same price was set for product $i$ in store $s$ at week $t$—to address issues of stockpiling and different pricing strategies.

The residuals from these regressions are, by definition, the unexplained component of demand. I take these residuals, $\hat{e}_{ist}$, and calculate a simple average across products, stores, and time, at 10-cent bins.[^17] I annotate the different price bins as $\tilde{p}$ (e.g., $\tilde{p} = \left\{\$2.90, \$2.91,...,\$2.99\right\}$ is one bin): 

$$
\hat{Q}\left(\tilde{p}\right) = \frac{\sum\hat{e}_{ist}\mathbf{1}\left(p_{ist}\in\tilde{p}\right)}{\sum\mathbf{1}\left(p_{ist}\in\tilde{p} \right)}
$$



Figure 3 shows the estimated $\hat{Q}(\tilde{p})$, the average residuals of demand per price bin (10-cent bins). It shows that quantity purchased, netted of price, product, store, sales, and seasonality effects, is increasing within each dollar-digit and drops at dollar crossings.

Next, I conduct several tests with different methods and samples to verify that the findings are robust. First, I show the results from the same procedure as described above, only modifying Specification 3 to use leave-one-out price as instrumental variables (commonly referred to as Hausman instruments). That is, the log-price of a product $i$ in store $s$ at time $t$ is instrumented with the average price of product $i$ at time $t$ but in other stores of the same chain in other markets (other Designated Market Areas (DMAs)). The idea is that changes in prices of the same product in the same chain outside of the DMA reflect changes in costs that are shared across markets but are not associated with shocks to local demand.[^18] The results are shown in Appendix Figure A-1(a). Next, the patterns are robust for other demand structures at the product level—constant semi-elasticity which results from regressing log-quantity on prices rather than log-prices (Appendix Figure A-1(b)), or a flexible 5th degree polynomial in prices (Appendix Figure A-1(c)). Finally, if the model is correct, regressing log-quantity on price and floor(price) incorporates the bias as modeled and should eliminate the sawtooth pattern. Indeed, Appendix Figure A-1(d) shows that parameterization of left-digit bias is a good description since adding the floor of the price as a regressor flattens the residuals (cf. Appendix Figure A-1(c)).

Further, I test whether these discrete drops in demand when the dollar digits change are statistically significant. I regress demand at the UPC-chain level by adding two dummy variables capturing discrete jumps in demand at two round prices—the floor and ceiling of a product-chain’s median price.[^19] For example, if the median price is \$3.42, I estimate discrete changes at \$3 and \$4. Although this estimation is somewhat noisy due to the small number of prices at the product-chain level, it shows that demand drops on average by about 6 to 7 percent when dollar digits change (over and above the price elasticity). Further details on the distribution of drops are shown in Table 2, panel A, and in Appendix Figure A-2.

In summary, sawtooth patterns are exhibited across various specifications, samples, products, and retailers, and are eliminated when the structure of the bias is incorporated into the model. Taken together, these patterns support the existence and soundness of the model and justify a structural estimation.

### 2.4  Structural Estimation of Left-Digit Bias

I now turn to connect the reduced-form evidence with the model by estimating the left-digit bias parameter $\theta$. This is a parameter of interest for multiple reasons. First, it provides a clear interpretation by quantifying the fraction of the cents-component consumers ignore. Second, structural estimation allows to describe the demand curve with a functional form and find (analytical) optimal pricing. Finally, resulting quantification enables to conduct counterfactual exercises.

The left-digit bias parameter is estimated at the product-chain level—I estimate multiple $\theta_{ic}$s where $i$ is UPC and $c$ is chain—for two main reasons. First, an alternative aggregated estimation can lead to a form of statistical aggregation bias by ignoring different price elasticities (and it indeed leads to larger estimates). Second, it allows to explore heterogeneity of the left-digit bias estimates across modules, chains, and products.

I estimate $\theta$ by substituting the perceived price $\hat{p}$ as the explanatory variable instead of price. That is, I run a similar specification to Specification 3 and replace log-price with the price linearly, resulting with the following specification: 

$$
\begin{align}
\tag{3}
    log(Q+1)_{ist}= &\beta_i^{p}P_{ist} + \beta_i^{\lfloor p \rfloor}\lfloor P \rfloor_{ist}+ \alpha_{i0}P_{c(i)st} + \alpha_{i1}P_{1(i)st} + \alpha_{i2}P_{2(i)st} +\\
    &\beta_{is}+\gamma_{i,year(t)}+\delta_{i,month(t)} + \psi_{i, week(t)} + \mu_{i}\text{Sale}_{ist} + \phi_{i}\text{Spell-length}_{ist} + e_{ist}\nonumber
\end{align}
$$

 Since I define the perceived price as $\hat{p} = (1-\theta)p + \theta\cdot (\lfloor p \rfloor + \Delta)$, doing so effectively equates to regressing log-quantity on $\hat{p}$, with the coefficient on $\hat{p}$ being the semi-elasticity.[^20] Therefor, the estimated left-digit bias parameter is 

$$
\hat{\theta} = \frac{\hat{\beta}^{\lfloor p \rfloor}}{\hat{\beta}^p + \hat{\beta}^{\lfloor p \rfloor}}
$$

, where $\hat{\beta}^p$ is the coefficient on the exact price and $\hat{\beta}^{\lfloor p \rfloor}$ is the coefficient on the floor of the price. Standard errors, which are clustered at the store level, are obtained using the Delta-method.[^21]

Because of the high number of estimands, estimation is noisy and calls for some regularization. This a common issue with scanner data estimation, and it has a common solution of Bayesian shrinkage of the estimates (see <span class="citation" cites="dellavigna2017uniform">(<a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>)</span> and <span class="citation" cites="butters2019don">(<a href="#ref-butters2019don" role="doc-biblioref">Butters et al. 2019</a>)</span>). Specifically, I take the most precise estimates—those with below-median standard errors—and calculate their mean and variance, denoted as $\bar{\theta}$ and $Var(\theta)$, respectively. Then, I recalculate each estimated $\theta_{ic}$ as $\tilde{\theta_{ic}} = \frac{Var(\theta)\cdot \theta_{ic} + \sigma^2(\theta_{ic}) \cdot \bar{\theta}}{Var(\theta) + \sigma^2(\theta_{ic})}$. In other words, the estimates are being “shrunk” to a prior with mean $\bar{\theta}$ and variance $Var(\theta)$, a procedure in which the more precise the estimate (the lower its standard error $\sigma(\theta_{ic})$), the lower the weight on the prior.[^22]

Panel B of Table 2 shows the results. The procedure generates estimates at the product-chain level with an average left-digit bias of 0.22 and median of 0.21, with interquartile range of 0.04 to 0.40. The full distribution can be seen in Figure 4. An advantage of the UPC-chain level estimation is the ability to calculate left-digit bias at more aggregated levels—such as across-chains or product-modules. As evident in Table 2 and Figure 4, a significant heterogeneity between chains and modules remains. For example, the interquartile range between chains is 0.17 to 0.25. In the next section, I explore the relationship between the above-mentioned heterogeneity and pricing.[^23]

### 2.5  Exploring Left-Digit Bias Heterogeneity

Product-chain level estimates allow to explore the bias’ correlation with the characteristics of each product and its clients. While the demand-side model makes no assumptions on the source of the bias, correlated factors with left-digit bias can inform us on possible mechanisms that might generate it, or shed light on its source (see also <span class="citation" cites="mace2012impact Jiang2020-to Sokolova2020-wi">(<a href="#ref-mace2012impact" role="doc-biblioref">Macé 2012</a>; <a href="#ref-Jiang2020-to" role="doc-biblioref">Jiang 2020</a>; <a href="#ref-Sokolova2020-wi" role="doc-biblioref">Sokolova et al. 2020</a>)</span>). As this is not at the core of the paper, I defer the analysis and discussion to Appendix F. There, using the characteristics data from the NielsenIQ Consumer Panel, I find that, unlike factors such as buyers’ education, income, or purchase frequency, a higher average price of an item is associated with a stronger bias. For example, over and above the price elasticity, 99 cents seem to get lower weight in the perceived price for a \$7.99 item versus a \$1.99 item.

## 3  Firm Pricing<span id="sec:Firm-side" data-label="sec:Firm-side"></span>

Building on the findings of the demand structure in Section 2, I investigate firms’ pricing response—what it should be and what can describe it in practice. I estimate firms’ beliefs about demand as revealed by their pricing behavior, and also entertain alternative pricing procedures.

### 3.1  Optimal Pricing<span id="sec:Optimal-Pricing" data-label="sec:Optimal-Pricing"></span>

To study pricing, I analyze a model of monopolistic pricing facing left-digit biased demand since it is estimateable and allows me to incorporate the demand analysis. In the existing literature, there are only a few models of firm pricing that relate directly to 9-ending prices (<span class="citation" cites="Basu1997 Basu2006 Stiving">(<a href="#ref-Basu1997" role="doc-biblioref">Basu 1997</a>, <a href="#ref-Basu2006" role="doc-biblioref">2006</a>; <a href="#ref-Stiving" role="doc-biblioref">Stiving 2000</a>)</span>), and for those that do, their predictions for optimal pricing are either only 99-ending prices or none. Another approach, of bounded-rationality models, generates discrete price-setting behavior, but these discrete prices need not be 9-ending (<span class="citation" cites="chen2010limited gabaix2014sparsity matvejka2015rationally">(<a href="#ref-chen2010limited" role="doc-biblioref">Chen et al. 2010</a>; <a href="#ref-gabaix2014sparsity" role="doc-biblioref">Gabaix 2014</a>; <a href="#ref-matvejka2015rationally" role="doc-biblioref">Matějka 2015</a>)</span>). The model in this paper consists of left-digit-biased consumers and monopolistic firms.[^24] Consumers choose a quantity to purchase to maximize utility, but may misperceive the price. Firms price to maximize profits according to their beliefs of consumer misperception.

Consider a monopolist who faces a demand function as in Section 2, $D\left(p;\theta, \Delta \right) = A\hat{p}^\epsilon$, a function of prices and left-digit bias. The firm earns $p$ per unit, and pays a fixed unit cost $c$. Consumers perceive the price as $\hat{p}\left(p;\theta, \Delta \right)$ and choose quantities accordingly. Then, the monopolist’s gross profits (absent fixed costs) are 

$$
\Pi\left(p;\theta, \Delta \right)=D\left(p;\theta, \Delta \right)\cdot\left(p-c\right) = A \hat{p}^\epsilon\cdot\left(p-c\right),
$$

 i.e., demand is driven by the *perceived* price while per unit profits are governed by the *true* price.[^25]

For ease of exposition, I decompose a price $p$ into its decimal basis components, such that, $p=p_{1}+p_{0.1}+p_{0.01}$. For example, $p=3.49=3+0.40+0.09$, so $p_{1}=3$.

The discontinuity in demand when $p \rightarrow p_{1}$ is easy to see. In the limit from below, demand is $A\left(p_{1} + \theta\Delta - \theta\right)^{\epsilon}$ versus $A\left(p_{1} + \theta\Delta\right)^{\epsilon}$ from above. To simplify the solution, assume that prices can be chosen from all real numbers between a natural number and a 99-ending number—$\underset{q_{1}}{\cup}[q_{1},q]\subset\mathbb{R}_{+}$ where $q_{1}\in\mathbb{N}$ and $q=q_{1}+0.9+0.09$. Proofs to the following propositions and corollaries appear in Appendix A.

Solving for optimal pricing yields the following result:

<div id="Proposition:p" class="prop">

**Proposition 1** (optimal pricing formula, for small $\theta$). *For any cost $c$ and parameters $\epsilon$ and $\theta$, find the appropriate .99 ending number $q=\left(q_{1},.9,.09\right)$ such that $c\in\left[\underline{c}_{q},\underline{c}_{q+1}\right]\triangleq\left[q \cdot \left(1+\frac{1}{\epsilon}\right)+\frac{\theta}{1-\theta}\cdot\frac{q_{1} + \Delta}{\epsilon},\:\left(q+1\right)\cdot\left(1+\frac{1}{\epsilon}\right)+\frac{\theta}{1-\theta}\cdot\frac{q_{1}+1+\Delta}{\epsilon}\right]$. Then, the optimal price for that cost $c$ is 

$$
\begin{equation}
    p\left(c;\theta,\Delta,\epsilon\right)=\left\{ \begin{array}{cc}
    q & \text{if }c\in\left[\underline{c}_{q},\overline{c}_{q}\right]\\
    \left(c-\frac{\theta}{1-\theta}\cdot\frac{q_{1}+1+\Delta}{\epsilon}\right)\cdot\frac{\epsilon}{1+\epsilon} & \text{if }c\in\left[\overline{c}_{q},\underline{c}_{q+1}\right)
    \end{array}\right.\tag{6}
\end{equation}
$$

*

</div>

where $\underline{c}_{q}$ and $\underline{c}_{q+1}$ are defined above, and $\overline{c}_{q}$ is defined below as the minimal cost for which it is profitable to price strictly above $q$ ($\overline{c}_{q}$ solves Equations 7 and 8).

The pricing behavior in Equation 6 is different from standard pricing with no-bias in two ways. First, the top case in Equation 6 represents that a region of costs maps to 99-ending prices, and some of these costs would have otherwise be mapped to prices just above 99-ending prices.[^26] Second, the bottom case describes interior solutions as a modified markup rule with an added component driven by the bias. The price is slightly higher than it would have been absent the bias because left-digit bias makes demand less elastic for changes within the same first digit.

To further elucidate Equation 6, I elaborate on the three threshold costs $\underline{c}_{q}$, $\underline{c}_{q+1}$, and $\overline{c}_{q}$. The former two, $\underline{c}_{q}$ and $\underline{c}_{q+1}$, are the costs for which the monopolist’s profit is maximized as an *interior* solution at $q$ and $q+1$, respectively, i.e., where the first order condition is satisfied at 99-ending prices. The image of costs in $\left[\underline{c}_{q},\underline{c}_{q+1}\right]$ is hence prices in $\left[q,q+1\right]$, which allows to plug in $q$ and $q_{1}$ in the two cases in Equation 6. The third threshold, $\overline{c}_{q}$, is the cost for which prices will switch from $q$ to a price in the segment $\left[q_{1}+1,q+1\right]$. At $\overline{c}_{q}$, two conditions are met: (1) the profit is maximized (with an internal solution) on some price $P\in\left[q_{1}+1,q+1\right]>q$; and (2) profits are equal at that price, $P$, and at $q$:[^27] 

$$
\begin{equation}
\overline{c}_{q}=\left\{ \begin{array}{c}
P+\frac{(1-\theta)P+\theta \left(P_{1} + \Delta \right)}{\epsilon\left(1-\theta\right)}\\
\frac{\hat{P}^{epsilon}\cdot P-\hat{q}^{\epsilon}\cdot q}{\hat{P}^{epsilon}-\hat{q}^{\epsilon}}
\end{array}\right.\tag{7}
\end{equation}
$$



<div class="definition">

**Definition 1** (Next-Lowest Price). *The *Next-Lowest Price* $P$ is the lowest price used above a 99-ending price $q$, and is a function of the parameters $\theta$ and $\epsilon$ as defined by the following implicit equation: 

$$
\begin{equation}
    P+\frac{(1-\theta)P+\theta \left(P_{1} + \Delta\right)}{\epsilon\left(1-\theta\right)}-\frac{\left((1-\theta)P+\theta \left(P_{1} + \Delta\right)\right)^{\epsilon}P-\left((1-\theta)q+\theta \left(q_{1} + \Delta\right)\right)^{\epsilon}q}{\left((1-\theta)P+\theta \left(P_{1} + \Delta\right)\right)^{\epsilon}-\left((1-\theta)q+\theta \left(q_{1} + \Delta\right)\right)^{\epsilon}}=0\tag{8}
\end{equation}
$$

*

</div>

This equation is not analytically solvable, but can be easily solved numerically for $P$. Given $P$, we can recover $\overline{c}_{q}$ from either part of Equation 7. The empirical meaning of $P$ is that no prices should be set between $q_{1}+1$ and $P$.

The pricing schedule is illustrated in Figure 5, showing price as a function of cost under left-digit biased demand. The diagonal gray line are prices without bias, and the thick lines are the optimal prices with the bias. The figure demonstrates regions of costs translating to 99-ending prices (some with lower markups than absent a bias), and higher markups for non-bunching prices.

The testable predictions of the model—bunching at 99-ending prices, with asymmetry of missing prices only above the round price thresholds—are the key to taking the model to the data (see also <span class="citation" cites="dube2017monopsony">(<a href="#ref-dube2017monopsony" role="doc-biblioref">Dube et al. 2017</a>)</span>).

<div id="Proposition:cs" class="prop">

**Proposition 2** (Comparative statics of the Next-Lowest Price). *For $\epsilon<-1$, the next-lowest price is lower when demand is more elastic, i.e., $\frac{\partial P}{\partial\left|\epsilon\right|}<0$. For $q_{1}>0$, the next-lowest price is higher when there is more bias, i.e., $\frac{\partial P}{\partial\theta}>0$.*

</div>

Proposition 2 shows that more elastic demand leads to a lower next-lowest price, but this is a result of counteracting forces. The first order effect is that more elastic demand will cause a steeper decline in profits for the same price difference, and hence leads to a lower $P$ to preserve profit indifference.

On the other hand, a higher elasticity means lower markups overall and a shift in the profit curves. After some algebra, the latter can be shown to be a weaker effect.

The second part of Proposition 2 states that higher bias leads to higher next-lowest prices. The effect of higher bias is simpler to understand. Fix some optimal $P$ and consider an increase in $\theta.$ The infra-marginal benefits from changing the price to the lower 99 are now larger (because the perceived gap, $\hat{P} - \hat{q}$, has increased) while the costs of increasing the price above $P$ are lower because of the lower sensitivity of within-left-digit demand. So $P$ must increase.

A corollary is that the right-digits component of the next-lowest price is increasing from one threshold to the next:  

<div id="cor:NLP-by-dollar" class="corollary">

**Corollary 1**. *For $\epsilon<-1$, conditional on $\theta$, the lower digits of the Next-Lowest Price (i.e., $P-P_{1}$) are increasing with the first digits.*

</div>

This corollary means that nominally more expensive products have larger regions of missing prices. For example, for the same parameters of left-digit bias and elasticity, the lowest observed price above \$4 should be \$4.30 and above \$5 should be \$5.32.

Proposition 2 and Corollary 1 show that left-digit bias and price elasticity map into next-lowest prices and excess mass. Therefore, point identification of left-digit bias and elasticity from these price moments is theoretically possible. The parameters have differing effects on the moments of missing prices and excess mass at 99-ending prices, which can be pinned down with some further assumptions.

### 3.2  Other Pricing Procedures

While the model in Section 3.1 prescribes optimal pricing, firms can follow other pricing procedures, and I consider two classes of deviations: “partial incorporation” and “rule-of-thumb rounding”. The first class of deviations, **partial incorporation**, means that firms take left-digit bias into account and use the optimal pricing formula but only sometimes. The motivation for this deviation is that different people or rules set prices at different times, stores, or products. On aggregate, a firm can understand the bias but only incorporate it into pricing in some occasions. The second class of deviations is a model-free occasional price-roundings. It is motivated by price setters who learned that 99-ending prices are good, but are not sure when and why (see also <span class="citation" cites="shlain2018sophistication">(<a href="#ref-shlain2018sophistication" role="doc-biblioref">Strulov-Shlain 2019</a>)</span>). A natural pricing rule is then rounding to a 99-ending price if the price is “close.”

To operationalize partial incorporation pricing, consider a price $p(c; \theta, \Delta, \epsilon)$ from Equation 6. Under partial incorporation, the actual price set is a mixture of that optimal price with probability $\zeta$ and a price that ignores left-digit bias: 

$$
\begin{equation}
    p^\zeta=\left\{ \begin{array}{cl}
        p(c; \theta, \Delta, \epsilon) & \text{with probability } \zeta     \\
        p(c; 0, \Delta, \epsilon)      & \text{with probability } 1 - \zeta
    \end{array}\right.\tag{9}
\end{equation}
$$



In contrast, **rule-of-thumb pricing**, is not based on direct optimization. Instead, I assume that companies believe that potentially “better” prices are 99-ending or 49-ending without employing careful calculation when should they be used (49-ending prices are also prevalent in the data yet are not associated with excess demand, see Figure 1). To match patterns in the data, since not all prices end with 99 or 49, I further allow them to apply that belief only occasionally. Specifically, the price is rounded to 99 or 49 with probability $\xi$, and rounded to the nearest 99-ending if it falls within a $d$-width segment centered at 99 (otherwise rounded to nearest 49); with probability $1 - \xi$, it is set as in the standard case, as if there is no left-digit bias. That is, 

$$
\begin{equation}
    p^{\xi,d}=\left\{ \begin{array}{cc}
        \left\{\begin{array}{cc}
            round(p) - 0.01 & \text{if } \left|p - (round(p) - 0.01)\right| \leq \frac{d}{2}\\
            \lfloor p \rfloor + 0.49 & \text{otherwise}
            \end{array}\right.
             & \text{with probability } \xi     \\
        p(c; 0, \epsilon)      & \text{with probability } 1 - \xi
    \end{array}\right.\tag{10}
\end{equation}
$$



The three procedures—optimal, partial incorporation, and rule-of-thumb—differ in predictions about the shape of the price distribution. While all pricing procedures generate excess mass at 99-ending prices, they differ in the predictions for low versus high price endings. This is illustrated in Figure 5(b), showing the distribution of prices under each pricing procedure (assuming uniform cost distribution). Optimal pricing leads to excess mass at 99-ending prices and missing mass of low-ending prices. The partial incorporation procedure keeps the asymmetry in which there are fewer low-ending prices than high ending, but unlike the optimal pricing procedure, it predicts a positive mass of prices everywhere, and in particular, for low-ending prices (of measure $1-\zeta$). In contrast, the rule-of-thumb procedure leaves a positive mass of prices everywhere, symmetrically pulling prices into 99-ending prices from above and below.[^28]

### 3.3  Pricing Patterns in the Data

Given the large magnitude of left-digit bias in demand, the next step is to examine firms’ pricing behavior in response to the bias. The optimal pricing model predicts: (1) excess mass at 99, (2) missing prices with low price-endings, and (3) more missing prices with higher dollar digits. In contrast, partial incorporation predicts fewer prices with low price endings rather than none at all (changing prediction 2), and rule-of-thumb pricing means symmetric distribution of low and high price-endings. I first examine the stylized patterns in the data to see if they are indeed in-line with these predictions, and which procedure seems most aligned with the empirical patterns.

Figure 6 shows the price-endings histogram for all prices in the final sample across all products and chains. This sample is the same one used for demand estimation, thus being internally consistent. Pricing in that sample should be driven by the estimated demand-side parameters.

First, there is an excess mass at 99: 41 percent of prices indeed end with 99. Further, almost all prices end with 9 as the cent digit—with a share of 87 percent.[^29] Further, there is a noticeable spike at 49-ending prices with 14 percent of the total prices. Note that in contrast, in demand data in Figure 1, there is no excess demand at these 49-ending prices (except, perhaps, at the price bin of \$2.40 to \$2.49).

Second, Figure 6 shows that there are marginally fewer low price endings. There are fewer prices ending with cents component lower than 19, especially for regular prices. However, while there are almost no 09-ending prices (0.08 percent compared with 4.5 percent for 19-ending prices), 3.8 percent of prices end with 00—of which 38 percent are on-sale prices. The different price ending distribution for regular prices versus on-sale prices is noticeable but for simplicity, I ignore it in this paper. Overall, it does not seem the excess mass at 99 is drawn asymmetrically and exclusively from otherwise low-ending prices. This conclusion will be tested formally in the next section.

Finally, Figure 6 masks the heterogeneity of how price endings differ between low and high dollar digits. Under optimal left-digit bias facing pricing, next-lowest prices should increase with the dollar digit if the bias and elasticity are constant. Recall that Appendix F shows correlates of the bias with covariates, finding that the bias is increasing with the price, thus this prediction becomes more pronounced. The increase in next-lowest prices is illustrated in the by-dollar CDF of price endings in Appendix Figure A-3, where the darker lines represent lower prices (lower dollar digit). Indeed, Appendix Figure A-3 shows that the distribution of price-endings is shifting to the right, meaning that for higher dollar digits, there are fewer low price-endings.

### 3.4  Structural Estimation of Pricing Procedures

Firms’ behavior is only partially consistent with patterns of optimal pricing facing the left-digit biased demand found in the data: prices bunch at 99; there are some missing prices with low price endings but without a pronounced asymmetry; and the price-ending distribution is shifting to the right with higher prices as dollar digits increase. I now turn to analyze more granular pricing patterns in order to learn about the pricing procedures of the different chains and in the aggregate.

Optimal pricing given the demand parameters should lead all prices to end at 99, but less than half do. Consider an optimal pricing with left-digit bias of 0.2 and an elasticity of -1.5. With these parameters, "next-lowest prices" are 99. i.e., regardless of the underlying costs, *all* prices should end at 99. Since only 41 percent of actual prices end with 99, 59 percent of prices are dominated (by a lower or higher 99-ending price). Quantifying the effects of this mis-optimization requires a structural interpretation of firms’ behavior.

To quantify the deviation and study its implications, I fit each pricing procedure—optimal, partial incorporation, and rule-of-thumb—to explain the actual price distribution. For each pricing procedure I search for the parameter values that minimize distance between predicted and actual prices. The pricing procedures are “as if” models used to infer the *perceived* left-digit bias levels (and other parameters of partial incorporation and rule-of-thumb pricing) that rationalize retailers’ pricing behavior. That is, I assume that retailers are pricing according to different models, predict prices given the underlying parameters for each procedure, and examine the parameters of each pricing procedure and its goodness of fit. If in Section 2, I estimate the elasticity and left-digit bias that explain *demand* behavior, here I estimate the elasticity, left-digit bias, and other parameters that rationalize *supply* behavior.

The results of these estimates are shown in Table 3, but before discussing the results, I discuss the estimation procedure.

#### 3.4.1  Estimation procedure

As shown in Section 3.1, excess mass and missing prices can identify perceived left-digit bias. This is similar to identification of labor supply elasticity from notches in the tax schedule (see <span class="citation" cites="saez2010taxpayers kleven2013using">(<a href="#ref-saez2010taxpayers" role="doc-biblioref">Saez 2010</a>; <a href="#ref-kleven2013using" role="doc-biblioref">Kleven and Waseem 2013</a>)</span>).[^30] The similarities are that discontinuities lead to bunching. A key component in estimation is figuring which part of the bunched mass is “excess” mass and which masses are missing. To learn those quantities requires creating a counterfactual distribution of the masses absent the notch. The tax literature often relies on that there are no distortions below or far enough above the discontinuities. In contrast, as Proposition 6 shows, in our setting all prices are affected. Therefore, I take a more structural approach that uses the entire price distribution rather than just the excess mass. It requires an explicit assumption of a smooth cost distribution, i.e., that masses at 99-endings are not due to a particular combination of costs and elasticities.[^31] Since each of the models described in Section 3.3 translates cost, elasticity, and perceived left-digit bias, or pricing rules parameters, to prices, a cost distribution predicts the price distribution. I first show in detail how the perceived left-digit bias under the optimal pricing model is identified from the price distribution, and I then discuss the latter pricing procedures.

I estimate the models using simulated minimum distance. I create the empirical density function of prices at 10-cent bins , and do so at several levels of aggregation. For example, I calculate the empirical PDF, the share $S_p$ of each price $p$ set by retailer X between \$1.29 and \$7.89. These price densities are the empirical moments to be matched by the predictive pricing procedures. Aggregating prices at 10-cent bins across products is done to satisfy the need for a smooth price distribution; estimation using Minimum Distance is done to treat outliers (such as 00-ending prices) as random errors under the optimal pricing model, and to identify $\zeta$ in the partial incorporation procedure.[^32] I describe the technicalities of the estimation procedure, with a detailed step-by-step algorithm in Appendix E. The idea behind the estimation is to generate a theoretical distribution of prices given the parameters, $\hat{S}_p$, and search for the parameters that minimize the distance between the empirical distribution $S_p$ and the predicted one—a simulated method of moments estimation. Predicted price densities are simulated given the cost distribution, price elasticity, and left-digit bias. The main insight is that given elasticity and left-digit bias, the cost distribution is a known monotonic transformation of the price distribution, such that non-bunching prices provide a counterfactual shape parameters. Given shape of the cost distribution we now have all the information required to generate the predicted pricing distribution for each parameters set. This is illustrated in Appendix Figure A-4, showing an example of empirical price distribution and the smoothed polynomial fitted on a subsample of the prices. The algorithm then uses the shape of the cost distribution together with perceived left-digit bias and elasticity to create a predicted price distribution and searches for the parameters that minimize its distance from the empirical distribution.

I use the same algorithm to estimate the partial incorporation pricing procedure which assumes that a share $1 - \zeta$ of prices are priced ignoring left-digit bias. That is, given the cost distribution, predicted prices are a mixture of two distributions: prices governed by perceived left-digit bias $\hat{\theta}$ with a weight $\zeta$, and prices set as if there was no bias with weight $1-\zeta$.

Estimating the rule-of-thumb pricing procedure is straightforward. Given the predicted smooth cost (and price) distribution absent left-digit bias, a share $\xi\cdot d$ of counterfactual prices is rounded to match the excess masses at 99-ending prices (and $\xi\cdot(1- d)$ at 49-ending prices).

#### 3.4.2  Estimating multiple models

I estimate several restricted and unrestricted versions of the pricing procedures, and estimate those at the aggregate and at the chain level. First, I estimate the optimal pricing procedure assuming chains know the price elasticity but might have wrong beliefs on the bias, and estimate their perceived left-digit bias. Second, I estimate the partial incorporation procedure assuming that firms know the demand structure correctly, but sometimes choose to ignore it. Third, I allow for both wrong beliefs on left-digit bias and partial incorporation. Finally, I estimate the rule-of-thumb pricing.

Considering that the underlying true elasticity is a key parameter as it impacts the estimated bias, I test the implications of twice-as-elastic demand. The average elasticity is roughly -1.5 with an accompanied left-digit bias of 0.2. However, absent truly random variation in prices, there is a concern that elasticity estimates are biased upward. If that is the case, and maintaining the assumption that price endings are uncorrelated with demand shocks, an actually more elastic demand will also mean that true left-digit bias is proportionally lower. Therefore, to increase credibility of the results, I take a wide range of elasticity estimates as the “truth”—between the average estimate of -1.5 to double that number (-3) with a corresponding updated “true” bias of 0.1.[^33]

I estimate the perceived parameters in multiple ways to mitigate the sensitivity to functional form assumptions and to learn about heterogeneity. To limit the sensitivity of the inferred parameters to incidental assumptions, I use a variety of sub-samples from each chain (namely, I sample different parts of the price distribution and bootstrap those), and I make various assumptions on the counterfactual smooth distribution (i.e., the polynomial degree, the moments used for estimating the shape). For each pricing procedure version and assumed elasticity, I make 16 assumption combinations,[^34] times 300 product-level bootstraps of the underlying price distribution for each.

#### 3.4.3  Results

The results are shown in Table 3 for the aggregate sample. Each row reports the estimated parameters, a 95% bandwidth of estimates, and mean sum-of-squared errors (difference between predicted and empirical moments). If a parameter is assumed rather than estimated it has no estimates bandwidth. Models are ordered according to their average goodness-of-fit.[^35] An example of the empirical moments versus the predicted ones for one sample and one set of assumptions is shown in Appendix Figure A-5.

A few robust findings arise, showing that either there is substantial underestimation and partial incorporation, or that firms use rule-of-thumb pricing. First, firms’ pricing behavior reflects significant underestimation of the true left-digit bias. In Table 3, row (6), assuming firms know the correct elasticity and take the bias into account in all their pricing decisions, I find an estimated bias of 0.0075 \[0.006, 0.009\] instead of 0.2, which is 26 times lower. Even in the extreme hypothetical case assuming the true elasticity is -3, I still find a perceived left-digit bias of 0.032, which is 3 times lower than the hypothetical lower left-digit bias of 0.1 (row 5). However, these models fare worse in terms of fit than those that allow for partial incorporation of the bias. The better fit is driven by allowing for a positive mass with low price endings. In rows (2)–(4), I find that a good description of pricing is one in which the left-digit-bias-led pricing is incorporated in 50 to 60 percent of pricing instances and ignored in the other 50 to 40 percent. Importantly, estimates show that even in instances when the bias is taken into account, the perceived bias is much lower than the true one. For example, assuming an elasticity of -1.5, the incorporation frequency is 61 percent, but the perceived bias conditional on incorporation is 0.017, or 11 times lower than the true bias (Table 3, row 2). Finally, the pricing pattern that best fits the data is the “rule of thumb” pricing, in which firms use 99-ending prices randomly, i.e., not based on profit maximization. It is the best fitting model on average (Table 3, last column), and case by case (Appendix Table A-2). It is best fitting because the price distribution is more symmetric around 99- or 49-ending prices. In 40 percent of pricing instances, a company will round to the nearest 99 or 49 (only counterfactual prices ending between 45 and 55 are rounded to 49 and the rest to 99. See Appendix Figure A-6); in the rest, it will price as if demand is smooth.

#### 3.4.4  Heterogeneity between chains

Interestingly, there is no substantial heterogeneity of pricing procedures and perceived parameters between the 25 chains. Results by chain are shown in Appendix Figures A-6 and A-7. This is perhaps surprising given the large documented between-chain differences in price levels (<span class="citation" cites="dellavigna2017uniform hitsch2017prices">(<a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>; <a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>)</span>) and pricing style (<span class="citation" cites="Ellickson2008-xt">(<a href="#ref-Ellickson2008-xt" role="doc-biblioref">Ellickson and Misra 2008</a>)</span>). While there is variation in the magnitude of the perceived bias and incorporation frequency, they do not differ in a conceptually meaningful way. All firms, except perhaps "9-874", strongly underestimate the bias and only incorporate it partially, with similar magnitudes. Figure 7 shows the average left-digit bias faced by a chain on the horizontal axis against the average perceived left-digit bias on the vertical one. Even under the assumption of highly elastic demand, and allowing for partial incorporation, the perceived bias (conditional on incorporation) is well below the 45-degree line, with a weak slope between chains. Regardless of the left-digit bias a retailer faces—and some face much stronger bias than others—they all price as if the bias is about an order of magnitude smaller than it actually is and similar across chains. Furthermore, at the chain level, 20 out of 25 chains are characterized with “rule of thumb” as the best fitting pricing procedure. Comparing goodness-of-fit of non-nested models does not show which model is “correct,” but it is informative that the “rule of thumb” is frequently selected as better fitting the data, driven by the symmetry of shares of non-99-ending prices.

In summary, firms’ pricing reveals that they under-respond to the bias and pricing mistakes are weakly reduced by incentives. These findings are driven by the propensity to use low-ending prices and 49-ending prices. The analysis quantifies chains’ pricing procedures, allowing to study the implications of actual pricing against the estimated structure of demand. The next section studies these implications.

## 4  Effects on Profits and Welfare<span id="sec:Counterfactuals" data-label="sec:Counterfactuals"></span>

Left-digit bias and firms’ response to left-digit bias jointly affect welfare. Left-digit bias of consumers has direct effects on *demand* conditional on prices, and the perceived left-digit bias of firms has further effects on *pricing* itself. Together, these forces affect firm profits, consumer surplus, and deadweight loss.

I examine two counterfactuals to study these effects: the effects of left-digit bias levels, and the effects of the *sub-optimal* pricing procedures. First, I study the effects of the magnitude of left-digit bias itself, assuming firms optimize. Second, I fix the bias level and study the consequences of underestimation of the bias by the pricing firm. The main findings from these exercises are that, (1) through its effect of lowering prices, left-digit bias has ambiguous effects on welfare, and might even increase consumer surplus and lead to a more efficient outcome; (2) firms lose a few percent of gross profits by underestimating the bias, with small effects on consumer surplus.

The first-order effects of left-digit bias on demand levels are driven by the non-identified $\Delta$ (recall, the perceived price is $\hat{p}=\left(1-\theta\right)p+\theta\left(\lfloor p\rfloor+\Delta\right)$). To illustrate why, consider the cases of $\Delta=0$ and $\Delta=0.99$. If $\Delta=0$, then perceived prices are lower, and hence demand and profits are higher everywhere; while if $\Delta=0.99$, demand and profits are lower. However, $\Delta$ cannot be inferred from the demand nor supply estimations. Since this is an untestable assumption, I focus on comparative statistics conditional on various levels of $\Delta$, and highlight those that hold regardless of its level.

Unlike the demand effects, *pricing* decisions are insensitive to $\Delta$, and are a function of what the firm perceives left-digit bias to be, i.e., $\hat{\theta}$.[^36] Conditional on the perceived left-digit bias $\hat{\theta}$, the true bias, $\theta$, does not affect prices. A price governed by $\hat{\theta}>0$ versus $\hat{\theta}=0$ can be higher (e.g., 4.29 instead of 4.20) or lower (e.g., 3.99 instead of 4.20). These mixed movements of prices are key to understanding the overall effects.

Together, the demand and pricing effects lead to distortions in consumers’ choice and firms’ performance.

### 4.1  The effects of left-digit bias $(\theta>0)$

Consumers’ left-digit bias creates opportunities (or constraints if $\Delta=0.99$) for the firm since it distorts perceived prices, but comes at a cost for consumers as consumption distortions. The net effect, on both consumers and deadweight loss, is inherently undetermined due to the often opposing effects of excessive consumption at lower prices. Appendix G derives these quantities.

The effects on prices, consumer surplus, and deadweight loss are illustrated in Figure 8. The figure shows equilibrium prices and quantities comparing $\theta>0$ to $\theta=0$. The key idea in interpreting the figure is that welfare is governed by the *true* demand curve, prices, and costs even if prices are perceived with distortion. Assume first that $\Delta=0$ as in Figure 8, panel A. The no-bias price point is $x$, while under a bias of $\theta>0$, the equilibrium price can either be the 99-ending price below, $y$, or a higher price, $y'$. In the former, consumers enjoy the lower price $p(y)$ and purchase more of it, leading to an increase in consumer surplus represented by the gray trapezoid; but consumers over-consume because $\hat{p}(y)<p(y)$, leading to a transfer of surplus from consumers to firms, represented by the triangle. Therefore the overall consumer surplus effect of a lower price depends on which effect dominates, which is a function of parameters and cost distribution. However, the price may actually go up, as in $y'$, and in which case, consumers are unequivocally worse off. Appendix Figure A-8 shows that the average price goes down with stronger left-digit bias. Deadweight loss is also ambiguous in sign since the overall quantity sold increases for prices at 99-ending prices (as in $y$) but decreases if prices increase due to the bias (as in $y'$).[^37]

Importantly, $\Delta$ interacts with the effects of price distortions. To see why, note that a stronger $\theta$ leads to more 99-ending prices. But if $\Delta=0$ then a 99-ending price is the most distorted perceived price, while if $\Delta = 0.99$ then a 99-ending price is perceived correctly.

That is, two forces create ambiguity about the effects of stronger left-digit bias. First, the effect of left-digit bias reducing the price level may counteract the increased distortion. Second, $\Delta$ interacts with the price-level effects. Therefore, the overall effects of an increase in left-digit bias are undetermined.

### 4.2  The effects of firms underestimating the bias $(\hat{\theta}<\theta)$

Now consider the findings of Section 3, in which firms underestimate the bias and follow other pricing procedures. Quantifying these effects is crucial because a plausible explanation of the existence of these pricing procedures is that they are not consequential to the bottom line.[^38] Fundamentally, if the firm ignores the bias, then there are no price effects but only consumption distortions for consumers. Pure distortions, of course, unambiguously harm consumers (point $z$ in Figure 8). In contrast, an underestimated bias that is not zero also leads to price changes. As in the previous subsection, the effects on consumer surplus and deadweight loss are mixed.

By definition, pricing at the non-optimal price lowers profits. I simulate two sets of prices—optimal and actual. For optimal prices I simulate prices based on the model with estimates from the demand side as “the truth”. For the actual pricing simulations I use the descriptive pricing procedures estimates from Section 3.4, with $\hat{\Theta}$ as the set of pricing procedures parameters of perceived left-digit bias, partial incorporation, or rule-of-thumb parameters. I compare profits between the optimal and actual price distributions. Namely, I calculate firm profits under the assumptions that price setting $p(\ldots,\hat{\Theta})$ is governed by pricing procedures $\hat{\Theta}$, and demand $D(\ldots,\theta)$ is determined by the true bias $\theta$ (I further assume that the firm knows the true price elasticity $\epsilon$ and focal price ending $\Delta$). Profits are then demand times price minus costs, integrated over the cost and parameters distributions: 

$$
\Pi=\int D\left(p\left(c;\epsilon,\Delta,\hat{\Theta}\right);\epsilon,\Delta,\theta\right)\cdot\left(p\left(c;\epsilon,\Delta, \hat{\Theta}\right)-c\right)dF\left(c,\epsilon,\theta,\Delta,\hat{\Theta}\right).
$$



Table 4 shows gross profits lost by pricing according to $\hat{\Theta}$ relative to the profits generated by pricing according to $\theta$. The results are shown for different distributions of elasticity, left-digit bias, incorporation, rule-of-thumb pricing, and perceived left-digit bias parameters. Panel A shows profits lost under different pricing procedures corresponding to the estimated scenarios in Table 3 (and assuming $\Delta = 0$). Profits are 0.6 to 4.1 percent lower relative to the case in which the firm prices according to the true parameters. In panel B, I include additional scenarios, allowing for heterogeneity of the true or perceived left-digit bias and elasticity. I also consider the maximal loss in which the firm were to ignore left-digit bias in its pricing. Finally, I consider the effects when a firm sells two substitute products with a cross-elasticity of 0.1. These scenarios lead to similar magnitudes of relative lost profits. In Appendix Table A-3, panel A, I repeat the same exercise for the case in which there is additional left-digit bias on the dime digit versus the cent digit (and assume the firm knows that); in panel B, I repeat the exercise for the case of $\Delta = 0.99$, meaning that prices are perceived as higher than they are. The effects on profits are largely unaffected due to additional bias, and they are somewhat weaker if consumers round up but are still on the same magnitude (losses of 0.74 to 2.2 percent). That is, under a broad range of assumptions, chains forgo a few percent of profit because their pricing does not match the demand structure they face.

The effects on profits, of a few percent of loss, are substantial in magnitude. If, as in <span class="citation" cites="montgomery1997creating">Montgomery (<a href="#ref-montgomery1997creating" role="doc-biblioref">1997</a>)</span>, operating margins are about 12 percent, it means that the firm is losing 5 to 34 percent of operating profits by underestimating the bias. While these numbers are large, the conclusions are supported in other papers. Following circulation of a previous version of this paper, <span class="citation" cites="hilger2018heuristic">Hilger (<a href="#ref-hilger2018heuristic" role="doc-biblioref">2018</a>)</span> conducted the same empirical exercise on proprietary online subscriptions of private vendors and finds similar effect sizes, and <span class="citation" cites="ListPope">List et al. (<a href="#ref-ListPope" role="doc-biblioref">2023</a>)</span> find similar results for a large marketplace firm.

Table 4 and Appendix Table A-3 also show that effects on consumer surplus are potentially large but depend on the unobservable $\Delta$. Therefore, the sign of the effects on consumer surplus is ambiguous. It seems that for the assumed parameters and costs, the effects are negative and large in the most part. However, when consumers round up (Panel B of Appendix Table A-3), the sign indeed flips. Since $\Delta$ is not identifiable, the effects on consumer surplus remain unknown. Nonetheless, it is interesting that consumers are not necessarily harmed by firms responding to their biases, nor necessarily helped by firms under-responding to their biases.

While the model of monopolistic pricing is simple, the exercise is internally consistent and shows low sensitivity to many assumptions. The magnitude of the effects is robust and economically meaningful.

### 4.3  Discussion<span id="sec:Discussion" data-label="sec:Discussion"></span>

How can it be that firms concurrently respond to the bias and yet stop short of fully optimizing?

One alternative is that there is no discrepancy, and the model is wrong. For example, if the bias is endogenous to pricing, or if the model is missing something fundamental about market conduct. Another alternative is that firms are making a consistent mistake even though they try to optimize.

One limitation of the model is the assumption of exogeneity of parameters, assuming that consumers will not be differently biased if the price distribution change. Instead, perhaps, $\theta$ and $\Delta$ are endogenous to the price distribution such that if all prices were to end at 99 as the estimation suggests, the bias would have become much lower. Note, however, that from a rational inattention standpoint the opposite should hold for $\theta$—if all prices end with 99, there is no point in paying attention to the rightmost digits and $\theta\rightarrow 1$. In contrast, the focal price ending $\Delta$ is more likely to change in this alternative model. That is, if the price distribution shifts toward high price-endings, the focal price-ending $\Delta$ will increase and in turn suppress demand. Yet, it is reasonable to assume that the firm is a “$\Delta$-taker,” meaning that the focal price-ending is not store-contingent. In this case, and even in the case in which firm’s own pricing has low effect on $\Delta$, the optimal pricing is as stated above. Indeed, even large sophisticated firms selling only a handful of products, such as smartphones (Samsung, Apple), or subscriptions (Netflix, Amazon Prime), use 99-ending prices for their small set of products. If there were cases of endogenous $\Delta$, these will be it, which should have led to a different distribution of price endings. Finally, left-digit bias might be driven by long-term human learning processes of mental number representation and encoding, which are also unlikely to be affected by a few firms’ pricing decisions. However, I do not attempt to predict what will happen if all prices everywhere were to end in 99. That is, I do not argue that if all firms were to follow the paper’s recommendations left-digit bias would remain the same, but I do argue that in the current situation individual firms are making a costly mistake.

Another explanation is that the optimal pricing model is simplistic. First, the model simplifies competitive forces to enter through the price elasticity. A model of pure price competition with left-digit biased consumers also leads to missing prices as shown in Appendix B, but it is hard to take to the data. Insofar as elasticity is a good approximation for the strength of competition between retailers, it does reduce the ranges of missing prices. However, as shown in Section 3.4, we need to believe that chains think demand is extremely elastic (many times more than reflected in demand estimation) in order to think that firms price according to the correct level of left-digit bias. Further, since optimal response to the bias lowers the average price level (see Appendix Figure A-8), the optimal response does not hinder between-chain competition over prices. A second limitation regards substitution between products within a store. Consider the case of a multi-product monopolist, as retailers are. Keeping same-price elasticity and left-digit bias fixed, substitution between products leads to *higher* next-lowest prices. This result holds whether the other product is more or less elastic, and whether its cost is higher or lower (see Appendix C which solves a two-product monopolist problem and simulates price distributions). The conclusion is that adding cross elasticities to the counterfactual analysis is likely to make the discrepancy between the predicted and the observed retailers’ behavior even *stronger*, though possibly making the effects on profits somewhat smaller (rows 13-15 in Table 4).

The third explanation, which I find more plausible, is that firms follow heuristics rather than purely optimizing. I was able to interview three chief executives in various retail chains. They were in charge of pricing and pricing strategy in several of the United States’ largest chains. Although their pricing strategies were quite different, their reasoning of 99-pricing was similar: There is a belief in the industry that \$2.99 is perceived as less than \$3.00, and although they themselves are not sure if that is correct, there is a lot of “inertia”/“legacy”/“copycat behavior.” In terms of the model, they do believe there may be some left-digit bias, but think it is not meaningful and hence do not incorporate it quantitatively into their pricing decisions. Their descriptions of what they actually do are more heuristic in nature: when the “absent-bias” desired price point is close to 99, they sometimes round to 99, or if their own past price or competitors’ prices are 2-something, they will not want to cross to 3-something. These lines of reasoning imply a heuristic approach to pricing.

These pricing heuristics can create bunching and missing prices while being consistently wrong. Indeed, prices are more easily explained by the partial incorporation or rule-of-thumb pricing procedures. To see how heuristics are not enough, note that it makes intuitive sense that an absent-bias price of \$2.00 should be adjusted to \$1.99, but it might be less clear how to adjust \$2.50. Further, not only is it more intuitive to make small changes in prices, but the impact on profits is larger for the small changes which makes complete experimentation and learning less likely. [^39] So, given the counter-intuitive nature of big adjustments in price, and considering the relatively lower gains of big adjustments (masked in fluctuations in demand in real data), it seems reasonable that firms would stop shy of full adjustment. Making the full adjustment requires either “brave” and large scale experimentation with prices, or a rigorous analysis with a quantitative model-based decision making.

A companion paper, <span class="citation" cites="shlain2018sophistication">Strulov-Shlain (<a href="#ref-shlain2018sophistication" role="doc-biblioref">2019</a>)</span>, analyzes a policy reform and finds support for fundamental misunderstanding of left-digit bias. Following a reform, firms had to change prices and became increasingly likely to use low-ending prices. The main argument is that firms try to optimize but stop short of full optimization, probably due to partial learning. Partial learning can sustain either sub-optimal model-free decision making or beliefs in a wrong model used for decision making in the long-run.

## 5  Conclusions<span id="sec:Conclusions" data-label="sec:Conclusions"></span>

In this paper I argue that a model of left-digit biased consumers and partially-optimizing firms offers a better description of retail data than the standard assumptions over unbiased consumers and sophisticated firms. Consumers exhibit substantial left-digit bias in everyday choices while shopping at supermarkets. The supermarkets, in response, are using 99-ending prices which indeed lead to higher profits. However, retailers also seem to underestimate the extent of left-digit bias and misunderstand its source and structure. I find that firms do better than if they were to price as if there was no bias at all, but far from optimal. I estimate that the chains lose 0.6 to 4 percent of gross profits from such deviations with ambiguous effects on consumer surplus.

One limitation of the study is that it is confined to a specific setting and price level—single dollar-digit items in U.S. supermarket chains. However, I cover a large and arguably representative sample of products and chains. Left-digit bias was found in other domains and price levels (e.g., <span class="citation" cites="repetto2017price JonesShlain">(<a href="#ref-repetto2017price" role="doc-biblioref">Repetto and Solis 2018</a>; <a href="#ref-JonesShlain" role="doc-biblioref">Jones and Strulov-Shlain 2021</a>)</span> for tens- and hundreds-of thousands and millions), but it is indeed rare to observe high prices ending with 99 cents. A study that allows for finer, less parametric, treatment of digits can be interesting for future research.

Another limitation is that the data used have clear issues—no direct measures of prices, no random variation, and no information on what prices were displayed to consumers among other marketing techniques. I believe that the data cleaning procedures deal with the systematic concerns, and that noise is absorbed by the large number of estimates. Further, a previous version (<span class="citation" cites="Strulov-Shlain2019-mn">(<a href="#ref-Strulov-Shlain2019-mn" role="doc-biblioref">Strulov-Shlain 2022</a>)</span>) used completely different data and reached similar estimates of left-digit bias, and so did a separate group of authors using data from an online marketplace (<span class="citation" cites="ListPope">(<a href="#ref-ListPope" role="doc-biblioref">List et al. 2023</a>)</span>).

Left-digit bias is an acknowledged yet underestimated force in the academic and public discourse. Its effects go beyond prices and profits documented here and elsewhere. Left-digit bias represents a distortion of number processing, and since numbers are ubiquitous to decision making in multiple domains, it has far and wide effects. For example, because left-digit bias leads to price discretization, it can cause price stickiness (<span class="citation" cites="nakamura2008five">(<a href="#ref-nakamura2008five" role="doc-biblioref">Nakamura and Steinsson 2008</a>)</span>; <span class="citation" cites="eichenbaum2014frequent">(<a href="#ref-eichenbaum2014frequent" role="doc-biblioref">Eichenbaum et al. 2014</a>)</span>) and affect tax pass-through (<span class="citation" cites="conlon2016discrete">(<a href="#ref-conlon2016discrete" role="doc-biblioref">Conlon and Rao 2016</a>)</span>). Further, since it affects number perception in general, left-digit bias distorts negotiation outcomes (<span class="citation" cites="Jiang2020-to">(<a href="#ref-Jiang2020-to" role="doc-biblioref">Jiang 2020</a>)</span>), affects education attainment via tests retakes (<span class="citation" cites="Goodman2020-lp">(<a href="#ref-Goodman2020-lp" role="doc-biblioref">Goodman et al. 2020</a>)</span>), or credit scores via credit monitoring (<span class="citation" cites="Fong2021-tf">(<a href="#ref-Fong2021-tf" role="doc-biblioref">Fong and Hunter 2022</a>)</span>).

The existence and magnitude of left-digit bias, given this paper and other recent papers, is well documented but there are some promising avenues for future research. First, $\Delta$ is an unknown with first order effects on welfare. Second, future research can delve deeper into what might affect the bias magnitude (e.g., <span class="citation" cites="Sokolova2020-wi">(<a href="#ref-Sokolova2020-wi" role="doc-biblioref">Sokolova et al. 2020</a>)</span>), or use left-digit bias as a tool to study other phenomena (e.g., the examples above, or <span class="citation" cites="shlain2018sophistication">Strulov-Shlain (<a href="#ref-shlain2018sophistication" role="doc-biblioref">2019</a>)</span> on how firms learn and make decisions).

This paper serves as an example of large and experienced firms making a persistent mistake. Chains set prices that are potentially driven by wrong beliefs about the parameters of demand, but more likely because they have the wrong model in mind, if they have any model. The assumption of firms optimization should be further scrutinized.

</div>

<figure>
<div class="center">
<p><span id="fig:fig2-main-illustration-of-demand-residuals" data-label="fig:fig2-main-illustration-of-demand-residuals"></span></p>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/Fig1a.png" alt="Illustration: Demand with left-digit bias" />
<figcaption aria-hidden="true">Illustration: Demand with left-digit bias</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/Fig1b.png" alt="Illustration: Residualized demand from log-log regression with left-digit-biased demand" />
<figcaption aria-hidden="true">Illustration: Residualized demand from log-log regression with left-digit-biased demand</figcaption>
</figure>
</div>
<p><span>The figures illustrate simulated demand curves under a model of left-digit bias. The top figures show simulated log(quantity)-price demand curves. Colors represent different dollar digits. The dashed gray line is the curve of best fit from a logQ~logP regression. The bottom figures show the residualized demand by price—actual demand minus predicted demand. The right figures are for left-digit biased demand with $\theta=0.16$, and the left figures are for the standard case of no bias, $\theta=0$.</span></p>
<figcaption>Figure 1: Illustration: Demand and residuals with and without left-digit bias</figcaption>
</figure>

<figure id="fig:fig1-main-demand-37-products">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig2_Non-parametric-demand-module-1463---37-products.png" alt="Figure 2: Demand curve of 37 products, exhibiting drops at dollar digits" />
</div>
<p><span>The figure shows a non-parametric demand curve. Data are for 37 unique products with similar elasticities (between -1.35 and -1.65) from the module “ground and whole bean coffee.” Each dot is the estimand from regressing log-quantity sold on a 10-cent dummy (e.g., $4.90–$4.99), controlling for prices of competing products, and fixed-effects which are the interactions between upc-chain and store, month-of-year, week-of-month, last digit, and promotional flags. Standard errors are clustered at the store level, and opaqueness in the figure is inverse to standard errors.</span></p>
<figcaption>Figure 2: Demand curve of 37 products, exhibiting drops at dollar digits<span id="fig:fig1-main-demand-37-products" data-label="fig:fig1-main-demand-37-products"></span></figcaption>
</figure>

<figure id="fig:fig3-main-demand-residulas-ols">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/residuals-ols.png" alt="Figure 3: Sawtooth patterns of residualized demand by price" />
</div>
<p><span>The figure plots demeaned log-demand by price, residualizing upc-chain level price elasticity, seasonality, cross elasticities, store fixed effects, and promotion effects. Each of the dollar digits is represented by a different color. The size of each circle represents the number of observations. Within-dollar linear fits, weighted by number of observations, are added as solid lines. Plotted fixed effects estimated at 10-cent bins (e.g., $3.90–$3.99).</span></p>
<figcaption>Figure 3: Sawtooth patterns of residualized demand by price<span id="fig:fig3-main-demand-residulas-ols" data-label="fig:fig3-main-demand-residulas-ols"></span></figcaption>
</figure>

<figure id="fig:fig4-main-thetas-histograms">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig4_theta-semi-estimates.png" alt="Figure 4: Histogram of product-level left-digit bias estimates from drops in demand at the dollar-digit" />
<p><span>The figure shows histograms of left-digit bias shrunk estimates from regressing log(quantity) on the perceived price and controls (details in Section 3.4). The light-grey background highlights thetas (LDB) of 0 to 1. Inside textbox displays the level at which left-digit bias is aggregated—chain, module, module-by-chain, and product.</span></p>
<figcaption>Figure 4: Histogram of product-level left-digit bias estimates from drops in demand at the dollar-digit<span id="fig:fig4-main-thetas-histograms" data-label="fig:fig4-main-thetas-histograms"></span></figcaption>
</figure>

<figure id="fig:fig5-main-Illustration-of-price-schedule">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figure5_both-panels.png" alt="Figure 5: Illustration of the optimal price schedule" />
</div>
<p>Panel A: The thick lines in different colors illustrate optimal prices of a monopolist facing constant elasticity demand with left-digit biased consumers, displayed as function of cost. The thin gray line represents the no-bias counterfactual where $p=c\frac{\epsilon}{\epsilon+1}$. The horizontal sections of the thick lines are the 99-ending prices, which are the optimal prices for regions of costs.</p>
<p>The lowest cost that translates to a 99-ending price is when this cost is the interior solution at 99, and the highest cost is when there is profit indifference between 99 and the next-lowest price. The resulting ranges of missing prices are highlighted by vertical arrows. Panel B: Illustration of the resulting price distributions with uniform costs for different pricing procedures. From top to bottom: optimal pricing (matches panel A); with partial incorporation; with rule-of-thumb pricing.</p>
<figcaption>Figure 5: Illustration of the optimal price schedule<span id="fig:fig5-main-Illustration-of-price-schedule" data-label="fig:fig5-main-Illustration-of-price-schedule"></span></figcaption>
</figure>

<figure id="fig:fig6-main-price-endings-histogram">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig6_histogram-clean-prices.png" alt="Figure 6: Pricing response: Price-endings distributions" />
<p><span>The figure shows the price-endings histogram of cleaned Nielsen data across 24 chains (77.4 million observations, see Table 1 for more details). Green bars represent on-sale prices, while purple bars represent regular prices. Main patterns are excess mass at 9- and 99-ending prices, and some missing prices at low price endings.</span></p>
<figcaption>Figure 6: Pricing response: Price-endings distributions<span id="fig:fig6-main-price-endings-histogram" data-label="fig:fig6-main-price-endings-histogram"></span></figcaption>
</figure>

<figure id="fig:fig7-main-demand-vs-supply-estimates-thetas">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig7_demand_vs_supply_thetas.png" alt="Figure 7: Estimated supply-perceived LDB vs. estimated LDB" />
</div>
<p><span>The figure plots firms’ estimated perceived left-digit bias against the estimated left-digit bias from demand. The dotted line represents 45-degree line. The plot displays estimations using four different assumptions regarding the pricing procedure, each represented by a different shape and color. Each point is the estimated perceived left-digit bias for each chain by specification. Vertical lines span the 2.5% and 97.5% estimates from 300 cluster-bootstraps of the moments at the UPC-Chain level.</span></p>
<figcaption>Figure 7: Estimated supply-perceived LDB vs. estimated LDB <span id="fig:fig7-main-demand-vs-supply-estimates-thetas" data-label="fig:fig7-main-demand-vs-supply-estimates-thetas"></span></figcaption>
</figure>

<figure id="fig:fig8-main-Ilustration-of-welfare">
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig8_welfare_figures.png" alt="Equilibrium outcomes with \(\Delta=0\)" />
<figcaption>Equilibrium outcomes with $\Delta=0$</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/fig8_welfare_figures.png" alt="Equilibrium outcomes with \(\Delta=0.99\)" />
<figcaption>Equilibrium outcomes with $\Delta=0.99$</figcaption>
</figure>
<p>The figures describe the optional equilibrium quantities and prices under different levels of left-digit-bias and firm perception of the bias. Point $x$ is the solution in the standard no-bias case, on the solid gray no-bias demand line. The no-bias demand line captures the true underlying valuation of the product. In contrast, the dotted lines show the demand under the perceived price $\hat{p}=\left(1-\theta\right)p+\theta\left(\lfloor p\rfloor+\Delta\right)$. Panel A shows the biased demand when the focal price-ending is 0, and hence demand is higher everywhere; while panel B shows the biased demand when the focal price ending is 99. Points $y$ and $y'$ describe the new possible equilibrium outcomes when there is left-digit bias $\theta=\hat{\theta}>0$. Point $y$ is the outcome when the optimal price is the lower 99-ending price, and point $y'$ is the outcome for interior price updating. Finally, point $z$ is the outcome when there is bias $\theta>0$, but the firm prices as if there is no bias, $\hat{\theta}=0$.</p>
<p>Consumer surplus is the area between true demand and the price for all quantity sold. If there is over-consumption (as in point $y$ of panel A), where the price is higher than true demand, this is negative consumer surplus. Producer surplus, or firm profits, is the area between the price and marginal cost for all quantity sold. Deadweight loss is the area between true demand and marginal cost for all unsold quantity in which demand is higher than cost.</p>
<figcaption>Figure 8: Illustration of welfare effects<span id="fig:fig8-main-Ilustration-of-welfare" data-label="fig:fig8-main-Ilustration-of-welfare"></span></figcaption>
</figure>

<div class="centering">

<div id="tab:Summary-Statistics_updated">

|                                |            |              |            |
|:-------------------------------|:----------:|:------------:|:----------:|
| 2-4                            |            |              |            |
|                                |    Full    | Clean stores |   Clean    |
|                                |   \(1\)    |    \(2\)     |   \(3\)    |
| 2-4                            |            |              |            |
| Observations (Millions)        |  5177.60   |    181.56    |   77.87    |
| Products                       |   189722   |     6187     |    3475    |
| Stores                         |    3602    |     1953     |    1502    |
| Weeks                          |    730     |     730      |    730     |
| Chains                         |     34     |      25      |     24     |
| Product-Chain                  |   979092   |    18486     |    9107    |
| Total Dollar Sale (\$Billions) |   147.73   |    10.49     |    4.29    |
| Total Units Sold (Billions)    |   51.19    |     4.06     |    1.18    |
| First Date                     | 2006-01-07 |  2006-01-07  | 2006-01-07 |
| Last Date                      | 2019-12-28 |  2019-12-28  | 2019-12-28 |
| Average Price                  |    4.27    |     4.08     |    4.84    |
| Share on-sale                  |    N/A     |     N/A      |    0.16    |
| Share 99-ending                |    0.32    |     0.33     |    0.41    |
| Share 9-ending                 |    0.69    |     0.78     |    0.87    |
| Share 0-ending                 |    0.16    |     0.12     |    0.07    |

Table 1: Summary Statistics and Data Selection

</div>

</div>

The table presents summary statistics for the NielsenIQ scanner data. Column (1) is the initial data set of the 34 chains with high data quality, and stores and products with long enough presence in the data. Column (2) shows the sample after keeping product-stores with few price-endings with 1, 2, or 3 cents. Column (3) is the main sample used in the paper for the pricing analysis.

<div class="landscape">

<div class="centering">

<div id="tab:Estimates-of-drops-thetas">

<table>
<caption>Table 2: Estimates of drops and left-digit bias parameter</caption>
<tbody>
<tr>
<td colspan="2" style="text-align: left;"></td>
<td style="text-align: center;">Mean</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">Number of</td>
<td colspan="3" style="text-align: center;">Percentile</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">estimate</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">estimates</td>
<td style="text-align: center;">25th</td>
<td style="text-align: center;">median</td>
<td style="text-align: center;">75th</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;"><em>Panel A: Drops in demand (% change)</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(1)</td>
<td style="text-align: left;">Chain</td>
<td style="text-align: center;">-6.61</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">25</td>
<td style="text-align: center;">-8.68</td>
<td style="text-align: center;">-6.83</td>
<td style="text-align: center;">-3.34</td>
</tr>
<tr>
<td style="text-align: left;">(2)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">-6.36</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">41</td>
<td style="text-align: center;">-8.27</td>
<td style="text-align: center;">-6.40</td>
<td style="text-align: center;">-4.73</td>
</tr>
<tr>
<td style="text-align: left;">(3)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">-6.24</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">872</td>
<td style="text-align: center;">-12.21</td>
<td style="text-align: center;">-6.10</td>
<td style="text-align: center;">-0.62</td>
</tr>
<tr>
<td style="text-align: left;">(4)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">-7.28</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">3206</td>
<td style="text-align: center;">-14.79</td>
<td style="text-align: center;">-6.43</td>
<td style="text-align: center;">1.33</td>
</tr>
<tr>
<td style="text-align: left;">(5)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">-6.62</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">13760</td>
<td style="text-align: center;">-16.85</td>
<td style="text-align: center;">-5.74</td>
<td style="text-align: center;">4.49</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;"><em>Panel B: Left-digit Bias Estimates</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(6)</td>
<td style="text-align: left;">Chain</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">25</td>
<td style="text-align: center;">0.17</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;">0.25</td>
</tr>
<tr>
<td style="text-align: left;">(7)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">0.21</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">41</td>
<td style="text-align: center;">0.17</td>
<td style="text-align: center;">0.21</td>
<td style="text-align: center;">0.28</td>
</tr>
<tr>
<td style="text-align: left;">(8)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">869</td>
<td style="text-align: center;">0.11</td>
<td style="text-align: center;">0.21</td>
<td style="text-align: center;">0.31</td>
</tr>
<tr>
<td style="text-align: left;">(9)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">3196</td>
<td style="text-align: center;">0.06</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">0.36</td>
</tr>
<tr>
<td style="text-align: left;">(10)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">7900</td>
<td style="text-align: center;">0.04</td>
<td style="text-align: center;">0.21</td>
<td style="text-align: center;">0.40</td>
</tr>
</tbody>
</table>

</div>

</div>

Panel A shows distributions of changes-in-demand at dollar crossing, and panel B shows the distribution of left-digit bias estimates. Changes in demand are estimated as discrete breaks in demand at the upc-chain median price’s dollar digit and the digit above it (for example, if the median price is \$3.42, it will have drops at \$3 and \$4). The numbers in column titled “Number of estimates” may be larger due to the doubling effect (e.g., the number of estimated drops is larger than the number of upc-chains). The estimates describe the discontinuous change in demand at these thresholds. For example, a mean estimate of -6.61 means that demand drops on average by 6.61% when the dollar digit changes, above and beyond the price sensitivity. All rows display shrunk estimated drops at the upc-chain-digit level, aggregated at different levels. Row (1) shows estimated drops in demand averaged at the chain level; row (2) is averaged at the module level; row (3) is averaged at the module-chain level; row (4) shows product-level estimates; and row (5) shows the underlying upc-chain level estimates.

Panel B shows estimates of left-digit bias and their distributions. For example, a mean estimate of 0.22 means that the difference between a 99-ending price and the round price above is perceived as about 22 cents difference. Rows display averaged Left-digit bias based on upc-chain level estimates. Row (6) averages estimates at the chain-level; row (7) averages at the module level; row (8) is averaged to module-chain; row (9) is at the upc level (across chains); and finally, row (10) shows the underlying upc-chain level shrunk estimates.

Appendix Table A-1 displays the equivalent estimates estimated directly at the various levels (chain, module, etc.)—both raw and shrunk.

</div>

<div class="landscape">

<div class="centering">

<div id="tab:perceived-parameters-form-behavior">

|  |  |  |  |  |  |  |
|:---|:---|:--:|:--:|:--:|:--:|:--:|
| 2-7 |  |  |  |  |  |  |
|  | Specification | Elasticity | Perceived LDB | Frequency of LDB | Rule-of-thumb | Goodness |
|  |  |  |  | incorporation | frequency | of fit |
| 2-7 |  |  |  |  |  |  |
| \(1\) | Rule-of-thumb 99 or 49 | -1.5 |  |  | 0.4 | 0.0018 |
|  |  |  |  |  | \[0.29, 0.58\] |  |
| \(2\) | Estimate left-digit bias and its incorporation | -1.5 | 0.017 | 0.61 |  | 0.0023 |
|  |  |  | \[0.015, 0.02\] | \[0.53, 0.68\] |  |  |
| \(3\) | Estimate left-digit bias and its incorporation | -3 | 0.07 | 0.6 |  | 0.0023 |
|  |  |  | \[0.062, 0.088\] | \[0.53,0.68\] |  |  |
| \(4\) | Assume left-digit-bias (0.1), estimate incorporation | -3 | 0.1 | 0.5 |  | 0.0026 |
|  |  |  |  | \[0.43, 0.56\] |  |  |
| \(5\) | Estimate left-digit bias | -3 | 0.032 | 1 |  | 0.0033 |
|  |  |  | \[0.024, 0.039\] |  |  |  |
| \(6\) | Estimate left-digit bias | -1.5 | 0.0075 | 1 |  | 0.0034 |
|  |  |  | \[0.0058, 0.0094\] |  |  |  |
| \(7\) | Assume left-digit-bias (0.2), estimate incorporation | -1.5 | 0.2 | 0.29 |  | 0.0048 |
|  |  |  |  | \[0.25, 0.33\] |  |  |

Table 3: Perceived parameters of pricing procedures

</div>

</div>

This table presents estimated parameters of pricing procedures. Each row represents a different pricing procedure or assumptions. Numbers in brackets represent the range of 2.5% and 97.5% of estimated parameters under different assumptions with 300 bootstraps for each; if there are no square brackets, the parameter value was assumed and not estimated. Rows are ordered by their goodness-of-fit measured as the average sum-of-squared errors (SSE) between predicted and empirical moments. Row (1) assumes the companies know the demand estimated price elasticity of -1.5, and round prices to 99-ending nearest prices in 40 percent of instances. Rows (2)-(7) show estimates of a pricing procedure in which firms price according to their perceived left-digit bias level, with some frequency of incorporation. Row (2), for example, shows estimates where left-digit bias is taken into account when pricing in 61 percent of instances, and when it does, firms price as if left-digit bias level is 0.017. Row (6) can be thought of as based on incorrect belief yet sophisticated benchmark. In row (6), firms follow the optimal pricing procedure, but with potentially wrong beliefs about left-digit bias levels. Indeed, perceived left-digit bias is estimated at 0.0075 (cf. the demand estimated bias of more than 0.2). In addition, the average SSE is 0.0034 versus 0.0018 for the rule-of-thumb nearest rounding pricing procedure.

</div>

<div class="landscape">

<div class="centering">

<div id="tab:Counterfactual-profits">

<table>
<caption>Table 4: Profits lost when the firm underestimates left-digit bias</caption>
<thead>
<tr>
<th colspan="7" style="text-align: center;">Assumed scenario</th>
<th style="text-align: center;"></th>
<th style="text-align: center;"></th>
<th style="text-align: center;"></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>1-7</span></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">Elasticity</td>
<td style="text-align: center;">Perceived</td>
<td style="text-align: center;">Frequency</td>
<td style="text-align: center;">True</td>
<td style="text-align: center;">Rule-</td>
<td style="text-align: center;">Relative</td>
<td style="text-align: center;">Relative</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(true</td>
<td style="text-align: center;">LDB</td>
<td style="text-align: center;">of LDB</td>
<td style="text-align: center;">LDB</td>
<td style="text-align: center;">of-thumb</td>
<td style="text-align: center;">profits</td>
<td style="text-align: center;">CS</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">and perceived)</td>
<td style="text-align: center;">incorporation</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">frequency</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><span>1-7</span></td>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(1)</td>
<td style="text-align: left;">Rule-of-thumb pricing at 99 or 49</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">0.4</td>
<td style="text-align: center;">-4.1</td>
<td style="text-align: center;">-5.30</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(2)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.61</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.7</td>
<td style="text-align: center;">-5.40</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(3)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.070</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.2</td>
<td style="text-align: center;">-0.70</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(4)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.100</td>
<td style="text-align: center;">0.50</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.4</td>
<td style="text-align: center;">-0.32</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(5)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.032</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.6</td>
<td style="text-align: center;">-0.59</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(6)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.008</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.2</td>
<td style="text-align: center;">-5.40</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(7)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.200</td>
<td style="text-align: center;">0.29</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.9</td>
<td style="text-align: center;">-3.90</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><em>Panel B: Additional scenarios</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(8)</td>
<td style="text-align: left;">Heterogenous true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">$N\left(0.2,0.05\right)$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.1</td>
<td style="text-align: center;">-5.40</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(9)</td>
<td style="text-align: left;">Heterogenous underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">$N\left(0.017,0.005\right)$</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.7</td>
<td style="text-align: center;">-5.40</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(10)</td>
<td style="text-align: left;">Heterogenous elasticity</td>
<td style="text-align: center;">$U[-1.9, -1.1]$</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.7</td>
<td style="text-align: center;">-6.00</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(11)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-5.7</td>
<td style="text-align: center;">-5.50</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(12)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.1</td>
<td style="text-align: center;">-1.10</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(13)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB (multiproduct)</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.61</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(14)</td>
<td style="text-align: left;">Underestimated LDB (multiproduct)</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.0075</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-2.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(15)</td>
<td style="text-align: left;">Ignoring LDB (multiproduct)</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.9</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
</tbody>
</table>

</div>

</div>

This table presents percent of profits and consumer surplus relative to optimal pricing procedure (the two right-most columns). Analysis is done assuming $\Delta = 0$, meaning that prices are always perceived as lower than they are. Each row describes a different assumed scenario as detailed by the left 6 columns. For example, row (1) shows that if the true and perceived elasticity is -1.5 and true left-digit bias is 0.2, but a firm prices according to a rounding rule-of-thumb for a random 40% of prices, it loses 4.1% of potential gross profits with 5.3% lower consumer surplus relative to if it were to price optimally given the true price elasticity and left-digit bias. Panel A rows (1) to (7) match rows (1) to (7) of Table 3. Panel B provides additional scenarios: rows (8) to (10) assume that the true left-digit bias, perceived left-digit bias, and elasticity are heterogeneous. Rows (11) and (12) provide the consequences of completely ignoring left-digit bias in pricing, when the truth is either elasticity of -1.5 and left-digit bias of 0.2 (as in the data, row 11), or -3 and 0.1 (extreme case, row 12). Finally, rows (13) to (15) provide similar numbers for a monopolist that prices two products with a cross-elasticity of 0.1.

Appendix Table A-3 shows these effects for the same set of scenarios under different assumptions of multiplicative left-digit bias and for $\Delta = 0.99$.

</div>

## Left-Digit Bias and Firm Pricing: Online Appendix Not for Print Publication

## A  Proofs<span id="sec:Math-Appendix" data-label="sec:Math-Appendix"></span>

### A.1  Proof - Proposition 1

To show that Equation 6 describes the optimal price, I will proceed in the following steps.

#### A.1.1  Interior solution

Consider the classic setting. There, since demand is convex, it satisfies the second order condition globally, and hence the first order condition is sufficient to characterize the solution. Here, the second order condition is satisfied locally, meaning that any interior solution is a local maximum. However, demand is not convex when changing the first digits. Therefore, one must also check for other prices, where convexity is not satisfied.

The first order condition is 

$$
\begin{align*}
\frac{\partial\Pi}{\partial p}=0 & =A\epsilon\left(\left(1-\theta\right)p+\theta p_{1}\right)^{\epsilon-1}\left(1-\theta\right)\left(p-c\right)+A\left(\left(1-\theta\right)p+\theta p_{1}\right)^{\epsilon}\\
0 & =\epsilon\left(1-\theta\right)\left(p-c\right)+\left(1-\theta\right)p+\theta p_{1}\\
p & =c\frac{\epsilon}{1+\epsilon}-p_{1}\frac{\theta}{1-\theta}\frac{1}{1+\epsilon}\\
p & =\left(c-\frac{\theta}{1-\theta}\frac{q_{1}+1}{\epsilon}\right)\frac{\epsilon}{1+\epsilon}
\end{align*}
$$



where the last transition is due to that $p_{1}=q_{1}+1$ given a range of costs as in Equation 6. So, first, for any cost $c$, we can find a local maximum being the interior solution, as presented in the second row of Equation 6. Note that this solution is strictly increasing in $c$, as long as $p_{1}$ does not change.

#### A.1.2  First case, $c<\overline{c}_{q}$

Since demand is locally convex and isoprofits are strictly convex, it is sufficient to rule out an interior solution as being optimal if the profits at the highest price below the discontinuity are higher. So, if $p^{*}(c)$ is the interior solution and $c<\overline{c}_{q}$, we need to show that $D\left(q\right)\left(q-c\right)>D\left(p^{*}\right)\left(p^{*}-c\right)$ where $q=p_{1}-0.01$: 

$$
\begin{align*}
D\left(p^{*}\right)\left(p^{*}-c\right)+D\left(p^{*}\right)\left(c-\overline{c}_{q}\right) & =D\left(p^{*}\right)\left(p^{*}-\overline{c}_{q}\right)\\
& <D\left(P\right)\left(P-\overline{c}_{q}\right)\\
& =D\left(q\right)\left(q-\overline{c}_{q}\right)\\
& =D\left(q\right)\left(q-c\right)+D\left(q\right)\left(c-\overline{c}_{q}\right)\\
\Leftrightarrow D\left(p^{*}\right)\left(p^{*}-c\right) & <D\left(q\right)\left(q-c\right)+\left(D\left(q\right)-D\left(p^{*}\right)\right)\left(c-\overline{c}_{q}\right)\\
& <D\left(q\right)\left(q-c\right)
\end{align*}
$$

 where the first inequality (second row) is due to $P$ being the optimal price for $\overline{c}_{q}$, and the last inequality (last row) is since $c<\overline{c}_{q}$ and $D\left(q\right)>D\left(p^{*}\right)$.

Once we have shown that $q$ is more profitable than $p^{*}$, to see that the optimal price in that case is $q$ itself, note that since demand is locally strictly convex between discontinuity points, if the profit at $q$ is higher than at the interior solution, it means that the slope of the isoprofit (in the quantity-price dimension) is less steep than the demand curve, meaning that profits at $q$ must be maximal for these costs. This is only true for $\theta$ low enough, such that there is no additional point where demand is crossing the isoprofit.[^40]

#### A.1.3  Second case, $c>\overline{c}_{q}$

We want to show that if $c>\overline{c}_{q}$, then the interior solution is more profitable than $q$, i.e., $\Pi\left(p^{*},c\right)>D\left(q\right)\left(q-c\right).$

Define $p'$ as the price that results in the same profits as $\Pi^{*}=\Pi\left(p^{*},c\right)$ when given demand $D\left(q\right)$. That is,



$$
\begin{align*}
p' & =\frac{\Pi^{*}}{D\left(q\right)}+c\\
& =\frac{\Pi^{*}-\Pi_{q}}{D\left(q\right)}+q+\left(c-\overline{c}_{q}\right)\\
\Rightarrow p'-q & =\frac{\Pi^{*}-\Pi_{q}}{D\left(q\right)}+\left(c-\overline{c}_{q}\right)\\
& >\left(c-\overline{c}_{q}\right)\left(1-\frac{D\left(P\right)}{D\left(q\right)}\right)>0
\end{align*}
$$

 where we used that $\Pi^{*}=\Pi\left(p^{*},c\right)>\Pi\left(P,c\right)=\Pi_{q}-D\left(P\right)\left(c-\overline{c}_{q}\right)$, and that $D\left(P\right)<D\left(q\right)$. So, since $p'>q$, it means that $\Pi\left(p^{*},c\right)=D\left(q\right)\left(p'-c\right)>D\left(q\right)\left(q-c\right)$.

### A.2  Proof - Proposition 2

Rewriting Equation 8,



$$
\begin{align}
P+\frac{(1-\theta)P+\theta P_{1}}{\epsilon\left(1-\theta\right)}-\frac{\left((1-\theta)P+\theta P_{1}\right)^{\epsilon}P-\left((1-\theta)q+\theta q_{1}\right)^{\epsilon}q}{\left((1-\theta)P+\theta P_{1}\right)^{\epsilon}-\left((1-\theta)q+\theta q_{1}\right)^{\epsilon}} & =0\nonumber \\
P\left(1+\frac{1}{\epsilon}\right)+\frac{TP_{1}}{\epsilon}-\frac{\left(P+TP_{1}\right)^{\epsilon}P-\left(q+Tq_{1}\right)^{\epsilon}q}{\left(P+TP_{1}\right)^{\epsilon}-\left(q+Tq_{1}\right)^{\epsilon}} & =0\nonumber \\
P\left(1+\frac{1}{\epsilon}\right)+\frac{TP_{1}}{\epsilon}-\frac{\Lambda^{\epsilon}P-q}{\Lambda^{\epsilon}-1} & =0\nonumber \\
P\left(1+\epsilon\right)\left(\Lambda^{\epsilon}-1\right)+TP_{1}\Lambda^{\epsilon}-TP_{1} & =\Lambda^{\epsilon}P\epsilon-q\epsilon\nonumber \\
\left(P+TP_{1}\right)\Lambda^{\epsilon} & =P+TP_{1}+\left(P-q\right)\epsilon\nonumber \\
\Lambda^{\epsilon} & =1+\frac{\left(P-q\right)\epsilon}{P+TP_{1}}\tag{11}
\end{align}
$$



where $T\equiv\frac{\theta}{1-\theta}$, the likelihood ratio of being inattentive, and $\Lambda\equiv\frac{P+TP_{1}}{q+Tq_{1}}$.

#### A.2.1  The effect of elasticity on next-lowest price

First, note that $\frac{\partial\Lambda}{\partial\epsilon}=\frac{\partial P}{\partial\epsilon}\frac{1}{q+Tq_1}$. Then, differentiating Equation 11 with respect to $\epsilon$, 

$$
\begin{align*}
\left(P+TP_{1}\right)\Lambda^{\epsilon}\left(\frac{\epsilon\frac{\partial P}{\partial\epsilon}}{P+TP_{1}}+\ln\Lambda\right)+\frac{\partial P}{\partial\epsilon}\Lambda^{\epsilon} & =\frac{\partial P}{\partial\epsilon}+\frac{\partial P}{\partial\epsilon}\epsilon+P-q\\
\frac{\partial P}{\partial\epsilon}\left(\Lambda^{\epsilon}-1\right)\left(1+\epsilon\right)+\left(P+TP_{1}\right)\Lambda^{\epsilon}\ln\Lambda & =P-q\\
\frac{\partial P}{\partial\epsilon} & =\frac{P-q-\left(P+TP_{1}\right)\Lambda^{\epsilon}\ln\Lambda}{\left(\Lambda^{\epsilon}-1\right)\left(1+\epsilon\right)}>0
\end{align*}
$$



Note that since $\Lambda>1$, the denominator is positive for $\epsilon<-1$. Further, the numerator is positive if and only if 

$$
\left(P-q\right)\left(q+Tq_{1}\right)^{\epsilon}-\left(P+TP_{1}\right)^{\epsilon+1}\ln\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)>0
$$

 It is easy to see that the above term equals zero for $P=q$. We now show that it is increasing in $P$, and hence positive, since $P>q$. To see that it is increasing in $P$, differentiate to show 

$$
\begin{align*}
\left(q+Tq_{1}\right)^{\epsilon}-\left(\epsilon+1\right)\left(P+TP_{1}\right)^{\epsilon}\ln\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)-\left(P+TP_{1}\right)^{\epsilon}>0\\
\Leftrightarrow1>\Lambda^{\epsilon}\left(1+\left(1+\epsilon\right)\ln\Lambda\right)
\end{align*}
$$



and note that $\Lambda^{\epsilon}<1$, and that $\ln\Lambda>0$ and $\epsilon<-1$, and hence $\left(1+\left(1+\epsilon\right)\ln\Lambda\right)<1$.

#### A.2.2  Proof of corollary, effect of dollar digit on next-lowest price

We know that the NLP satisfies: 

$$
\begin{align}
\left((1-\theta)P+\theta P_{1}\right)^{\epsilon}\left(-\frac{(1-\theta)P+\theta P_{1}}{\epsilon\left(1-\theta\right)}\right)-& \\ \left((1-\theta)q+\theta q_{1}\right)^{\epsilon}\left(q-P\cdot\frac{1+\epsilon}{\epsilon}-\frac{\theta P_{1}}{\left(1-\theta\right)\epsilon}\right) & =0\tag{13}\\
\hat{p}^{\epsilon}\frac{\hat{p}}{\epsilon\left(1-\theta\right)}+\hat{q}^{\epsilon}\left(q-p-\frac{\hat{p}}{\epsilon\left(1-\theta\right)}\right) & =0\\
\hat{q}^{\epsilon}\left(q-p\right)\epsilon\left(1-\theta\right) & =\hat{p}\left(\hat{q}^{\epsilon}-\hat{p}^{\epsilon}\right)
\end{align}
$$

 where the transitions are just algebraic simplifications and writing the perceived price instead of its components. To prove the corollary, I ask if it is possible that the next-lowest price will be that same for two consecutive dollar digits, $p_{q+1}=p_{q}+1$. That is if,



$$
\begin{align*}
\left(\hat{q}+1\right)^{\epsilon}\left[\left(q-p\right)\epsilon\left(1-\theta\right)\right] & \lesseqgtr\left(\hat{p}+1\right)\left(\left(\hat{q}+1\right)^{\epsilon}-\left(\hat{p}+1\right)^{\epsilon}\right)\\
\left(\hat{q}+1\right)^{\epsilon}\left[\hat{p}\left(\hat{q}^{\epsilon}-\hat{p}^{\epsilon}\right)\hat{q}^{-\epsilon}\right] & \lesseqgtr\left(\hat{p}+1\right)\left(\left(\hat{q}+1\right)^{\epsilon}-\left(\hat{p}+1\right)^{\epsilon}\right)\\
\frac{\hat{p}}{\hat{p}+1} & \lesseqgtr\frac{1-\left(\frac{\hat{p}+1}{\hat{q}+1}\right)^{\epsilon}}{1-\left(\frac{\hat{p}}{\hat{q}}\right)^{\epsilon}}
\end{align*}
$$



if $\epsilon=-1$, it holds with equality: 

$$
\begin{align*}
\frac{\hat{p}}{\hat{p}+1} & =\frac{\frac{\hat{p}+1-\hat{q}-1}{\hat{p}+1}}{\frac{\hat{p}-\hat{q}}{\hat{p}}}=\frac{\hat{p}}{\hat{p}+1}
\end{align*}
$$

 but if $\epsilon<-1$, as assumed throughout, then the right-hand side is lower. Meaning, the equality does not hold.

#### A.2.3  The effect of inattention on next-lowest price

How does higher inattention affect the next lowest price? Differentiate Equation 11 with respect to $\theta$: 

$$
\begin{align*}
\left(\epsilon+1\right)\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)^{\epsilon}\frac{\left(\frac{\partial P}{\partial\theta}+   \frac{\partial T}{\partial\theta}P_{1}\right)\left(q+Tq_{1}\right)-\frac{\partial T}{\partial\theta}\left(P+TP_{1}\right)}{q+Tq_{1}}& + \\
\frac{\partial T}{\partial\theta}q_{1}\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)^{\epsilon+1}-\frac{\partial P}{\partial\theta}\left(1+\epsilon\right) & =\frac{\partial T}{\partial\theta}P_{1}\\
\left(\epsilon+1\right)\left(\frac{\partial P}{\partial\theta}+\frac{\partial T}{\partial\theta}P_{1}\right)& + \\ \frac{\partial T}{\partial\theta}\left(q_{1}-1-\epsilon\right)\frac{P+TP_{1}}{q+Tq_{1}}-\frac{\partial P}{\partial\theta}\left(1+\epsilon\right)\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)^{-\epsilon} & =\frac{\partial T}{\partial\theta}P_{1}\left(\frac{P+TP_{1}}{q+Tq_{1}}\right)^{-\epsilon}\\
\end{align*}
$$





$$
\frac{\partial P}{\partial\theta}\left(1-\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{\epsilon}\right)=\frac{1}{\left(1-\theta\right)^{2}}\left(\frac{P_{1}}{1+\epsilon}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{\epsilon}-P_{1}+\left(1-\frac{q_{1}}{\epsilon+1}\right)\frac{P+TP_{1}}{q+Tq_{1}}\right)
$$



The term in parentheses on the left-hand side is negative, so the effect is determined by the opposite sign of $\frac{P_{1}}{1+\epsilon}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{\epsilon}-P_{1}+\left(1-\frac{q_{1}}{\epsilon+1}\right)\frac{P+TP_{1}}{q+Tq_{1}}$. This sign is always negative for $\epsilon<-1$ and $q_{1}>0$.

To see that $\frac{P_{1}}{1+\epsilon}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{\epsilon}-P_{1}+\left(1-\frac{q_{1}}{\epsilon+1}\right)\frac{P+TP_{1}}{q+Tq_{1}}<0$, recall that $P-q=\Delta<1$ and $P_{1}=1+q_{1}$. Then, we need to show that 

$$
\begin{align*}
\frac{P_{1}}{1+\epsilon}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{\epsilon}+\left(1-\frac{q_{1}}{\epsilon+1}\right)\frac{P+TP_{1}}{q+Tq_{1}} & <P_{1}\\
\frac{P+TP_{1}}{q+Tq_{1}}\left(\frac{1+\epsilon-q_{1}+P_{1}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{-\left(1+\epsilon\right)}}{1+\epsilon}\right) & <1+q_{1}
\end{align*}
$$

 and, focusing on the left-hand side, using that $\epsilon<-1$ and $P_{1}=1+q_{1}$: 

$$
\frac{P+TP_{1}}{q+Tq_{1}}\left(\frac{1+\epsilon-q_{1}+P_{1}\left(\frac{q+Tq_{1}}{P+TP_{1}}\right)^{-\left(1+\epsilon\right)}}{1+\epsilon}\right)<\frac{P+TP_{1}}{q+Tq_{1}}\left(\frac{2+\epsilon}{1+\epsilon}\right)<\frac{P+TP_{1}}{q+Tq_{1}}
$$

 then, it is left to show that 

$$
\frac{P+TP_{1}}{q+Tq_{1}}=\frac{q+\Delta+T\left(1+q_{1}\right)}{q+Tq_{1}}<1+q_{1}
$$

 or 

$$
\begin{align*}
q+\Delta+T\left(1+q_{1}\right) & <\left(1+q_{1}\right)\left(q+Tq_{1}\right)\\
\Delta+T & <q_{1}\left(q+Tq_{1}\right)
\end{align*}
$$

 and since $\Delta+T\leq1+T$, if $q_{1}\geq1$, then $q+Tq_{1}>1+T$. If $q_{1}=0$ then this inequality does not hold.

## B  Price Competition<span id="sec:Price-Competition" data-label="sec:Price-Competition"></span>

In that section, I solve for a price competition model in which some consumers are inattentive to the first digit. The solution is for continuous pricing, and the proof relies on the continuity of the price domain.

<span class="citation" cites="varian1980model">Varian (<a href="#ref-varian1980model" role="doc-biblioref">1980</a>)</span>, with a different motivation and interpretation, solved a closely related model in his seminal paper “A Model of Sales.” I solve a Varian-variant model, in which there are $N$ firms that have no costs of producing a homogeneous good. Prices can be set *continuously* between 0 and 2. A measure $1-\theta$ of consumers is attentive, and a measure $\theta$ is partially inattentive. An attentive consumer buys from the cheapest firm (or randomizes between all cheapest firms). A partially inattentive consumer has a coarse perception of the price, seeing the price as being “weakly less than 1” or “strictly more than 1.” So a partially inattentive consumer is equally likely to purchase from any firm that prices below 1, or, if no firm prices below 1, from those that price above 1.

The strategy space of each firm is a price distribution, and I consider a static game with a Nash equilibrium.

<div class="prop">

**Proposition 3**. *There is no pure strategy equilibrium in this game*

</div>

<div class="proof">

*Proof.* Assume all firms play a strategy $p\in\left(0,2\right]$. If $p>0$, an infinitesimal downward deviation from a positive price will give that firm the entire attentive market. A price strategy of 0 is sub-optimal since setting the price at any $0<p\leq1$ gives positive profits from the partially inattentive market. ◻

</div>

Think of a mixed strategy as a cumulative distribution function $F$ (with the accompanying PDF $f$) over prices and consider symmetric equilibria. Given $F$, notate $\phi\equiv F(1)$ as the probability of a firm pricing below 1. Define a *simple mixed equilibrium* as a symmetric equilibrium where $\phi=1$, and a *truly mixed equilibrium* as a symmetric equilibrium where $\phi\in\left(0,1\right)$.

<div class="prop">

**Proposition 4**. *(1) There exists a *simple mixed equilibrium* where $F(1)=1$ and firms mix over $\left[p_{0},1\right]$ according to a unique $F_{\theta,N}$, $p_{0}>0$.*

*(2) There sometimes exist a *truly mixed equilibrium* as a function of $\theta$ and $N$, where firms mix over $\left[p_{0},1\right]\cup\left[p_{1},2\right]$ according to a unique $F_{\theta,N}$, where $p_{0}>0$ and $p_{1}>1$.*

</div>

An immediate corollary is that, in any equilibrium, firms will not price at the point of discontinuity. Taking this simplistic, continuous domain model to our setting, the price of “1” represents the highest price before the drop in demand, i.e., prices that end with 99. So the model predicts no pricing at 00-ending prices.

<div class="proof">

*Proof.* Given $\phi$, from each firm’s perspective, the number of other firms pricing under 1 is described by a binomial distribution $x\sim B(N-1,\phi)$. It must be that $\phi>0$ since, if all firms price above 1, a deviation to 1 gives an expected payoff of 1, while the expected payoff from $F$ must be strictly less than $\frac{2}{N}$ (since all firms have the same expected profit, and the maximal industry profit is 2). A firm’s expected market share from a price $p\leq1$ is 

$$
\begin{align*}
X(p|p\leq1) & =\left(1-\theta\right)\left(1-F(p)\right)^{N-1}+\theta\mathbb{E}\left[\frac{1}{1+x}\right]\\
& =\left(1-\theta\right)\left(1-F(p)\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}\\
\end{align*}
$$

 A firm’s expected market share from a price $p>1$ is 

$$
\begin{align*}
X(p|p>1) & =\left(1-\theta\right)\left(1-F(p)\right)^{N-1}+\theta\frac{(1-\phi)^{N-1}}{N}
\end{align*}
$$

 ◻

</div>

In each region, above or below 1, the CDF has no mass points. To see that, assume that if there is a mass point, then it is profitable for a firm to shift that mass a little bit to the left.[^41]

Also, there are no gaps within each region. Assume there is, i.e., $f(p)=0$ for all $p\in(\underline{p},\overline{p})$, where either $\overline{p}<1$ or $\underline{p}>1$ . Then, it is profitable to shift a probability from $f(\underline{p})>0$ to a price in the gap region, thus only increasing profit without changing the probability of winning it. For the same reason $f(1)>0$ and $f(2)>0$.

Call an equilibrium where $\phi<1$ a “truly mixed equilibrium.” From above, the support of the CDF in a truly mixed equilibrium is $\left[p_{0},1\right)\cup\left[p_{1},2\right]$. Now, we can find the CDF using the indifference principle, stating that the expected profit of every price point should be equal. Explicitly, it should be that the payoff is the same as for $p=1$. So, the expected payoff is 

$$
\begin{align*}
& \left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}.
\end{align*}
$$

 From that we can also find the lowest price $p_{0}$, since $F(p_{0})=0$. So, 

$$
\begin{align*}
p_{0}\left(\left(1-\theta\right)+\theta\frac{1-(1-\phi)^{N}}{N\phi}\right) & =\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}\\
p_{0} & =\frac{\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}}{\left(1-\theta\right)+\theta\frac{1-(1-\phi)^{N}}{N\phi}}
\end{align*}
$$

 Notice that if $\phi=1$ and all firms never price above 1, then $p_{0}=\frac{\theta}{N(1-\theta)+\theta}$, as in <span class="citation" cites="varian1980model">Varian (<a href="#ref-varian1980model" role="doc-biblioref">1980</a>)</span>.

What is $p_{1}$? When $F(p_{1})=\phi$, the price is higher than 1, but the expected share of inattentives is conditional on all firms pricing above 1. That is, 

$$
\begin{align*}
p_{1}\left(\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{(1-\phi)^{N-1}}{N}\right) & =\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}\\
p_{1} & =\frac{\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}}{\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{(1-\phi)^{N-1}}{N}}\\
\end{align*}
$$



Next, notice that $F(2)=1$, and from the indifference principle, 

$$
\begin{align*}
2\theta\frac{(1-\phi)^{N-1}}{N} & =\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}\\
(1-\phi)^{N-1}\left(2-N\frac{1-\theta}{\theta}+\frac{1-\phi}{\phi}\right) & =\frac{1}{\phi}\\
(1-\phi)^{N-1}\left(\phi\left(2-N\frac{1-\theta}{\theta}\right)+\left(1-\phi\right)\right) & =1\\
\end{align*}
$$



This equation determines $\phi$, if it even exists. Note that the leftmost term is smaller than 1, and the term in parentheses is a weighted average of 1 and $2-N\frac{1-\theta}{\theta}$. If that last term is less than 1, then no $\phi$ can solve that equation. So, a necessary condition for such an equilibrium to exist is that 

$$
\begin{align*}
2-N\frac{1-\theta}{\theta} & >1\\
N\frac{1-\theta}{\theta} & <1\\
N & <\frac{\theta}{1-\theta} \\ \theta&>\frac{N}{1+N}
\end{align*}
$$



For example, if $N=2$ then $\theta>\frac{2}{3}$. In practice, we assume that the share of inattentives is likely to be small. However, this restriction relies on the marginal costs being 0. A higher marginal cost $0<c<1$ will alter the above indifference, 

$$
\begin{align*}
& (2-c)\theta\frac{(1-\phi)^{N-1}}{N} =(1-c)\left(\left(1-\theta\right)\left(1-\phi\right)^{N-1}+\theta\frac{1-(1-\phi)^{N}}{N\phi}\right)\\
& (1-\phi)^{N-1}\left(\phi\left(\frac{2-c}{1-c}-N\frac{1-\theta}{\theta}\right)+\left(1-\phi\right)\right) = 1
\end{align*}
$$



Therefore, the above constraint is relaxed to be $\theta>\frac{N}{\frac{1}{1-c}+N}$. For example, if $N=2$ and $c=0.5$, then $\theta>\frac{1}{2}$ instead of $\frac{2}{3}$. Still, we need a small $N$ and high $c$ to bring the bound on $\theta$ to reasonable values.

In any case, if $\phi=1$, we are almost back to the Varian case, and an equilibrium exists. Call it a “simple mixed equilibrium.” To see that, assume that all firms play $F$ such that $F(1)=1$. Then, deviating any density to above 1 leads to no gain—both attentives and inattentives will not buy at that price. Therefore a simple mixed equilibrium, as already characterized by Varian, exists. This is actually a way to make the arbitrary assumption that Varian makes, of a bound on the maximal price, to be weakly less arbitrary.

## C  Multi-product Monopolist<span id="sec:Multi-product-Monopolist" data-label="sec:Multi-product-Monopolist"></span>

Even though single-item sellers use 9-ending prices as well (firms such as Netflix or Amazon, or house listings (<span class="citation" cites="repetto2017price">(<a href="#ref-repetto2017price" role="doc-biblioref">Repetto and Solis 2018</a>)</span>)), supermarkets are sellers of multiple items. Substitution between differentiated products is a main focus and an empirical challenge that spans a huge literature (see review by <span class="citation" cites="nevo2011empirical">Nevo (<a href="#ref-nevo2011empirical" role="doc-biblioref">2011</a>)</span>, and a recent example by <span class="citation" cites="Smith2021">Smith and Griffin (<a href="#ref-Smith2021" role="doc-biblioref">2021</a>)</span>). How does simultaneous pricing of multiple products with cross-elasticities between them affect the firm pricing behavior regarding 9-ending pricing?

To keep the problem simple, consider a firm that sells two products setting prices to maximize profit of the form 

$$
\Pi=D\left(p_{i},p_{j};\theta\right)\left(p-c\right)
$$

 where $D=\left(D_{i},D_{j}\right)$ is a vector of demand for items $i$ and $j$, $p=\left(p_{i},p_{j}\right)$ is the prices vector, and $c=\left(c_{i},c_{j}\right)$ is the unit costs vector. Let 

$$
D_{i}=A_{i}\hat{p}_{i}^{\epsilon_{ii}}\hat{p}_{j}^{\epsilon_{ij}}
$$

 where $\epsilon_{ii}$ is the same price elasticity, and $\epsilon_{ij}=\epsilon_{ji}$ is the cross-product elasticity. Then the firm’s problem is to maximize 

$$
\Pi=\max_{p_{i},p_{j}}A_{i}\hat{p}_{i}^{\epsilon_{ii}}\hat{p}_{j}^{\epsilon_{ij}}\left(p_{i}-c_{i}\right)+A_{j}\hat{p}_{i}^{\epsilon_{ij}}\hat{p}_{j}^{\epsilon_{jj}}\left(p_{j}-c_{j}\right)
$$



If the cross-elasticity is 0, we are back to the single item monopolist, since the problem is separable. Deriving a closed-form solution is possible, but it is not very insightful, in the sense that I do not have any comparative statics to provide. Instead, I solve the problem numerically, and focus attention on the effects of adding cross elasticities on the region of missing prices (numerical, local, comparative statics). Appendix Figure A-9 provides an example for such effects. Panel (a) shows the price vs. cost function for product 1, keeping the cost of product 2 constant. Both items have the same price elasticity of -2, and cross-elasticity is either zero (the solid lines) or 0.1 (the dashed line). The shift to the left means that margins of product $i$ are higher due to the substitution with product $j$. But more importantly, next-lowest prices are higher for the case of substitutes. This is demonstrated in panel (b), showing the cents component for the next-lowest price for each dollar digit for the 0 cross-elasticity (circles) versus 0.1 (triangles). As cross-elasticity increases, so does the range of missing low-ending prices.

The finding of a higher next-lowest price for higher substitution holds in more general simulations—when I allow for varying costs for the other item as well (taking the next-lowest price regardless of the other items underlying cost), different same-price elasticities for each product, and at various levels of left-digit bias. Further, it holds for both the more expensive and cheaper product. While this is not a proof, it is a plausible conjecture.

## D  Data<span id="sec:Data-appendix" data-label="sec:Data-appendix"></span>

In this section I describe the data cleaning procedures in detail and the rationale behind them.

NielsenIQ Retail Scanner (RMS) and Consumer Panel (HMS) data are provided by the Kilts Center at the University of Chicago. RMS records weekly UPC-store level quantity and revenues. A UPC (Universal Product Code) identifies a specific consumer packaged good. Stores and chains are assigned anonymous identifiers. The data captures a significant share of the US retail market, though not in it entirety. This paper will further restrict access to a subset of retail chains with higher quality data.

Due to the magnitude of the data, in order to make the analysis viable, I restrict attention to 41 modules. These are the same modules used by <span class="citation" cites="dellavigna2017uniform">DellaVigna and Gentzkow (<a href="#ref-dellavigna2017uniform" role="doc-biblioref">2019</a>)</span>, and thus were not selected by me, nor in any way that relates to the research question at hand. A module is created by NielsenIQ and can be thought of as a product category. The modules are listed in Appendix Table A-4. For example, a category is “Cookies” or “Ground and whole bean coffee.”

The main variables used for the analysis are prices and quantities. The observation level is a UPC in a store in a week. The “units” variable is the total number of units sold (minus any returns). “price” is a weighted average which is the result of the weekly revenue divided by the number of units sold. The price variable is reported by NielsenIQ and is rounded to the cent (two digits after the decimal point). That means that this is not transaction level price paid, and in the next section I elaborate on price measurement. Also, if a product does not sell in a specific week in a store, it will not show in the data. Meaning, for weeks with 0 sales, the price needs to be inferred.

Other variables are important for demand estimation. From the date variable I construct the year, month-of-year, and week-of-month. These variables allow to capture long-term trends (year), seasonality (month of year), and within month expenditure and price setting patterns (week of month). Further, I construct a variable of the “base price” and from that infer if a price is a transitory discount or a regular price.

Prices of competing products in the same module deserve special attention. In order to do the large-scale estimation I do in this paper, I create 3 variables for each UPC (these variables are created before step 3 of data cleaning detailed below). I rank products of the same module within each chain and year by their total units sold. Then, for each product-store-week, I code the prices of the first and second leading products in the module (excluding the product itself), and the quantity-weighted average price of all the other products in the module.

### D.1  On estimating demand curves

To examine demand residuals by price requires estimating the exact shape of demand curves, a process which raises three challenges. First, we need to estimate the overall slope of how quantity changes in response to price changes. Second, we need exact demand by precise price since otherwise discontinuities will be blurred. Third, we also require enough variation to separate within-dollar slopes from between.

First, all papers estimating demand grapple with the challenge of estimating price elasticity of demand (as opposed to equilibrium relationship of quantities and prices), and I choose a common, simple, yet flexible approach. There are a few common approaches for demand estimation in the literature. Namely, random coefficients discrete choice methods in the style of <span class="citation" cites="berry1995automobile">Berry et al. (<a href="#ref-berry1995automobile" role="doc-biblioref">1995</a>)</span>, or linear regressions. While the former has many advantages, it is impractical for estimation over thousands of products, as is required in this paper. Similar to others (e.g., <span class="citation" cites="dellavigna2017uniform hausman1996valuation hitsch2017prices butters2019don">(<a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>; <a href="#ref-hausman1996valuation" role="doc-biblioref">Hausman 1996</a>; <a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>; <a href="#ref-butters2019don" role="doc-biblioref">Butters et al. 2019</a>)</span>), I estimate flexible log-quantity on log-price specifications. Specifically, the usual endogeneity concerns in the literature are that either products have unobservable differences in quality, or that compared markets are different (see <span class="citation" cites="nevo2000practitioner">(<a href="#ref-nevo2000practitioner" role="doc-biblioref">Nevo 2000</a>)</span>). These concerns are mitigated since I run separate regressions at the product-chain level. By estimating demand for a specific product (UPC) across time and stores belonging to a specific chain, there are likely no differences in quality or in market typical clientele. Further, I flexibly control for other factors that might affect demand and be correlated with prices—prices of other same-category products, store characteristics, promotion mix and pricing strategies, and seasonality effects. That is, I assume that given the level of analysis and controls, linear regressions recover the demand relationship between prices and quantities, i.e., the residual price changes are driven by changes in either costs or other uncorrelated with demand factors.[^42]

Second, the need to get precise prices is addressed in the data cleaning procedures. Precise prices are essential in studying the impact of price-endings. The data cleaning process (described in detail in Appendix D) creates a necessary yet selected sample of chains and stores with prices in the data that arguably reflect the actual prices paid. Note, this selection should not affect the magnitude of left-digit bias in the results because the selection process is orthogonal to the outcomes. Moreover, the sample is broader than in other papers (existing left-digit bias literature uses data from a few stores, one company, and/or a handful of products).

Third, the need for enough variation in prices is satisfied partly by data selection, and mostly by how firms set prices. Data selection here means a focus on product-store pairs that have at most 80 percent of observations with the same dollar value, guaranteeing a basic ability to compare demand sensitivity between and within dollar digits. Importantly, I do not constrain the share of 99-ending prices for each product(e.g., a product that is priced solely at $4.99$ and $5.99$ will be part of the sample). However, lack of price-ending variation is a mere theoretical concern, as there are almost no products in the original sample priced solely with different 99-endings. That is, chains with clean prices in NielsenIQ use non-99 ending prices for almost all products.

### D.2  On price measurement

Two issues are of particular importance—measuring exact prices, and inferring if a price is on sale.

#### D.2.1  Real prices versus prices in the data<span id="subsec:clean-prices" data-label="subsec:clean-prices"></span>

The exact price paid is crucial to investigate the relationship of demand to changes within versus across dollar digits. However, the inferred price (net revenue divided by units sold) does not necessarily, and often does not, describe the actual price paid in store. This happens when some consumers have club membership specific discounts, or if some products are priced with non-linear pricing (such as “buy 1 item get the second for 50 percent”), or if prices change during the measurement week—which is common in the data.

Price is reported in the data rounded to the cent. Meaning, NielsenIQ sums the number of units sold and the revenue for a UPC in a store in a week, divides revenue over units, and then rounds the result to have 2 digits after the decimal point. While this is a known issue, and sometimes explored (e.g., <span class="citation" cites="einav2010recording eichenbaum2014frequent">(<a href="#ref-einav2010recording" role="doc-biblioref">Einav et al. 2010</a>; <a href="#ref-eichenbaum2014frequent" role="doc-biblioref">Eichenbaum et al. 2014</a>)</span>), it is often ignored. This is especially a problem for papers that deal with prices—such as the current paper, but also papers that consider price stickiness and updating frequencies.

To solve these issues, I take several approaches: I use “clean” stores of “cleaner” chains, and flag “clean” prices.

At the chain and store level, I define “clean” as having less than 2 percent of prices that end with 1,2, or 3 in the cents digit. These prices are extremely uncommon in supermarket setting—in a proprietary retailer data (see previous version of this paper <span class="citation" cites="Strulov-Shlain2019-mn">(<a href="#ref-Strulov-Shlain2019-mn" role="doc-biblioref">Strulov-Shlain 2022</a>)</span>), prices that end with 1,2,3,4,6,7, or 8 account for less than 2 percent of the data, and the majority of these prices actually reflect measurement error or a mixture of different prices. Prices in the data are not clean for many chains mostly because their price changing frequency does not align with NielsenIQ’s; it is either not at the weekly level, or that weeks themselves do not align. This means that possibly chains that use every-day-low-pricing are more likely to pass this test than those who use transitory sales. However, the inferred sales frequency is on par with findings in other papers. Another leading reason for odd price endings is if chains or stores offer different prices for members and non-members (even for some of their products) or send coupons that are recorded as a discount at the product level.

At the product-store level, I define a price as “clean” if at least one of 3 conditions hold: (1) there was exactly 1 unit sold; (2) the same price is recorded for at least 2 consecutive weeks; (3) the price is identical to the average price of the product in stores of the same chain in other markets. In condition 1, if a product sold a single unit, the price is by definition the price paid. Condition 2 is a novel method that I had not seen employed in other research, and it relies on the prediction (corroborated in <span class="citation" cites="Strulov-Shlain2019-mn">(<a href="#ref-Strulov-Shlain2019-mn" role="doc-biblioref">Strulov-Shlain 2022</a>)</span>) that if a price in the data is an average of different prices, it is less likely to be kept exactly the same over time as prices keep changing or as there are different shares of consumers who pay different prices. The risk is that it leads to a wrong exclusion of 1-week transitory sales. This concern is mitigated with condition (3), since stores of the same chain often employ uniform pricing. Meaning, different stores of the same chain will change prices in unison. Therefore, even if the price only shows once but is the same across stores, it is deemed “clean.” 93 percent of observations pass these three conditions (after the restriction of clean stores).

##### Prices on missing weeks

Another issue in the data is that if a product does not sell in a certain week the price is missing in the data. A product might not sell either due to it being unavailable or due to fluctuations in demand. Since demand slopes down, it is more likely that a product will not sell when the price is higher. This in turn leads to prices missing not-at-random, and to biased estimation of demand (appearing more elastic). A common approach to deal with this issue (e.g., <span class="citation" cites="dellavigna2017uniform">(<a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>)</span>, and <span class="citation" cites="hitsch2017prices">(<a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>)</span>) is to choose the most popular items. For example, DellaVigna and Gentzkow keep products that are available for 80 percent of store-weeks across chains. I choose product-store pairs that sell for at least 200 weeks and have at most 10 instances of gaps in availability. For the short gaps (i.e., a one week missing price) I impute the price in that week as the maximum between the lead and the lag of the price, and assign that week as 0 units sold. If the gap is more than 2 weeks, I assume that the product was not available and exclude these observations.

#### D.2.2  Identifying transitory sales

Sales are important because they often shift demand by more than the price effect itself. This is due to a host of psychological factors, as well as being correlated with other marketing actions such as display and advertising. However, sales are not identified in the data and need to be inferred from prices time series. To identify sales I first define and infer base prices (the price absent a transitory sale), and then define sale if the price in the data is lower than the base price.

To infer base prices I employ an algorithm that is based on the work by <span class="citation" cites="butters2019don">Butters et al. (<a href="#ref-butters2019don" role="doc-biblioref">2019</a>)</span>—a double min-max filter. If the price in the data is $p_t$, denote $bp^0_t$ as the minimum of either the max of the current price and 5 leads, or the max of the current price and 5 lags. Then, $bp^1_t$ is the max between the minimum of the current $bp^0$ and 2 leads or the minimum of the current $bp^0$ and 2 lags. If $bp^1$ is different than both its lead and lag, then it is updated to the max of the lead and the lag. The final base price $bp_t$ is then $bp^1_t$ unless it is between two identical base prices and is lower than them by more than 5 percent or if it is lower by more than 15 percent from either—in which case it takes the value of $bp^1_{t-1}$.

A price is a sale price if it is at least 2 percent lower than the base price.

A surprising relationship is found between sale strategy and price ending. If 9-ending prices are mostly not on-sale, while 0-ending prices are on-sale, it will lead to spurious higher demand for 0-ending prices. High demand for 0-ending prices will show without flexible enough controls of sales effects or if the model is misspecified. Prices are only one determinant of demand, and different promotion techniques can lead to stronger effects than others. Indeed, as casual observations suggest, round prices are commonly the result of quantity sales (e.g., “2 for \$5,” which means an individual unit price of \$2.50) that might have stronger effects than equally sized sales (e.g., <span class="citation" cites="blattberg1990sales wansink1998anchoring">(<a href="#ref-blattberg1990sales" role="doc-biblioref">Blattberg and Neslin 1990</a>; <a href="#ref-wansink1998anchoring" role="doc-biblioref">Wansink et al. 1998</a>)</span>). Appendix Figure A-10 shows how the shares of observations identified as clean prices (left panel) and on-sale prices (right panel) depend on the last digit of the price. Indeed, almost all 9-ending prices likely represent prices actually paid in the store (96 percent are clean), but only 15 percent of them are on-sale. Compare that to 0-ending prices, that are also mostly clean (86 percent), but 57 percent of them are on-sale prices.

### D.3  Data cleaning

Data cleaning consists of 8 steps aimed at keeping as broad of a sample as possible, yet allowing for the empirical analysis in the paper. The sample needs to be consisted of observations with prices that are clean, and with some variation in prices. Further, to keep the analysis focused on single dollar items, I select items with the appropriate average unit price. Summary statistics from each step are detailed in Appendix Table A-5, and row numbers correspond to the steps outlined here.

##### Step 1: Choice of chains and modules

Since most of the issue of non-real prices arises from chains whose price-changing frequencies are misaligned with NielsenIQ’s aggregation of the data, I first restrict attention to “cleaner” chains. I selected 10 other modules based on their file sizes.[^43] For each chain, I calculate total revenue and share of prices with 1,2, or 3 in the cents digit (odd prices). I then keep the 100 biggest chains in terms of revenue, and keep the top tercile in terms of lowest shares of odd prices. For the other 41 modules used for analysis in the paper, I read the data for these 34 chains only.

##### Step 2: Keeping stores with 3 years of sales and UPCs with 5 years of sales

A previous version of this paper relied on a proprietary data from a single retailer (<span class="citation" cites="Strulov-Shlain2019-mn">(<a href="#ref-Strulov-Shlain2019-mn" role="doc-biblioref">Strulov-Shlain 2022</a>)</span>). The reason I replicated the analysis on NielsenIQ data was for the benefits of a more representative sample and longer panels. In contrast to the 3.5 years panel for the retailer, NielsenIQ offers 14 years of data. This reduces noise in the estimation. I therefore restrict attention to stores with positive sales for at least 3 years, and to UPC-chain pairs with at least 5 years of data. This is a consequential step, reducing the number of observations by 26 percent.

##### Step 3: Keeping available products

For estimation purposes and to avoid the problem of missing prices as described above, I keep mostly-available and popular products. These are products that are within the top 20 selling products within a module (by number of units sold); in stores that sold these products for at least 200 weeks; and have at most 10 gaps in sales. A gap in sales is identified if there is a week with no sales. This step keeps 11 percent of products but 39 percent of revenue relative to the previous step.

##### Step 4: Keeping UPC-stores with less than 2 percent share of 1-, 2-, 3-ending prices

This step is identical to Step 1, only it is done at the upc-store level. I am keeping all upc-store observations that have less than 2 percent of 1- ,2- ,3-ending prices, and while this step reduces the number of observations by two thirds, it keeps 90 percent of UPC-chain pairs. Meaning, at the UPC-chain levels, some stores within a chain have noisier prices.

##### Step 5: Keeping UPC-chain pairs with at most 80 percent of prices beginning with the same dollar digit

I keep UPC-chain pairs that have at most 80 percent of prices beginning with the same dollar digit. These are two thirds of the UPC-chain pairs. Since the regressions are run at the UPC-chain level, so does the restriction bind at that level. The reason for such restriction is that, to identify the change in demand from a change in the dollar digit, I need to identify the slopes within- versus between-digits. This step is not as crucial as the others, but ignoring it would have introduced a lot of noise into the estimates. I chose to explicitly remove those observations to make this source of variation transparent.

Note that I do not restrict the share of 99-ending prices. A stronger left-digit bias should lead to more 99s but only weakly to fewer dollar digits (see Figure 5). While a variation in last digits is also crucial, selecting the sample on last digits share is in a sense selection on the outcome variable, and hence unwanted. Perhaps surprisingly, before Step 5 the median share of 99s across UPC-chains is 27.5 percent (with IQR of 6 to 56 percent) and it goes up to 37.5 percent after Step 5 (IQR of 20 to 61 percent). In addition, there are only 1.3 to 0.5 percent(before-after Step 5) of UPC-chains with almost entirely 99-ending prices (more than 99 percent of prices ending with 99). Meaning, pricing solely at 99-ending prices is not at all a common pricing pattern, not even at the UPC-chain level.

##### Step 6: Keeping UPC-chains pairs with average price between \$1.5 and \$12

The model is built for left-digit bias given changes in the dollar digit. The main restriction is that the overall average price of UPC-chain is above \$1.5. Products that are priced below \$1 are subject to a different price variation, with the left-most digit displayed often being the dimes digit, and therefore are ill-suited for this analysis. 6.5 percent of UPC-chains have an average price below \$1.5. The ceiling price of \$12 excludes higher ticket items.

##### Step 7: Require at least one price change in a store in a year

Finally, the analysis requires some price variation, and I require that a product in a store (UPC-store) has on average more than 1 price in a store in a year. Like Step 5, this step could have been dropped but would have increased the noisiness of estimates. However, this proves to be inconsequential, leaving 99 percent of UPC-chain pairs and 96 percent of observations.

##### Step 8: Keep “clean prices” for some of the analysis

The final step does not reduce the sample size, but it adds a flag that I use in some of the data analysis. The flagging procedure is described above in Section D.2.1. Its goal is to identify prices in the data that represent the actual single price consumers paid with a greater degree of confidence.

## E  Estimation algorithm<span id="sec:Algorithm" data-label="sec:Algorithm"></span>

This section describes the algorithm that creates the simulated price moments in greater detail.

Let $S_{p}$ be the price share of prices set at a price $p$. I use minimum-distance estimation to match the empirical price densities, $\left\{ S_{p}\right\}$, to the predicted price densities, $\left\{ \hat{S}_{p}\right\}$ (where $p$ belongs to a grand price vector $\mathcal{P}$). For example, take $\mathcal{P}=\left\{ 2.29,2.39,...,3.69\right\}$.

The algorithm works as follows:

\(1\) Fit a logistic polynomial to the empirical price cumulative density function using prices that are not bunching at 99 or missing due to the bias. This distribution is the *price* distribution $\hat{F}_{p}$. The parameters of the polynomial from that regression capture a smoothed price distribution.

Then, for each pair of elasticity $\epsilon$ and left-digit bias $\theta$:

\(2\) take all relevant 99-ending prices, $\left\{ q_{i}\right\}$, and calculate the matching next-lowest prices $\left\{ P_{q_{i}}\right\}$ using Equation 8 (continuing the example above, we will have $\left\{ q_{i}\right\} =\left\{ 1.99,2.99\right\}$ and say that $\left\{ P_{q_{i}}\right\} =\left\{ 2.51,3.53\right\}$).

\(3\) Create a vector of prices, $\mathcal{P}'$, consisting $\left\{ q_{i}\right\}$, $\left\{ P_{q_{i}}\right\}$, and all 9-ending prices between each pair of $P_{q_{i}}$ and $q_{i+1}$. (e.g., $\mathcal{P}'=\left\{ 1.99,2.51,2.59,2.69,...,2.99,3.53,3.59,3.69\right\}$).

\(4\) Given $\theta$ and $\epsilon$, calculate for each $p_{i}\in\mathcal{P}'$ the cost $\underline{c}_{p_{i}}$ such that $p_{i}$ is the profit-maximizing price. By construction, this is given by the first order condition as $\underline{c}_{p_{i}}=p_{i}\frac{1+\epsilon}{\epsilon}+\frac{\theta}{1-\theta}\frac{\left\lfloor p_{i}\right\rfloor }{\epsilon}$.

\(5\) For each price $p_i$, the share of observations at that price is $\hat{S}_{p_{i}}=\hat{F}_{c}\left(\underline{c}_{p_{i+1}}\right)-\hat{F}_{c}\left(\underline{c}_{p_{i}}\right)$, where $\hat{F}_{c}$ is the *cost* distribution. where $\hat{F}_{c}$ is given by the following identity coming from the model: 

$$
\begin{align*}
    \hat{F}_{c}(\underline{c}_{p}) & =Pr(c\leq\underline{c}_{p})=Pr\left(p\frac{1+\epsilon}{\epsilon}+\frac{\theta}{1-\theta}\frac{\left\lfloor p\right\rfloor }{\epsilon}\leq\underline{c}_{p}\right)\\
    & =Pr\left(p\leq\underline{c}_{p}\frac{\epsilon}{1+\epsilon}-\frac{\theta}{1-\theta}\frac{\left\lfloor p\right\rfloor }{1+\epsilon}\right)\\
    & =\hat{F}_{p}\left(\underline{c}_{p}\frac{\epsilon}{1+\epsilon}-\frac{\theta}{1-\theta}\frac{\left\lfloor p\right\rfloor }{1+\epsilon}\right)
\end{align*}
$$



\(6\) Expand $\mathcal{P}'$ to $\mathcal{P}$ by adding the missing 9-ending prices between $q_{i}$ and $P_{q_{i}}$ and assigning predicted zero shares to them (add to $\mathcal{P}'$, the prices $2.09, 2.19, 2.29,...$).[^44]

To estimate parameters, I minimize the sum-of-squared differences between predicted moments and actual moments.The above procedure generates the predicted price moments $\hat{S}_{p_{i}}$ as a function of elasticity $\epsilon$ and left-digit bias $\theta$, and the incidental polynomial parameters. Since I am using the densities of some prices to fit the shape of the price distribution, I exclude these moments from the minimization problem.

The above algorithm can be augmented to capture partial incorporation. The partial incorporation pricing procedure—in which prices are set according to a perceived $\hat{\theta}$ with probability $\zeta$ and standard pricing with probability $1 - \zeta$—is straightforward to match to the data. Given step (1) above, I remove a $1 - \zeta$ mass from the price distribution according to the estimated smooth polynomial, and fit steps (2)-(6) on the distribution stemming from the remaining moments. In other words, the predicted mass at each price bin is a mixture of prices predicted by left-digit bias pricing and prices with the smooth polynomial fit extended to prices not used for estimating the same polynomial, each weighted by $\zeta$ and $1 - \zeta$, respectively.

### E.1  Estimating elasticity

Estimating elasticity from prices is possible in theory but not in practice since the optimal pricing model does not explain the actual pricing well. If firms were to follow the optimal pricing procedure, the comparative static effects of left-digit bias and price elasticity allow for identification of the price elasticity and bias solely from the price distribution (under assumptions of constant price elasticity and some parametric cost distribution). This is of methodological interest, since it allows for price elasticity identification just from the price distribution even without the knowledge of costs or quantities. Absent the bias, this is impossible to do. Price data are becoming more and more available (e.g., <span class="citation" cites="cavallo2016billion cavallo2016scraped">(<a href="#ref-cavallo2016billion" role="doc-biblioref">Cavallo and Rigobon 2016</a>; <a href="#ref-cavallo2016scraped" role="doc-biblioref">Cavallo 2016</a>)</span>), and this is a rare case in which a behavioral bias is allowing for estimation rather than adding a degree of freedom. However, in practice, since the full incorporation model is not strongly supported in these specific data, the conclusions from this estimation attempt are questionable. Appendix Figure A-12 shows the comparison between demand-estimated and perceived chain-level estimates of left-digit bias and elasticity. These estimates are widely imprecise because they move the moments in similar directions as discussed above. Further, estimated elasticities are implausible with an average elasticity of -11, compared to average elasticities in the literature of about -2 (<span class="citation" cites="hitsch2017prices">(<a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>)</span>; <span class="citation" cites="hausman1996valuation">(<a href="#ref-hausman1996valuation" role="doc-biblioref">Hausman 1996</a>)</span>; <span class="citation" cites="butters2019don">(<a href="#ref-butters2019don" role="doc-biblioref">Butters et al. 2019</a>)</span>) up to about -3 in <span class="citation" cites="nevo2001measuring">Nevo (<a href="#ref-nevo2001measuring" role="doc-biblioref">2001</a>)</span>. Therefore, while the elasticity is identified under the pure left-digit bias pricing model, the model does not capture firms’ behavior well and leads to an unreliable estimation.

## F  What correlates with left-digit bias levels<span id="sec:Bias-Heterogeneity" data-label="sec:Bias-Heterogeneity"></span>

Armed with estimates of the bias at the product level, we can ask, how does the bias change according to the product characteristics? A few mechanisms are interesting to look at. First, a mechanism of relative thinking might be in place. The idea was introduced by <span class="citation" cites="tversky1981framing">Tversky and Kahneman (<a href="#ref-tversky1981framing" role="doc-biblioref">1981</a>)</span> with the famous calculator-jacket example. Namely, 68 percent of respondents take the same hypothetical effort for a \$5 discount if it is out of a \$15 item, while only 29 percent if it is out of a \$125 item. Needless to say, this kind of behavior is not consistent with utility maximization. While different theories were developed (e.g., <span class="citation" cites="azar2007relative bushong2015model">(<a href="#ref-azar2007relative" role="doc-biblioref">Azar 2007</a>; <a href="#ref-bushong2015model" role="doc-biblioref">Bushong et al. 2015</a>)</span>), field evidence for the effect is rare (with the recent exception of <span class="citation" cites="hirshman2018mental">(<a href="#ref-hirshman2018mental" role="doc-biblioref">Hirshman et al. 2018</a>)</span>). In this left-digit bias setting, relative thinking is manifested if the bias is higher for high ticket items, keeping everything else constant—meaning, if a cent out of a \$2 item weighs more heavily than a cent out of an \$8 item. As already hinted in Figure 3, the drops are not shrinking for higher dollar digits. With the same elasticity and demand drop size, the bias is increasing linearly with the dollar digit. Thus, it seems likely to suspect that relative thinking might be affecting the bias.

Higher bias for more expensive products is irrational if a single unit is purchased for each item. However, if cheaper items are also purchased more frequently and in multiple units by purchasing households, the price level correlation might be a proxy for a form of rational inattention. Therefore, I turn to Nielsen HomeScan Panel (HMS), and calculate for each product the average number of units purchased of an item, conditional on it being purchased in a shopping trip.[^45] If the bias is a form of deliberate inattention, focusing more on products whose last-digits weight on the budget is higher, we should expect more frequently purchased items to be correlated with lower bias.

Finally, one might be curious how the demographics of purchasing clientele are related to the bias. I focus on two main variables, household income and education, also taken as the average level of those by purchasing households in the HMS. Income has an ex-ante unknown sign, since income might be correlated with more behavioral biases but high income people might care less about the cents (recall, the bias is above and beyond the overall product price elasticity). Education is expected to be more clearly correlated with less bias (e.g., <span class="citation" cites="bronnenberg2015pharmacists">(<a href="#ref-bronnenberg2015pharmacists" role="doc-biblioref">Bronnenberg et al. 2015</a>)</span>).

The simple correlations appear in Appendix Figure A-11. Average product price is positively correlated with the bias; per-trip demand is negatively correlated; and education and income are weakly correlated.

More important than the univariate correlations is the effect of these on bias when taken together.

In a multivariate case we can look at the price effects controlling for number of units purchased, or on the education effects controlling for income. Table A-6 shows these results. Columns 1–4 are the univariate regressions of the bias on the four different variables, while columns 5–6 are multivariate versions taking all variables together. Column 6 adds module fixed effects to look at the variation of the bias within products of the same type. In the multivariate framework, average product price is positively correlated with left-digit bias, and education levels are negatively correlated (number of units purchased per-trip are negative but small and imprecise, and income is positively correlated but also imprecise). A 10 percent higher price is associated with a 0.016 (standard error 0.003) points higher bias (that is additional 1.6 cents are ignored), while a 10 percent increase in number of units purchased on average per trip is associated with 0.007 (standard error 0.005) points lower bias. Meaning, I find suggestive support for relative thinking but do not find robust support for deliberate inattention.

Another potential explanation for left-digit bias are so-called “image effects.” These are a case of a signaling model. In a nutshell, the argument there is that different price-endings signal different things to the consumer, and hence affect demand. While there have been substantial evidence prices can signal something about the seller or product in other domains (e.g., <span class="citation" cites="backus2019empirical">(<a href="#ref-backus2019empirical" role="doc-biblioref">Backus et al. 2019</a>)</span>), there is less support for the explanation in supermarket pricing. Indeed, the patterns in the data go against the image effects explanations. These models describe demand as a smooth function that is decreasing in price but exhibiting discontinuous jumps of higher demand for 9- and 99-ending prices (e.g., “blip” description in <span class="citation" cites="Stiving">Stiving (<a href="#ref-Stiving" role="doc-biblioref">2000</a>)</span> and some interpretations of findings in <span class="citation" cites="AndersonSimester">Anderson and Simester (<a href="#ref-AndersonSimester" role="doc-biblioref">2003</a>)</span>). However, such behavior should have manifested itself in the data as flat residuals, with higher estimates only for the .9x fixed effects. This is not the case.

## G  Welfare<span id="sec:WelfareAppendix" data-label="sec:WelfareAppendix"></span>

How does the bia affects welfare? Section 4 discusses the basic concepts of the demand and price effects. Here I present a more formal treatment, using the monopolistic constant elasticity demand benchmark of the paper. Recall that demand is a function of price and left-digit bias, $D\left(p,\theta\right)=A\hat{p}^{\epsilon}$.

- Profits given a price $p_{*}$ and unit costs $c$ are 

$$
\Pi=A\hat{p}_{*}^{\epsilon}\left(p_{*}-c\right)
$$

 Since $p_{*}=\left(1-\theta\right)p_{*}+\theta\left(\lfloor p_{*}\rfloor+\Delta\right)$, if $\Delta=0$ then the price with bias is always perceived as lower than it is, $p_{*}\left(\theta\right)\leq p_{*}\left(0\right)$, and in contrast if $\Delta=0.99$, then $p_{*}\left(\theta\right)\geq p_{*}\left(0\right)$. So, for $\Delta=0$ ($\Delta=0.99$)demand is higher (lower) for every price, and therefore profits are higher (lower) by assumption.

- Consumer surplus is the value created by the transaction. Meaning, the area above the price, $p_{*}$, and potentially demanded quality if the price were perceived correctly. That is, 

$$
CS=\int_{D\left(\infty,\theta\right)}^{D\left(p_{*},\theta\right)}\left(D^{-1}\left(q,\theta=0\right)-p_{*}\right)dq=\int_{0}^{A\hat{p}_{*}^{\epsilon}}\left(\left(\frac{q}{A}\right)^{\frac{1}{\epsilon}}-p_{*}\right)dq
$$

 which can be broken down to the surplus absent a bias and the transfer from consumers to producers from overconsumption if there is any 

$$
=\int_{0}^{Ap_{*}^{\epsilon}}\left(\left(\frac{q}{A}\right)^{\frac{1}{\epsilon}}-p_{*}\right)dq-\int_{Ap_{*}^{\epsilon}}^{A\hat{p}_{*}^{\epsilon}}\left(p_{*}-\left(\frac{q}{A}\right)^{\frac{1}{\epsilon}}\right)dq
$$

 which equals in total 

$$
\begin{align*}
CS & =A\left(\frac{\epsilon}{\epsilon+1}\hat{p}_{*}^{\epsilon+1}-p_{*}\cdot\hat{p}_{*}^{\epsilon}\right)\\
& =A\left(\frac{\epsilon}{\epsilon+1}\left[\left(1-\theta\right)p_{*}+\theta\left(\lfloor p_{*}\rfloor+\Delta\right)\right]^{\epsilon+1}-p_{*}\cdot\left[\left(1-\theta\right)p_{*}+\theta\left(\lfloor p_{*}\rfloor+\Delta\right)\right]^{\epsilon}\right)
\end{align*}
$$



- Deadweight loss is the amount of surplus that could have been created, i.e., the area between true demand and demand at cost 

$$
DWL=\int_{D\left(p_{*},\theta\right)}^{D\left(c,\theta\right)}\left(\left(\frac{q}{A}\right)^{\frac{1}{\epsilon}}-c\right)dq
$$



If one can see beyond the algebra, the above makes clear that the price level $p_{*}$ is the key component, together with the left-digit bias that sets the distortions in demand (depending on $\Delta$) and transfers from consumers to producers.

$p_{*}$, the set price, does not depend on $\theta$, the consumers left-digit bias, but on $\hat{\theta}$, the bias the firm perceives to exist. Such that $p_{*}$ solves 

$$
p_{*}\left(\hat{\theta},c,\epsilon\right)=\arg\max_{p}\left[\left(1-\hat{\theta}\right)p+\hat{\theta}\left(\lfloor p\rfloor+\Delta\right)\right]^{\epsilon}\left(p-c\right)
$$



As shown in the paper in Equation 6, the price is shifted up in the interior solutions region and down to a lower 99-ending price otherwise. Meaning that we know that the effect of the bias on prices are mixed in sign 

$$
p_{*}\left(\theta,c,\epsilon\right)\lessgtr p_{*}\left(0,c,\epsilon\right)
$$

 Further, if $\hat{\theta}<\theta$ then: If $p_{*}\left(\theta,c,\epsilon\right)>p_{*}\left(0,c,\epsilon\right)\Rightarrow p_{*}\left(\theta,c,\epsilon\right)>p_{*}\left(\hat{\text{\ensuremath{\theta}}},c,\epsilon\right)>p_{*}\left(0,c,\epsilon\right)$; and if $p_{*}\left(\theta,c,\epsilon\right)<p_{*}\left(0,c,\epsilon\right)$ and is 99-ending, then $p_{*}\left(\hat{\theta},c,\epsilon\right)\geq p_{*}\left(\theta,c,\epsilon\right)$. Meaning, under bias underestimation of firms, the effects on prices are also mixed in sign. Note that these effects are not affected by $\Delta$.

Together, these mean that the effects on consumer surplus and deadweight loss are ambiguous in sign as they depend on the underlying distribution of costs and elasticities.

<figure id="fig:fig1-app-Residuals-robustness">
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/residuals-iv.png" alt="Instrumental Variable" />
<figcaption aria-hidden="true">Instrumental Variable</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/residuals-semi.png" alt="Semi-elasticity" />
<figcaption aria-hidden="true">Semi-elasticity</figcaption>
</figure>
<figcaption>Figure A-1: Demand structure robsutness: Residualized demand for other specifications <span id="fig:fig1-app-Residuals-robustness" data-label="fig:fig1-app-Residuals-robustness"></span></figcaption>
</figure>

<figure id="fig:fig1-app-Residuals-robustness">
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/residuals-5th.png" alt="5th degree polynomial" />
<figcaption aria-hidden="true">5th degree polynomial</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/residuals-upcXchain.png" alt="Semi-elasticity with price floor" />
<figcaption aria-hidden="true">Semi-elasticity with price floor</figcaption>
</figure>
<p>Robustness: Alternative demand structures. Demeaned log-demand by price, residualizing upc-chain level price elasticity, seasonality, cross elasticities, store fixed effects, and promotion effects. Different dollar digits are designated by color. The size of each circle represents the number of observations. Within-dollar linear fits, weighted by number of observations, are added in solid lines. Plotted fixed effects estimated at 10-cent bins (e.g., $3.90-$3.99).</p>
<p>Panel (a): price is instrumented with the mean price of the same upc at the same week in stores of the same chain in other DMAs. Panel (b): price is included in regressions as a 5th degree polynomial (at the upc-chain level). Panel (c): regression is run as log(quantity) on linear price, thus assuming constant semi-elasticity. Panel (d): like (c) but with an added RHS variable of the floor of price (e.g., floor(4.29) = 4.00). This is equivalent to regressing log(quantity) on perceived price, and thus flat residuals are a test of whether the structural assumption of $\left(1-\theta\right)p+\theta\left(\left\lfloor p\right\rfloor +\Delta\right)$ is supported. Flat residuals are in contrast to the sawtooth patterns in panels (a)–(c) and in Figure 3.</p>
<figcaption>Figure A-1: Demand structure robsutness: Residualized demand for other specifications (conti.) <span id="fig:fig1-app-Residuals-robustness" data-label="fig:fig1-app-Residuals-robustness"></span></figcaption>
</figure>

<figure id="fig:fig2-app-drops-distributions">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA2_drops_distribution.png" alt="Figure A-2: Distribution of change in demand at dollar threshold" />
<p><span>Distributions of the change in demand at dollar thresholds above and below median UPC-chain price. The baseline distribution of UPC-chain is aggregated at different levels as indicated by different colors and line types. An average change of -0.06 indicates an average 6 percent discrete drop in demand when a dollar digit is crossed, above and beyond the price sensitivity.</span></p>
<figcaption>Figure A-2: Distribution of change in demand at dollar threshold <span id="fig:fig2-app-drops-distributions" data-label="fig:fig2-app-drops-distributions"></span></figcaption>
</figure>

<figure id="fig:fig4-app-Price-endings-CDFs">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA3_price-ending-cdf-by-first-digit.png" alt="Figure A-3: Price endings: CDF of price endings by dollar digit" />
</div>
<p><span>Empirical cumulative distributions of price-endings by dollar digit. Line color represents the first digit of the price, where $2 is the darkest and $9 is the lightest. The figure shows that as prices increase, chains use fewer lower price endings.</span></p>
<figcaption>Figure A-3: Price endings: CDF of price endings by dollar digit<span id="fig:fig4-app-Price-endings-CDFs" data-label="fig:fig4-app-Price-endings-CDFs"></span></figcaption>
</figure>

<figure id="fig:cdf-polynomial-fit">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA4_empirical_and_predicted_cdf_fit_example.png" alt="Figure A-4: Example of true CDF and fitted smooth distribution" />
</div>
<p><span>Circles and triangles are the empirical cumulative distribution of prices. The curve fits a logistic curve that is a 7th-degree polynomial in prices, fitted on the triangles. The polynomial parameters allow to define the unobserved cost distribution as a monotonic transformation of this smoothed price distribution.</span></p>
<figcaption>Figure A-4: Example of true CDF and fitted smooth distribution<span id="fig:cdf-polynomial-fit" data-label="fig:cdf-polynomial-fit"></span></figcaption>
</figure>

<figure id="fig:fig9-app-moments-and-moments-fit">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA5_moments_and_model_fit_example.png" alt="Figure A-5: Minimum distance estimation: empirical and predicted moments" />
</div>
<p><span>Empirical and predicted moments from a minimum distance estimation for different specifications. Each moment is share of prices in a 10-cent bin. The empirical moments are the shares of regular prices shown in grey solid bars. The predicted moments are shown in semi-transparent bars. For further details see Section 3. Sum-of-squared error values displayed on the top right corner of each panel state the goodness-of-fit for each specification.</span></p>
<figcaption>Figure A-5: Minimum distance estimation: empirical and predicted moments<span id="fig:fig9-app-moments-and-moments-fit" data-label="fig:fig9-app-moments-and-moments-fit"></span></figcaption>
</figure>

<figure id="fig:fig6-app-rule-of-thumb-heterogeneity">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA6_rule_of_thumb_heterogeneity.png" alt="Figure A-6: Estimates: Rule-of-thumb heterogeneity" />
</div>
<p><span>Estimates of pricing procedures parameters of rule-of-thumb pricing in which counterfactual prices are rounded to 99 or 49 (with 99 relative share on the right panel) with some frequency (left panel). The top row (“all”) shows the estimates from the aggregated price distribution corresponding to Table 3; subsequent rows show estimates by retail chain. Horizontal lines represent range of 2.5% and 97.5% estimates from a variety of assumptions and 300 bootstraps for each assumptions and sample.</span></p>
<figcaption>Figure A-6: Estimates: Rule-of-thumb heterogeneity<span id="fig:fig6-app-rule-of-thumb-heterogeneity" data-label="fig:fig6-app-rule-of-thumb-heterogeneity"></span></figcaption>
</figure>

<figure id="fig:fig5-app-perceived-params-heterogeneity">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA7_perceived_parameters_heterogeneity.png" alt="Figure A-7: Estimates: perceived parameters heterogeneity" />
</div>
<p><span>Estimates of pricing procedures parameters of optimal pricing (left-digit bias), and of partial incorporation (left-digit bias and incorporation). The top row (“all”) shows the estimates from the aggregated price distribution corresponding to Table 3; subsequent rows show estimates by retail chain. Triangles are estimates of left-digit bias assuming full incorporation; circles are estimates of the frequency of incorporating demand-estimated left-digit bias of 0.2 into pricing; squares show estimates of both parameters—allowing for a perceived left-digit bias that is only partially incorporated into pricing. Lines represent range of 2.5% and 97.5% estimates from a variety of assumptions and 300 bootstraps for each assumptions and sample.</span></p>
<figcaption>Figure A-7: Estimates: perceived parameters heterogeneity<span id="fig:fig5-app-perceived-params-heterogeneity" data-label="fig:fig5-app-perceived-params-heterogeneity"></span></figcaption>
</figure>

<figure id="fig:fig7-app-average-price-by-ldb">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA8_average_price_by_ldb.png" alt="Figure A-8: Simulation: Relative price level by left-digit bias" />
</div>
<p><span>Average price of products set by an optimizing firm by the level of left-digit bias. The horizontal axis is the degree of left-digit bias, and the vertical axis is the relative price to a no-bias case, normalized to 1. Each curve represents a different price elasticity. Lower prices with higher left-digit bias represent that the dominating force is to push prices down to 99-endings versus increase in markups for interior solutions or rounding up.</span></p>
<figcaption>Figure A-8: Simulation: Relative price level by left-digit bias<span id="fig:fig7-app-average-price-by-ldb" data-label="fig:fig7-app-average-price-by-ldb"></span></figcaption>
</figure>

<figure id="fig:fig8-app-two-product-monopolist-pricing">
<div class="center">
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA9a_two_products_illustration_price_schedule.png" alt="Two products illustration price schedule" />
<figcaption aria-hidden="true">Two products illustration price schedule</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA9b_two_products_illustration_NLP.png" alt="Two products illustration Next-lowest price" />
<figcaption aria-hidden="true">Two products illustration Next-lowest price</figcaption>
</figure>
</div>
<p><span>Panel (a) is an example of a pricing schedule of a product with and without cross elasticities of substitution between that product and a potential substitute sold by the same firm. The same-price elasticity of each product is -2. Solid lines are the prices if there is no substitution between the products, and dashed lines are when there is a cross-elasticity of 0.1. Panel (b) shows next-lowest price-endings by first digit and cross-elasticity. Next-lowest prices are larger with stronger cross-elasticity represented by triangles which are higher than circles.</span></p>
<figcaption>Figure A-9: Illustration: pricing schedule of a 2-product monopolist <span id="fig:fig8-app-two-product-monopolist-pricing" data-label="fig:fig8-app-two-product-monopolist-pricing"></span></figcaption>
</figure>

<figure id="fig:Real-prices-on-sale-cond-probabilities">
<div class="center">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA10_data_description_real_on_sale_nielsen.png" alt="Figure A-10: Data description: “real” and “on-sale” by last digit of observed price" />
</div>
<p><span>The figure shows the shares of observed prices that are to-the-cent (left) and on-sale (right), conditional on the last digit of the (rounded to the cent) price. For example, on the left, prices ending with 9 are 94 percent to-the-cent while 2-ending prices are to-the-cent in 21 percent of observations. Meaning, for 79 percent of observed 2-ending rounded price, the observation represents a mixture of several prices. On the right, an observation is on-sale if the actual price is lower than the regular price. A 9-ending price is on-sale 17 percent of the time, while a 0-ending price is on-sale for 66 percent of these observations.</span></p>
<figcaption>Figure A-10: Data description: “real” and “on-sale” by last digit of observed price <span id="fig:Real-prices-on-sale-cond-probabilities" data-label="fig:Real-prices-on-sale-cond-probabilities"></span></figcaption>
</figure>

<figure id="fig:fig3-app-HMS-correlations">
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA11_hms_correlates.png" alt="Figure A-11: Bias Heterogeneity: Correlates of product and clientele characteristics with left-digt bias" />
<p>The figures show the correlation between product-level left-digit bias estimates and underlying characteristics of the product and its clientele. Product-level estimates are averaged in 50 equally sized bins of the horizontal axis. In each facet, the horizontal axis is the characteristic variable, and the vertical axis is estimated left-digit bias. Data on clientele characteristics are calculated from NielsenIQ consumer panel.</p>
<p>Clockwise from top-left: panels show the association with education of heads of product-purchasing households (standardized across households); log of purchasing households income; log of number of units of a product purchased in a single shopping trip; and the log average product price. Further details in Appendix Section F.</p>
<figcaption>Figure A-11: Bias Heterogeneity: Correlates of product and clientele characteristics with left-digt bias<span id="fig:fig3-app-HMS-correlations" data-label="fig:fig3-app-HMS-correlations"></span></figcaption>
</figure>

<figure id="fig:fig10-app-demand-supply-estimated-elastictiy-and-thetas">
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA12a_demand_vs_supply_thetas_elasticity_estimated.png" alt="Estimated left-digit-bias" />
<figcaption aria-hidden="true">Estimated left-digit-bias</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/left-digit-bias-firm-pricing/img/figA12b_demand_vs_supply_thetas_elasticity_estimated.png" alt="Estimated elasticity" />
<figcaption aria-hidden="true">Estimated elasticity</figcaption>
</figure>
<p><span>Estimates of chain-level perceived left-digit bias (panel A) and perceived price elasticity (panel B) by chains against their actual demand estimated values. Dashed line represents 45-degree line. Vertical gray lines represent range of 2.5% to 97.5% estimates under different assumptions and 300 bootstraps of the sample for each assumption. Unlike the estimates assuming a fixed elasticity level (Appendix Figure A-7), left-digit bias and elasticity are weakly separable. While we cannot reject that left-digit bias estimates here are correct, it requires unreasonable perceived elasticity.</span></p>
<figcaption>Figure A-12: Chain-level estimates of perceived left-digit bias and elasticity versus demand estimated values<span id="fig:fig10-app-demand-supply-estimated-elastictiy-and-thetas" data-label="fig:fig10-app-demand-supply-estimated-elastictiy-and-thetas"></span></figcaption>
</figure>

<div class="landscape">

<div class="centering">

<div id="tab:Estimates-of-drops-thetas-robust">

<table>
<caption>Table A-1: Estimates of drops and left-digit bias parameter, Robustness Check</caption>
<tbody>
<tr>
<td colspan="2" style="text-align: left;"></td>
<td style="text-align: center;">Mean</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">Number of</td>
<td colspan="3" style="text-align: center;">Percentile</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">estimate</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">estimates</td>
<td style="text-align: center;">25th</td>
<td style="text-align: center;">median</td>
<td style="text-align: center;">75th</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;"><em>Panel A: Drops in demand (% change)</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="2" style="text-align: left;">Shrunk based on aggregated estimates</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(1)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">-7.05</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">82</td>
<td style="text-align: center;">-11.15</td>
<td style="text-align: center;">-5.62</td>
<td style="text-align: center;">-1.44</td>
</tr>
<tr>
<td style="text-align: left;">(2)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">-5.92</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">1696</td>
<td style="text-align: center;">-13.46</td>
<td style="text-align: center;">-5.67</td>
<td style="text-align: center;">2.65</td>
</tr>
<tr>
<td style="text-align: left;">(3)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">-7.71</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">5751</td>
<td style="text-align: center;">-18.12</td>
<td style="text-align: center;">-6.46</td>
<td style="text-align: center;">3.79</td>
</tr>
<tr>
<td style="text-align: left;">(4)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">-6.62</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">13760</td>
<td style="text-align: center;">-16.85</td>
<td style="text-align: center;">-5.74</td>
<td style="text-align: center;">4.49</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;">Raw based on aggregated estimates</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(5)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">-6.94</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">82</td>
<td style="text-align: center;">-11.17</td>
<td style="text-align: center;">-5.62</td>
<td style="text-align: center;">-1.33</td>
</tr>
<tr>
<td style="text-align: left;">(6)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">-4.33</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">1696</td>
<td style="text-align: center;">-14.25</td>
<td style="text-align: center;">-5.44</td>
<td style="text-align: center;">3.52</td>
</tr>
<tr>
<td style="text-align: left;">(7)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">-6.35</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">5751</td>
<td style="text-align: center;">-21.09</td>
<td style="text-align: center;">-6.69</td>
<td style="text-align: center;">5.92</td>
</tr>
<tr>
<td style="text-align: left;">(8)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">-5.31</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">13760</td>
<td style="text-align: center;">-20.30</td>
<td style="text-align: center;">-5.80</td>
<td style="text-align: center;">7.25</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;"><em>Panel B: Left-digit Bias Estimates</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="2" style="text-align: left;">Shrunk based on aggregated estimates</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(9)</td>
<td style="text-align: left;">Aggregated</td>
<td style="text-align: center;">0.57</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">1</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(10)</td>
<td style="text-align: left;">Chain</td>
<td style="text-align: center;">0.48</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">25</td>
<td style="text-align: center;">0.36</td>
<td style="text-align: center;">0.46</td>
<td style="text-align: center;">0.58</td>
</tr>
<tr>
<td style="text-align: left;">(11)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">0.42</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">41</td>
<td style="text-align: center;">0.23</td>
<td style="text-align: center;">0.34</td>
<td style="text-align: center;">0.56</td>
</tr>
<tr>
<td style="text-align: left;">(12)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">0.31</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">882</td>
<td style="text-align: center;">0.12</td>
<td style="text-align: center;">0.27</td>
<td style="text-align: center;">0.51</td>
</tr>
<tr>
<td style="text-align: left;">(13)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">3213</td>
<td style="text-align: center;">0.04</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;">0.43</td>
</tr>
<tr>
<td style="text-align: left;">(14)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">0.22</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">7900</td>
<td style="text-align: center;">0.04</td>
<td style="text-align: center;">0.21</td>
<td style="text-align: center;">0.40</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;">Raw based on aggregated estimates</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(15)</td>
<td style="text-align: left;">Aggregated</td>
<td style="text-align: center;">0.57</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">1</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(16)</td>
<td style="text-align: left;">Chain</td>
<td style="text-align: center;">0.48</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">25</td>
<td style="text-align: center;">0.36</td>
<td style="text-align: center;">0.46</td>
<td style="text-align: center;">0.58</td>
</tr>
<tr>
<td style="text-align: left;">(17)</td>
<td style="text-align: left;">Module</td>
<td style="text-align: center;">0.43</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">41</td>
<td style="text-align: center;">0.23</td>
<td style="text-align: center;">0.34</td>
<td style="text-align: center;">0.56</td>
</tr>
<tr>
<td style="text-align: left;">(18)</td>
<td style="text-align: left;">Module-Chain</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">882</td>
<td style="text-align: center;">0.07</td>
<td style="text-align: center;">0.33</td>
<td style="text-align: center;">0.68</td>
</tr>
<tr>
<td style="text-align: left;">(19)</td>
<td style="text-align: left;">UPC</td>
<td style="text-align: center;">0.40</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">3213</td>
<td style="text-align: center;">-0.07</td>
<td style="text-align: center;">0.27</td>
<td style="text-align: center;">0.75</td>
</tr>
<tr>
<td style="text-align: left;">(20)</td>
<td style="text-align: left;">UPC-Chain</td>
<td style="text-align: center;">0.30</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">7900</td>
<td style="text-align: center;">-0.12</td>
<td style="text-align: center;">0.24</td>
<td style="text-align: center;">0.74</td>
</tr>
</tbody>
</table>

</div>

</div>

Panel A shows distributions of changes in demand at dollar crossing, and panel B shows the distribution of left-digit bias estimates. Changes in demand are estimated as discrete breaks in demand at the upc-chain median price’s dollar digit and the digit above it (for example, if the median price is \$3.42, it will have drops at \$3 and \$4). The numbers in column titled “Number of estimates” may be larger due to the doubling effect (e.g., the number of upc-chains is larger). The estimates are interpreted in the following way: a mean estimate of -6.62 means that demand drops on average by 6.62 percent when the dollar digit changes, above and beyond the price sensitivity.

Panel A: Each row displays estimated drops based on different levels. Rows (1) through (4) are shrunk estimands, estimated directly at the Module/Module-Chain/UPC level. Rows (5) through (8) are the raw estimates on aggregated level.

Panel B: Each row displays estimated Left-digit bias parameters, estimated at aggregated levels. Rows (9) through (14) provides the estimate at multiple levels shrunk based on aggregated estimate. Rows (15) through (20) show raw estimates for different specifications based on aggregated estimates.

</div>

<div class="landscape">

<div class="centering">

<div id="tab:best-fit-models">

|  |  |  |  |  |  |  |
|:---|:---|:--:|:--:|:--:|:--:|:--:|
|  | Type | Elasticity | Count as best fit | Share as best fit | Average Rank |  |
| 1-3 |  |  |  |  |  |  |
| \(1\) | Rule-of-thumb 99 or 49 | -1.5 | 60654 | 0.492 | 2.56 |  |
| \(2\) | Estimate left-digit bias and its incorporation | -3.0 | 32107 | 0.261 | 2.73 |  |
| \(3\) | Estimate left-digit bias and its incorporation | -1.5 | 15635 | 0.127 | 3.06 |  |
| \(4\) | Estimate left-digit bias and elasticity | estimated | 13186 | 0.107 | 4.14 |  |
| \(5\) | Estimate left-digit bias | -3.0 | 1347 | 0.011 | 5.50 |  |
| \(6\) | Assume left-digit-bias (0.1), estimate incorporation | -3.0 | 100 | 0.001 | 4.60 |  |
| \(7\) | Estimate left-digit bias | -1.5 | 177 | 0.001 | 5.69 |  |
| \(8\) | Assume left-digit-bias (0.2), estimate incorporation | -1.5 | 0 | 0.000 | 7.10 |  |

Table A-2: Best-fit model based on different specifications

</div>

</div>

Alternative ranking of pricing procedures’ goodness-of-fit. For each combination of assumptions, sample, and bootstrap draw, eight pricing procedures are estimated and then ranked by their sum-of-squared errors (the difference between predicted and empirical moments). “–as best fit” columns display the counts and shares of the corresponding pricing procedure as being the best-of-eight; the “average rank” is the average rank where 1 is the lowest SSE and 8 is the highest.

</div>

<div class="landscape">

<div class="centering">

<div id="tab:robust-Counterfactual-profits">

<table>
<caption>Table A-3: Profits lost when the firm underestimates left-digit bias, Alternative Assumptions</caption>
<thead>
<tr>
<th colspan="7" style="text-align: center;">Assumed scenario</th>
<th style="text-align: center;"></th>
<th style="text-align: center;"></th>
<th style="text-align: center;"></th>
<th style="text-align: center;"></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>1-9</span></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">Perceived</td>
<td style="text-align: center;">Perceived</td>
<td style="text-align: center;">Frequency</td>
<td style="text-align: center;">$\theta_2$</td>
<td style="text-align: center;">True</td>
<td style="text-align: center;">True</td>
<td style="text-align: center;">Rule-</td>
<td style="text-align: center;">Relative</td>
<td style="text-align: center;">Relative</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">elasticity</td>
<td style="text-align: center;">LDB</td>
<td style="text-align: center;">of LDB</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">LDB</td>
<td style="text-align: center;">Elasticity</td>
<td style="text-align: center;">of-thumb</td>
<td style="text-align: center;">profits</td>
<td style="text-align: center;">CS</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">incorporation</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">frequency</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><span>1-11</span></td>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(1)</td>
<td style="text-align: left;">Rule-of-thumb pricing at 99 or 49</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.4</td>
<td style="text-align: center;">-4.65</td>
<td style="text-align: center;">-5.29</td>
</tr>
<tr>
<td style="text-align: left;">(2)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.61</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.89</td>
<td style="text-align: center;">-4.85</td>
</tr>
<tr>
<td style="text-align: left;">(3)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.07</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.75</td>
<td style="text-align: center;">-1.60</td>
</tr>
<tr>
<td style="text-align: left;">(4)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.032</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.65</td>
<td style="text-align: center;">-1.15</td>
</tr>
<tr>
<td style="text-align: left;">(5)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.008</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.28</td>
<td style="text-align: center;">-4.61</td>
</tr>
<tr>
<td style="text-align: left;">(6)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.200</td>
<td style="text-align: center;">0.29</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.42</td>
<td style="text-align: center;">-3.80</td>
</tr>
<tr>
<td style="text-align: left;">(7)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.100</td>
<td style="text-align: center;">0.50</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-2.04</td>
<td style="text-align: center;">-1.01</td>
</tr>
<tr>
<td style="text-align: left;">(8)</td>
<td style="text-align: left;">Heterogenous true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">$N\left(0.2,0.05\right)$</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.33</td>
<td style="text-align: center;">-4.86</td>
</tr>
<tr>
<td style="text-align: left;">(9)</td>
<td style="text-align: left;">Heterogenous underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">$N\left(0.017,0.005\right)$</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.05</td>
<td style="text-align: center;">-4.88</td>
</tr>
<tr>
<td style="text-align: left;">(10)</td>
<td style="text-align: left;">Heterogenous elasticity</td>
<td style="text-align: center;">$U[-1.9, -1.1]$</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">$U[-1.9, -1.1]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.17</td>
<td style="text-align: center;">-6.00</td>
</tr>
<tr>
<td style="text-align: left;">(11)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-6.45</td>
<td style="text-align: center;">-5.43</td>
</tr>
<tr>
<td style="text-align: left;">(12)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0.25</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-4.43</td>
<td style="text-align: center;">-2.10</td>
</tr>
<tr>
<td colspan="9" style="text-align: left;"><em>Panel B: If consumers round up when ignoring the last digits $\Delta= 0.99$</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">(13)</td>
<td style="text-align: left;">Rule-of-thumb pricing at 99 or 49</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.4</td>
<td style="text-align: center;">-1.83</td>
<td style="text-align: center;">-6.85</td>
</tr>
<tr>
<td style="text-align: left;">(14)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.61</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.37</td>
<td style="text-align: center;">-7.18</td>
</tr>
<tr>
<td style="text-align: left;">(15)</td>
<td style="text-align: left;">Partial incorporation of underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.070</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.20</td>
<td style="text-align: center;">1.83</td>
</tr>
<tr>
<td style="text-align: left;">(16)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.032</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.74</td>
<td style="text-align: center;">2.11</td>
</tr>
<tr>
<td style="text-align: left;">(17)</td>
<td style="text-align: left;">Underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.008</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.96</td>
<td style="text-align: center;">-7.05</td>
</tr>
<tr>
<td style="text-align: left;">(18)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.200</td>
<td style="text-align: center;">0.29</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-2.18</td>
<td style="text-align: center;">-4.98</td>
</tr>
<tr>
<td style="text-align: left;">(19)</td>
<td style="text-align: left;">Partial incorporation of true LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0.100</td>
<td style="text-align: center;">0.50</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.37</td>
<td style="text-align: center;">1.14</td>
</tr>
<tr>
<td style="text-align: left;">(20)</td>
<td style="text-align: left;">Heterogenous true LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">$N\left(0.2,0.05\right)$</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.23</td>
<td style="text-align: center;">-7.19</td>
</tr>
<tr>
<td style="text-align: left;">(21)</td>
<td style="text-align: left;">Heterogenous underestimated LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">$N\left(0.017,0.005\right)$</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.47</td>
<td style="text-align: center;">-7.18</td>
</tr>
<tr>
<td style="text-align: left;">(22)</td>
<td style="text-align: left;">Heterogenous elasticity</td>
<td style="text-align: center;">$U[-1.9, -1.1]$</td>
<td style="text-align: center;">0.017</td>
<td style="text-align: center;">0.60</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">$U[-1.9, -1.1]$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-1.28</td>
<td style="text-align: center;">-3.85</td>
</tr>
<tr>
<td style="text-align: left;">(23)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.20</td>
<td style="text-align: center;">-1.5</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-3.16</td>
<td style="text-align: center;">-7.08</td>
</tr>
<tr>
<td style="text-align: left;">(24)</td>
<td style="text-align: left;">Ignoring LDB</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">1.00</td>
<td style="text-align: center;">0</td>
<td style="text-align: center;">0.10</td>
<td style="text-align: center;">-3.0</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-2.89</td>
<td style="text-align: center;">2.40</td>
</tr>
</tbody>
</table>

</div>

</div>

Percentages of profits and consumer surplus relative to optimal pricing procedure—in the two right-most columns. Each row describes a different assumed scenario as detailed by the seven left columns. For example, row (1) shows that if the true and perceived elasticity is -1.5 and true left-digit bias is 0.2 on dimes and cents versus dollars and 0.25 on cents versus dimes, but a firm prices according to a rounding rule-of-thumb for a random 40 percent of prices, then it loses 4.65 percent of potential gross profits with 5.3 percent lower consumer surplus relative to if it were to price optimally given the true price elasticity and left-digit bias.

Panel A shows the profits lost if the perceived price is $\hat{p}=\left(1-\theta-\theta_{2}\right)p+\theta p_{1}+\theta_{2}\left(p_{1}+p_{0.1}\right),$ that is, with extra ignorance of the cent digit only, assuming the firm prices as if $\hat{\theta}_{2}=\theta_{2}=0.25$. Panel B shows the profits lost when perceived price is $\hat{p}=\left(1-\theta\right)p+\theta\left(p_{1}+0.99\right)$, meaning that consumers assume the price ends with 99 with weight $\theta$. Each row makes a different assumption about the “true” parameters and the perceived ones. The common assumption is that the firm knows the true price elasticity.

</div>

<div class="centering">

<div id="tab:41-modules">

|  |  |  |  |  |  |
|:--:|:--:|:--:|:--:|:--:|:--:|
| Module | Module Description | Total Revenue | Unique Number | Total Revenue | Unique Number |
|  |  | in Module (\$M) (Full) | of Products (Full) | in Module (\$M) (Clean) | of Products (Clean) |
|  |  | \(1\) | \(2\) | \(3\) | \(4\) |
| 1040 | FRUIT JUICE - ORANGE - OTHER CONTAINER | 3049.74 | 1149 | 188.43 | 97 |
| 1042 | FRUIT DRINKS- OTHER CONTAINER | 4901.14 | 6652 | 18.64 | 47 |
| 1272 | BABY MILK AND MILK FLAVORING | 2241.21 | 612 | 7.51 | 22 |
| 1290 | SOUP - CANNED | 4116.9 | 3350 | 30.45 | 52 |
| 1311 | DOG FOOD - DRY TYPE | 1847.03 | 2184 | 65.33 | 84 |
| 1323 | SNACKS - POTATO CHIPS | 3991.65 | 6439 | 65.56 | 112 |
| 1326 | SNACKS - TORTILLA CHIPS | 2833.57 | 2648 | 96.96 | 87 |
| 1344 | CEREAL - READY TO EAT | 6710.33 | 4254 | 98.66 | 87 |
| 1362 | COOKIES | 5331.08 | 18171 | 71.02 | 91 |
| 1463 | GROUND AND WHOLE BEAN COFFEE | 5458.24 | 9093 | 138.87 | 186 |
| 1484 | SOFT DRINKS - CARBONATED | 9915.53 | 8702 | 30.13 | 26 |
| 1487 | WATER-BOTTLED | 6179.65 | 5203 | 78.7 | 34 |
| 1493 | CANDY - CHOCOLATE | 2781.74 | 13236 | 11.7 | 17 |
| 1498 | CANDY - NON-CHOCOLATE | 1497.12 | 20052 | 26.39 | 29 |
| 1553 | SOFT DRINKS - LOW CALORIE | 6313.37 | 4971 | 31.44 | 29 |
| 2623 | ENTREES - ITALIAN - 1 FOOD - FROZEN | 1907.9 | 2035 | 44.88 | 65 |
| 2631 | PIZZA - FROZEN | 3406.97 | 3723 | 43.49 | 105 |
| 2672 | ICE CREAM - BULK | 4795.63 | 8185 | 86.7 | 179 |
| 2675 | FROZEN NOVELTIES | 3344.41 | 5320 | 82.3 | 112 |
| 3574 | LUNCHMEAT - SLICED - REFRIGERATED | 2236.31 | 2823 | 190.08 | 178 |
| 3576 | FRANKFURTERS - REFRIGERATED | 2023.09 | 1552 | 184.28 | 126 |
| 3577 | BACON - REFRIGERATED | 3046.78 | 1300 | 265.64 | 165 |
| 3580 | ENTREES - REFRIGERATED | 3196.45 | 5967 | 136.16 | 137 |
| 3590 | CHEESE - SHREDDED | 3533.42 | 1804 | 224.89 | 159 |
| 3603 | YOGURT - REFRIGERATED | 6018.93 | 5795 | 2.32 | 11 |
| 3618 | LUNCHMEAT - DELI POUCHES - REFRIGERATED | 1704.89 | 1450 | 86.86 | 93 |
| 3625 | DAIRY - MILK - REFRIGERATED | 9794.05 | 2746 | 476.15 | 136 |
| 4004 | BAKERY - CAKES - FRESH | 2705.74 | 11061 | 94.28 | 92 |
| 4100 | EGGS - FRESH | 4428.96 | 1380 | 379.17 | 118 |
| 4225 | FRESH FRUIT - REMAINING | 4150.39 | 5052 | 183.37 | 56 |
| 5000 | BEER | 4991.75 | 5961 | 221.21 | 84 |
| 5010 | LIGHT BEER (LOW CALORIE/ALCOHOL) | 5218.65 | 997 | 265.4 | 56 |
| 7012 | DETERGENTS - HEAVY DUTY - LIQUID | 2663.12 | 2735 | 58.74 | 105 |
| 7080 | BLEACH - LIQUID/GEL | 318.52 | 352 | 31.88 | 57 |
| 7260 | TOILET TISSUE | 3900.57 | 1688 | 83.66 | 76 |
| 7734 | PAPER TOWELS | 2754.55 | 1734 | 43.01 | 60 |
| 7870 | BATTERIES | 684.41 | 1397 | 52.12 | 49 |
| 8412 | ANTACIDS | 587.65 | 1115 | 12.46 | 53 |
| 8420 | PAIN REMEDIES - HEADACHE | 974.75 | 1784 | 53.77 | 69 |
| 8423 | COLD REMEDIES - ADULT | 1056.76 | 2374 | 16.54 | 70 |
| 8444 | DISPOSABLE DIAPERS | 1119.66 | 2676 | 12.91 | 64 |

Table A-4: 41 Modules summary statistics

</div>

</div>

The table presents summary statistics for the 41 modules used in the analysis. *Module* column displays the 4-digit module number from the Nielsen data, and the *Module Description* column provides qualitative description of the given module. Columns (1) and (2) describe the total revenue (in \$ millions) and the number of products per module, respectively, for the raw data. Columns (3) and (4) describe the total revenue (in \$ millions) and the number of products per module, respectively, for the fully cleaned data (corresponds to row (8) in Appendix Table A-5).

<div class="landscape">

<div class="centering">

<div id="tab:step-by-step-summarry-stat">

<table>
<caption>Table A-5: Step-by-Step summary statistics</caption>
<tbody>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">Number of</td>
<td style="text-align: center;">Number of</td>
<td style="text-align: center;">Number of</td>
<td style="text-align: center;">Total Revenue</td>
<td style="text-align: center;">Median Number</td>
</tr>
<tr>
<td colspan="2" style="text-align: left;">Step</td>
<td style="text-align: center;">UPC</td>
<td style="text-align: center;">UPC-Chain</td>
<td style="text-align: center;">Observations (Millions)</td>
<td style="text-align: center;">($Billions)</td>
<td style="text-align: center;">of Stores</td>
</tr>
<tr>
<td style="text-align: left;">(1)</td>
<td style="text-align: left;">Raw data</td>
<td style="text-align: center;">189722</td>
<td style="text-align: center;">979092</td>
<td style="text-align: center;">5177.60</td>
<td style="text-align: center;">147.73</td>
<td style="text-align: center;">3602</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">-</td>
<td style="text-align: center;">-</td>
<td style="text-align: center;">-</td>
<td style="text-align: center;">-</td>
<td style="text-align: center;">-</td>
</tr>
<tr>
<td style="text-align: left;">(2)</td>
<td style="text-align: left;">Filtering on 3-year stores, 5-year upcs</td>
<td style="text-align: center;">63535</td>
<td style="text-align: center;">255626</td>
<td style="text-align: center;">3814.66</td>
<td style="text-align: center;">113.47</td>
<td style="text-align: center;">2483</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(33%)</td>
<td style="text-align: center;">(33%)</td>
<td style="text-align: center;">(74%)</td>
<td style="text-align: center;">(77%)</td>
<td style="text-align: center;">(69%)</td>
</tr>
<tr>
<td style="text-align: left;">(3)</td>
<td style="text-align: left;">Filtering on Popular/available</td>
<td style="text-align: center;">6909</td>
<td style="text-align: center;">23249</td>
<td style="text-align: center;">548.01</td>
<td style="text-align: center;">44.13</td>
<td style="text-align: center;">2280</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(11%)</td>
<td style="text-align: center;">(11%)</td>
<td style="text-align: center;">(14%)</td>
<td style="text-align: center;">(39%)</td>
<td style="text-align: center;">(92%)</td>
</tr>
<tr>
<td style="text-align: left;">(4)</td>
<td style="text-align: left;">Filtering on clean stores</td>
<td style="text-align: center;">6187</td>
<td style="text-align: center;">18486</td>
<td style="text-align: center;">181.56</td>
<td style="text-align: center;">10.49</td>
<td style="text-align: center;">1953</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(90%)</td>
<td style="text-align: center;">(90%)</td>
<td style="text-align: center;">(33%)</td>
<td style="text-align: center;">(24%)</td>
<td style="text-align: center;">(86%)</td>
</tr>
<tr>
<td style="text-align: left;">(5)</td>
<td style="text-align: left;">Filtering on share of first digit</td>
<td style="text-align: center;">4113</td>
<td style="text-align: center;">10864</td>
<td style="text-align: center;">102.71</td>
<td style="text-align: center;">6.57</td>
<td style="text-align: center;">1598</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(66%)</td>
<td style="text-align: center;">(66%)</td>
<td style="text-align: center;">(57%)</td>
<td style="text-align: center;">(63%)</td>
<td style="text-align: center;">(82%)</td>
</tr>
<tr>
<td style="text-align: left;">(6)</td>
<td style="text-align: left;">Filtering on average price</td>
<td style="text-align: center;">3515</td>
<td style="text-align: center;">9233</td>
<td style="text-align: center;">86.99</td>
<td style="text-align: center;">4.92</td>
<td style="text-align: center;">1564</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(85%)</td>
<td style="text-align: center;">(85%)</td>
<td style="text-align: center;">(85%)</td>
<td style="text-align: center;">(75%)</td>
<td style="text-align: center;">(98%)</td>
</tr>
<tr>
<td style="text-align: left;">(7)</td>
<td style="text-align: left;">Filtering by at least one price</td>
<td style="text-align: center;">3475</td>
<td style="text-align: center;">9107</td>
<td style="text-align: center;">83.82</td>
<td style="text-align: center;">4.80</td>
<td style="text-align: center;">1502</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;">change in a store in a year</td>
<td style="text-align: center;">(99%)</td>
<td style="text-align: center;">(99%)</td>
<td style="text-align: center;">(96%)</td>
<td style="text-align: center;">(98%)</td>
<td style="text-align: center;">(96%)</td>
</tr>
<tr>
<td style="text-align: left;">(8)</td>
<td style="text-align: left;">Filtering by clean.flag = 1</td>
<td style="text-align: center;">3475</td>
<td style="text-align: center;">9107</td>
<td style="text-align: center;">77.87</td>
<td style="text-align: center;">4.29</td>
<td style="text-align: center;">1502</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: left;"></td>
<td style="text-align: center;">(100%)</td>
<td style="text-align: center;">(100%)</td>
<td style="text-align: center;">(93%)</td>
<td style="text-align: center;">(89%)</td>
<td style="text-align: center;">(100%)</td>
</tr>
</tbody>
</table>

</div>

</div>

This table presents step-by-step summary of data cleaning process for the Nielsen data. In parentheses are the percentages of the filtered observations relative to the previous step (for example, number of UPC after filtering on 3-year stores and 5-year UPCs is 33 percent of the number of UPC from the raw data). Row (1) displays information for the raw data. Row (2) is after keeping stores that show up for at least for 3 years, and UPC-chain pairs for at least 5 years. Row (3) shows statistics after filtering to keep only popular and available products (sell for at least 200 weeks with at most 10 time-series breaks of no sales). Row (4) keeps only UPC-stores with at most 2 percent of observations ending with 1,2, or 3 cents. Row (5) excludes products with insufficient price variation (excludes products if more than 80 percent of the prices begin with the same first digit). Row (6) filters to keep observations with the mean price between \$1.50 and \$12.0. Row (7) keeps UPC stores with at least one price change per year on average. Lastly, Row (8) displays statistics after keeping observations with same-price spells of length 2 at least, if there is exactly 1 unit sold, or if the price in other stores at that week is the same price.

</div>

<div class="landscape">

<div class="centering">

<div id="tab:HMS-correlations">

<table>
<caption>Table A-6: Correlations between product-level left-digit bias and product characteristics</caption>
<tbody>
<tr>
<td style="text-align: left;">Dependent Variable:</td>
<td colspan="6" style="text-align: center;">Left-digit bias</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
<td style="text-align: center;">(4)</td>
<td style="text-align: center;">(5)</td>
<td style="text-align: center;">(6)</td>
</tr>
<tr>
<td style="text-align: left;">log(average price)</td>
<td style="text-align: center;">0.181$^{***}$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.175$^{***}$</td>
<td style="text-align: center;">0.164$^{***}$</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.020)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.029)</td>
</tr>
<tr>
<td style="text-align: left;">log(per-trip units)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.267$^{***}$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.073</td>
<td style="text-align: center;">-0.071</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.059)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.054)</td>
<td style="text-align: center;">(0.050)</td>
</tr>
<tr>
<td style="text-align: left;">log(income)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.019</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.145</td>
<td style="text-align: center;">0.133</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.063)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.088)</td>
<td style="text-align: center;">(0.085)</td>
</tr>
<tr>
<td style="text-align: left;">education (z-score)</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">-0.021$^{***}$</td>
<td style="text-align: center;">-0.050$^{***}$</td>
<td style="text-align: center;">-0.044$^{***}$</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.008)</td>
<td style="text-align: center;">(0.011)</td>
<td style="text-align: center;">(0.012)</td>
</tr>
<tr>
<td style="text-align: left;"><em>Fixed-effects</em></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">Module</td>
</tr>
<tr>
<td style="text-align: left;">Observations</td>
<td style="text-align: center;">2,559</td>
<td style="text-align: center;">2,559</td>
<td style="text-align: center;">2,559</td>
<td style="text-align: center;">2,559</td>
<td style="text-align: center;">2,559</td>
<td style="text-align: center;">2,559</td>
</tr>
<tr>
<td style="text-align: left;">R$^2$</td>
<td style="text-align: center;">0.05569</td>
<td style="text-align: center;">0.01647</td>
<td style="text-align: center;">$6.19\times 10^{-4}$</td>
<td style="text-align: center;">0.00353</td>
<td style="text-align: center;">0.06649</td>
<td style="text-align: center;">0.10495</td>
</tr>
<tr>
<td style="text-align: left;">Within R$^2$</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.03914</td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><em>Signif. Codes: ***: 0.01, **: 0.05, *: 0.1</em></td>
</tr>
</tbody>
</table>

</div>

</div>

The table shows results from regressing product-level left-digit-bias estimates on a product average price, and purchasing households per-trip units bought, income, and education (highest among household heads). Columns (1)-(4) are the univariate correlates, while (5)-(6) include all variables. Column (6) includes 41 module fixed effects (e.g., “pizza - frozen”). In parentheses are standard errors clustered at the module-level.

</div>

## References

<div id="refs" class="references csl-bib-body hanging-indent" role="list">

<div id="ref-aalto2005markets" class="csl-entry" role="listitem">

Aalto-Setala, Ville. 2005. “How Do Markets Behave? The Adjustment of Price Endings.” *Journal of Product & Brand Management* 14 (7): 455–59.

</div>

<div id="ref-AndersonSimester" class="csl-entry" role="listitem">

Anderson, Eric T., and Duncan I. Simester. 2003. “Effects of \$9 Price Endings on Retail Sales: Evidence from Field Experiments.” *Quantitative Marketing and Economics* 1 (1): 93–110.

</div>

<div id="ref-anderson2015price" class="csl-entry" role="listitem">

Anderson, Eric, Nir Jaimovich, and Duncan Simester. 2015. “Price Stickiness: Empirical Evidence of the Menu Cost Channel.” *Review of Economics and Statistics* 97 (4): 813–26.

</div>

<div id="ref-ashton2014left" class="csl-entry" role="listitem">

Ashton, Lydia. 2014. *Left-Digit Bias and Inattention in Retail Purchases: Evidence from a Field Experiment*.

</div>

<div id="ref-ater2017round" class="csl-entry" role="listitem">

Ater, Itai, and Omri Gerlitz. 2017. “Round Prices and Price Rigidity: Evidence from Outlawing Odd Prices.” *Journal of Economic Behavior & Organization* 144: 188–203.

</div>

<div id="ref-azar2007relative" class="csl-entry" role="listitem">

Azar, Ofer H. 2007. “Relative Thinking Theory.” *The Journal of Socio-Economics* 36 (1): 1–14.

</div>

<div id="ref-backus2019empirical" class="csl-entry" role="listitem">

Backus, Matthew, Thomas Blake, and Steven Tadelis. 2019. “On the Empirical Content of Cheap-Talk Signaling: An Application to Bargaining.” *Journal of Political Economy* 127 (4): 1599–628.

</div>

<div id="ref-Basu1997" class="csl-entry" role="listitem">

Basu, Kaushik. 1997. “Why Are so Many Goods Priced to End in Nine? And Why This Practice Hurts the Producers.” *Economics Letters* 54 (1): 41–44.

</div>

<div id="ref-Basu2006" class="csl-entry" role="listitem">

Basu, Kaushik. 2006. “Consumer Cognition and Pricing in the Nines in Oligopolistic Markets.” *Journal of Economics & Management Strategy* 15 (1): 125–41.

</div>

<div id="ref-berry1995automobile" class="csl-entry" role="listitem">

Berry, Steven, James Levinsohn, and Ariel Pakes. 1995. “Automobile Prices in Market Equilibrium.” *Econometrica: Journal of the Econometric Society*, 841–90.

</div>

<div id="ref-BizerSchindler" class="csl-entry" role="listitem">

Bizer, George Y., and Robert M. Schindler. 2005. “Direct Evidence of Ending-Digit Drop-Off in Price Information Processing.” *Psychology and Marketing* 22 (10): 771–83.

</div>

<div id="ref-blattberg1990sales" class="csl-entry" role="listitem">

Blattberg, Robert C, and Scott A Neslin. 1990. *Sales Promotion: Concepts, Methods, and Strategies*. Prentice Hall.

</div>

<div id="ref-blattberg1988issues" class="csl-entry" role="listitem">

Blattberg, Robert C, and Kenneth J Wisniewski. 1988. *Issues in Modeling Store Level Scanner Data*. University of Chicago, Center for Research in Marketing.

</div>

<div id="ref-bray2006effect" class="csl-entry" role="listitem">

Bray, Jeffery Paul, and Christine Harris. 2006. “The Effect of 9-Ending Prices on Retail Sales: A Quantitative UK Based Field Study.” *Journal of Marketing Management* 22 (5-6): 601–17.

</div>

<div id="ref-bronnenberg2015pharmacists" class="csl-entry" role="listitem">

Bronnenberg, Bart J, Jean-Pierre Dubé, Matthew Gentzkow, and Jesse M Shapiro. 2015. “Do Pharmacists Buy Bayer? Informed Shoppers and the Brand Premium.” *The Quarterly Journal of Economics* 130 (4): 1669–726.

</div>

<div id="ref-bushong2015model" class="csl-entry" role="listitem">

Bushong, Benjamin, Matthew Rabin, and Joshua Schwartzstein. 2015. “A Model of Relative Thinking.” *Unpublished Manuscript, Harvard University, Cambridge, MA*.

</div>

<div id="ref-busse2013estimating" class="csl-entry" role="listitem">

Busse, Meghan R, Nicola Lacetera, Devin G Pope, Jorge Silva-Risso, and Justin R Sydnor. 2013. “Estimating the Effect of Salience in Wholesale and Retail Car Markets.” *American Economic Review* 103 (3): 575–79.

</div>

<div id="ref-butters2019don" class="csl-entry" role="listitem">

Butters, R, Daniel W Sacks, and Boyoung Seo. 2019. “Why Don’t Retail Prices Vary Seasonally with Demand?” *Kelley School of Business Research Paper*.

</div>

<div id="ref-carver2012product" class="csl-entry" role="listitem">

Carver, James R, and Daniel T Padgett. 2012. “Product Category Pricing and Future Price Attractiveness: 99-Ending Pricing in a Memory-Based Context.” *Journal of Retailing* 88 (4): 497–511.

</div>

<div id="ref-cavallo2016scraped" class="csl-entry" role="listitem">

Cavallo, Alberto. 2016. “Scraped Data and Sticky Prices.” *Review of Economics and Statistics*, no. 0.

</div>

<div id="ref-cavallo2016billion" class="csl-entry" role="listitem">

Cavallo, Alberto, and Roberto Rigobon. 2016. “The Billion Prices Project: Using Online Prices for Measurement and Research.” *Journal of Economic Perspectives* 30 (2): 151–78.

</div>

<div id="ref-chen2010limited" class="csl-entry" role="listitem">

Chen, Yuxin, Ganesh Iyer, and Amit Pazgal. 2010. “Limited Memory, Categorization, and Competition.” *Marketing Science* 29 (4): 650–70.

</div>

<div id="ref-cho2008econometrics" class="csl-entry" role="listitem">

Cho, Sungjin, and John Rust. 2008. “Is Econometrics Useful for Private Policy Making? A Case Study of Replacement Policy at an Auto Rental Company.” *Journal of Econometrics* 145 (1-2): 243–57.

</div>

<div id="ref-cho2010flat" class="csl-entry" role="listitem">

Cho, Sungjin, and John Rust. 2010. “The Flat Rental Puzzle.” *The Review of Economic Studies* 77 (2): 560–94.

</div>

<div id="ref-conlon2016discrete" class="csl-entry" role="listitem">

Conlon, Christopher T, and Nirupama Rao. 2016. “Discrete Prices and the Incidence and Efficiency of Excise Taxes.” *American Economic Journal: Economic Policy*, November.

</div>

<div id="ref-dalrymple1970study" class="csl-entry" role="listitem">

Dalrymple, Douglas J, and George H Haines Jr. 1970. “A Study of the Predictive Ability of Market Period Demand-Supply Relations for a Firm Selling Fashion Products.” *Applied Economics* 1 (4): 277–85.

</div>

<div id="ref-DellaVignaJEL" class="csl-entry" role="listitem">

DellaVigna, Stefano. 2009. “Psychology and Economics: Evidence from the Field.” *Journal of Economic Literature* 47 (2): 315–72.

</div>

<div id="ref-dellavigna2017uniform" class="csl-entry" role="listitem">

DellaVigna, Stefano, and Matthew Gentzkow. 2019. “Uniform Pricing in US Retail Chains.” *The Quarterly Journal of Economics*, June.

</div>

<div id="ref-dube2017monopsony" class="csl-entry" role="listitem">

Dube, Arindrajit, Alan Manning, and Suresh Naidu. 2017. “Monopsony and Employer Mis-Optimization Account for Round Number Bunching in the Wage Distribution.” *Unpublished Manuscript*.

</div>

<div id="ref-eichenbaum2014frequent" class="csl-entry" role="listitem">

Eichenbaum, Martin, Nir Jaimovich, Sergio Rebelo, and Josephine Smith. 2014. “How Frequent Are Small Price Changes?” *American Economic Journal: Macroeconomics* 6 (2): 137–55.

</div>

<div id="ref-einav2010recording" class="csl-entry" role="listitem">

Einav, Liran, Ephraim Leibtag, and Aviv Nevo. 2010. “Recording Discrepancies in Nielsen Homescan Data: Are They Present and Do They Matter?” *QME* 8 (2): 207–39.

</div>

<div id="ref-elsehity2005price" class="csl-entry" role="listitem">

El Sehity, Tarek, Erik Hoelzl, and Erich Kirchler. 2005. “Price Developments After a Nominal Shock: Benford’s Law and Psychological Pricing After the Euro Introduction.” *International Journal of Research in Marketing* 22 (4): 471–80.

</div>

<div id="ref-Ellickson2008-xt" class="csl-entry" role="listitem">

Ellickson, Paul B, and Sanjog Misra. 2008. “Supermarket Pricing Strategies.” *Marketing Science* 27 (5): 811–28.

</div>

<div id="ref-farhi2015optimal" class="csl-entry" role="listitem">

Farhi, Emmanuel, and Xavier Gabaix. 2015. *Optimal Taxation with Behavioral Agents*. National Bureau of Economic Research.

</div>

<div id="ref-Fong2021-tf" class="csl-entry" role="listitem">

Fong, Jessica, and Megan Hunter. 2022. “Can Facing the Truth Improve Outcomes? Effects of Information in Consumer Finance.” *Marketing Science*.

</div>

<div id="ref-gabaix2014sparsity" class="csl-entry" role="listitem">

Gabaix, Xavier. 2014. “A Sparsity-Based Model of Bounded Rationality.” *The Quarterly Journal of Economics* 129 (4): 1661–710.

</div>

<div id="ref-GABAIX2019261" class="csl-entry" role="listitem">

Gabaix, Xavier. 2019. “Chapter 4 - Behavioral Inattention.” In *Handbook of Behavioral Economics - Foundations and Applications 2*, edited by B. Douglas Bernheim, Stefano DellaVigna, and David Laibson, vol. 2. Handbook of Behavioral Economics: Applications and Foundations 1. North-Holland. https://doi.org/<https://doi.org/10.1016/bs.hesbe.2018.11.001>.

</div>

<div id="ref-ginzberg1936customary" class="csl-entry" role="listitem">

Ginzberg, Eli. 1936. “Customary Prices.” *The American Economic Review* 26 (2): 296–96.

</div>

<div id="ref-goldfarb2011thinks" class="csl-entry" role="listitem">

Goldfarb, Avi, and Mo Xiao. 2011. “Who Thinks about the Competition? Managerial Ability and Strategic Entry in US Local Telephone Markets.” *American Economic Review* 101 (7): 3130–61.

</div>

<div id="ref-Goodman2020-lp" class="csl-entry" role="listitem">

Goodman, Joshua, Oded Gurantz, and Jonathan Smith. 2020. “Take Two! SAT Retaking and College Enrollment Gaps.” *American Economic Journal: Economic Policy* 12 (2): 115–58.

</div>

<div id="ref-hackl201499" class="csl-entry" role="listitem">

Hackl, Franz, Michael E Kummer, and Rudolf Winter-Ebmer. 2014. “99 Cent: Price Points in e-Commerce.” *Information Economics and Policy* 26: 12–27.

</div>

<div id="ref-hanna2014learning" class="csl-entry" role="listitem">

Hanna, Rema, Sendhil Mullainathan, and Joshua Schwartzstein. 2014. “Learning Through Noticing: Theory and Evidence from a Field Experiment.” *The Quarterly Journal of Economics* 129 (3): 1311–53.

</div>

<div id="ref-Hastings2018-vm" class="csl-entry" role="listitem">

Hastings, Justine, and Jesse M Shapiro. 2018. “How Are SNAP Benefits Spent? Evidence from a Retail Panel.” *Am. Econ. Rev.* 108 (12): 3493–540.

</div>

<div id="ref-hausman1996valuation" class="csl-entry" role="listitem">

Hausman, Jerry A. 1996. “Valuation of New Goods Under Perfect and Imperfect Competition.” In *The Economics of New Goods*. University of Chicago Press.

</div>

<div id="ref-HEIDHUES2018517" class="csl-entry" role="listitem">

Heidhues, Paul, and Botond Kőszegi. 2018. “Chapter 6 - Behavioral Industrial Organization.” In *Handbook of Behavioral Economics - Foundations and Applications 1*, edited by B. Douglas Bernheim, Stefano DellaVigna, and David Laibson, vol. 1. Handbook of Behavioral Economics: Applications and Foundations 1. North-Holland. https://doi.org/<https://doi.org/10.1016/bs.hesbe.2018.07.006>.

</div>

<div id="ref-hilger2018heuristic" class="csl-entry" role="listitem">

Hilger, Nathaniel. 2018. “Heuristic Thinking in the Market for Online Subscriptions.” *Available at SSRN 3296698*.

</div>

<div id="ref-hirshman2018mental" class="csl-entry" role="listitem">

Hirshman, Samuel, Devin Pope, and Jihong Song. 2018. “Mental Budgeting Vs. Relative Thinking.” *American Economic Association Papers and Proceedings*.

</div>

<div id="ref-hitsch2017prices" class="csl-entry" role="listitem">

Hitsch, Günter J, Ali Hortacsu, and Xiliang Lin. 2017. “Prices and Promotions in Us Retail Markets: Evidence from Big Data.” *Chicago Booth Research Paper*, nos. 17-18.

</div>

<div id="ref-Jiang2020-to" class="csl-entry" role="listitem">

Jiang, Z. 2020. “An Empirical Bargaining Model with Left-Digit Bias–a Study on Auto Loan Monthly Payments.” *Available at SSRN 3445171*.

</div>

<div id="ref-JonesShlain" class="csl-entry" role="listitem">

Jones, Peter, and Avner Strulov-Shlain. 2021. *Is Left-Digit Bias Intentional?*

</div>

<div id="ref-kalyanam1998estimating" class="csl-entry" role="listitem">

Kalyanam, Kirthi, and Thomas S Shively. 1998. “Estimating Irregular Pricing Effects: A Stochastic Spline Regression Approach.” *Journal of Marketing Research*, 16–29.

</div>

<div id="ref-kleven2013using" class="csl-entry" role="listitem">

Kleven, Henrik J, and Mazhar Waseem. 2013. “Using Notches to Uncover Optimization Frictions and Structural Elasticities: Theory and Evidence from Pakistan.” *The Quarterly Journal of Economics* 128 (2): 669–723.

</div>

<div id="ref-Lacetera" class="csl-entry" role="listitem">

Lacetera, Nicola, Devin G. Pope, and Justin R. Sydnor. 2012. “Heuristic Thinking and Limited Attention in the Car Market.” *American Economic Review* 102 (5): 2206–36.

</div>

<div id="ref-LevyEtAl" class="csl-entry" role="listitem">

Levy, Daniel, Dongwon Lee, Haipeng Chen, Robert J. Kaufmann, and Mark Bergen. 2011. “Price Points and Price Rigidity.” *Review of Economics and Statistics* 94 (4): 1417–31.

</div>

<div id="ref-ListPope" class="csl-entry" role="listitem">

List, John A, Ian Muir, Devin Pope, and Gregory Sun. 2023. “Left-Digit Bias at Lyft.” *The Review of Economic Studies*, rdad014.

</div>

<div id="ref-mace2012impact" class="csl-entry" role="listitem">

Macé, Sandrine. 2012. “The Impact and Determinants of Nine-Ending Pricing in Grocery Retailing.” *Journal of Retailing* 88 (1): 115–30.

</div>

<div id="ref-matvejka2015rationally" class="csl-entry" role="listitem">

Matějka, Filip. 2015. “Rationally Inattentive Seller: Sales and Discrete Pricing.” *The Review of Economic Studies* 83 (3): 1125–55.

</div>

<div id="ref-montgomery1997creating" class="csl-entry" role="listitem">

Montgomery, Alan L. 1997. “Creating Micro-Marketing Pricing Strategies Using Supermarket Scanner Data.” *Marketing Science* 16 (4): 315–37.

</div>

<div id="ref-morrison2019rules" class="csl-entry" role="listitem">

Morrison, William, and Dmitry Taubinsky. 2019. *Rules of Thumb and Attention Elasticities: Evidence from Under-and Overreaction to Taxes*. National Bureau of Economic Research.

</div>

<div id="ref-nakamura2008five" class="csl-entry" role="listitem">

Nakamura, Emi, and Jón Steinsson. 2008. “Five Facts about Prices: A Reevaluation of Menu Cost Models.” *The Quarterly Journal of Economics* 123 (4): 1415–64.

</div>

<div id="ref-nevo2000practitioner" class="csl-entry" role="listitem">

Nevo, Aviv. 2000. “A Practitioner’s Guide to Estimation of Random-Coefficients Logit Models of Demand.” *Journal of Economics & Management Strategy* 9 (4): 513–48.

</div>

<div id="ref-nevo2001measuring" class="csl-entry" role="listitem">

Nevo, Aviv. 2001. “Measuring Market Power in the Ready-to-Eat Cereal Industry.” *Econometrica* 69 (2): 307–42.

</div>

<div id="ref-nevo2011empirical" class="csl-entry" role="listitem">

Nevo, Aviv. 2011. “Empirical Models of Consumer Behavior.” *Annual Review of Economics* 3 (1): 51–75.

</div>

<div id="ref-nielseniq_2020" class="csl-entry" role="listitem">

NielsenIQ. 2020. *NielsenIQ Data Provided by the Kilts Center for Marketing 2006-2019. Accessed on 08-05-2022*.

</div>

<div id="ref-repetto2017price" class="csl-entry" role="listitem">

Repetto, Luca, and Alex Solis. 2018. *The Price of Inattention: Evidence from the Swedish Housing Market*.

</div>

<div id="ref-rossi2014even" class="csl-entry" role="listitem">

Rossi, Peter E. 2014. “Even the Rich Can Make Themselves Poor: A Critical Examination of IV Methods in Marketing Applications.” *Marketing Science* 33 (5): 655–72.

</div>

<div id="ref-saez2010taxpayers" class="csl-entry" role="listitem">

Saez, Emmanuel. 2010. “Do Taxpayers Bunch at Kink Points?” *American Economic Journal: Economic Policy* 2 (3): 180–212.

</div>

<div id="ref-schindler2004influence" class="csl-entry" role="listitem">

Schindler, Robert M, and Rajesh Chandrashekaran. 2004. “Influence of Price Endings on Price Recall: A by-Digit Analysis.” *Journal of Product & Brand Management* 13 (7): 514–24.

</div>

<div id="ref-schindler1996increased" class="csl-entry" role="listitem">

Schindler, Robert M, and Thomas M Kibarian. 1996. “Increased Consumer Sales Response Though Use of 99-Ending Prices.” *Journal of Retailing* 72 (2): 187–99.

</div>

<div id="ref-schindler1997patterns" class="csl-entry" role="listitem">

Schindler, Robert M, and Patrick N Kirby. 1997. “Patterns of Rightmost Digits Used in Advertised Prices: Implications for Nine-Ending Effects.” *Journal of Consumer Research* 24 (2): 192–201.

</div>

<div id="ref-schindler1989effects" class="csl-entry" role="listitem">

Schindler, Robert M, and Alan R Wiman. 1989. “Effects of Odd Pricing on Price Recall.” *Journal of Business Research* 19 (3): 165–77.

</div>

<div id="ref-Smith2021" class="csl-entry" role="listitem">

Smith, A N, and J E Griffin. 2021. “Shrinkage Priors for High-Dimensional Demand Estimation.” *Available at SSRN 3833417*.

</div>

<div id="ref-snir2017end" class="csl-entry" role="listitem">

Snir, Avichai, Daniel Levy, and Haipeng Allan Chen. 2017. “End of 9-Endings, Price Recall, and Price Perceptions.” *Economics Letters* 155: 157–63.

</div>

<div id="ref-Sokolova2020-wi" class="csl-entry" role="listitem">

Sokolova, Tatiana, Satheesh Seenivasan, and Manoj Thomas. 2020. “The Left-Digit Bias: When and Why Are Consumers Penny Wise and Pound Foolish?” *J. Mark. Res.* 57 (4): 771–88.

</div>

<div id="ref-Stiving" class="csl-entry" role="listitem">

Stiving, Mark. 2000. “Price-Endings When Prices Signal Quality.” *Management Science* 46 (12): 1617–29.

</div>

<div id="ref-StivingWiner" class="csl-entry" role="listitem">

Stiving, Mark, and Russell S. Winer. 1997. “An Empirical Analysis of Price Endings with Scanner Data.” *Journal of Consumer Research* 24 (1): 57–67.

</div>

<div id="ref-shlain2018sophistication" class="csl-entry" role="listitem">

Strulov-Shlain, Avner. 2019. “Firm Sophistication: A Natural Experiment on Price Endings.” *Unpublished Manuscript*.

</div>

<div id="ref-Strulov-Shlain2019-mn" class="csl-entry" role="listitem">

Strulov-Shlain, Avner. 2022. “<span class="nocase">More Than a Penny’s Worth: Left-Digit Bias and Firm Pricing</span>.” *The Review of Economic Studies*, December, rdac082. <https://doi.org/10.1093/restud/rdac082>.

</div>

<div id="ref-ThomasMorwitz" class="csl-entry" role="listitem">

Thomas, Manoj, and Vicki Morwitz. 2005. “Penny Wise and Pound Foolish: The Left-Digit Effect in Price Cognition.” *Journal of Consumer Research* 32 (1): 54–64.

</div>

<div id="ref-tversky1981framing" class="csl-entry" role="listitem">

Tversky, Amos, and Daniel Kahneman. 1981. “The Framing of Decisions and the Psychology of Choice.” *Science* 211 (4481): 453–58.

</div>

<div id="ref-varian1980model" class="csl-entry" role="listitem">

Varian, Hal R. 1980. “A Model of Sales.” *The American Economic Review* 70 (4): 651–59.

</div>

<div id="ref-wansink1998anchoring" class="csl-entry" role="listitem">

Wansink, Brian, Robert J Kent, and Stephen J Hoch. 1998. “An Anchoring and Adjustment Model of Purchase Quantity Decisions.” *Journal of Marketing Research*, 71–81.

</div>

</div>

[^1]: Strulov-Shlain: University of Chicago, Avner.Strulov-Shlain@chicagobooth.edu. I am thankful and grateful for Stefano DellaVigna for endless encouragement and support. Ned Augenblick, Zarek Brot-Goldberg, Ben Handel, Ganesh Iyer, Ulrike Malmendier, and Dmitry Taubinsky provided many thoughtful comments. Christy Kang provided superb research assistance. I have also immensely benefited from discussions with Eric Avis, Bryan Chu, Natalie Cox, Josh Dean, Jean-Pierre Dube, Daniel Haanwinkel, Yoram Halevy, Johannes Hermle, Peter Jones, Shachar Kariv, Kei Kawai, Jennifer Kwok, Julien Lafortune, Nick Li, John Loeser, Filip Matejka, Sanjog Misra, Ted O’Donoghue, Waldo Ojeda, Devin Pope, Matthew Rabin, Gautam Rao, Alex Rees-Jones, Emmanuel Saez, Jon Schellenberg, Yotam Shem-Tov, David Sraer, Alex Steiny, Justin Sydnor, Jonas Tungodden, J. Miguel Villas-Boas, from the comments of referees, and probably many others who I hope will forgive my imperfect memory or forgot themselves. I am thankful for Liran Einav, Nir Jaimovich, Art Middlebrooks, and Sofia Villas-Boas in assisting me with data collection. Researcher’s own analyses calculated (or derived) based in part on data from Nielsen Consumer LLC and marketing databases provided through the NielsenIQ Datasets at the Kilts Center for Marketing Data Center at The University of Chicago Booth School of Business. The conclusions drawn from the NielsenIQ data are those of the researcher and do not reflect the views of NielsenIQ. NielsenIQ is not responsible for, had no role in, and was not involved in analyzing and preparing the results reported herein. The code to produce all numbers and figures from the raw NielsenIQ data is available on Zenodo at https://doi.org/10.5281/zenodo.7075310

[^2]: See also <span class="citation" cites="aalto2005markets anderson2015price AndersonSimester ashton2014left ater2017round conlon2016discrete elsehity2005price kalyanam1998estimating LevyEtAl mace2012impact schindler1996increased shlain2018sophistication snir2017end StivingWiner">Aalto-Setala (<a href="#ref-aalto2005markets" role="doc-biblioref">2005</a>; <a href="#ref-anderson2015price" role="doc-biblioref">Anderson et al. 2015</a>; <a href="#ref-AndersonSimester" role="doc-biblioref">Anderson and Simester 2003</a>; <a href="#ref-ashton2014left" role="doc-biblioref">Ashton 2014</a>; <a href="#ref-ater2017round" role="doc-biblioref">Ater and Gerlitz 2017</a>; <a href="#ref-conlon2016discrete" role="doc-biblioref">Conlon and Rao 2016</a>; <a href="#ref-elsehity2005price" role="doc-biblioref">El Sehity et al. 2005</a>; <a href="#ref-kalyanam1998estimating" role="doc-biblioref">Kalyanam and Shively 1998</a>; <a href="#ref-LevyEtAl" role="doc-biblioref">Levy et al. 2011</a>; <a href="#ref-mace2012impact" role="doc-biblioref">Macé 2012</a>; <a href="#ref-schindler1996increased" role="doc-biblioref">Schindler and Kibarian 1996</a>; <a href="#ref-shlain2018sophistication" role="doc-biblioref">Strulov-Shlain 2019</a>; <a href="#ref-snir2017end" role="doc-biblioref">Snir et al. 2017</a>; <a href="#ref-StivingWiner" role="doc-biblioref">Stiving and Winer 1997</a>)</span>.

[^3]: For more digits, we can think of different weights for each digit, as in <span class="citation" cites="Lacetera">Lacetera et al. (<a href="#ref-Lacetera" role="doc-biblioref">2012</a>)</span>. For simplicity sake, and because it is inconsequential given the empirical setting, I keep the one parameter formulation. I discuss the relative weight of dimes versus cents when appropriate.

[^4]: The paper by <span class="citation" cites="shlain2018sophistication">Strulov-Shlain (<a href="#ref-shlain2018sophistication" role="doc-biblioref">2019</a>)</span> analyzes chains pricing response to a reform in Israel and reaches similar results. In particular, that firms operate under partial knowledge and persistently sub-optimize.

[^5]: See <span class="citation" cites="BizerSchindler carver2012product schindler1989effects schindler1997patterns schindler2004influence snir2017end ThomasMorwitz">Bizer and Schindler (<a href="#ref-BizerSchindler" role="doc-biblioref">2005</a>; <a href="#ref-carver2012product" role="doc-biblioref">Carver and Padgett 2012</a>; <a href="#ref-schindler1989effects" role="doc-biblioref">Schindler and Wiman 1989</a>; <a href="#ref-schindler1997patterns" role="doc-biblioref">Schindler and Kirby 1997</a>; <a href="#ref-schindler2004influence" role="doc-biblioref">Schindler and Chandrashekaran 2004</a>; <a href="#ref-snir2017end" role="doc-biblioref">Snir et al. 2017</a>; <a href="#ref-ThomasMorwitz" role="doc-biblioref">Thomas and Morwitz 2005</a>)</span>. A summary table is available in <span class="citation" cites="carver2012product">Carver and Padgett (<a href="#ref-carver2012product" role="doc-biblioref">2012</a>)</span>.

[^6]: See <span class="citation" cites="AndersonSimester ashton2014left bray2006effect dalrymple1970study dube2017monopsony ginzberg1936customary schindler1996increased">Anderson and Simester (<a href="#ref-AndersonSimester" role="doc-biblioref">2003</a>; <a href="#ref-ashton2014left" role="doc-biblioref">Ashton 2014</a>; <a href="#ref-bray2006effect" role="doc-biblioref">Bray and Harris 2006</a>; <a href="#ref-dalrymple1970study" role="doc-biblioref">Dalrymple and Haines Jr 1970</a>; <a href="#ref-dube2017monopsony" role="doc-biblioref">Dube et al. 2017</a>; <a href="#ref-ginzberg1936customary" role="doc-biblioref">Ginzberg 1936</a>; <a href="#ref-schindler1996increased" role="doc-biblioref">Schindler and Kibarian 1996</a>)</span>.

[^7]: See <span class="citation" cites="blattberg1988issues hackl201499 Jiang2020-to kalyanam1998estimating mace2012impact StivingWiner">Blattberg and Wisniewski (<a href="#ref-blattberg1988issues" role="doc-biblioref">1988</a>; <a href="#ref-hackl201499" role="doc-biblioref">Hackl et al. 2014</a>; <a href="#ref-Jiang2020-to" role="doc-biblioref">Jiang 2020</a>; <a href="#ref-kalyanam1998estimating" role="doc-biblioref">Kalyanam and Shively 1998</a>; <a href="#ref-mace2012impact" role="doc-biblioref">Macé 2012</a>; <a href="#ref-StivingWiner" role="doc-biblioref">Stiving and Winer 1997</a>)</span>. Observational data papers usually find higher demand for 99- or 9-ending prices by including a dummy for these. Surprisingly, these papers rarely discuss the issue of price averaging that is common across these data.

[^8]: A few papers document that prices tend to end with 9, or 99, and ask questions on the effect of this phenomenon on price stickiness (<span class="citation" cites="anderson2015price ater2017round LevyEtAl">(<a href="#ref-anderson2015price" role="doc-biblioref">Anderson et al. 2015</a>; <a href="#ref-ater2017round" role="doc-biblioref">Ater and Gerlitz 2017</a>; <a href="#ref-LevyEtAl" role="doc-biblioref">Levy et al. 2011</a>)</span>) and the pass-through of taxes (<span class="citation" cites="conlon2016discrete">(<a href="#ref-conlon2016discrete" role="doc-biblioref">Conlon and Rao 2016</a>)</span>). This paper adds to this literature by micro-founding this stickiness as an optimal pricing response of firms.

[^9]: See <span class="citation" cites="cho2008econometrics cho2010flat dellavigna2017uniform goldfarb2011thinks hanna2014learning">Cho and Rust (<a href="#ref-cho2008econometrics" role="doc-biblioref">2008</a>, <a href="#ref-cho2010flat" role="doc-biblioref">2010</a>; <a href="#ref-dellavigna2017uniform" role="doc-biblioref">DellaVigna and Gentzkow 2019</a>; <a href="#ref-goldfarb2011thinks" role="doc-biblioref">Goldfarb and Xiao 2011</a>; <a href="#ref-hanna2014learning" role="doc-biblioref">Hanna et al. 2014</a>)</span>.

[^10]: This assumption is the main difference between this model and theoretical treatments of similar price perception biases (e.g., <span class="citation" cites="Basu2006 matvejka2015rationally">(<a href="#ref-Basu2006" role="doc-biblioref">Basu 2006</a>; <a href="#ref-matvejka2015rationally" role="doc-biblioref">Matějka 2015</a>)</span>)

[^11]: In other papers, $\theta$ is termed “inattention.” (see <span class="citation" cites="GABAIX2019261">(<a href="#ref-GABAIX2019261" role="doc-biblioref">Gabaix 2019</a>)</span>) However, other forces might lead to observationally equivalent behavior. Such mechanisms are imperfect price recall, price categorization, or a tendency to choose round numbers to represent internal values or reference-prices. Therefore, I use the term left-digit bias which captures all of these, and remain agnostic about the behavioral mechanism.

[^12]: While the model can be extended to include more distortions, the empirical setting includes mostly prices that are below \$10. It also makes the exposition simpler. I discuss extensions in the final section of the paper.

[^13]: An alternative interpretation is that a $\theta$ share of consumers replace the lower digits with the focal price ending. Though different in interpretation, these two models lead to similar qualitative predictions (Appendix B solves for a pure price competition model, providing an example for when these two models differ). The former interpretation is a bit simpler to solve algebraically, and also captures the observation that “4.99 feels lower than 5.00” at the person-specific level. Further, <span class="citation" cites="morrison2019rules">Morrison and Taubinsky (<a href="#ref-morrison2019rules" role="doc-biblioref">2019</a>)</span> find evidence against the pure multiple types interpretation.

[^14]: Conversely, if there is type mixture then following the same formulation will lead to demand of the form $D\left(p;\theta, \Delta \right) = A\left[\left(1-\theta\right)p^{\epsilon}+\theta\left(\lfloor p\rfloor + \Delta \right)^{\epsilon}\right]$.

[^15]: An example of a violation of that assumption, is if positive demand shocks increase prices from \$3.59 to \$3.99, but not from \$3.99 to \$4.29.

[^16]: See e.g., <span class="citation" cites="Hastings2018-vm">Hastings and Shapiro (<a href="#ref-Hastings2018-vm" role="doc-biblioref">2018</a>)</span>.

[^17]: Due to some extreme outliers, I winsorize the residuals at the 1% and 99% of the distribution.

[^18]: These instruments are strong because chains implement uniform pricing across stores, making them similar to OLS as uniform pricing means that pricing is not a response to demand at the local level.

[^19]: Call these floor and ceiling dummies $D^f_{ist}$ and $D^c_{ist}$, e.g., $D^f_{ist)} = \mathbf{1}\left(p_{ist} \geq \lfloor\bar{p_{ic(s)}}\rfloor\right)$. Then the specification I run is 

$$
\begin{align}
        log(Q+1)_{ist}= &\epsilon_{i}logP_{ist} + \alpha_{i0}logP_{c(i)st} + \alpha_{i1}logP_{1(i)st} + \alpha_{i2}logP_{2(i)st} +\\ \nonumber
        &\rho^f D^f_{ist} + \rho^c D^c_{ist} + \\ \nonumber
        &\beta_{is}+\gamma_{i,year(t)}+\delta_{i,month(t)} + \psi_{i, week(t)} + \mu_{i}\text{Sale}_{ist} + \phi_{i}\text{Spell-length}_{ist} + e_{ist}\nonumber.
\end{align}
$$



[^20]: Notice that $\Delta$ is not identified because it is absorbed by the constant.

[^21]: In a previous version of the paper (<span class="citation" cites="Strulov-Shlain2019-mn">(<a href="#ref-Strulov-Shlain2019-mn" role="doc-biblioref">Strulov-Shlain 2022</a>)</span>), I used two additional methods to estimate left-digit bias—using the drops in demand coupled with separately estimated elasticities, and non-linear least squares. Since all methods generated nearly identical results, for brevity’s sake, I opted for the simplest one here.

[^22]: The raw estimates without Bayesian shrinkage are presented in Appendix Table A-1.

[^23]: I have also estimated the parameters at those more aggregated levels directly, and they are consistently larger. For example, while in the main approach (averaging across UPC-chain by chain) the interquartile range is 0.17 to 0.25, in the aggregated version in which I directly estimate the bias at the chain level, the interquartile range is 0.36 to 0.58. Similarly, estimating a single parameter, even with very flexible controls, gives an estimate of 0.570 (0.009)—a less credible estimate due to the aforementioned statistical aggregation bias.

[^24]: In Appendix B, I solve a case of firms pricing under Bertrand-Nash price-competition with left-digit biased consumers. The case of multi-product monopolist is analyzed in Appendix C.

[^25]: This is a common feature of models with inattention (e.g., <span class="citation" cites="farhi2015optimal GABAIX2019261">(<a href="#ref-farhi2015optimal" role="doc-biblioref">Farhi and Gabaix 2015</a>; <a href="#ref-GABAIX2019261" role="doc-biblioref">Gabaix 2019</a>)</span>), in which there is a discrepancy between the true utility and maximized utility on the consumer side, causing distortions.

[^26]: The top equation shows that prices are set at 99-ending prices ($q$) for a range of unit costs, and hence with varying markups. Thus, this model generates price stickiness that is not driven by frictions on the supplier side.

[^27]: For a very low $\theta$, there is no gap, and $P=q_{1}+1$.

[^28]: Rule-of-thumb pricing is similar to what <span class="citation" cites="dube2017monopsony">Dube et al. (<a href="#ref-dube2017monopsony" role="doc-biblioref">2017</a>)</span> find in wage setting by employers. Interestingly, they do not find left-digit bias on the employees side.

[^29]: The latter finding also implies that there might be an added bias ignoring the last digit of the price, hence leading to many 9-endings. This effect is probably true but impossible to estimate, exactly because there is lack of variation in the last digits, and hence the drops in demand at the dime thresholds cannot be estimated. However, I show that conclusions are insensitive to assuming additional bias regarding the last digits (that is, assume that with some measure $\theta_{2}$, consumers see the price as the dollar and dime digits but ignore the cents), in Appendix Table A-3.

[^30]: In Public Economics, the idea is that a non-linear tax schedule creates incentives for tax payers to change their reported income (or labor supply) and bunch at kinks or notches of the tax schedule. The duality can be seen as follows: the tax schedule is the dual of the demand curve (elasticity); the notch given by the tax schedule is like the left-digit bias parameter; the utility function is like a profit function; and the latent ability distribution is like the cost distribution—estimated from the observed income distribution in the tax literature and from the non-bunching price distribution here.

[^31]: In fact, the same assumption is taken in the taxation literature, often implicitly. There, the argument is that excess mass at a tax notch is driven by the notch and not because there is a mass of people with skills who happen to earn exactly that amount.

[^32]: <span class="citation" cites="kleven2013using">Kleven and Waseem (<a href="#ref-kleven2013using" role="doc-biblioref">2013</a>)</span> face a similar issue in which they observe income in certain regions of the income distribution where there should be none. They interpret it as frictions and implicitly assume that they are random. The approach I follow takes a similar stance as I put equal weight on pricing above or below the dollar threshold.

[^33]: Appendix E details the estimation algorithm, and also discusses the feasibility of estimating the price elasticity from the price distribution.

[^34]: I take all combinations of 

$$
\begin{align*}
        \left\{ bottom-cents\right\} \times\left\{ top-cents\right\}\\ \times\left\{ lowest-dollar\right\} \times\left\{ highest-dollar\right\} \times\left\{ polynomial-degree\right\} = \\ \left\{ 0.29,0.59\right\} \times\left\{ 0.89\right\} \times\left\{ \$1,\$2\right\} \times\left\{ \$5,\$7\right\} \times\left\{ 5,7\right\}
\end{align*}
$$



[^35]: Alternative measures of goodness-of-fit, by ranking per estimation, are displayed in Appendix Table A-2. The ranking remains unchanged.

[^36]: The force that pushes prices up is the lower elasticity within a dollar-digit price change, while the force that pushes prices down is the discontinuity in demand at round prices. Both of these forces exist due to $\theta$ regardless of $\Delta$ even though their magnitude is affected to some degree. See Proposition 1 for more detail.

[^37]: The effects in Figure 8, panel B, when $\Delta=0.99$, are similar. Moving from $x$ to $y$ leads to an increase in consumer surplus unambiguously because the 99-ending perceived price is closest to the truth. Still, a change from $x$ to $y'$ leads to a decrease.

[^38]: As <span class="citation" cites="butters2019don">Butters et al. (<a href="#ref-butters2019don" role="doc-biblioref">2019</a>)</span> argue for lack of seasonal adjustments.

[^39]: For example, consider two products with unit costs of \$1 and \$1.25, price elasticity of -2, and a bias of 0.15. Absent the bias, the products should be priced at \$2.00 and \$2.50, respectively, but with the bias both should be priced at \$1.99. The gains of changing a naive \$2 to an optimal \$1.99 are 15.5 percent in profits, while the gains from changing a naive \$2.50 to an optimal \$1.99 are much lower, at 2.6 percent.

[^40]: i.e., $\theta$ needs to satisfy that $\Pi\left(q,\underline{c}_{q}\right)\geq\Pi\left(q-1,\underline{c}_{q}\right)$

[^41]: If there is a mass point at 1, then it is profitable to shift it to just below 1 and gain $\theta\frac{1-(1-\phi)^{N}-(1-\phi)^{N-1}\phi}{N\phi}=\theta\frac{1-(1-\phi)^{N-1}}{N\phi}>0$

[^42]: Several other papers make the explicit claim that such an estimation is more appropriate than others—most notably <span class="citation" cites="rossi2014even hitsch2017prices">Rossi (<a href="#ref-rossi2014even" role="doc-biblioref">2014</a>; <a href="#ref-hitsch2017prices" role="doc-biblioref">Hitsch et al. 2017</a>)</span> and even <span class="citation" cites="hausman1996valuation">Hausman (<a href="#ref-hausman1996valuation" role="doc-biblioref">1996</a>)</span>. Hausman suggests certain instrumental variables but argues that “to the extent that supermarkets set their prices...under an assumption of constant marginal costs (in the short run) and do not alter their prices to equilibriate supply and demand in a given week, prices may be considered predetermined...then IV methods would not necessarily be needed.” Interviews of retail executives (University of Chicago’s Institutional Review Board approval \#IRB20-1592) confirm that supermarket chains set regular prices a few weeks to months in advance. Further, <span class="citation" cites="dellavigna2017uniform">DellaVigna and Gentzkow (<a href="#ref-dellavigna2017uniform" role="doc-biblioref">2019</a>)</span> and <span class="citation" cites="hitsch2017prices">Hitsch et al. (<a href="#ref-hitsch2017prices" role="doc-biblioref">2017</a>)</span> find that same prices are set across stores belonging to the same chain, further supporting that prices are not set to equate demand and supply at the week-store level. As a result, an IV estimation (with “Hausman-style” instruments: leave-out prices of the same product in other stores in the same week) as a robustness test leads to very similar results.

[^43]: Condiments, gravies, and sauces(1007-1186), Cot cheese, sour cream, toppings (2503-3551), Honey (0506-1420) , Pickles-sweet (1014-1166), olive oil (1016-1193), cheesecake-frozen (2001-2649), American Cheddar (2502-3550), Mayo (1015-1175)

[^44]: Relabel non-9-ending next lowest prices as the lower 9-ending price, without changing the share. For example, $2.51$ will be relabeled as $2.49$ with a share $\hat{S}_{2.49}=\hat{F}_{c}\left(\underline{c}_{2.59}\right)-\hat{F}_{c}\left(\underline{c}_{2.51}\right)$.

[^45]: I also calculate the total number of units purchased within a year and the results are very similar, but the per-trip purchases seem like a more relevant measure.
