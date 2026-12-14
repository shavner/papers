> Markdown copy of "Choice Architecture, Privacy Valuations, and Selection Bias in Consumer Data" by Tesary Lin, Avner Strulov-Shlain. Marketing Science 44(6): 1321–1338, 2025. https://doi.org/10.1287/mksc.2023.0373
> Automatically converted from the LaTeX source; tables, equations and figures may contain conversion errors. The authoritative text is the PDF: https://shavner.github.io/papers/pdf/lin-strulov-shlain-2025-choice-architecture-privacy-valuations.pdf
> Paper page: https://shavner.github.io/papers/choice-architecture-privacy-valuations/

# Choice Architecture, Privacy Valuations, and Selection Bias in Consumer Data

Tesary Lin[^1], Avner Strulov-Shlain[^2]

## Abstract

<div class="abs">

How does choice architecture used during data collection influence the quality of collected data in terms of volume (how many people share) and representativeness (who shares data)? To answer this question, we run a large-scale choice experiment to elicit consumers’ valuation for their Facebook data while randomizing two common choice frames: default and price anchor. An opt-out default decreases valuations by 22% compared to opt-in, while a \$0–50 price anchor decreases valuations by 37% compared to a \$50–100 anchor. Moreover, some consumer segments are influenced by frames more while having lower average privacy valuations. As a result, conventional frame optimization practices that aim to maximize data volume can exacerbate bias and lower data quality. We demonstrate the magnitude of this volume-bias trade-off in our data and provide a framework to inform optimal choice architecture design.

***Keywords:*** privacy, choice architecture, market for data, selection bias, experiment

</div>

## 1  Introduction

Companies often deploy some form of “choice architecture” <span class="citation" cites="thaler2008">(<a href="#ref-thaler2008" role="doc-biblioref">Thaler and Sunstein 2008</a>)</span> when collecting consumer data, which are choice environments designed to nudge consumers towards sharing more data.[^3] Since the GDPR took effect, the use of choice architecture to nudge users toward sharing cookie identifiers has been prevalent. For example, <span class="citation" cites="utz2019">Utz et al. (<a href="#ref-utz2019" role="doc-biblioref">2019</a>)</span> show that in 2020, 57.4% of EU websites used default settings, salient options, and obstructions to increase data collection; <span class="citation" cites="nouwens2020">Nouwens et al. (<a href="#ref-nouwens2020" role="doc-biblioref">2020</a>)</span> focus on UK websites and find choice architecture deployment in over 80% of the sampled sites. Companies typically use a combination of multiple elements to maximize consent rate. Many consent management platforms, such as OneTrust and Usercentrics, offer products to help websites design and optimize the choice architecture used in consent banners.

Existing choice architecture optimization practices emphasize maximizing the volume of data collection.[^4] However, little attention is paid to how choice architecture influences the representativeness of data shared. Bias in shared consumer data often ensue when consumers have varying valuations of their data <span class="citation" cites="lin2020">(<a href="#ref-lin2020" role="doc-biblioref">Lin 2022</a>)</span>. Biased input data often leads to biased insights and decision-making <span class="citation" cites="cochran1954">(<a href="#ref-cochran1954" role="doc-biblioref">Cochran et al. 1954</a>)</span>, which has been documented in the domain of product launch <span class="citation" cites="cao2021">(<a href="#ref-cao2021" role="doc-biblioref">Cao et al. 2021</a>)</span>, public opinion polling <span class="citation" cites="bradley2021">(<a href="#ref-bradley2021" role="doc-biblioref">Bradley et al. 2021</a>)</span>, and business decision making <span class="citation" cites="johnson2017 lin2020 neumann2022 tucker2023 Lee2023-mc Lee2024-ov">(<a href="#ref-johnson2017" role="doc-biblioref">Johnson et al. 2020</a>; <a href="#ref-lin2020" role="doc-biblioref">Lin 2022</a>; <a href="#ref-neumann2022" role="doc-biblioref">Neumann et al. 2024</a>; <a href="#ref-tucker2023" role="doc-biblioref">Tucker 2023</a>; <a href="#ref-Lee2023-mc" role="doc-biblioref">Lee et al. 2024</a>, <a href="#ref-Lee2024-ov" role="doc-biblioref">2025</a>)</span>. In short, sample data bias can have far-reaching negative consequences.

In this paper, we ask the following questions: How do choice frames influence consumers’ privacy valuations, and what is the heterogeneity of the choice frame effects? Given this heterogeneity, how do the choice frames change the composition of consumers sharing their data, beyond their influence on the quantity of data shared? How should firms choose their choice architecture to optimize data quality? The economic returns of data to firms depend on both its quantity and its representativeness. Therefore, to assess how choice architecture affects the quality of data collected and the efficiency of data collection, we must account for its effect on both the *volume* and the composition of shared data, henceforth its *bias*.

To answer these questions, we developed a conceptual framework and ran an experiment to illustrate the key mechanisms that affect the volume-bias trade-off. Our conceptual framework shows how a firm’s choice of frames and price for data affects the volume and bias of data collected and provides sufficient statistics to aid firm decision making. Our experiment tests how different frame combinations change data bias and volume and empirically illustrate the key factors affecting this tradeoff. Specifically, we recruited 5,028 Facebook users, and randomized the choice frames they face while eliciting their willingness-to-accept (WTA) to share private Facebook data with advertisers. We elicited incentive-compatible WTA for each Facebook data variable using a multiple price list <span class="citation" cites="kahneman1990 andersen2006">(<a href="#ref-kahneman1990" role="doc-biblioref">Kahneman et al. 1990</a>; <a href="#ref-andersen2006" role="doc-biblioref">Andersen et al. 2006</a>)</span>, followed by a free-text entry. Between participants, we randomized the choice default and the price anchor. *Default* varies between opt-in, opt-out, and active choice. *Price anchor* is the range of prices in an initial multiple price list, which is either \$0-\$50 (low) or \$50-\$100 (high).

We find that consumers’ valuations for data are substantially different across both individuals and data types. Across individuals, valuations for the same data range from \$0 all the way up to infinity, with 20% having their valuations above \$100, the maximal price that we offer in the multiple price list. When we top-code these values at \$100, the mean valuation across data is \$54.2. The difference in mean WTA between the most valuable (friends and followers) and the second most valuable data (posts) is \$9.1, while the difference between the most valuable and least valuable data (survey responses) is \$29.1.

We also find a significant influence of choice frames on consumers’ valuations. Consumers decrease their valuations by 37.4% in the *low* versus *high* price anchor condition. Compared to an *opt-out* default, *active choice* increases the valuation of data by 11.8%, and *opt-in* increases the valuation by 22.1%. On average, the difference in valuation is \$16.2 lower due to the *low* price anchor, and is \$2.4 and \$5.2 higher in the *active* and *opt-in* defaults.

To explore how choice frames affect the composition of shared data, we estimate causal forest models <span class="citation" cites="athey2019">(<a href="#ref-athey2019" role="doc-biblioref">Athey et al. 2019</a>)</span> to see what consumer attributes correlate with the heterogeneity in data values and frame effects. The causal forest models allow us to nonparametrically and efficiently characterize the joint distribution of privacy valuations and frame effects. We find that consumers’ valuations of their data and their responses to choice frames are negatively correlated overall. Such a negative correlation is stronger across specific consumer segments. Consumers who value their data *less* across frames are overall younger, poorer, less educated, and more likely to click on ads while on Facebook. Interestingly, these attributes also predict *larger* frame effects.

The negative correlation between privacy valuations and choice frame effects creates a potential trade-off between volume-maximizing and bias-minimizing objectives during data collection. Under a volume-maximizing frame, consumer groups who already value their data less now give up their data even more willingly due to the frame. In this case, the collected data may oversample these groups even more, while possibly undersampling other consumer groups if the firm also sets a lower price for data in response to the supply expansion. Instead, there is often a different frame that will minimize bias at the expense of collecting less data. The strength of this trade-off affects the preferred choice architecture.

We perform counterfactual analysis to explore the volume-bias trade-off within our conceptual framework. We start by comparing the quality of data collected under the volume-maximizing (*vol-max*) and the bias-minimizing (*bias-min*) frames. We find that there are indeed substantial relative differences in resulting data bias between the vol-max frame and the bias-min frames. In fact, sometimes the vol-max frame exacerbates the bias even more than a “no-optimization” benchmark where a firm randomly selects among possible frames.

We then cast the problem in a decision-theoretic framework to derive and estimate three key statistics that determine frame choice: the elasticity of volume to price, the elasticity of bias to price, and the ratio between the relative changes in bias and volume when switching from the volume-maximizing frame to the bias-minimizing one. Our estimates show that a firm will prefer to move away from the volume-maximizing frame if it values a 10% bias reduction more than a 0.36% increase in volume. The bias-volume trade-off is more pronounced when the sample data is small, while the two frames often coincide as the sample data approaches 100%, which suggests that the tradeoff that firms face depends on their stage in consumer data gathering. The trade-off shifts in favor of bias mitigation once we allow personalized frame assignment. With personalized frames, the ratio of bias reduction to volume reduction nearly doubles, indicating that a volume-maximizing frame is less likely to be optimal.[^5]

Our experiment is not intended to replicate the current data-sharing environments that consumers face. It is a proof of concept that shows qualitatively how choice architecture can influence data quality, rather than a quantification of specific frame effects. By uncovering the components of the volume-bias trade-off when companies optimize their frames, our experiment informs the design of choice architecture broadly, beyond just the choice of default and anchoring frames. Furthermore, we show how a well-designed choice architecture can balance reach and distributional goals, which applies broadly whenever distributional goals are present in public policy programs <span class="citation" cites="Linos2018-jd misra2023an">(<a href="#ref-Linos2018-jd" role="doc-biblioref">Linos 2018</a>; <a href="#ref-misra2023an" role="doc-biblioref">Misra 2023</a>)</span> and marketing campaigns <span class="citation" cites="Dube2023-lg">(<a href="#ref-Dube2023-lg" role="doc-biblioref">Dubé and Misra 2023</a>)</span>, beyond the data market settings we study.

Our paper contributes to the existing literature on several fronts. Our main contribution is showing how the heterogeneous effects of choice architecture create selection issues in the data market. Building on the literature that identifies consumers’ revealed preferences for privacy <span class="citation" cites="goldfarb2012 athey2017 kummer2019">(<a href="#ref-goldfarb2012" role="doc-biblioref">Goldfarb and Tucker 2012</a>; <a href="#ref-athey2017" role="doc-biblioref">Athey et al. 2017</a>; <a href="#ref-kummer2019" role="doc-biblioref">Kummer and Schulte 2019</a>)</span>, we extend empirical studies quantifying the value of data to consumers, an area that is still nascent <span class="citation" cites="acquisti2013 lin2020 tang2019 collis2020">(<a href="#ref-acquisti2013" role="doc-biblioref">Acquisti et al. 2013</a>; <a href="#ref-lin2020" role="doc-biblioref">Lin 2022</a>; <a href="#ref-tang2019" role="doc-biblioref">Tang 2019</a>; <a href="#ref-collis2020" role="doc-biblioref">Collis et al. 2021</a>)</span>. A major measurement challenge is that privacy preferences are context-specific and hard to measure <span class="citation" cites="martin2016">(<a href="#ref-martin2016" role="doc-biblioref">Martin and Nissenbaum 2017</a>)</span>. <span class="citation" cites="lin2020">Lin (<a href="#ref-lin2020" role="doc-biblioref">2022</a>)</span> highlights consumers’ economic reasoning in different data usage scenarios (the *instrumental preference*) as a contributor to the context effect. In contrast, we focus on the behavioral contributor to the context effect—the choice architecture, and explore how it affects the composition of consumers who share data.

A wealth of literature has examined how choice architecture affects privacy choices <span class="citation" cites="johnson2002 acquisti2012 acquisti2013 adjerid2019 kormylo2021 Mrkva2021-us d2022 tomaino2022">(<a href="#ref-johnson2002" role="doc-biblioref">Johnson et al. 2002</a>; <a href="#ref-acquisti2012" role="doc-biblioref">Acquisti et al. 2012</a>, <a href="#ref-acquisti2013" role="doc-biblioref">2013</a>; <a href="#ref-adjerid2019" role="doc-biblioref">Adjerid et al. 2019</a>; <a href="#ref-kormylo2021" role="doc-biblioref">Kormylo and Adjerid 2021</a>; <a href="#ref-Mrkva2021-us" role="doc-biblioref">Mrkva et al. 2021</a>; <a href="#ref-d2022" role="doc-biblioref">D’Assergio et al. 2022</a>; <a href="#ref-tomaino2022" role="doc-biblioref">Tomaino et al. 2023</a>)</span>. Our innovation lies in linking the heterogeneity of frame effects with consumers’ self-selection into sharing data and the quality of sample data. This connection bridges two previously disjointed areas: behavioral biases in privacy valuations and data market efficiency <span class="citation" cites="arrieta2018 acemoglu2022 bergemann2022 ichihashi2021 markovich2021">(<a href="#ref-arrieta2018" role="doc-biblioref">Arrieta-Ibarra et al. 2018</a>; <a href="#ref-acemoglu2022" role="doc-biblioref">Acemoglu et al. 2022</a>; <a href="#ref-bergemann2022" role="doc-biblioref">Bergemann et al. 2022</a>; <a href="#ref-ichihashi2021" role="doc-biblioref">Ichihashi 2021</a>; <a href="#ref-markovich2021" role="doc-biblioref">Markovich and Yehezkel 2021</a>)</span>. We demonstrate that this heterogeneity makes choice architecture personalization especially attractive. We also augment the empirical literature on behavioral industrial organization that quantitatively takes consumers’ biases and fallibility into firms’ decision-making processes <span class="citation" cites="peltzman1981 rao2017 strulov2023 Miller2022-iu">(<a href="#ref-peltzman1981" role="doc-biblioref">Peltzman 1981</a>; <a href="#ref-rao2017" role="doc-biblioref">Rao and Wang 2017</a>; <a href="#ref-strulov2023" role="doc-biblioref">Strulov-Shlain 2023</a>; <a href="#ref-Miller2022-iu" role="doc-biblioref">Miller et al. 2023</a>)</span>.

Our project also contributes to the literature on the value of consumer data to firms by highlighting the critical role of data composition in determining its value. Previous work has examined the value of data volume <span class="citation" cites="bajari2019">(<a href="#ref-bajari2019" role="doc-biblioref">Bajari et al. 2019</a>)</span>, length <span class="citation" cites="chiou2017search">(<a href="#ref-chiou2017search" role="doc-biblioref">Chiou and Tucker 2017</a>)</span>, persistent and non-fragmented data <span class="citation" cites="trusov2016 lin2022frontiers korganbekova2023 miller2024">(<a href="#ref-trusov2016" role="doc-biblioref">Trusov et al. 2016</a>; <a href="#ref-lin2022frontiers" role="doc-biblioref">Lin and Misra 2022</a>; <a href="#ref-korganbekova2023" role="doc-biblioref">Korganbekova and Zuber 2023</a>; <a href="#ref-miller2024" role="doc-biblioref">Miller and Skiera 2024</a>)</span>, specific variables such as behavioral history <span class="citation" cites="rossi1996 rafieian2021 sun2021">(<a href="#ref-rossi1996" role="doc-biblioref">Rossi et al. 1996</a>; <a href="#ref-rafieian2021" role="doc-biblioref">Rafieian and Yoganarasimhan 2021</a>; <a href="#ref-sun2021" role="doc-biblioref">Sun et al. 2023</a>)</span>, and external data <span class="citation" cites="wernerfelt2022 lei2023">(<a href="#ref-wernerfelt2022" role="doc-biblioref">Wernerfelt et al. 2024</a>; <a href="#ref-lei2023" role="doc-biblioref">Lei et al. 2023</a>)</span>, but not much attention is drawn to the value of representative data. To our knowledge, the paper most related to ours is <span class="citation" cites="bradley2021">Bradley et al. (<a href="#ref-bradley2021" role="doc-biblioref">2021</a>)</span>, which shows that small but representative data yields more accurate estimates than large but biased data. Our work explores this angle further by examining how firms’ choice architectures can either exacerbate or mitigate this bias.

The rest of the paper is organized as follows. Section 2 uses a conceptual model to illustrate why accounting for the joint heterogeneity of privacy valuations and frame effects on the consumer side is crucial for understanding how frames affect sample bias. Section 3 illustrates the design of our experiment. Section 4 describes our data and reduced-form evidence, followed by heterogeneity analysis for privacy valuations and choice frame effects. Section 5 introduces our counterfactuals to exemplify and quantify the bias-volume trade-off that firms face using a decision-theoretic framework, and Section 6 concludes.

## 2  Conceptual Framework<span id="sec:conceptual" data-label="sec:conceptual"></span>

In this section, we describe how choice architecture deployment creates the tension between volume maximization and bias mitigation by changing consumers’ willingness-to-pay for data sharing, i.e. the supply for data. This is the conceptual framework that underlies our experiment design and analysis. We will address the firm’s demand for data in Section 5.2.

We start by distinguishing two types of data valuation. The first is a hypothetical frame-neutral valuation $v_0$, the would-be valuation if choice frames were absent. This valuation reflects consumers’ best guess about the true value of their private data. Neither the researcher nor the consumer observe this value. The second is the consumer’s expressed valuation $\widetilde{v}$, which is a function of the frame-neutral valuation but influenced by choice architecture, $\theta$: 

$$
\begin{equation}
    \widetilde{v} = f(v_0; \theta).
\end{equation}
$$

 Essentially, choice architecture creates a discrepancy between a consumer’s expressed valuation and their’ prior judgment of their data’s value.

We situate the two valuations in the context of a *data market*, where firms interact directly with consumers for consent to share and use their data, and may offer compensation in return.[^6] These practices have gained traction due to recent privacy regulations requiring consumer consent for data collection. Compensation can be *implicit*, such as personalized search results, feeds, ads, and recommendations; they can also be *explicit*, including loyalty points, discounts, or monetary payments. The practice of offering explicit prices for data dates back to 1981 when American Airlines launched the first loyalty program.[^7] It has become more popular in recent years, as seen in the “pay or tracking” model offered by some EU online publishers <span class="citation" cites="mueller2024">(<a href="#ref-mueller2024" role="doc-biblioref">Mueller-Tribbensee et al. 2024</a>)</span>.[^8] Centralized data marketplaces are also emerging following recent privacy regulations.[^9]

In such a market, consumers supply data based on their privacy valuations; the firm demands data, sets a price for data, and can use the choice frame to influence consumer supply. Although $\widetilde{v}$ may be larger or smaller than $v_0$, the firm often chooses a frame that minimizes $\widetilde{v}$ to maximize its gain for a given price point. In essence, the firm-chosen frame pushes the consumers’ data supply curve outward (see Figure 1), resulting in more data traded and a lower equilibrium price compared to the frame-neutral scenario.

<figure id="fig:illustrate" data-latex-placement="!ht">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/illu2.png" alt="Figure 1: Impacts of Choice Frames on Data Quality: An Illustration" />
<figcaption aria-hidden="true">Figure 1: Impacts of Choice Frames on Data Quality: An Illustration<span id="fig:illustrate" data-label="fig:illustrate"></span></figcaption>
</figure>

Focusing solely on quantity and price changes, however, misses the full picture, as choice architecture also affects the composition of shared data. To see how choice architecture affects the bias in the data sample, consider again the example in Figure 1, but this time we focus on changes in sample data composition. Absent the choice frame effects, low-income consumers (light yellow) value their privacy less than wealthier ones on average; however, their valuations are also more susceptible to choice framing. Without choice architecture, the firm would have already under-sampled wealthier consumers while over-sampling poorer ones for any given price. With a choice frame that pushes the data supply downward, the selection bias becomes more severe because poorer consumers lower their valuations even further compared to the wealthier ones. A trade-off emerges: The volume-maximizing choice frame would have helped the firm in a standard commodity market, but can end up harming the firm by inducing more bias in the collected data.

In the example above, a volume-maximizing frame exacerbates sample bias due to the negative correlation between consumers’ privacy valuations and their frame responsiveness. However, this need not always happen. For instance, suppose in the baseline frame only low-income consumers share their data. In this case, a volume-maximizing frame will actually reduce bias by drawing more consumers, including the high income ones, into the sample. In other words, a volume-maximizing frame can also potentially mitigate bias through supply expansion.

To examine the bias-volume trade-off in practice, we design an experiment to randomize choice frames between participants, while collecting consumer characteristics to explore the heterogeneity in privacy valuations and frame effects. The experiment allows us to construct an empirical analog of Figure 1, and unpack how the trade-off in frame choices depends on demand and supply conditions in a data market.

## 3  Experiment<span id="sec:experiment" data-label="sec:experiment"></span>

Our experiment centers on a multiple price list (MPL) that elicits consumers’ valuation of their Facebook data in an incentive-compatible fashion. To test how choice frames affect reported valuations, we randomize both the default choice and the price range in the MPL across participants. Figure 2 summarizes our experiment flow. Below, we detail each of the experiment components: the recruiting process, the value elicitation component, the choice frame treatments, and the design of survey questions that measure consumer characteristics.

<figure id="flow" data-latex-placement="ht">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/exp-design.jpg" alt="Figure 2: Experiment Overview" />
<figcaption aria-hidden="true">Figure 2: Experiment Overview</figcaption>
</figure>

### 3.1  Participant Sources

We recruit our participants from two sources: Facebook Ads and Prolific. Including participants from both sources facilitates external validity analysis. Existing studies on privacy preference often use survey panels or student populations, who may have lower valuations for privacy or respond to choice frames differently compared with the population. Having both the Facebook and survey panel (Prolific) participants allows us to examine this possibility. We restrict our participants to English speakers living in the US aged between 18 and 64. In addition, we only include active Facebook account holders to ensure participants’ data sharing decisions reflect only privacy preferences and not the availability of their data. [^10]

To minimize selection into the experiment, we do not disclose the specific research topic in the Facebook recruiting ad (see Figure B.1) or Prolific task description. Interested users who click on the survey invitation link are directed to our study introduction page. The introduction explains that we are university researchers studying social media usage and perceptions,[^11] then ask for their consent to enter the study.

### 3.2  The Multiple Price List

We measure participants’ valuation of their Facebook data using a multiple price list (MPL). MPL resembles the Becker-DeGroot-Marschack (BDM) mechanism in its use of a lottery for incentive compatibility <span class="citation" cites="Becker1964-cp andersen2006">(<a href="#ref-Becker1964-cp" role="doc-biblioref"><strong>Becker1964-cp?</strong></a>; <a href="#ref-andersen2006" role="doc-biblioref">Andersen et al. 2006</a>)</span>. Its advantage is simplicity: Instead of a second-price auction as in BDM, MPL uses simple take-it-or-leave-it offers at various price points. The simpler format makes it easier for participants to understand the procedure and recognize why telling the truth is optimal.

Standard MPLs only provides an interval of a consumer’s data valuation (see Figure 3a). To get more granular valuations, we follow each MPL with an open-text question asking participants their exact valuation of the data. If a participant chooses not to share data in all the MPL questions, we also give them the option to indicate “I do not want to share my data at any price” in the open-text prompt (see Figure 3c). If a consumer’s response is chosen by the lottery, then the data-money exchange occurs when the value in their free-text entry is less than or equal to the offer price randomly generated by the computer. This mechanism ensures that reporting the true value is a dominant strategy.

<figure id="MPL-combined" data-latex-placement="!ht">
<figure id="MPL-step1">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-force.jpg" alt="Figure 3a: Step 1: MPL" />
<figcaption aria-hidden="true">Figure 3a: Step 1: MPL<span id="MPL-step1" data-label="MPL-step1"></span></figcaption>
</figure>
<figure id="MPL-text-no">
<figure id="MPL-text-some">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-text.jpg" alt="Figure 3b: Step 2: if participant says “yes” to some prices but not all" />
<figcaption aria-hidden="true">Figure 3b: Step 2: if participant says “yes” to some prices but not all<span id="MPL-text-some" data-label="MPL-text-some"></span></figcaption>
</figure>
<figure id="MPL-text-no">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-outside-range.jpg" alt="Figure 3c: Step 2: if participant says “no” to all prices listed" />
<figcaption aria-hidden="true">Figure 3c: Step 2: if participant says “no” to all prices listed<span id="MPL-text-no" data-label="MPL-text-no"></span></figcaption>
</figure>
<figcaption>Figure 3c: Step 2: if participant says “no” to all prices listed<span id="MPL-text-no" data-label="MPL-text-no"></span></figcaption>
</figure>
<figcaption>Figure 3: The Multiple Choice List Procedure<span id="MPL-combined" data-label="MPL-combined"></span></figcaption>
</figure>

By using the MPL procedure, we use an explicit price instead of products for WTA elicitation. This approach allows us to trace out data supply curves across choice architecture conditions. Estimating the supply curves for data is crucial: It allows us to characterize the effect of choice architecture in dollar terms, and to examine how the volume-bias trade-off depends on the price for data. Backing out the supply curve would be more difficult if we had used implicit prices (such as personalized services) as we do not observe how much value the consumer places on a service. We note that using explicit prices may lead to higher reported privacy valuation compared to implicit price methods <span class="citation" cites="tomaino2022">(<a href="#ref-tomaino2022" role="doc-biblioref">Tomaino et al. 2023</a>)</span>. That said, the potential level shift does not change the main takeaway of our experiment, which is that the trade-off companies face in frame design depends on the joint distribution of privacy valuations and frame effects.

After answering baseline questions, participants see a message asking for their valuation to share data with advertisers. An example of the MPL procedure follows, showing them how their choices and a computer-generated random price co-determine the data exchange outcomes. The exact explanation is in Appendix B.2. Participants then complete a practice question, where we ask them to imagine selling a \$14.5 gift card by responding to an MPL. If a participant gives a value different from \$14.5, an error prompt appears, asking them to think again and showing how a truthful response is optimal (see Figure B.2).

After the practice round, we show participants the actual MPL questions to get their valuation for different types of data. We inform them that our offer price is randomly drawn between \$0-\$95 and does not depend on their response. Each participant receives five rounds of MPLs in random order, one for each personal variable, defined for participants as follows:

- “About me” page: your Facebook information page;

- Posts: your Facebook posts and feed history;

- Likes: the posts and pages you liked on Facebook;

- Friends and followers: the people you befriended and followed, and people who followed you;

- Survey answers: the answers you gave earlier on your browsing behavior and demographics.

Note that with our price draw range being \$0-\$95, a consumer with valuation above \$95 may find it optimal to report any value above \$95. In other words, reported values above \$95 are “partially truthful”: they accurately reflect the fact that the underlying valuation exceeds \$95, but are otherwise a stated preference. Debates abound over whether stated preferences for privacy are truthful; <span class="citation" cites="prince2020">Prince and Wallsten (<a href="#ref-prince2020" role="doc-biblioref">2022</a>)</span> argue that the gap between stated and revealed preferences diminishes once the context is controlled for. Nevertheless, we adopt several strategies in the data analysis to emphasize the valuations within the incentive-compatible range. Our reduced-form analysis focus on log valuation as our preferred specification. In addition, we allow winsorization at different finite points above \$95 and show the results are robust to these alternative specifications.

We inform participants that one of their responses will be chosen for the actual data-price exchange with a 2% probability. All participants receive a flat participation fee immediately upon survey completion: The timely payment builds trust that we will also pay them if they are selected by the lottery and send us their data. For participants chosen by the lottery and had valuations lower than our offer price, we provide a step-by-step guide to download the Facebook variable. They receive our offer payment within 24 hours of sending their data.

### 3.3  The Choice Frame Treatments

We independently vary the following choice frames across participants (see Figure B.3 for different treatment variations). The first frame is the **default** choice in the MPL. A pre-selected “yes” for questions “Will you share your posts for \$X” is an *opt-out* default, while a pre-selected “no” is *opt-in*. For *active choice*, neither option is pre-selected; participants will have to click on one of them to answer the questions and proceed to the next screen. The second frame is the **price range** in MPL: the *low price* condition has prices between \$0 and \$50, while the *high price* condition ranges from \$50 to \$100. Importantly, the price anchor treatment only moves the range of prices that participants can select during the MPL step, not the actual price draw or the value participants can report in the open-text response. We communicated this information to participants before presenting any multiple price lists.[^12] Each participant receives the same combination of choice frames across all 5 data sharing questions.

Default and price anchor are just two among many possible frames that firms can use. Our goal is not to design a “policy evaluation” experiment that mimics prevalent nudging practices, but to demonstrate factors that determine the optimal frame: Companies often substitute across frames, especially when their tried-and-true tactics are prohibited by law <span class="citation" cites="hils2020 willis2020">(<a href="#ref-hils2020" role="doc-biblioref">Hils et al. 2020</a>; <a href="#ref-willis2020" role="doc-biblioref">Willis 2020</a>)</span>. This evolving nature of nudging practices can quickly render empirical exercises evaluating specific design practices obsolete. Therefore, when designing and interpreting our experiment, we focus not on specific frame effects but on the impact of choice architecture optimization practices in general.

Apart from the choice frames, we also randomize the time range of behavioral data (*posts* and *likes*) between participants, which varies between *one month*, *one year*, and *since joining Facebook*. This variation allows us to see if consumers respond to the length of data requested when determining their value.

### 3.4  Baseline and Endline Questions

The survey includes questions on consumer characteristics, their internet and social media usage, as well as their beliefs about personal data availability. We put questions related to data sharing in the endline survey, so that participants are not primed to consider privacy before the MPL questions; otherwise, we include the questions in the baseline survey.

The baseline questions measure participants’ social media consumption and their demographics. We ask participants about their time spent on Facebook and online, when they started using Facebook, and their engagements with merchants and ads on Facebook. For demographics, we record their age, gender, ethnicity, income, and education.

The endline questions include measures of information-seeking behavior and participants’ beliefs about data availability. To measure information seeking, we include the following question: “*Did you look up additional information when answering the questions that ask how much you value your Facebook data?*” If they answer “yes”, we ask what kind of information they looked up.To measure their belief about data already available to various parties, we ask the following questions: (a) *Which of your personal information on Facebook do you think is available to the public?* (b) *What information do you think advertisers on Facebook already know about you?*

## 4  Data and Model Evidence<span id="sec:data-and-model" data-label="sec:data-and-model"></span>

### 4.1  Sample Description

Our study included 5,028 participants recruited from two sources in 2022: 2010 from Facebook (February 11-27), and 3018 from Prolific (March 7-10). Table 1 provides summary statistics of our participants. Compared to the US average,[^13] our sample includes more females and is better educated; the distributions of age, income, and ethnic majority are similar to national averages. Compared to Prolific recruits, the Facebook ad participants include more females, are older, wealthier, better educated, more likely to be minorities, and spend more time on Facebook; they also click on ads and shop on Facebook more often. Thus, having participants from both sources allows us to cover a broader demographic range, and examine how privacy valuations and frame effects vary across the demographic spectrum. Tables C.2 and C.3 confirm that our participants are balanced across the six treatment conditions.[^14]

<div id="tab:sumstats">

<table>
<caption>Table 1: Summary Statistics of Participant Characteristics</caption>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="2" style="text-align: center;"><strong>Overall</strong></th>
<th colspan="2" style="text-align: center;"><strong>Facebook</strong></th>
<th colspan="2" style="text-align: center;"><strong>Prolific</strong></th>
<th style="text-align: right;"><strong>U.S. Census</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-3</span> (lr)<span>4-5</span> (lr)<span>6-7</span> (lr)<span>8-8</span></td>
<td style="text-align: right;">Mean</td>
<td style="text-align: right;"><span><em>SD</em></span></td>
<td style="text-align: right;">Mean</td>
<td style="text-align: right;"><span><em>SD</em></span></td>
<td style="text-align: right;">Mean</td>
<td style="text-align: right;"><span><em>SD</em></span></td>
<td style="text-align: right;">Mean</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>5028</span></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"><span>2010</span></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"><span>3018</span></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.8</span></td>
<td style="text-align: right;"><span>0.4</span></td>
<td style="text-align: right;"><span>0.73</span></td>
<td style="text-align: right;"><span>0.44</span></td>
<td style="text-align: right;"><span>0.85</span></td>
<td style="text-align: right;"><span>0.35</span></td>
<td style="text-align: right;"><span>0.76</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Black</span></td>
<td style="text-align: right;"><span>0.07</span></td>
<td style="text-align: right;"><span>0.25</span></td>
<td style="text-align: right;"><span>0.08</span></td>
<td style="text-align: right;"><span>0.27</span></td>
<td style="text-align: right;"><span>0.06</span></td>
<td style="text-align: right;"><span>0.23</span></td>
<td style="text-align: right;"><span>0.14</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Asian</span></td>
<td style="text-align: right;"><span>0.12</span></td>
<td style="text-align: right;"><span>0.32</span></td>
<td style="text-align: right;"><span>0.16</span></td>
<td style="text-align: right;"><span>0.37</span></td>
<td style="text-align: right;"><span>0.08</span></td>
<td style="text-align: right;"><span>0.28</span></td>
<td style="text-align: right;"><span>0.06</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Other</span></td>
<td style="text-align: right;"><span>0.05</span></td>
<td style="text-align: right;"><span>0.22</span></td>
<td style="text-align: right;"><span>0.06</span></td>
<td style="text-align: right;"><span>0.25</span></td>
<td style="text-align: right;"><span>0.04</span></td>
<td style="text-align: right;"><span>0.19</span></td>
<td style="text-align: right;"><span>0.05</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.59</span></td>
<td style="text-align: right;"><span>0.49</span></td>
<td style="text-align: right;"><span>0.76</span></td>
<td style="text-align: right;"><span>0.43</span></td>
<td style="text-align: right;"><span>0.48</span></td>
<td style="text-align: right;"><span>0.5</span></td>
<td style="text-align: right;"><span>0.51</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>39.5</span></td>
<td style="text-align: right;"><span>12.77</span></td>
<td style="text-align: right;"><span>39.5</span></td>
<td style="text-align: right;"><span>13.23</span></td>
<td style="text-align: right;"><span>39.5</span></td>
<td style="text-align: right;"><span>12.22</span></td>
<td style="text-align: right;"><span>38.8</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>62500</span></td>
<td style="text-align: right;"><span>48675</span></td>
<td style="text-align: right;"><span>62500</span></td>
<td style="text-align: right;"><span>51629</span></td>
<td style="text-align: right;"><span>62500</span></td>
<td style="text-align: right;"><span>45224</span></td>
<td style="text-align: right;"><span>64994</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.99</span></td>
<td style="text-align: right;"><span>0.1</span></td>
<td style="text-align: right;"><span>0.99</span></td>
<td style="text-align: right;"><span>0.09</span></td>
<td style="text-align: right;"><span>0.99</span></td>
<td style="text-align: right;"><span>0.11</span></td>
<td style="text-align: right;"><span>0.89</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Bachelor’s degree or higher</span></td>
<td style="text-align: right;"><span>0.64</span></td>
<td style="text-align: right;"><span>0.48</span></td>
<td style="text-align: right;"><span>0.73</span></td>
<td style="text-align: right;"><span>0.44</span></td>
<td style="text-align: right;"><span>0.58</span></td>
<td style="text-align: right;"><span>0.49</span></td>
<td style="text-align: right;"><span>0.33</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>1.41</span></td>
<td style="text-align: right;"><span>1.38</span></td>
<td style="text-align: right;"><span>1.97</span></td>
<td style="text-align: right;"><span>1.37</span></td>
<td style="text-align: right;"><span>1.03</span></td>
<td style="text-align: right;"><span>1.25</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"><span>FB membership duration (y)</span></td>
<td style="text-align: right;"><span>5.76</span></td>
<td style="text-align: right;"><span>0.88</span></td>
<td style="text-align: right;"><span>5.75</span></td>
<td style="text-align: right;"><span>0.87</span></td>
<td style="text-align: right;"><span>5.76</span></td>
<td style="text-align: right;"><span>0.89</span></td>
<td style="text-align: right;"></td>
</tr>
<tr>
<td style="text-align: left;"><span>Average time spent on internet (h)</span></td>
<td style="text-align: right;"><span>3.52</span></td>
<td style="text-align: right;"><span>1.84</span></td>
<td style="text-align: right;"><span>3.5</span></td>
<td style="text-align: right;"><span>1.82</span></td>
<td style="text-align: right;"><span>3.54</span></td>
<td style="text-align: right;"><span>1.86</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Active user (percentage)</span></td>
<td style="text-align: right;"><span>0.31</span></td>
<td style="text-align: right;"><span>0.46</span></td>
<td style="text-align: right;"><span>0.47</span></td>
<td style="text-align: right;"><span>0.5</span></td>
<td style="text-align: right;"><span>0.21</span></td>
<td style="text-align: right;"><span>0.41</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Purchase from FB or Instagram (times/mo)</span></td>
<td style="text-align: right;"><span>0.41</span></td>
<td style="text-align: right;"><span>0.78</span></td>
<td style="text-align: right;"><span>0.63</span></td>
<td style="text-align: right;"><span>0.95</span></td>
<td style="text-align: right;"><span>0.27</span></td>
<td style="text-align: right;"><span>0.6</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"><span>FB or Instagram ad click (times/mo)</span></td>
<td style="text-align: right;"><span>1.66</span></td>
<td style="text-align: right;"><span>1.81</span></td>
<td style="text-align: right;"><span>2.47</span></td>
<td style="text-align: right;"><span>1.92</span></td>
<td style="text-align: right;"><span>1.12</span></td>
<td style="text-align: right;"><span>1.51</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
</tbody>
</table>

</div>

The second step in the WTA elicitation is unrestricted, thus participants can be inconsistent. For example, a participant may agree to sell their posts for \$40 but not \$30 in the MPL, then request \$56 in the open-ended question. However, 93% of participants give consistent valuations throughout (see Appendix Figure C.1), and among inconsistent responses, most text responses were close to the initial MPL valuation range. More importantly, 83% of consumers who give inconsistent valuations only do so occasionally, suggesting that inconsistency is more a sign of regret than inattention.

Consumers’ valuations for their data are heavily skewed to the right: In fact, they report a value of infinity for 18.3% of the time. This long-tail pattern is common in privacy valuation studies (e.g., Lin <span class="citation" cites="lin2020">(<a href="#ref-lin2020" role="doc-biblioref">2022</a>)</span> and Collis et al. <span class="citation" cites="collis2020">(<a href="#ref-collis2020" role="doc-biblioref">2021</a>)</span>). We allowed for infinity reporting as earlier work posits that some consumers are “privacy fundamentalists” who would not exchange privacy for any amount of benefits <span class="citation" cites="westin2003 woodruff2014">(<a href="#ref-westin2003" role="doc-biblioref">Westin 2003</a>; <a href="#ref-woodruff2014" role="doc-biblioref">Woodruff et al. 2014</a>)</span>, and we wanted the valuation measurement to allow for this possibility. Nevertheless, most participants do not seem to adopt a fundamentalist attitude in that they are selective with infinity valuations. For example, 7% of participants report infinity valuation for survey answers compared to 31.7% for friends and followers. Only 3.7% of participants report infinity values for all items.

Genuine or not, the infinity values pose challenges in our reduced-form analysis. We adopt several strategies to account for this challenge. In the model-free evidence, we report most results in the form of data supply curves. Since the data supply curves are essentially cumulative distribution functions of the valuation, they transparently visualize the distribution of consumer valuations and the impact of choice frames on shifting the distribution. In the reduced-form models, we use log valuation as the main outcome variable and indicate where we top-code the data. Focusing on log valuations makes the results robust to the impacts of extremely high values and our top-code choices.

### 4.2  Valuations across Consumer Data

Our findings reveal systematic differences in how consumers value different types of personal data (Figure 4). They value *friends and followers* data the most; next comes *posts* and *about me* information; *survey answers* are valued the least. When top-coded at \$100, the mean valuation for *friends* data is \$64.6; the average valuation across all Facebook data is \$57.2, compared to an average of \$42.1 for sharing the survey responses. Given that 20% of consumers report their data valuation at above \$100, these valuations are lower bounds for the actual valuations.

<figure id="fig:sup-var" data-latex-placement="!ht">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/Plot-supply-curve-by-variable.png" alt="Figure 4: Data Supply Curves by Data Type" />
<figcaption aria-hidden="true">Figure 4: Data Supply Curves by Data Type</figcaption>
</figure>

Do participants have a consistent valuation of their data? The “coherent arbitrariness” theory <span class="citation" cites="Ariely2003-ty">(<a href="#ref-Ariely2003-ty" role="doc-biblioref">Ariely et al. 2003</a>)</span> argues that people can have coherent differences in valuation after choosing an arbitrary starting point. To see if this theory holds in our setting, we leverage the fact that the order of personal variables is randomized across consumers and examine the valuations using only the first question each consumer encounters. The theory predicts that first-round valuations for different variables have similar distributions if the initial valuations are completely arbitrary. To the contrary, we see the differences in valuation across data persist with a similar magnitude even when we focus on only the first valuation (see Appendix D.1). As another test of choice coherence, we compare valuation for Posts and Likes data between participants randomized to different data duration conditions, and find that they assign a higher value to their online history data when it has a longer duration (see Appendix Figure D.2). These patterns show that consumers’ valuation for privacy is not arbitrary, but consistent both within and across people.

### 4.3  The Effects of Choice Architecture on Data Supply Curves

Despite the consistency, consumers’ privacy valuations are prone to the influence of choice architecture. Table 2 summarizes the average treatment effects using Tobit regressions, which address the challenges from the non-incentivized high and infinite reported valuations. Throughout the paper, we top-code the data at \$100 when estimating the effects on valuation levels, and \$1000 when taking logs to estimate relative effects and reducing the sensitivity to extreme values.[^15] Our preferred specification is Model 4, which includes the personal variable types as additional controls. Compared to active choice, an opt-out frame decreases the average valuation by 11.8%, while opt-in increases the valuation by 10.3%. The influence of a price anchor is more substantial. Consumer valuations for data decrease by 37.4% on average when elicited in the low-price as opposed to the high-price condition.[^16]

<div id="tab:ate">

|  | WTA | WTA | log(WTA) | log(WTA) |
|:---|:--:|:--:|:--:|:--:|
| Intercept | 63.884 \*\*\* | 48.772 \*\*\* | 4.371 \*\*\* | 3.633 \*\*\* |
|  | (0.876) | (0.901) | (0.041) | (0.042) |
| Price Anchor = Low | -16.112 \*\*\* | -16.165 \*\*\* | -0.372 \*\*\* | -0.374 \*\*\* |
|  | (0.947) | (0.947) | (0.045) | (0.045) |
| Default = Active | 2.377 \* | 2.376 \* | 0.118 \* | 0.118 \* |
|  | (1.139) | (1.139) | (0.054) | (0.054) |
| Default = Opt-in | 5.178 \*\*\* | 5.170 \*\*\* | 0.222 \*\*\* | 0.221 \*\*\* |
|  | (1.147) | (1.147) | (0.055) | (0.055) |
| Likes |  | 8.474 \*\*\* |  | 0.433 \*\*\* |
|  |  | (0.467) |  | (0.023) |
| About Me Page |  | 18.225 \*\*\* |  | 0.869 \*\*\* |
|  |  | (0.538) |  | (0.027) |
| Posts |  | 20.056 \*\*\* |  | 0.944 \*\*\* |
|  |  | (0.556) |  | (0.028) |
| Friends and Followers |  | 29.070 \*\*\* |  | 1.453 \*\*\* |
|  |  | (0.648) |  | (0.034) |
| Num.Obs. | 25140 | 25140 | 25140 | 25140 |

Table 2: Average Treatment Effects and Valuation across Data: Tobit Regressions

</div>

Figure 5 compares the data supply curve across treatments. The default conditions shift the supply curve uniformly, with the supply curve corresponding to active choice sitting squarely between opt-in and opt-out. In contrast, the anchor price distorts the supply curve in more complex ways. The gap between supply curves is the largest in the middle region, due to valuations bunching towards the borders of the price range.[^17] Paradoxically, a low-price anchor also induces more consumers to report extremely high (greater than \$100) and infinite values: The low-price condition includes 21.2% infinite values, compared to 15.5% in the high-price condition. As a result, the supply curves from the two treatments intersect around the \$95 price point, demonstrating the non-monotonicity of the price anchor effect.[^18]

<figure id="fig:sup" data-latex-placement="!ht">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/Plot-supply-curve-by-default-condition.png" alt="Figure 5: Data Supply Curves by Treatment Condition" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/Plot-supply-curve-by-price-range.png" alt="Figure 5: Data Supply Curves by Treatment Condition" />
</figure>
<figcaption>Figure 5: Data Supply Curves by Treatment Condition<span id="fig:sup" data-label="fig:sup"></span></figcaption>
</figure>

Table D.3 shows how different top-coding affects the log outcome model. As the top code becomes less stringent, the price anchor effect coefficient decreases in magnitude while all other coefficients increase, reflecting the fact that a high anchor decreases the percentage of “infinite” values. One potential explanation is that price anchor creates “backlash” in some consumers. Another potential explanation is that in the low price anchor treatment, consumers may use infinity as a mental shortcut when their valuation is far from the highest MPL price.

### 4.4  Heterogeneous Effects of Choice Architecture

In Section 2, we show that the correlation between consumers’ baseline privacy valuations in the neutral benchmark condition and their responses to choice frames is the key driver that creates the tension between volume-maximizing and bias-minimizing effects across frames. Simply comparing data supply curves under different frames is insufficient for capturing such correlation, as it would not reveal how much the same consumer would value their data under different conditions. Instead, we use heterogeneous effect models to characterize the joint distribution of consumers’ privacy valuations and frame effects. For robustness, later we also subset the raw data to capture simpler forms of heterogeneity.

To achieve this goal, we estimate causal forest models proposed by <span class="citation" cites="athey2019">Athey et al. (<a href="#ref-athey2019" role="doc-biblioref">2019</a>)</span>. These models allow us to efficiently and flexibly capture the treatment effects across consumer segments.[^19] We adopt two specifications. Our preferred specification is a multi-arm forest, which captures potential interaction effects between default and price range treatments. The caveat is that multi-arm forest does not account for outcome censoring (i.e., top coding for infinite values). Our second specification is a survival forest, which handles censoring in a Tobit-model fashion, but only compares two treatments at a time and thus does not capture interaction between treatments. Both models yield qualitatively similar heterogeneity patterns, though the multi-arm forest estimates are smaller in magnitude due to censoring. In what follows, we use results from the multi-arm forest for our analysis. We include details of model tuning and estimation results comparison across the two models in Appendix D.

Note that a consumer’s baseline valuation absent any frame effects is unobservable. In view of this fact, we construct the benchmark privacy valuation as the average of a participant’s would-be valuations across all six treatments, predicted by our model as $E[Y|X_i]$ (hereafter the *average* privacy valuation). This average valuation underpins a consumer’s data-sharing choices when the firm randomly chooses among the six possible frames.

This approach allows us to get a comparable valuation across participants without imposing strong assumptions on how frames affect choice. We use log valuation as the outcome variable, and top-code the valuations at \$1,000 before taking the log. The covariates in the model include demographics, Facebook and general internet usage, and consumer beliefs about data availability to Facebook as well as the public.

Appendix Figure D.3 shows the distribution of heterogeneous treatment effects estimates. Both default and price anchor frames have significantly positive average treatment effects. Consistent with the raw data, price anchor has a larger effect compared to default. Appendix D.4 shows the treatment effect estimates separately for each individual, along with standard errors.

Figure 6 shows the correlation between frame effects and the average log valuation across participants. The effect of default does not vary systematically with valuations (correlation: -0.04). On the other hand, the price anchor effect is negatively correlated with the average valuation (correlation: -0.46). We note that there is no theoretic guarantee that a negative correlation between privacy valuation and frame effect would always exist. However, its presence can lead to a volume-bias trade-off, as we discuss in the next section.

<figure id="fig:hex" data-latex-placement="!ht">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/treatment-effect-log-valuation-binscatter-plot.png" alt="Figure 6: Correlation between Choice Frame Effects and Average Log Valuation" />
<figcaption aria-hidden="true">Figure 6: Correlation between Choice Frame Effects and Average Log Valuation<span id="fig:hex" data-label="fig:hex"></span></figcaption>
</figure>

We investigate if the negative correlation between average valuation and frame effects reflects systematic differences across consumer segments: As is shown in Section 2, it is the differences across segments that drive the tension between volume maximization and bias mitigation in frame choice. To explore this question, we project the average valuation and the “maximal frame effects” to the consumer attributes using linear projection, an approach advocated by <span class="citation" cites="semenova2021">Semenova and Chernozhukov (<a href="#ref-semenova2021" role="doc-biblioref">2021</a>)</span> as an efficient way to summarize heterogeneity in conditional expectation estimates. We define the maximal frame effect as the difference between the two frames that yields the highest and lowest average valuations among participants. In other words, for each consumer we calculate the difference in predicted valuation between the frame that maximizes the valuation (opt-in, high price range) and the one that minimizes it (opt-out, low price range).

Figure 7 shows the linear projection estimates and 95% confidence intervals.

Consumers who value their personal data more are older, wealthier, better educated, more likely to be female and Asian, spend less time on the Internet, and are less likely to click ads on Facebook. In comparison, those more susceptible to our choice frames are generally younger, poorer, less educated, and more likely to click on ads while using Facebook. Overall, these attributes predict stronger choice frame effects and lower valuations for personal data.

<figure id="fig:projection" data-latex-placement="!ht">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/shift-logv0-errorbar.png" alt="Figure 7: Heterogeneous Privacy Valuations and Treatment Effects by Consumer segments" />
<figcaption aria-hidden="true">Figure 7: Heterogeneous Privacy Valuations and Treatment Effects by Consumer segments<span id="fig:projection" data-label="fig:projection"></span></figcaption>
</figure>

These heterogeneity results are broadly in line with findings in the existing literature. Regarding privacy valuations, <span class="citation" cites="johnson2017 collis2020">Johnson et al. (<a href="#ref-johnson2017" role="doc-biblioref">2020</a>; <a href="#ref-collis2020" role="doc-biblioref">Collis et al. 2021</a>)</span> find that wealthier consumers value their privacy more, and <span class="citation" cites="goldfarb2012 johnson2017">Goldfarb and Tucker (<a href="#ref-goldfarb2012" role="doc-biblioref">2012</a>; <a href="#ref-johnson2017" role="doc-biblioref">Johnson et al. 2020</a>)</span> show that older consumers are more privacy protective. As for frame effects, <span class="citation" cites="Mrkva2021-us">Mrkva et al. (<a href="#ref-Mrkva2021-us" role="doc-biblioref">2021</a>)</span> similarly find that lower socioeconomic status predicts stronger choice architecture effects. The consistency between our findings and prior work strengthens our belief that our finding is robust.

Meanwhile, we emphasize that our results may not generalize to all settings. One reason is that privacy preferences can vary based on economic context and data usage purpose <span class="citation" cites="lin2020">(<a href="#ref-lin2020" role="doc-biblioref">Lin 2022</a>)</span>, which means the heterogeneity pattern of preferences may also change across different scenarios.

## 5  Exploring the Volume-Bias Trade-off<span id="cf" data-label="cf"></span>

Our analysis has shown that choice frames can alter the composition of consumers who share data. Yet, companies often favor an architecture that maximizes the volume of data collected. Is this the optimal frame for data collection, or does increased volume come at the cost of reduced representativeness?

To answer these questions, we conduct counterfactual simulations based on the raw data, leveraging the random treatment assignment; and based on our forest-model estimates, leveraging the counterfactual predictions in all treatments for each participant. We also provide a framework to interpret the findings . Our goal is to examine the volume and bias in data collected under different choice frames. We focus on comparing two specific frames: the *volume-maximizing* (*vol-max*) frame, which maximizes data supply at each price point, and the *bias-minimizing* (*bias-min*) frame, which minimizes the level of average bias at each price. We show that a vol-max frame can have opposite impacts on the bias in sample data through two distinct mechanisms. We also quantify the trade-off between the volume and representativeness objectives at the time of frame optimization.

### 5.1  When Does Bias in Data Degrade Its Value?

To begin, we clarify what kind of data bias the firm cares about and when such bias decreases the value of consumer data. The value of data to the firm stems from its information content for learning and prediction. Put formally, consider a series of outcomes $Y_i$ with distribution $f (Y | X)$ that the firm aims to learn about using consumer data. These outcomes may include consumers’ willingness to pay for certain products, interest in specific political topics or product categories, and price sensitivity. The firm observes $X$ (e.g., demographics) for all consumers at the point of data collection, but can only see $Y$ for those who agree to share their data at price $P$. A biased sample means the sample distribution $f (X | \tilde{v} (\theta, X) < P)$ differs from the target population distribution $f(X)$.

The target population can be the firm’s desired customer database and need not represent the general population. In other words, all subsequent analysis of bias in this paper can be applied to any known ideal distribution $f(X)$.

A biased sample can compromise the statistical accuracy of data-driven insights and degrade the value of shared consumer data in the following scenarios.

In the first scenario, the firm wants to learn the **average** outcome $V = E[Y] = E[f(Y|X) \cdot f(X)]$; the sample data gives $f(Y|X)\cdot f (X | \tilde{v} (\theta, X) < P) = f(Y| \tilde{v} (\theta, X) < P)$, and the firm lacks knowledge of either $f(X)$ or $f (X | \tilde{v} (\theta, X) < P)$. In this scenario, the firm cannot recover $E[Y]$ by reweighting the sample data to match the target population distribution. This scenario is common in survey research, where researchers can see the attributes of their participants but lack information about the attributes distribution in their population of interests (e.g., Williams et al. <span class="citation" cites="williams24">(<a href="#ref-williams24" role="doc-biblioref">2024</a>)</span>). Another example occurs in social media studies, where the ideal population is all users of a particular platform, whose demographic distribution is unknown and only some of them opt into the study <span class="citation" cites="aridor2024experiments">(<a href="#ref-aridor2024experiments" role="doc-biblioref">Aridor et al. 2024</a>)</span>.

In this scenario, if the firm observes attributes in both the sample and population distribution, reweighting may help alleviate sample bias. However, reweighting is not a panacea: The effective sample size decreases more as the variance of the weights increases <span class="citation" cites="stantcheva2022">(<a href="#ref-stantcheva2022" role="doc-biblioref">Stantcheva 2023</a>)</span>, which happens when the sample data is more biased compared to the target population distribution.

In the second scenario, the firm cares about the full, **heterogeneous** distribution of the outcome $f(Y|X)$ and may observe $X$ from the sample data. This allows them to learn $f(Y|X)$; however, some consumers $X = x_1$ are underrepresented in the dataset, leading to low accuracy in estimates for $f(Y|X = x_1)$. This is typical in settings where the firm (or other agencies) needs to know the heterogeneity of outcomes to design targeted campaigns and interventions, such as in clinical trials <span class="citation" cites="ma2021">(<a href="#ref-ma2021" role="doc-biblioref">Ma et al. 2021</a>)</span>, credit score prediction <span class="citation" cites="blattner2021">(<a href="#ref-blattner2021" role="doc-biblioref">Blattner and Nelson 2021</a>)</span>, among others.

In theory, one may argue against using representativeness as a metric for data quality, since outcomes may not always vary systematically with observable characteristics. However, as data is used to learn about many different outcomes, this possibility becomes rare in practice. This is especially true when the data buyer is an intermediary (e.g., Meta, Google, Experian), which later resells the raw or derived data to different end-user firms.[^20] Since different end-user firms have distinct customer bases and analytical objectives, the intermediary has to consider all these use cases. In these situations, minimizing biases in the learned outcome vector $Y$ boils down to minimizing biases in observed attributes $X$ in the sample data, a principle long recognized in the sampling research literature <span class="citation" cites="cochran1954">(<a href="#ref-cochran1954" role="doc-biblioref">Cochran et al. 1954</a>)</span>. Motivated by these observations, we focus on the representativeness of observables $X$ in the sample as a key data quality metric.

### 5.2  A Decision-Theoretic Model for Comparing Choice Architecture <span id="sec:optimization-problem" data-label="sec:optimization-problem"></span>

Next, we outline the firm’s frame and price optimization problem, which aims to maximize profits from data acquisition—the information value from data minus data acquisition costs—by balancing volume and bias. This framework allows us to formally evaluate the tradeoffs between these two factors. Given that at status quo firms use the volume-maximizing frame to collect data, we establish a sufficient condition for preferring the bias-minimizing frame. We then identify sufficient statistics that can be estimated from the data to inform optimization. We present our main result here, and relegate the derivation and proof to Appendix E.

A firm derives value from data $V(N,B)$ as a function of volume $(N)$ and bias $(B)$, and pays a price $p$ to each consumer who shares their data. A sufficient condition for the suboptimality of the vol-max frame can be approximated by the following: 

$$
\begin{align}
    \frac{\eta^V_N}{|\eta^V_B|}(1-\epsilon^N_p) + \epsilon^B_p <& \left|\gamma^B_N\right|\tag{2},
\end{align}
$$

 Here, $\eta^V_{N}$ is the elasticity of value to volume, $\eta^V_B$ is the elasticity of value to bias. $\epsilon^{N}_p$ and $\epsilon^B_p$ denote the elasticities of volume and bias with respect to price, respectively. $\gamma^B_N \equiv \%\Delta B / \%\Delta N$ is the arc elasticity of bias to volume, representing the bias reduction relative to volume loss when switching from a volume-maximizing to a bias-minimizing frame.

Condition 2 implies that as $\gamma^B_N$ increases, the bias-minimizing frame becomes more efficient in increasing data value, making it more likely to be preferable. Conversely, if data value is more sensitive to volume than bias, the volume-maximizing frame is more likely to be optimal.

The condition above shows that to decide which frame is optimal while allowing for price adjustments, the firm needs to know how consumers respond to prices and frames (the elasticities of volume and bias to price and the relative changes in bias to volume due to frame changes), as well as how volume and bias enters its data value function. In what follows, we use data from our experiment to estimate data volume and bias non-parametrically as a function of prices and frames, and calculate the statistics above. We do not impose any specific value function $V$, as our experiment cannot speak to the value for data collectors.

### 5.3  Counterfactual Simulation: The Bias and Volume of Data across Frames

To analyze the effects of different choice frames, we construct *sample data* across various frames and prices, leveraging the supply curve estimated from the experiment.[^21] We calculate sample data for prices ranging from \$25 and \$90 in \$1 increments.[^22] For each sample data, we calculate its bias and volume. *Bias* is represented as the standardized difference in attributes between consumers who share data and all experiment participants. This is the standardized difference in means for continuous attributes like income and the difference in attribute percentages for discrete attributes. *Volume* is represented as the percentage of consumers captured in the sample.

As a first step, we compare the performance of a vol-max frame with a non-optimized benchmark where the firm chooses one of the available frames at random (see Appendix Figure D.7), an empirical analog of Figure 1. To construct valuations and choices under the no-optimization benchmark, we average the valuations across the frames in our experiment. Under the no-optimization benchmark, low and high income consumers have similar inclinations to share data at each price level. Under the vol-max frame, however, more low-income consumers are willing to share data than wealthier ones at any given price point. In short, with the negative correlation between privacy valuations and frame effects, the vol-max frame could potentially exacerbate bias even more than when the firm does not perform frame optimization at all.

With the optimization framework in mind, we now visually examine the supply and tradeoffs between volume and bias in frame choices. We illustrate the bias-variance trade-off for consumer segments that show a negative correlation between privacy valuation and frame response: *income*, *age*, and *education*, as identified by our forest model estimates. We then expand the trade-off comparison by including all demographic covariates to create a single bias index.[^23] Constructing a uni-dimensional bias index allows us to examine a simple personalization approach below.[^24]

Figure 8 shows the biases and volumes of sample data collected under the vol-max and bias-min frames for the four different variables. A key observation is that the vol-max frame can substantially exacerbate bias in sample data compared to the bias-min frame, especially at lower price points. On the other hand, the differences in bias and volume between the frames become smaller as the price increases. In fact, at higher prices, the vol-max frame is more likely to coincide with the bias-min frame. This pattern suggests that the trade-off between the two objectives is more pronounced during the initial stage of gathering consumer data, typical for new entrants and smaller firms. In comparison, larger and more established firms are more likely to find that volume-maximizing frames also effectively reduce bias.

<figure id="fig:scatter-avg-x" data-latex-placement="!h">
<figure id="fig:scatter-income">
<p><img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-Income-data-based.png" alt="Figure 8a: Income" /> <span id="fig:scatter-income" data-label="fig:scatter-income"></span></p>
<figcaption>Figure 8a: Income</figcaption>
</figure>
<figure id="fig:scatter-edu">
<p><img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-Education-data-based.png" alt="Figure 8b: Education" /> <span id="fig:scatter-edu" data-label="fig:scatter-edu"></span></p>
<figcaption>Figure 8b: Education</figcaption>
</figure>
<figure id="fig:scatter-age">
<p><img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-Age-data-based.png" alt="Figure 8c: Age" /> <span id="fig:scatter-age" data-label="fig:scatter-age"></span></p>
<figcaption>Figure 8c: Age</figcaption>
</figure>
<figure id="fig:scatter-avg-x">
<p><img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-avg_X-data-based.png" alt="Figure 8d: All covariates" /> <span id="fig:scatter-avg-x" data-label="fig:scatter-avg-x"></span></p>
<figcaption>Figure 8d: All covariates</figcaption>
</figure>
<figcaption>Figure 8: Data Quality under Vol-Max and Bias-Min Frames</figcaption>
</figure>

The slopes of the gray lines represent the arc elasticity ($\gamma^B_N$), the ratio of bias to volume reduction when switching from the vol-max and bias-min frames. We focus on the covariate index for a disciplined comparison (Figure 8d). The flat slopes of the gray lines imply that in our setting, the firm can achieve substantial gains in bias reduction while sacrificing only a small amount of data volume. Conditional on the same price, moving from the vol-max to the bias-min frame can substantially increase sample representativeness while reducing volume only slightly. Mapping the observation to our framework, it means $\gamma^B_N$ is high, making the sufficient condition for preferring a bias-minimizing frame 2 more likely to hold.

We now estimate sufficient statistics to quantify how the volume-bias trade-off determines the frame choice as specified in Condition 2. First, we calculate $\gamma^B_N$, the ratio of bias reduction to volume reduction as the firm moves from the vol-max to the bias-min frame. We then calculate the volume-to-price elasticity ($\epsilon^N_p$) and the bias-to-price elasticity ($\epsilon^B_p$), conditional on the firm using the vol-max frame.

The trade-off and elasticities can depend on whether the firm can customize the frame for each consumer or is constrained to uniform frame assignment. We calculate these trade-off metrics separately for uniform and personalized frame assignments.[^25] We provide the summary statistics of the trade-off metrics in Figure 9.

<figure id="fig:measures" data-latex-placement="!h">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/elasiticity-measures-statistics-avg_X-data-based.png" alt="Figure 9: Summary Statistics of Bias-Variance Trade-off Metrics" />
<figcaption aria-hidden="true">Figure 9: Summary Statistics of Bias-Variance Trade-off Metrics</figcaption>
</figure>

Under a uniform frame, the volume-to-price elasticity has a median of 0.78, with a tight and positive distribution. In contrast, the bias-to-price elasticity is more variable across prices and is often negative, with a median value of -1.51. Moving from the vol-max to the bias-min frame results in a substantial relative bias reduction, with a median $\gamma^B_N$ of 4.02. These statistics are consistent with the flat slopes in Figure 8d. Based on Condition 2, these values imply that if the elasticity of value to volume is less than approximately 26 times the elasticity of value to bias, the bias-minimizing frame is preferable.

Personalized frame assignment results in a higher ratio of bias reduction to volume reduction, further favoring bias-minimizing frames. As Figure 9 shows, the median ratio of bias reduction to volume reduction increases substantially in our data. The greater bias reduction gain is likely robust, as personalization gives more leverage for balancing consumer composition by encouraging one segment to share and discouraging another.

While our analysis focuses on the comparison vol-max and bias-min frames for illustrative purposes, other frames that balance the volume and representativeness goals may be preferable in certain situations. To illustrate this point, Appendix Figure D.9 shows the bias (for income) and volume of sample data under all possible frame assignments for a specific price, with the frontier of undominated choice architectures highlighted. In this example, any other frame on the frontier could potentially result in higher data value gain. Appendix Figure D.10 displays the frontiers across several prices. As these figures show, personalization allows the firm to push the frontier towards the left, making it easier to find a frame that further reduces bias for the same amount of volume reduction.

## 6  Conclusion<span id="conclude" data-label="conclude"></span>

Choice architecture can substantially distort consumers’ privacy valuations and thus the supply of consumer data. The choice frames we examine—default and price anchor—shift the average consumer valuation for their Facebook data by 22% and 37%, respectively. Moreover, for some consumer segments, frame susceptibility negatively correlates with their valuation for data. Younger, lower-income, and less educated consumers tend to respond more strongly to choice frames, while valuing their personal data less on average.

These varying frame responses across consumer segments implies that choice architecture can substantially alter the composition of data that firms collect. We argue that conventional practices of choosing a frame that maximizes data volume while ignoring its impact on data bias can be suboptimal, and derive metrics that help companies assess when this is true. We also show how alternative frame designs can significantly reduce bias without sacrificing much volume, especially when frames can be personalized.

For businesses looking to improve data collection practices, understanding the joint heterogeneity of privacy preferences and frame responses is crucial. One potential tool is sequential optimization, where the firm uses contextual bandit to simultaneously learn about this joint heterogeneity and choose the optimal frame given its current knowledge. Multi-armed bandit for design optimization is an existing feature in some experiment-as-a-service platforms. We believe that such a framework has the potential to improve the framing choices and data collection efficiency over existing practices.

Our study is related to classic adverse selection and moral hazard problems, but with key distinctions. In our setting, selection manifests as varying privacy valuations across user groups, with those valuing privacy less sharing more data. This could lead to adverse selection if consumers who share more data are less valuable to data collectors. However, we argue that regardless of initial user value, privacy valuation differences create sample imbalance, making under-represented groups more valuable. This differs from classical adverse selection, as consumers’ value to the firm is partly “induced” by reluctance to share data, rather than vice versa. Moral hazard in our setting would involve consumers altering their behavior to appear as higher-value types, typically to secure better prices under discrimination. This concern is less relevant in our setting as we focus on uniform pricing. However, moral hazard may be present if personalized pricing emerges in data markets or if data collection leads to price discrimination in product markets.

## 7  Funding and Competing Interests

This research is funded by the Becker Friedman Institute at the University of Chicago and the Willard Graham Research Fund at Chicago Booth.

## A  Institutional Background Appendix

<figure id="fig:paid-meta" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/pay-or-track-meta.png" alt="Figure A.1: Meta’s Pay-or-Tracking Offer in Europe" />
<figcaption aria-hidden="true">Figure A.1: Meta’s Pay-or-Tracking Offer in Europe<span id="fig:paid-meta" data-label="fig:paid-meta"></span></figcaption>
</figure>

<figure id="fig:anchor-datacy" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/datacy-anchor.png" alt="Figure A.2: Datacy’s Price Anchor When Buying Consumer Data" />
<figcaption aria-hidden="true">Figure A.2: Datacy’s Price Anchor When Buying Consumer Data<span id="fig:anchor-datacy" data-label="fig:anchor-datacy"></span></figcaption>
</figure>

## B  Experiment Appendix

### B.1  Experiment Interface

<figure id="flow-fig" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/recruit-ad.png" alt="Figure B.1: Example Recruiting Ad" />
<figcaption aria-hidden="true">Figure B.1: Example Recruiting Ad</figcaption>
</figure>

<figure data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL_error_low.jpg" alt="Figure B.2: Information Prompts in the MPL Practice Question" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL_error_high.jpg" alt="Figure B.2: Information Prompts in the MPL Practice Question" />
</figure>
<figcaption>Figure B.2: Information Prompts in the MPL Practice Question</figcaption>
</figure>

<figure id="treatments" data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-optin.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-optin-lowP-v2.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<p><br />
</p>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-optout.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-optout-lowP-v2.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<p><br />
</p>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-force.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/MPL-eg-force-lowP-v2.jpg" alt="Figure B.3: Treatment Choice Architecture Variations" />
</figure>
<figcaption>Figure B.3: Treatment Choice Architecture Variations<span id="treatments" data-label="treatments"></span></figcaption>
</figure>

### B.2  MPL Instructions Excerpt<span id="sec:app-MPL-instructions" data-label="sec:app-MPL-instructions"></span>

Below is the text explaining the MPL procedure to participants, which precedes the practice questions.

> Your answers to the survey questions, and other information, can help us understand browsing behavior better. It can also help companies and advertisers provide more products that they think you like, and show you fewer products that you are less likely to buy. **Would you be willing to share more data with us and advertisers?**
>
> **If you will, we will pay you a fair price.** When you started the survey, the computer already randomly selected if you will be asked to provide data at the end of the survey, and also randomly chose a price we will pay for it. If you are selected to participate, your payment and data shared with advertisers will base on what you choose. So you should answer carefully!
>
> For example: suppose you choose to share some data for a price of \$Y. If the computer chose a price lower than \$Y, you will not be asked to share the data and will not be paid. If the computer chose a price larger than \$Y, you will be asked to download a copy of your data from Facebook and send them to us; you will then get the price the computer has chosen.

## C  Sample Description Appendix

<div id="tab:attrition">

| Category               | Facebook | Prolific |
|:-----------------------|---------:|---------:|
| Exposed to the ad      |   158453 |       \- |
| Click on the ad        |    10135 |       \- |
| Consent to participate |     2348 |     3119 |
| Complete all questions |     2011 |     3018 |

Table C.1: Attrition throughout the Study

</div>

<div class="sidewaystable">

<table>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="6" style="text-align: center;">Treatment</th>
<th style="text-align: right;">T-test stat</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-7</span> (lr)<span>8-8</span></td>
<td style="text-align: right;">low: opt-out</td>
<td style="text-align: right;">low: active</td>
<td style="text-align: right;">low: opt-in</td>
<td style="text-align: right;">high: opt-out</td>
<td style="text-align: right;">high: active</td>
<td style="text-align: right;">high: opt-in</td>
<td style="text-align: right;"><span>p-value</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>786</span></td>
<td style="text-align: right;"><span>824</span></td>
<td style="text-align: right;"><span>817</span></td>
<td style="text-align: right;"><span>832</span></td>
<td style="text-align: right;"><span>815</span></td>
<td style="text-align: right;"><span>831</span></td>
<td style="text-align: right;"><span>0.321</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.838</span></td>
<td style="text-align: right;"><span>0.8</span></td>
<td style="text-align: right;"><span>0.819</span></td>
<td style="text-align: right;"><span>0.802</span></td>
<td style="text-align: right;"><span>0.801</span></td>
<td style="text-align: right;"><span>0.812</span></td>
<td style="text-align: right;"><span>0.457</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Black</span></td>
<td style="text-align: right;"><span>0.055</span></td>
<td style="text-align: right;"><span>0.073</span></td>
<td style="text-align: right;"><span>0.059</span></td>
<td style="text-align: right;"><span>0.073</span></td>
<td style="text-align: right;"><span>0.071</span></td>
<td style="text-align: right;"><span>0.059</span></td>
<td style="text-align: right;"><span>0.773</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Asian</span></td>
<td style="text-align: right;"><span>0.106</span></td>
<td style="text-align: right;"><span>0.112</span></td>
<td style="text-align: right;"><span>0.105</span></td>
<td style="text-align: right;"><span>0.108</span></td>
<td style="text-align: right;"><span>0.118</span></td>
<td style="text-align: right;"><span>0.125</span></td>
<td style="text-align: right;"><span>0.42</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Other</span></td>
<td style="text-align: right;"><span>0.034</span></td>
<td style="text-align: right;"><span>0.045</span></td>
<td style="text-align: right;"><span>0.049</span></td>
<td style="text-align: right;"><span>0.056</span></td>
<td style="text-align: right;"><span>0.052</span></td>
<td style="text-align: right;"><span>0.047</span></td>
<td style="text-align: right;"><span>0.012</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.592</span></td>
<td style="text-align: right;"><span>0.586</span></td>
<td style="text-align: right;"><span>0.595</span></td>
<td style="text-align: right;"><span>0.594</span></td>
<td style="text-align: right;"><span>0.574</span></td>
<td style="text-align: right;"><span>0.592</span></td>
<td style="text-align: right;"><span>0.191</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>39.398</span></td>
<td style="text-align: right;"><span>37.885</span></td>
<td style="text-align: right;"><span>38.359</span></td>
<td style="text-align: right;"><span>38.864</span></td>
<td style="text-align: right;"><span>39.124</span></td>
<td style="text-align: right;"><span>38.526</span></td>
<td style="text-align: right;"><span>0.146</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>66724</span></td>
<td style="text-align: right;"><span>67433</span></td>
<td style="text-align: right;"><span>72080</span></td>
<td style="text-align: right;"><span>70354</span></td>
<td style="text-align: right;"><span>73156</span></td>
<td style="text-align: right;"><span>66347</span></td>
<td style="text-align: right;"><span>0.962</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.644</span></td>
<td style="text-align: right;"><span>0.623</span></td>
<td style="text-align: right;"><span>0.647</span></td>
<td style="text-align: right;"><span>0.637</span></td>
<td style="text-align: right;"><span>0.659</span></td>
<td style="text-align: right;"><span>0.643</span></td>
<td style="text-align: right;"><span>0.87</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Some college</span></td>
<td style="text-align: right;"><span>0.19</span></td>
<td style="text-align: right;"><span>0.184</span></td>
<td style="text-align: right;"><span>0.177</span></td>
<td style="text-align: right;"><span>0.198</span></td>
<td style="text-align: right;"><span>0.179</span></td>
<td style="text-align: right;"><span>0.182</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Less than college</span></td>
<td style="text-align: right;"><span>0.167</span></td>
<td style="text-align: right;"><span>0.193</span></td>
<td style="text-align: right;"><span>0.175</span></td>
<td style="text-align: right;"><span>0.165</span></td>
<td style="text-align: right;"><span>0.162</span></td>
<td style="text-align: right;"><span>0.176</span></td>
<td style="text-align: right;"><span> </span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>-0.051</span></td>
<td style="text-align: right;"><span>0.061</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>-0.046</span></td>
<td style="text-align: right;"><span>0.039</span></td>
<td style="text-align: right;"><span>-0.027</span></td>
<td style="text-align: right;"><span>0.755</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>FB membership duration (y)</span></td>
<td style="text-align: right;"><span>0.037</span></td>
<td style="text-align: right;"><span>0.028</span></td>
<td style="text-align: right;"><span>0.095</span></td>
<td style="text-align: right;"><span>0.019</span></td>
<td style="text-align: right;"><span>0.023</span></td>
<td style="text-align: right;"><span>0.014</span></td>
<td style="text-align: right;"><span>0.712</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Avg time spent on internet (h)</span></td>
<td style="text-align: right;"><span>0.009</span></td>
<td style="text-align: right;"><span>0.054</span></td>
<td style="text-align: right;"><span>-0.013</span></td>
<td style="text-align: right;"><span>-0.021</span></td>
<td style="text-align: right;"><span>0.002</span></td>
<td style="text-align: right;"><span>-0.016</span></td>
<td style="text-align: right;"><span>0.872</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Active user (percentage)</span></td>
<td style="text-align: right;"><span>0.298</span></td>
<td style="text-align: right;"><span>0.301</span></td>
<td style="text-align: right;"><span>0.296</span></td>
<td style="text-align: right;"><span>0.321</span></td>
<td style="text-align: right;"><span>0.326</span></td>
<td style="text-align: right;"><span>0.289</span></td>
<td style="text-align: right;"><span>0.236</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Purchase from FB or Instagram (times/mo)</span></td>
<td style="text-align: right;"><span>-0.023</span></td>
<td style="text-align: right;"><span>-0.032</span></td>
<td style="text-align: right;"><span>0.003</span></td>
<td style="text-align: right;"><span>-0.012</span></td>
<td style="text-align: right;"><span>-0.02</span></td>
<td style="text-align: right;"><span>-0.065</span></td>
<td style="text-align: right;"><span>0.365</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>FB or Instagram ad click (times/mo)</span></td>
<td style="text-align: right;"><span>-0.007</span></td>
<td style="text-align: right;"><span>-0.024</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>-0.024</span></td>
<td style="text-align: right;"><span>-0.002</span></td>
<td style="text-align: right;"><span>0.042</span></td>
<td style="text-align: right;"><span>0.019</span></td>
</tr>
</tbody>
</table>

</div>

<div class="sidewaystable">

<table>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="6" style="text-align: center;">Treatment</th>
<th style="text-align: right;">T-test stat</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-7</span> (lr)<span>8-8</span></td>
<td style="text-align: right;">low: opt-out</td>
<td style="text-align: right;">low: active</td>
<td style="text-align: right;">low: opt-in</td>
<td style="text-align: right;">high: opt-out</td>
<td style="text-align: right;">high: active</td>
<td style="text-align: right;">high: opt-in</td>
<td style="text-align: right;"><span>p-value</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>786</span></td>
<td style="text-align: right;"><span>824</span></td>
<td style="text-align: right;"><span>817</span></td>
<td style="text-align: right;"><span>832</span></td>
<td style="text-align: right;"><span>815</span></td>
<td style="text-align: right;"><span>831</span></td>
<td style="text-align: right;"><span>0.321</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.692</span></td>
<td style="text-align: right;"><span>0.704</span></td>
<td style="text-align: right;"><span>0.689</span></td>
<td style="text-align: right;"><span>0.702</span></td>
<td style="text-align: right;"><span>0.714</span></td>
<td style="text-align: right;"><span>0.745</span></td>
<td style="text-align: right;"><span>0.457</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Posts</span></td>
<td style="text-align: right;"><span>0.375</span></td>
<td style="text-align: right;"><span>0.396</span></td>
<td style="text-align: right;"><span>0.381</span></td>
<td style="text-align: right;"><span>0.375</span></td>
<td style="text-align: right;"><span>0.404</span></td>
<td style="text-align: right;"><span>0.397</span></td>
<td style="text-align: right;"><span>0.773</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Photos</span></td>
<td style="text-align: right;"><span>0.427</span></td>
<td style="text-align: right;"><span>0.428</span></td>
<td style="text-align: right;"><span>0.414</span></td>
<td style="text-align: right;"><span>0.401</span></td>
<td style="text-align: right;"><span>0.415</span></td>
<td style="text-align: right;"><span>0.438</span></td>
<td style="text-align: right;"><span>0.42</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Lists of likes</span></td>
<td style="text-align: right;"><span>0.309</span></td>
<td style="text-align: right;"><span>0.317</span></td>
<td style="text-align: right;"><span>0.321</span></td>
<td style="text-align: right;"><span>0.312</span></td>
<td style="text-align: right;"><span>0.324</span></td>
<td style="text-align: right;"><span>0.337</span></td>
<td style="text-align: right;"><span>0.012</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Friends and followers</span></td>
<td style="text-align: right;"><span>0.469</span></td>
<td style="text-align: right;"><span>0.527</span></td>
<td style="text-align: right;"><span>0.504</span></td>
<td style="text-align: right;"><span>0.493</span></td>
<td style="text-align: right;"><span>0.482</span></td>
<td style="text-align: right;"><span>0.51</span></td>
<td style="text-align: right;"><span>0.962</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Don’t know</span></td>
<td style="text-align: right;"><span>0.162</span></td>
<td style="text-align: right;"><span>0.126</span></td>
<td style="text-align: right;"><span>0.151</span></td>
<td style="text-align: right;"><span>0.16</span></td>
<td style="text-align: right;"><span>0.144</span></td>
<td style="text-align: right;"><span>0.144</span></td>
<td style="text-align: right;"><span>0.191</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Other information</span></td>
<td style="text-align: right;"><span>0.085</span></td>
<td style="text-align: right;"><span>0.104</span></td>
<td style="text-align: right;"><span>0.075</span></td>
<td style="text-align: right;"><span>0.079</span></td>
<td style="text-align: right;"><span>0.106</span></td>
<td style="text-align: right;"><span>0.066</span></td>
<td style="text-align: right;"><span>0.146</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.725</span></td>
<td style="text-align: right;"><span>0.718</span></td>
<td style="text-align: right;"><span>0.704</span></td>
<td style="text-align: right;"><span>0.69</span></td>
<td style="text-align: right;"><span>0.733</span></td>
<td style="text-align: right;"><span>0.729</span></td>
<td style="text-align: right;"><span>0.755</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Info from the about page</span></td>
<td style="text-align: right;"><span>0.822</span></td>
<td style="text-align: right;"><span>0.816</span></td>
<td style="text-align: right;"><span>0.815</span></td>
<td style="text-align: right;"><span>0.831</span></td>
<td style="text-align: right;"><span>0.847</span></td>
<td style="text-align: right;"><span>0.836</span></td>
<td style="text-align: right;"><span>0.712</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Posts</span></td>
<td style="text-align: right;"><span>0.531</span></td>
<td style="text-align: right;"><span>0.535</span></td>
<td style="text-align: right;"><span>0.526</span></td>
<td style="text-align: right;"><span>0.507</span></td>
<td style="text-align: right;"><span>0.531</span></td>
<td style="text-align: right;"><span>0.521</span></td>
<td style="text-align: right;"><span>0.872</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Photos</span></td>
<td style="text-align: right;"><span>0.468</span></td>
<td style="text-align: right;"><span>0.45</span></td>
<td style="text-align: right;"><span>0.454</span></td>
<td style="text-align: right;"><span>0.425</span></td>
<td style="text-align: right;"><span>0.456</span></td>
<td style="text-align: right;"><span>0.452</span></td>
<td style="text-align: right;"><span>0.236</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Lists of likes</span></td>
<td style="text-align: right;"><span>0.711</span></td>
<td style="text-align: right;"><span>0.708</span></td>
<td style="text-align: right;"><span>0.71</span></td>
<td style="text-align: right;"><span>0.69</span></td>
<td style="text-align: right;"><span>0.739</span></td>
<td style="text-align: right;"><span>0.71</span></td>
<td style="text-align: right;"><span>0.365</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Friends and followers</span></td>
<td style="text-align: right;"><span>0.585</span></td>
<td style="text-align: right;"><span>0.631</span></td>
<td style="text-align: right;"><span>0.624</span></td>
<td style="text-align: right;"><span>0.588</span></td>
<td style="text-align: right;"><span>0.632</span></td>
<td style="text-align: right;"><span>0.611</span></td>
<td style="text-align: right;"><span>0.019</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Don’t know</span></td>
<td style="text-align: right;"><span>0.109</span></td>
<td style="text-align: right;"><span>0.103</span></td>
<td style="text-align: right;"><span>0.115</span></td>
<td style="text-align: right;"><span>0.105</span></td>
<td style="text-align: right;"><span>0.109</span></td>
<td style="text-align: right;"><span>0.105</span></td>
<td style="text-align: right;"><span>0.353</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Other information</span></td>
<td style="text-align: right;"><span>0.038</span></td>
<td style="text-align: right;"><span>0.038</span></td>
<td style="text-align: right;"><span>0.037</span></td>
<td style="text-align: right;"><span>0.035</span></td>
<td style="text-align: right;"><span>0.022</span></td>
<td style="text-align: right;"><span>0.022</span></td>
<td style="text-align: right;"><span>0.484</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.019</span></td>
<td style="text-align: right;"><span>0.023</span></td>
<td style="text-align: right;"><span>0.021</span></td>
<td style="text-align: right;"><span>0.023</span></td>
<td style="text-align: right;"><span>0.028</span></td>
<td style="text-align: right;"><span>0.031</span></td>
<td style="text-align: right;"><span>0.891</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>0.008</span></td>
<td style="text-align: right;"><span>0.007</span></td>
<td style="text-align: right;"><span>0.004</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>0.011</span></td>
<td style="text-align: right;"><span>0.011</span></td>
<td style="text-align: right;"><span>0.659</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>What Facebook shares with advertisers</span></td>
<td style="text-align: right;"><span>0.006</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>0.011</span></td>
<td style="text-align: right;"><span>0.013</span></td>
<td style="text-align: right;"><span>0.017</span></td>
<td style="text-align: right;"><span>0.011</span></td>
<td style="text-align: right;"><span>0.429</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>How much each data is worth</span></td>
<td style="text-align: right;"><span>0.003</span></td>
<td style="text-align: right;"><span>0.004</span></td>
<td style="text-align: right;"><span>0.006</span></td>
<td style="text-align: right;"><span>0.006</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>0.182</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>Other information</span></td>
<td style="text-align: right;"><span>0.01</span></td>
<td style="text-align: right;"><span>0.012</span></td>
<td style="text-align: right;"><span>0.006</span></td>
<td style="text-align: right;"><span>0.008</span></td>
<td style="text-align: right;"><span>0.007</span></td>
<td style="text-align: right;"><span>0.017</span></td>
<td style="text-align: right;"><span>0.974</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: right;"><span>1.523</span></td>
<td style="text-align: right;"><span>1.657</span></td>
<td style="text-align: right;"><span>1.575</span></td>
<td style="text-align: right;"><span>1.561</span></td>
<td style="text-align: right;"><span>1.609</span></td>
<td style="text-align: right;"><span>1.552</span></td>
<td style="text-align: right;"><span>0.15</span></td>
</tr>
</tbody>
</table>

</div>

<figure id="fig:consistencies" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/plot-consistency-between-FT-and-MPL-final-sample.jpg" alt="Figure C.1: Consistency between Final Price and MPL Choice" />
<figcaption aria-hidden="true">Figure C.1: Consistency between Final Price and MPL Choice</figcaption>
</figure>

## D  Empirical Results Appendix<span id="sec:support_fig" data-label="sec:support_fig"></span>

### D.1  Alternative Data Supply Curves

<figure id="fig:sup-var-first-round" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/Plot-supply-curve-by-variable-first-var-only.png" alt="Figure D.1: Data Supply Curves by Data Type (First-Round Answer Only)" />
<figcaption aria-hidden="true">Figure D.1: Data Supply Curves by Data Type (First-Round Answer Only)</figcaption>
</figure>

<figure id="fig:sup-var-duration" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/Plot-supply-curve-by-time-horizon.png" alt="Figure D.2: Data Supply Curves by Data Duration" />
<figcaption aria-hidden="true">Figure D.2: Data Supply Curves by Data Duration</figcaption>
</figure>

### D.2  Alternative Model Specifications<span id="sec:app-alternative-specs" data-label="sec:app-alternative-specs"></span>

<div id="tab:main-ols">

|  | WTA | log(WTA) | WTA | log(WTA) |
|:---|:--:|:--:|:--:|:--:|
| Intercept | 60.438 \*\*\* | 3.884 \*\*\* | 48.375 \*\*\* | 3.556 \*\*\* |
|  | (0.723) | (0.022) | (0.760) | (0.024) |
| Price Anchor = Low | -16.522 \*\*\* | -0.536 \*\*\* | -16.522 \*\*\* | -0.536 \*\*\* |
|  | (0.762) | (0.023) | (0.762) | (0.023) |
| Default = Active | 1.763 + | 0.042 | 1.763 + | 0.042 |
|  | (0.927) | (0.029) | (0.927) | (0.029) |
| Default = Opt-in | 4.185 \*\*\* | 0.105 \*\*\* | 4.185 \*\*\* | 0.105 \*\*\* |
|  | (0.929) | (0.029) | (0.929) | (0.029) |
| Likes |  |  | 6.964 \*\*\* | 0.226 \*\*\* |
|  |  |  | (0.381) | (0.012) |
| About Me Page |  |  | 14.833 \*\*\* | 0.409 \*\*\* |
|  |  |  | (0.421) | (0.013) |
| Posts |  |  | 16.283 \*\*\* | 0.446 \*\*\* |
|  |  |  | (0.429) | (0.013) |
| Friends and Followers |  |  | 22.236 \*\*\* | 0.562 \*\*\* |
|  |  |  | (0.467) | (0.014) |
| Num.Obs. | 25140 | 25140 | 25140 | 25140 |
| R2 | 0.060 | 0.071 | 0.111 | 0.108 |

Table D.1: Treatment Effects with OLS Specification

</div>

<div id="tab:main-w-controls">

|  | WTA | WTA | WTA | log(WTA) | log(WTA) | log(WTA) | log(WTA) |
|:---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| Intercept | 63.884 \*\*\* | 58.839 \*\*\* | 71.972 \*\*\* | 4.371 \*\*\* | 4.166 \*\*\* | 4.779 \*\*\* | 4.704 \*\*\* |
|  | (0.876) | (0.802) | (1.048) | (0.041) | (0.039) | (0.051) | (0.065) |
| Price Anchor = Low | -16.112 \*\*\* | -4.917 \*\*\* | -16.155 \*\*\* | -0.372 \*\*\* | 0.087 + | -0.374 \*\*\* | -0.278 \*\*\* |
|  | (0.947) | (0.991) | (0.938) | (0.045) | (0.048) | (0.045) | (0.075) |
| Default = Active | 2.377 \* | 1.930 + | 2.607 \* | 0.118 \* | 0.100 \* | 0.130 \* | 0.143 |
|  | (1.139) | (1.029) | (1.131) | (0.054) | (0.051) | (0.054) | (0.091) |
| Default = Opt-in | 5.178 \*\*\* | 2.978 \*\* | 5.315 \*\*\* | 0.222 \*\*\* | 0.131 \*\* | 0.228 \*\*\* | 0.296 \*\* |
|  | (1.147) | (1.026) | (1.135) | (0.055) | (0.051) | (0.054) | (0.091) |
| Practice round deviation |  | 0.695 \*\*\* |  |  | 0.028 \*\*\* |  |  |
|  |  | (0.021) |  |  | (0.001) |  |  |
| Believes data is available (BDA) |  |  | -12.304 \*\*\* |  |  | -0.621 \*\*\* | -0.508 \*\*\* |
|  |  |  | (0.861) |  |  | (0.043) | (0.075) |
| BDA x Price Anchor = Low |  |  |  |  |  |  | -0.144 + |
|  |  |  |  |  |  |  | (0.085) |
| BDA x Default = Active |  |  |  |  |  |  | -0.022 |
|  |  |  |  |  |  |  | (0.104) |
| BDA x Default = Opt-in |  |  |  |  |  |  | -0.102 |
|  |  |  |  |  |  |  | (0.102) |
| Num.Obs. | 25140 | 25140 | 25140 | 25140 | 25140 | 25140 | 25140 |

Table D.2: Treatment Effects with Additional Controls: Tobit Regressions

</div>

<div id="tab:topcode">

<table>
<caption>Table D.3: Average Treatment Effects and Data Valuation across Topcodes: Tobit Regressions</caption>
<thead>
<tr>
<th style="text-align: left;">Top-code</th>
<th colspan="6" style="text-align: center;">DV: Free-Text valuation</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>1-1</span> (lr)<span>2-7</span></td>
<td style="text-align: center;">100</td>
<td style="text-align: center;">250</td>
<td style="text-align: center;">385</td>
<td style="text-align: center;">500</td>
<td style="text-align: center;">750</td>
<td style="text-align: center;">1000</td>
</tr>
<tr>
<td style="text-align: left;">Intercept</td>
<td style="text-align: center;">3.553 ***</td>
<td style="text-align: center;">3.597 ***</td>
<td style="text-align: center;">3.607 ***</td>
<td style="text-align: center;">3.614 ***</td>
<td style="text-align: center;">3.625 ***</td>
<td style="text-align: center;">3.633 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.024)</td>
<td style="text-align: center;">(0.033)</td>
<td style="text-align: center;">(0.035)</td>
<td style="text-align: center;">(0.037)</td>
<td style="text-align: center;">(0.040)</td>
<td style="text-align: center;">(0.042)</td>
</tr>
<tr>
<td style="text-align: left;">Price Anchor = Low</td>
<td style="text-align: center;">-0.540 ***</td>
<td style="text-align: center;">-0.462 ***</td>
<td style="text-align: center;">-0.434 ***</td>
<td style="text-align: center;">-0.417 ***</td>
<td style="text-align: center;">-0.392 ***</td>
<td style="text-align: center;">-0.374 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.034)</td>
<td style="text-align: center;">(0.037)</td>
<td style="text-align: center;">(0.040)</td>
<td style="text-align: center;">(0.043)</td>
<td style="text-align: center;">(0.045)</td>
</tr>
<tr>
<td style="text-align: left;">Default = Active</td>
<td style="text-align: center;">0.042</td>
<td style="text-align: center;">0.084 *</td>
<td style="text-align: center;">0.096 *</td>
<td style="text-align: center;">0.102 *</td>
<td style="text-align: center;">0.111 *</td>
<td style="text-align: center;">0.118 *</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.029)</td>
<td style="text-align: center;">(0.042)</td>
<td style="text-align: center;">(0.045)</td>
<td style="text-align: center;">(0.048)</td>
<td style="text-align: center;">(0.051)</td>
<td style="text-align: center;">(0.054)</td>
</tr>
<tr>
<td style="text-align: left;">Default = Opt-in</td>
<td style="text-align: center;">0.105 ***</td>
<td style="text-align: center;">0.169 ***</td>
<td style="text-align: center;">0.186 ***</td>
<td style="text-align: center;">0.196 ***</td>
<td style="text-align: center;">0.210 ***</td>
<td style="text-align: center;">0.221 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.029)</td>
<td style="text-align: center;">(0.042)</td>
<td style="text-align: center;">(0.046)</td>
<td style="text-align: center;">(0.048)</td>
<td style="text-align: center;">(0.052)</td>
<td style="text-align: center;">(0.055)</td>
</tr>
<tr>
<td style="text-align: left;">Likes</td>
<td style="text-align: center;">0.229 ***</td>
<td style="text-align: center;">0.338 ***</td>
<td style="text-align: center;">0.368 ***</td>
<td style="text-align: center;">0.387 ***</td>
<td style="text-align: center;">0.413 ***</td>
<td style="text-align: center;">0.433 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.012)</td>
<td style="text-align: center;">(0.017)</td>
<td style="text-align: center;">(0.019)</td>
<td style="text-align: center;">(0.020)</td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">(0.023)</td>
</tr>
<tr>
<td style="text-align: left;">About Me Page</td>
<td style="text-align: center;">0.412 ***</td>
<td style="text-align: center;">0.654 ***</td>
<td style="text-align: center;">0.720 ***</td>
<td style="text-align: center;">0.761 ***</td>
<td style="text-align: center;">0.822 ***</td>
<td style="text-align: center;">0.869 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.013)</td>
<td style="text-align: center;">(0.020)</td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.026)</td>
<td style="text-align: center;">(0.027)</td>
</tr>
<tr>
<td style="text-align: left;">Posts</td>
<td style="text-align: center;">0.449 ***</td>
<td style="text-align: center;">0.716 ***</td>
<td style="text-align: center;">0.789 ***</td>
<td style="text-align: center;">0.833 ***</td>
<td style="text-align: center;">0.895 ***</td>
<td style="text-align: center;">0.944 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.013)</td>
<td style="text-align: center;">(0.021)</td>
<td style="text-align: center;">(0.023)</td>
<td style="text-align: center;">(0.024)</td>
<td style="text-align: center;">(0.027)</td>
<td style="text-align: center;">(0.028)</td>
</tr>
<tr>
<td style="text-align: left;">Friends and Followers</td>
<td style="text-align: center;">0.564 ***</td>
<td style="text-align: center;">1.043 ***</td>
<td style="text-align: center;">1.169 ***</td>
<td style="text-align: center;">1.248 ***</td>
<td style="text-align: center;">1.365 ***</td>
<td style="text-align: center;">1.453 ***</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"><span>(0.014)</span></td>
<td style="text-align: center;"><span>(0.024)</span></td>
<td style="text-align: center;"><span>(0.027)</span></td>
<td style="text-align: center;"><span>(0.029)</span></td>
<td style="text-align: center;"><span>(0.032)</span></td>
<td style="text-align: center;"><span>(0.034)</span></td>
</tr>
<tr>
<td style="text-align: left;">Num.Obs.</td>
<td style="text-align: center;">25140</td>
<td style="text-align: center;">25140</td>
<td style="text-align: center;">25140</td>
<td style="text-align: center;">25140</td>
<td style="text-align: center;">25140</td>
<td style="text-align: center;">25140</td>
</tr>
</tbody>
</table>

</div>

### D.3  Causal Forest Models Tuning and Evaluation

For our heterogeneity estimation, we use the ‘grf’ package to implement a variety of causal forest models. We cluster the standard error at the participant level, since privacy valuations from the same individual may be correlated. In practice, clustering means that the model estimation will sample all five valuations from an individual at a time to estimate its heterogeneity. As such, the model will only pick up valuation heterogeneity that is common across the five variables, and may underestimate the general degree of heterogeneity as a result <span class="citation" cites="athey2019b">(<a href="#ref-athey2019b" role="doc-biblioref">Athey and Wager 2019</a>)</span>. Another implication of the clustering specification is that our forest model will not recover the bunching pattern in the raw data, because bunching is rarely universal across the data valuations for a given individual.

Ex ante, we suspect that poor choices of hyperparameters may lead to poor out-of-sample fit and degraded performance of the model. To guard against this possibility, we search for the best model across three parameter dimensions: number of trees, minimal node sizes, and maximum imbalance of a split. We evaluate the model fit using the R-loss <span class="citation" cites="nie2021">(<a href="#ref-nie2021" role="doc-biblioref">Nie and Wager 2021</a>)</span>, which ensures that model fit is evaluated based on the treatment effect estimation rather than its performance in predicting the outcome. We find that the choice of hyperparameters does not substantially change the qualitative heterogeneity patterns, though the choices of ‘min.node.size’, ‘honest.fraction‘ and ‘honest.prune.leaves’ can substantially affect the R-loss. Our final model has ‘min.node.size’ = 3, ‘num.trees = 3500’, and the rest of the hyperparameters are consistent with the package default value.

### D.4  Individual-Level Treatment Effect Estimates

<figure id="fig:multiarm_ci" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/treatment-effect-all-data-log-valuation-both-1000.png" alt="Figure D.3: Heterogeneous Treatment Effect Estimates: Multi-Arm Causal Forests" />
<figcaption aria-hidden="true">Figure D.3: Heterogeneous Treatment Effect Estimates: Multi-Arm Causal Forests<span id="fig:multiarm_ci" data-label="fig:multiarm_ci"></span></figcaption>
</figure>

<figure id="fig:hte-estimates" data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/hte-defaults-plot-with-SE.png" alt="Figure D.4: Individual-Level Treatment Effect Estimates" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/hte-price-range-plot-with-SE.png" alt="Figure D.4: Individual-Level Treatment Effect Estimates" />
</figure>
<figcaption>Figure D.4: Individual-Level Treatment Effect Estimates<span id="fig:hte-estimates" data-label="fig:hte-estimates"></span></figcaption>
</figure>

### D.5  Comparison between Multi-Arm and Survival Forests

Since the multi-arm forest does not account for the fact that the latent censored values are greater than the censoring point, the magnitudes in its estimates are potentially biased compared to the survival forest. Figure D.5 shows that the estimated default effect distribution from the multi-arm causal forest is slightly biased upwards while the price anchor effect distribution is slightly biased downwards. Nevertheless, the magnitudes in the two models are similar, and the average treatment effects from both models are in line with estimates from our Tobit model.

<figure id="fig:survival_ci" data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/treatment-effect-all-data-log-valuation-default-1000-survival-est.png" alt="Figure D.5: Heterogeneous Treatment Effect Estimates and Standard Errors: Survival Forests" />
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/treatment-effect-all-data-log-valuation-price-1000-survival-est.png" alt="Figure D.5: Heterogeneous Treatment Effect Estimates and Standard Errors: Survival Forests" />
</figure>
<figcaption>Figure D.5: Heterogeneous Treatment Effect Estimates and Standard Errors: Survival Forests<span id="fig:survival_ci" data-label="fig:survival_ci"></span></figcaption>
</figure>

### D.6  Treatment Effects by Sample Source

We separately compare the average log valuation and choice frame effect sizes from our two participant sources, which is shown in Figure D.6. The Facebook participants have a higher privacy valuation overall and is less influenced by frames. Although we do not know if the Facebook participants are more representative of the total population than the Prolific panel, our results suggest that studies using multiple participant sources have merit in assessing the robustness of the effects they aim to study.

<figure id="fig:val-frame-by-sample" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/sample_source-log-valuation-and-treatment-effect.png" alt="Figure D.6: Average Log Valuation and Choice Frame Effect Distributions by Participant Source" />
<figcaption aria-hidden="true">Figure D.6: Average Log Valuation and Choice Frame Effect Distributions by Participant Source</figcaption>
</figure>

### D.7  Frame Assignments and the Bias-Volume Trade-off: Comparison with No-Optimization Benchmark

<figure id="fig:volmax-average" data-latex-placement="H">
<p><img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/supply-v0-vlo-multi-arm-income-annot.png" alt="Figure D.7: Data Quality Comparison: No-Optimization Benchmark versus Vol-Max Frame" /> <span id="fig:volmax-average" data-label="fig:volmax-average"></span></p>
<figcaption>Figure D.7: Data Quality Comparison: No-Optimization Benchmark versus Vol-Max Frame</figcaption>
</figure>

### D.8  Frame Assignments and the Bias-Volume Trade-off: Alternative Bias Metric<span id="sec:app-bias-vol" data-label="sec:app-bias-vol"></span>

In what follows, we provide an alternative approach of bias calculation for multiple covariates. In Figure 8d we summarize multiple covariates into a single covariate index. Here, we instead calculate the samples for different frame and price combinations, calculate the bias for each standardized covariate, and then average these biases as our measure. Figure D.8 show the results using this alternative metric. Consistent with our prediction in Section 2, the gaps between the bias-min and vol-max frames are larger when we focus only on the covariates that exhibit negative correlation (see Panel a), and smaller when we include all covariates (Panel b).

<figure data-latex-placement="H">
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-Negative-data-based.png" alt="Negative correlation covariates" />
<figcaption aria-hidden="true">Negative correlation covariates</figcaption>
</figure>
<figure>
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/biasmin-volumemax-Aggregated-data-based.png" alt="All covariates" />
<figcaption aria-hidden="true">All covariates</figcaption>
</figure>
<figcaption>Figure D.8: Data Quality under Vol-Max and Bias-Min Frames for Individual Variables</figcaption>
</figure>

<figure id="fig:frame-assignments-bias-vol" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/bias-volume-income-data-based-25-all-assignments.png" alt="Figure D.9: The Volume-Bias Frontier (p = $25)" />
<figcaption aria-hidden="true">Figure D.9: The Volume-Bias Frontier (p = $25)</figcaption>
</figure>

<figure id="fig:frame-assignments-frontiers" data-latex-placement="H">
<img src="https://shavner.github.io/papers/choice-architecture-privacy-valuations/img/bias-volume-income-data-based-frontiers.png" alt="Figure D.10: The Volume-Bias Frontier (Multiple Price Points)" />
<figcaption aria-hidden="true">Figure D.10: The Volume-Bias Frontier (Multiple Price Points)</figcaption>
</figure>

## E  Framework Appendix<span id="sec:app-firm-problem" data-label="sec:app-firm-problem"></span>

### E.1  Optimal Price Derivation

In this section, we formally describe the firm’s price and choice frame optimization problem during data acquisition, and show how we arrive at the sufficient condition for the vol-max frame sub-optimality introduced in Section 5.2.

A firm aims to maximize the information value of data minus the price paid to acquire it. There are $K$ groups of consumers, each with potentially different preferences and behaviors. The firm can control two variables: the price offered for data and the choice frame. It selects a frame for each group from a finite set of possible frames $\mathcal{T}=\left\{\theta^{1},...,\theta^{I}\right\}$, and a price for each group from $\mathbb{R}^+$.

We denote $\vec{N} = (n_1,...,n_K)$ as the vector representing the number of consumers who share their data in each group, and $N = \sum_k n_k$ as the total number of people sharing (i.e., the volume). Data sharing depends on both the price and the choice architecture consumers face. Let $\widetilde{v}_k = f_k(v_{0,k}; \theta_k)$ be the observed privacy valuation for group $k$; then $n_k(\theta_k, p_k) = \int \left[ f_k(v_{0,k}; \theta_k) \leq p_k\right] dv \equiv F_k(p_k)$. We define $B(\vec{N})$ as the bias in the data. Examples of bias measures include the sum of normalized distance between sample and population means (e.g., the t-statistic), as well as distribution distance measures (e.g., the Kolmogorov–Smirnov statistic, Chi-squared distance, Kullback–Leibler divergence, among others).

The value of data for the firm is represented by $V(N,B)$, a function of both data volume and bias. We assume $V$ is twice differentiable, with positive but decreasing marginal returns in volume ($\frac{\partial V}{\partial N} > 0$, $\frac{\partial^2 V}{\partial^2 N} \leq 0$) and decreasing in bias ($\frac{\partial V}{\partial B} < 0$). In Appendix E.2, we provide three examples of data value functions from existing literature in economics, marketing, and statistics, and show that they all satisfy these properties.

The firm’s profit function is the value of data minus the acquisition cost: 

$$
\Pi = V(N,B) - \sum_k p_k \cdot n_k.
$$

 The firm chooses frames and prices to influence the volume and bias, as an intermediate step to maximize profits.

We now solve the problem, start with **the case of a uniform frame and price** offered to all customers. In certain settings, the firm lacks the ability to offer either customized prices or frames across consumers. In this case, the profit simplifies to a function of a single price $p$ and frame $\theta$, assigned to all consumers:



$$
\Pi(\theta,p) =V\left(N\left(\theta,p\right),B\left(\vec{N}\left(\theta,p\right)\right)\right) - p N.
$$



**The optimal price given a frame.** Under our assumption about the concavity of $V$, we can find the optimal price for a given $\theta$ by taking the first order condition:[^26]



$$
\frac{\partial \Pi}{\partial p} = \frac{\partial V}{\partial N}\frac{dN}{dp}+\frac{\partial V}{\partial B}\frac{dB}{dp} - N = 0.
$$

 We use $\epsilon^{N}_p$ and $\epsilon^B_p$ to represent the elasticities of $N$ and $B$ with respect to price, respectively. Then we can rewrite the above as 

$$
\frac{\partial V}{\partial N}\frac{N}{p_{\theta}}\epsilon^N_p  +\frac{\partial V}{\partial B}\frac{B}{p_{\theta}}\epsilon^B_p - N = 0.
$$



Rearranging the equation above gives us an implicit equation for the optimal price (given a specific frame $\theta$):



$$
\begin{align}
\tag{E.1}
p_{\theta} = \frac{\partial V}{\partial N}\epsilon^N_p +\frac{\partial V}{\partial B}\frac{B}{N}\epsilon^B_p
        = \left(\eta^V_N \epsilon^N_p +\eta^V_B\epsilon^B_p\right) \bar{V},
\end{align}
$$



where $\eta^V_{N}$ is the elasticity of value to volume, $\eta^V_B$ is the elasticity of value to bias, and $\bar{V} = V/N$ is the average value per customer. Equation E.1 is an implicit condition because $V$, $N$, and $B$ are all functions of $p$. If price effects on bias reduction and volume increase are stronger, the optimal price will be higher.

**The optimal choice frame.** So far, we have derived the optimal price for a given choice architecture. To find the globally optimal price and frame assignment, the firm needs to compare profits across different frames $\forall \theta\in \mathcal{T}$ and choose the price-frame pair that maximizes profits. Since $V$ increases with volume and decreases with bias, two candidate frames are $\theta_{maxN}$ (maximizing volume) and $\theta_{minB}$ (minimizing bias).[^27]

Globally, we ask which frame is better, each with its own optimal price: 

$$
V\left(N_{maxN},B_{maxN}\right) - p_{maxN}N_{maxN} \lesseqgtr V\left(N_{minB},B_{minB}\right) - p_{minB}N_{minB}.
$$



Given that at status quo firms use the volume-maximizing frame to collect data, we establish a sufficient condition for preferring the bias-minimizing frame. In particular, we compare profits under the volume-maximizing and the bias-minimizing frames, both with the vol-max optimal price $p^*_N$. If profits under the bias-minimizing frame are higher even with the volume-maximizing frame’s optimal price, the bias-minimizing frame-price pair will be globally better. 

$$
\begin{aligned}
V\left(N(p^*_N,\theta_{maxN}),B(p^*_N,\theta_{maxN})\right) &- V\left(N(p^*_N,\theta_{minB}),B(p^*_N,\theta_{minB})\right) \\&-p^*_{N}\left(N(p^*_N,\theta_{maxN}) - N(p^*_N,\theta_{minB})\right) < 0.
\end{aligned}
$$



First-order approximation gives 

$$
\begin{aligned}
\frac{\partial V\left(p^*_N,\theta_{maxN}\right)}{\partial N}\left(N(p^*_N,\theta_{maxN}) - N(p^*_N,\theta_{minB})\right) & + \frac{\partial V\left(p^*_N,\theta_{maxN}\right)}{\partial B}\left(B(p^*_N,\theta_{maxN}) - B(p^*_N,\theta_{minB})\right) \\
& - p^*_{N}\left(N(p^*_N,\theta_{maxN}) - N(p^*_N,\theta_{minB})\right) < 0,
\end{aligned}
$$

 which is a sufficient and not necessary condition for the bias-minimizing frame to yield higher profit than the volume-maximizing frame. A simpler way to express the inequality is



$$
\left(\eta^V_N -\frac{p^*_{N}}{\bar{V}} \right) \frac{\Delta N}{N} + \eta^V_B \frac{\Delta B}{B} < 0.
$$

 Here, $\frac{\Delta N}{N}$ is the relative change in $N$ due to moving from the volume maximizing frame to the bias minimizing frame, estimated at the volume maximizing optimal price; similarly for $\frac{\Delta B}{B}$. Using the optimal price formula from above to substitute $\frac{p^*_N}{\bar{V}}$, we get 

$$
\left(\eta^V_N(1-\epsilon^N_p) - \eta^V_B\epsilon^B_p \right)\frac{\Delta N}{N} + \eta^V_B \frac{\Delta B}{B} < 0.
$$



Since $\eta^V_B$ is always negative and $\frac{\Delta N}{N}$ is negative when switching from the vol-max to other frame-price pairs, dividing the inequality above with $|\eta^V_B|$ and $\frac{\Delta N}{N}$ gives the following: 

$$
\begin{align}
    \frac{\eta^V_N}{|\eta^V_B|}(1-\epsilon^N_p) + \epsilon^B_p <& \left|\gamma^B_N\right|,
\end{align}
$$

 where $\gamma^B_N \equiv \frac{\%\Delta B}{\%\Delta N}$ is the arc elasticity of bias to volume, representing the bias reduction relative to volume loss when switching from a volume-maximizing to a bias-minimizing frame.

Although the formulas above are based on the case of uniform frame and price, we can extend the same framework to settings where the firm has to set a uniform price but can personalize the choice architecture.[^28] Since frames are discrete, Condition E.1 still holds, only that $\vec{N}$ is evaluated at assignment $\Theta=(\theta_1,...,\theta_K)$ with $\theta_k \in \mathcal{T}$ for each $k \in \left\{1,...,K\right\}$ instead of at a uniform frame $(\theta',...,\theta')$ for some $\theta' \in \mathcal{T}$. The firm can then calculate expected profits for each frame assignment policy $\Theta$ given the optimal price for each frame, and again choose the best among those pairs.

### E.2  Firm’s Choice Architecture Optimization: Example Data Value Functions<span id="sec:functional-form" data-label="sec:functional-form"></span>

In this section, we provide examples of data value as a function of both its volume and representativeness, drawing inspiration from the existing literature.

Efforts to model data value functions in the existing literature take one of three approaches. The first one explicitly characterizes data as an input to a firm’s production function, common in macroeconomics <span class="citation" cites="jones2020">(<a href="#ref-jones2020" role="doc-biblioref">Jones and Tonetti 2020</a>)</span> and finance literature <span class="citation" cites="farboodi2023 abis2024 veldkamp2024">(<a href="#ref-farboodi2023" role="doc-biblioref">Farboodi and Veldkamp 2023</a>; <a href="#ref-abis2024" role="doc-biblioref">Abis and Veldkamp 2024</a>; <a href="#ref-veldkamp2024" role="doc-biblioref">Veldkamp and Chung 2024</a>)</span>. Existing papers using this approach do not explicitly acknowledge the value of having representative data. Thus, we adapt the production function to explicitly acknowledge the value of having less bias for knowledge production: 

$$
V (N, B) = A \cdot N^{\eta_1} B^{\eta_2},
$$

 where $A > 0, 0 < \eta_1 < 1, \text{and } \eta_2 < 0$. Most work in this literature acknowledges data (volume) has decreasing returns to scale, thus $0 < \eta_1 < 1$ is uncontroversial.

The second approach models data value either as improving the precision of the firm’s belief under a Bayesian framework <span class="citation" cites="ichihashi2020 liang2020">(<a href="#ref-ichihashi2020" role="doc-biblioref">Ichihashi 2020</a>; <a href="#ref-liang2020" role="doc-biblioref">Liang and Madsen 2020</a>)</span>, or as decreasing the mean squared error of a key parameter that matters for a firm’s decision-making <span class="citation" cites="acemoglu2022 miklos2024">(<a href="#ref-acemoglu2022" role="doc-biblioref">Acemoglu et al. 2022</a>; <a href="#ref-miklos2024" role="doc-biblioref">Miklós-Thal et al. 2024</a>)</span>. For example, imagine the firm has a prior on the optimal action $P$ (e.g., pricing policy, advertising frequency) to maximize its profits. The prior has mean $u_0$ and precision $1/\sigma_0^2$. Data collected by the firm serve as an informative signal to update its posterior. Suppose the ground truth is $u^*$ (unobservable to the firm). We can characterize the signal extracted from the data as having a mean $u^* + B$ and precision $N/\sigma^2$. Further, assume both the prior and the signal are normally distributed. Then the firm’s posterior takes the following form: 

$$
\text{Posterior mean} = \frac{\frac{u_0}{\sigma_0^2} + \frac{u^* + B}{\sigma^2/N}}{\frac{1}{\sigma_0^2} + \frac{1}{\sigma^2/N}};
$$

 

$$
\text{Posterior precision} = \frac{1}{\sigma_0^2} + \frac{1}{\sigma^2/N}.
$$



With a diffuse prior ($\sigma_0 = \infty$), the mean and precision above further reduce to $u^* + B$ and $N/\sigma^2$, respectively, consistent with a frequentist formulation of estimator mean and variance. The mean squared error of the firm’s estimate is thus $B^2 + \frac{\sigma^2}{N}$. Theory work often assumes that the firm’s profit loss is proportional to the mean squared error of this key estimate. Thus we can write the data value function as 

$$
V (N, B) = - A \cdot (B^2 + \frac{\sigma^2}{N}),
$$

 where $A > 0$ is a scaling constant.

Lastly, the literature on sampling research (see Cochran et al. <span class="citation" cites="cochran1954">(<a href="#ref-cochran1954" role="doc-biblioref">1954</a>)</span> for a review) explicitly characterizes the value of having representative sample data to obtain accurate insights while acknowledging the value of adequate sample size in reducing variance; work on sample recruitment reflects the focus on balancing representativeness and sample size goals to minimize the mean squared error in estimates. In this last example, we introduce the framework that originated from the seminal work by <span class="citation" cites="neyman1934">Neyman (<a href="#ref-neyman1934" role="doc-biblioref">1934</a>)</span>, where the firm is able to construct an unbiased estimator via sample reweighting even when facing a biased sample.[^29] In particular, suppose the firm intends to learn the average preference of its consumers for a new product, denoted as $\overline{w}$. The unbiased estimator via sample reweighting is 

$$
\widetilde{w} = \sum_{j = 1}^{J} f_j \overline{w_j},
$$

 where $\overline{w_j} \equiv \frac{\sum_i=1^{N_j} w_i}{N_j}$ is the mean preference among consumers in group $j$, $N_j$ is the number of group $j$ consumers in the sample, and $f_j$ is the proportion of group $j$ consumers in the target population. The bias of this estimator is zero,[^30] thus the mean squared error equals the variance of the estimator: 

$$
MSE (\widetilde{w}) = Var (\widetilde{w}) = \sum_{j=1}^J f_j^2 \frac{\sigma_j^2}{N_j}.
$$



In the special case where $\sigma_j$ is homogeneous across groups, <span class="citation" cites="neyman1934">Neyman (<a href="#ref-neyman1934" role="doc-biblioref">1934</a>)</span> shows the optimal sample recruiting scheme (subject to a fixed total sample size constraint) is one where the sample is representative, i.e., 

$$
\frac{N_j}{\sum_{j = 1}^J N_j} = f_j, \forall j.
$$

 More generally, for any given sampling scheme, the MSE can now be expressed as $\sum_{j=1}^J f_j^2 \frac{\sigma^2}{p_j N}$, where $p_j$ is the proportion of group j consumers in the sample. Noting that $\sum_{j=1}^J \frac{f_j^2}{p_j} - 1$ corresponds to the chi-squared distance between the population and sample distribution, we can define $B = \sum_{j=1}^J \frac{f_j^2}{p_j}$ as our bias measure. In this case, the value function that minimizes MSE becomes 

$$
V (N, B) = - A \frac{B}{N}.
$$



## References

<div id="refs" class="references csl-bib-body hanging-indent" role="list">

<div id="ref-abis2024" class="csl-entry" role="listitem">

Abis, Simona, and Laura Veldkamp. 2024. “The Changing Economics of Knowledge Production.” *The Review of Financial Studies* 37 (1): 89–118.

</div>

<div id="ref-acemoglu2022" class="csl-entry" role="listitem">

Acemoglu, Daron, Ali Makhdoumi, Azarakhsh Malekian, and Asu Ozdaglar. 2022. “Too Much Data: Prices and Inefficiencies in Data Markets.” *American Economic Journal: Microeconomics* 14 (4): 218–56.

</div>

<div id="ref-acquisti2012" class="csl-entry" role="listitem">

Acquisti, Alessandro, Leslie K John, and George Loewenstein. 2012. “The Impact of Relative Standards on the Propensity to Disclose.” *Journal of Marketing Research* 49 (2): 160–74.

</div>

<div id="ref-acquisti2013" class="csl-entry" role="listitem">

Acquisti, Alessandro, Leslie K John, and George Loewenstein. 2013. “What Is Privacy Worth?” *The Journal of Legal Studies* 42 (2): 249–74.

</div>

<div id="ref-adjerid2019" class="csl-entry" role="listitem">

Adjerid, Idris, Alessandro Acquisti, and George Loewenstein. 2019. “Choice Architecture, Framing, and Cascaded Privacy Choices.” *Management Science* 65 (5): 2267–90.

</div>

<div id="ref-andersen2006" class="csl-entry" role="listitem">

Andersen, Steffen, Glenn W Harrison, Morten Igel Lau, and E Elisabet Rutström. 2006. “Elicitation Using Multiple Price List Formats.” *Experimental Economics* 9 (4): 383–405.

</div>

<div id="ref-aridor2024experiments" class="csl-entry" role="listitem">

Aridor, Guy, Rafael Jiménez Durán, Ro’ee Levy, and Lena Song. 2024. “Experiments on Social Media.” *Available at SSRN*, ahead of print. <https://doi.org/10.2139/ssrn.4893781>.

</div>

<div id="ref-Ariely2003-ty" class="csl-entry" role="listitem">

Ariely, Dan, George Loewenstein, and Drazen Prelec. 2003. “‘Coherent Arbitrariness’: Stable Demand Curves Without Stable Preferences.” *Quarterly Journal of Economics* 118 (1): 73–106.

</div>

<div id="ref-arrieta2018" class="csl-entry" role="listitem">

Arrieta-Ibarra, Imanol, Leonard Goff, Diego Jiménez-Hernández, Jaron Lanier, and E. Glen Weyl. 2018. “Should We Treat Data as Labor? Moving Beyond "Free".” *AEA Papers and Proceedings* 108 (May): 38–42. <https://doi.org/10.1257/pandp.20181003>.

</div>

<div id="ref-athey2017" class="csl-entry" role="listitem">

Athey, Susan, Christian Catalini, and Catherine Tucker. 2017. “The Digital Privacy Paradox: Small Money, Small Costs, Small Talk.” *NBER Working Paper No. 23488*.

</div>

<div id="ref-athey2019" class="csl-entry" role="listitem">

Athey, Susan, Julie Tibshirani, and Stefan Wager. 2019. “Generalized Random Forests.” *The Annals of Statistics* 47 (2): 1148–78.

</div>

<div id="ref-athey2019b" class="csl-entry" role="listitem">

Athey, Susan, and Stefan Wager. 2019. “Estimating Treatment Effects with Causal Forests: An Application.” *Observational Studies* 5 (2): 37–51.

</div>

<div id="ref-bajari2019" class="csl-entry" role="listitem">

Bajari, Patrick, Victor Chernozhukov, Ali Hortaçsu, and Junichi Suzuki. 2019. “The Impact of Big Data on Firm Performance: An Empirical Investigation.” *AEA Papers and Proceedings* 109: 33–37. <https://doi.org/10.1257/pandp.20191000>.

</div>

<div id="ref-bergemann2022" class="csl-entry" role="listitem">

Bergemann, Dirk, Alessandro Bonatti, and Tan Gan. 2022. “The Economics of Social Data.” *The RAND Journal of Economics* 53 (2): 263–96.

</div>

<div id="ref-blattner2021" class="csl-entry" role="listitem">

Blattner, Laura, and Scott Nelson. 2021. “How Costly Is Noise? Data and Disparities in Consumer Credit.” *arXiv Preprint arXiv:2105.07554*.

</div>

<div id="ref-bradley2021" class="csl-entry" role="listitem">

Bradley, Valerie C, Shiro Kuriwaki, Michael Isakov, Dino Sejdinovic, Xiao-Li Meng, and Seth Flaxman. 2021. “Unrepresentative Big Surveys Significantly Overestimated US Vaccine Uptake.” *Nature* 600 (7890): 695–700.

</div>

<div id="ref-cao2021" class="csl-entry" role="listitem">

Cao, Ruiqing, Rembrand M Koning, and Ramana Nanda. 2021. “Biased Sampling of Early Users and the Direction of Startup Innovation.” *NBER Working Paper No. 28882*.

</div>

<div id="ref-chiou2017search" class="csl-entry" role="listitem">

Chiou, Lesley, and Catherine Tucker. 2017. *Search Engines and Data Retention: Implications for Privacy and Antitrust*. Working Paper No. 23815. Working Paper Series. National Bureau of Economic Research. <https://doi.org/10.3386/w23815>.

</div>

<div id="ref-cochran1954" class="csl-entry" role="listitem">

Cochran, William G, Frederick Mosteller, and John W Tukey. 1954. “Principles of Sampling.” *Journal of the American Statistical Association* 49 (265): 13–35.

</div>

<div id="ref-collis2020" class="csl-entry" role="listitem">

Collis, Avinash, Alex Moehring, Ananya Sen, and Alessandro Acquisti. 2021. “Information Frictions and Heterogeneity in Valuations of Personal Data.” *Available at SSRN 3974826*.

</div>

<div id="ref-d2022" class="csl-entry" role="listitem">

D’Assergio, Caterina, Puneet Manchanda, Elisa Montaguti, and Sara Valentini. 2022. “The Race for Data: Gaming or Being Gamed by the System?” *Available at SSRN 4250389*.

</div>

<div id="ref-Dube2023-lg" class="csl-entry" role="listitem">

Dubé, Jean-Pierre, and Sanjog Misra. 2023. “Personalized Pricing and Consumer Welfare.” *J. Polit. Econ.* 131 (1): 131–89.

</div>

<div id="ref-farboodi2023" class="csl-entry" role="listitem">

Farboodi, Maryam, and Laura Veldkamp. 2023. “Data and Markets.” *Annual Review of Economics* 15: 23–40.

</div>

<div id="ref-goldfarb2012" class="csl-entry" role="listitem">

Goldfarb, Avi, and Catherine Tucker. 2012. “Shifts in Privacy Concerns.” *American Economic Review* 102 (3): 349–53.

</div>

<div id="ref-hils2020" class="csl-entry" role="listitem">

Hils, Maximilian, Daniel W. Woods, and Rainer Böhme. 2020. “Measuring the Emergence of Consent Management on the Web.” *Proceedings of the ACM Internet Measurement Conference* (New York, NY, USA), IMC ’20, 317–32. <https://doi.org/10.1145/3419394.3423647>.

</div>

<div id="ref-ichihashi2020" class="csl-entry" role="listitem">

Ichihashi, Shota. 2020. “Dynamic Privacy Choices.” *Proceedings of the 21st ACM Conference on Economics and Computation* (New York, NY, USA), EC ’20, 539–40. <https://doi.org/10.1145/3391403.3399493>.

</div>

<div id="ref-ichihashi2021" class="csl-entry" role="listitem">

Ichihashi, Shota. 2021. “The Economics of Data Externalities.” *Journal of Economic Theory* 196: 105316.

</div>

<div id="ref-johnson2002" class="csl-entry" role="listitem">

Johnson, Eric J, Steven Bellman, and Gerald L Lohse. 2002. “Defaults, Framing and Privacy: Why Opting in-Opting Out.” *Marketing Letters* 13 (1): 5–15.

</div>

<div id="ref-johnson2017" class="csl-entry" role="listitem">

Johnson, Garrett A, Scott Shriver, and Shaoyin Du. 2020. “Consumer Privacy Choice in Online Advertising: Who Opts Out and at What Cost to Industry?” *Marketing Science* 39 (1): 33–51.

</div>

<div id="ref-jones2020" class="csl-entry" role="listitem">

Jones, Charles I, and Christopher Tonetti. 2020. “Nonrivalry and the Economics of Data.” *American Economic Review* 110 (9): 2819–58.

</div>

<div id="ref-kahneman1990" class="csl-entry" role="listitem">

Kahneman, Daniel, Jack L Knetsch, and Richard H Thaler. 1990. “Experimental Tests of the Endowment Effect and the Coase Theorem.” *Journal of Political Economy* 98 (6): 1325–48.

</div>

<div id="ref-korganbekova2023" class="csl-entry" role="listitem">

Korganbekova, Malika, and Cole Zuber. 2023. “Balancing User Privacy and Personalization.” *Work in Progress*.

</div>

<div id="ref-kormylo2021" class="csl-entry" role="listitem">

Kormylo, Cameron, and Idris Adjerid. 2021. “Reconsidering Privacy Choices: The Impact of Defaults, Reversibility, and Repetition.” *Available at SSRN 3846620*.

</div>

<div id="ref-kummer2019" class="csl-entry" role="listitem">

Kummer, Michael, and Patrick Schulte. 2019. “When Private Information Settles the Bill: Money and Privacy in Google’s Market for Smartphone Applications.” *Management Science* 65 (8): 3470–94. <https://doi.org/10.1287/mnsc.2018.3132>.

</div>

<div id="ref-Lee2023-mc" class="csl-entry" role="listitem">

Lee, Jung Youn, Joonhyuk Yang, and Eric Anderson. 2024. “Using Grocery Data for Credit Decisions.” *Management Science*. <https://doi.org/10.1287/mnsc.2022.02364>.

</div>

<div id="ref-Lee2024-ov" class="csl-entry" role="listitem">

Lee, Jung Youn, Joonhyuk Yang, and Eric T. Anderson. 2025. “Who Benefits from Alternative Data for Credit Scoring? Evidence from Peru.” In *SSRN Electronic Journal*. <https://papers.ssrn.com/sol3/papers.cfm?abstract_id=4852032>.

</div>

<div id="ref-lei2023" class="csl-entry" role="listitem">

Lei, Xiaoxia, Yixing Chen, and Ananya Sen. 2023. “The Value of External Data for Digital Platforms: Evidence from a Field Experiment on Search Suggestions.” *Available at SSRN*.

</div>

<div id="ref-liang2020" class="csl-entry" role="listitem">

Liang, Annie, and Erik Madsen. 2020. “Data and Incentives.” *Proceedings of the 21st ACM Conference on Economics and Computation*, 41–42.

</div>

<div id="ref-lin2020" class="csl-entry" role="listitem">

Lin, Tesary. 2022. “Valuing Intrinsic and Instrumental Preferences for Privacy.” *Marketing Science* 41 (4): 663--681.

</div>

<div id="ref-lin2022frontiers" class="csl-entry" role="listitem">

Lin, Tesary, and Sanjog Misra. 2022. “Frontiers: The Identity Fragmentation Bias.” *Marketing Science* 41 (3): 433–40.

</div>

<div id="ref-Linos2018-jd" class="csl-entry" role="listitem">

Linos, Elizabeth. 2018. “More Than Public Service: A Field Experiment on Job Advertisements and Diversity in the Police.” *Journal of Public Administration Research and Theory* 28 (1): 67–85. <https://doi.org/10.1093/jopart/mux032>.

</div>

<div id="ref-ma2021" class="csl-entry" role="listitem">

Ma, Manuel A, Dora E Gutiérrez, Joanna M Frausto, and Wael K Al-Delaimy. 2021. “Minority Representation in Clinical Trials in the United States: Trends over the Past 25 Years.” *Mayo Clinic Proceedings* 96: 264–66.

</div>

<div id="ref-markovich2021" class="csl-entry" role="listitem">

Markovich, Sarit, and Yaron Yehezkel. 2021. “‘For the Public Benefit’: Who Should Control Our Data?” *Available at SSRN 3945108*.

</div>

<div id="ref-martin2016" class="csl-entry" role="listitem">

Martin, Kirsten, and Helen Nissenbaum. 2017. “Measuring Privacy: An Empirical Test Using Context to Expose Confounding Variables.” *Science and Technology Law Review* 18 (1). <https://doi.org/10.7916/stlr.v18i1.4015>.

</div>

<div id="ref-miklos2024" class="csl-entry" role="listitem">

Miklós-Thal, Jeanine, Avi Goldfarb, Avery Haviv, and Catherine Tucker. 2024. “Frontiers: Digital Hermits.” *Marketing Science*.

</div>

<div id="ref-Miller2022-iu" class="csl-entry" role="listitem">

Miller, Klaus M., Navdeep S. Sahni, and Avner Strulov-Shlain. 2023. “Sophisticated Consumers with Inertia: Long-Term Implications from a Large-Scale Field Experiment.” *SSRN Electronic Journal*, ahead of print. <https://doi.org/10.2139/ssrn.4065098>.

</div>

<div id="ref-miller2024" class="csl-entry" role="listitem">

Miller, Klaus M, and Bernd Skiera. 2024. “Economic Consequences of Online Tracking Restrictions: Evidence from Cookies.” *International Journal of Research in Marketing* 41 (2): 241–64.

</div>

<div id="ref-misra2023an" class="csl-entry" role="listitem">

Misra, Sanjog. 2023. “Algorithmic Nudges.” In *Working Paper*. University of Chicago.

</div>

<div id="ref-morel2023" class="csl-entry" role="listitem">

Morel, Victor, Cristiana Santos, Viktor Fredholm, and Adam Thunberg. 2023. “Legitimate Interest Is the New Consent - Large-Scale Measurement and Legal Compliance of IAB Europe TCF Paywalls.” *Proceedings of the 22nd Workshop on Privacy in the Electronic Society* (New York, NY, USA), WPES ’23, 153–58. <https://doi.org/10.1145/3603216.3624966>.

</div>

<div id="ref-Mrkva2021-us" class="csl-entry" role="listitem">

Mrkva, Kellen, Nathaniel A Posner, Crystal Reeck, and Eric J Johnson. 2021. “Do Nudges Reduce Disparities? Choice Architecture Compensates for Low Consumer Knowledge.” *J. Mark.* 85 (4): 67–84.

</div>

<div id="ref-mueller2024" class="csl-entry" role="listitem">

Mueller-Tribbensee, Timo, Klaus M Miller, and Bernd Skiera. 2024. “Paying for Privacy: Pay-or-Tracking Walls.” *arXiv Preprint arXiv:2403.03610*.

</div>

<div id="ref-neumann2022" class="csl-entry" role="listitem">

Neumann, Nico, Catherine E Tucker, Levi Kaplan, Alan Mislove, and Piotr Sapiezynski. 2024. “Data Deserts and Black Boxes: The Impact of Socio-Economic Status on Consumer Profiling.” *Management Science* 70 (11): 8003–29.

</div>

<div id="ref-neyman1934" class="csl-entry" role="listitem">

Neyman, Jerzy. 1934. “On the Two Different Aspects of the Representative Method: The Method of Stratified Sampling and the Method of Purposive Selection.” *Journal of the Royal Statistical Society Series A: Statistics in Society* 97 (4): 558–606.

</div>

<div id="ref-nie2021" class="csl-entry" role="listitem">

Nie, Xinkun, and Stefan Wager. 2021. “Quasi-Oracle Estimation of Heterogeneous Treatment Effects.” *Biometrika* 108 (2): 299–319.

</div>

<div id="ref-nouwens2020" class="csl-entry" role="listitem">

Nouwens, Midas, Ilaria Liccardi, Michael Veale, David Karger, and Lalana Kagal. 2020. “Dark Patterns After the GDPR: Scraping Consent Pop-Ups and Demonstrating Their Influence.” *Proceedings of the 2020 CHI Conference on Human Factors in Computing Systems* (New York, NY, USA), CHI ’20, 1–13. <https://doi.org/10.1145/3313831.3376321>.

</div>

<div id="ref-peltzman1981" class="csl-entry" role="listitem">

Peltzman, Sam. 1981. “The Effects of FTC Advertising Regulation.” *The Journal of Law and Economics* 24 (3): 403–48.

</div>

<div id="ref-prince2020" class="csl-entry" role="listitem">

Prince, Jeffrey T., and Scott Wallsten. 2022. “How Much Is Privacy Worth Around the World and Across Platforms?” *Journal of Economics & Management Strategy* 31 (4): 841–61. <https://doi.org/10.1111/jems.12481>.

</div>

<div id="ref-rafieian2021" class="csl-entry" role="listitem">

Rafieian, Omid, and Hema Yoganarasimhan. 2021. “Targeting and Privacy in Mobile Advertising.” *Marketing Science* 40 (2): 193–218.

</div>

<div id="ref-rao2017" class="csl-entry" role="listitem">

Rao, Anita, and Emily Wang. 2017. “Demand for ‘Healthy’ Products: False Claims and FTC Regulation.” *Journal of Marketing Research* 54 (6): 968–89.

</div>

<div id="ref-rossi1996" class="csl-entry" role="listitem">

Rossi, Peter E, Robert E McCulloch, and Greg M Allenby. 1996. “The Value of Purchase History Data in Target Marketing.” *Marketing Science* 15 (4): 321–40.

</div>

<div id="ref-semenova2021" class="csl-entry" role="listitem">

Semenova, Vira, and Victor Chernozhukov. 2021. “Debiased Machine Learning of Conditional Average Treatment Effects and Other Causal Functions.” *The Econometrics Journal* 24 (2): 264–89.

</div>

<div id="ref-stantcheva2022" class="csl-entry" role="listitem">

Stantcheva, Stefanie. 2023. “How to Run Surveys: A Guide to Creating Your Own Identifying Variation and Revealing the Invisible.” *Annual Review of Economics* 15: 205–34. <https://doi.org/10.1146/annurev-economics-091622-010157>.

</div>

<div id="ref-strulov2023" class="csl-entry" role="listitem">

Strulov-Shlain, Avner. 2023. “More Than a Penny’s Worth: Left-Digit Bias and Firm Pricing.” *The Review of Economic Studies* 90 (5): 2612–45. <https://doi.org/10.1093/restud/rdac082>.

</div>

<div id="ref-sun2021" class="csl-entry" role="listitem">

Sun, Tianshu, Zhe Yuan, Chunxiao Li, Kaifu Zhang, and Jun Xu. 2023. “The Value of Personal Data in Internet Commerce: A High-Stake Field Experiment on Data Regulation Policy.” *Management Science* 70 (4): 2645–60.

</div>

<div id="ref-tang2019" class="csl-entry" role="listitem">

Tang, Huan. 2019. “The Value of Privacy: Evidence from Online Borrowers.” *Working Paper*.

</div>

<div id="ref-thaler2008" class="csl-entry" role="listitem">

Thaler, Richard H, and Cass R Sunstein. 2008. *Nudge: Improving Decisions about Health, Wealth, and Happiness*. Yale University Press.

</div>

<div id="ref-tomaino2022" class="csl-entry" role="listitem">

Tomaino, Geoff, Klaus Wertenbroch, and Daniel J. Walters. 2023. “Intransitivity of Consumer Preferences for Privacy.” *Journal of Marketing Research* 60 (3): 489–507. <https://doi.org/10.1177/00222437221122994>.

</div>

<div id="ref-trusov2016" class="csl-entry" role="listitem">

Trusov, Michael, Liye Ma, and Zainab Jamal. 2016. “Crumbs of the Cookie: User Profiling in Customer-Base Analysis and Behavioral Targeting.” *Marketing Science* 35 (3): 405–26.

</div>

<div id="ref-tucker2023" class="csl-entry" role="listitem">

Tucker, Catherine. 2023. “Algorithmic Exclusion: The Fragility of Algorithms to Sparse and Missing Data.” In *Brookings*. Center on Regulation; Markets at Brookings.

</div>

<div id="ref-utz2019" class="csl-entry" role="listitem">

Utz, Christine, Martin Degeling, Sascha Fahl, Florian Schaub, and Thorsten Holz. 2019. “(Un) Informed Consent: Studying GDPR Consent Notices in the Field.” *Proceedings of the 2019 Acm Sigsac Conference on Computer and Communications Security*, 973–90.

</div>

<div id="ref-veldkamp2024" class="csl-entry" role="listitem">

Veldkamp, Laura, and Cindy Chung. 2024. “Data and the Aggregate Economy.” *Journal of Economic Literature* 62 (2): 458–84.

</div>

<div id="ref-wernerfelt2022" class="csl-entry" role="listitem">

Wernerfelt, Nils, Anna Tuchman, Bradley Shapiro, and Robert Moakler. 2024. “Estimating the Value of Offsite Data to Advertisers on Meta.” *Marketing Science* 0 (0). <https://doi.org/10.1287/mksc.2023.0274>.

</div>

<div id="ref-westin2003" class="csl-entry" role="listitem">

Westin, Alan F. 2003. “Social and Political Dimensions of Privacy.” *Journal of Social Issues* 59 (2): 431–53.

</div>

<div id="ref-williams24" class="csl-entry" role="listitem">

Williams, Aaron R., Joshua Snoke, Claire McKay Bowen, and Andres Felipe Barrientos. 2024. “Disclosing Economists’ Privacy Perspectives: A Survey of American Economic Association Members’ Views on Differential Privacy and the Usability of Noise-Infused Data.” *Harvard Data Science Review*.

</div>

<div id="ref-willis2020" class="csl-entry" role="listitem">

Willis, Lauren E. 2020. “Deception by Design.” *Harvard Journal of Law & Technology* 34 (1): 115–90.

</div>

<div id="ref-woodruff2014" class="csl-entry" role="listitem">

Woodruff, Allison, Vasyl Pihur, Sunny Consolvo, Laura Brandimarte, and Alessandro Acquisti. 2014. “Would a Privacy Fundamentalist Sell Their DNA for \$1000...if Nothing Bad Happened as a Result? The Westin Categories, Behavioral Intentions, and Consequences.” *10th Symposium on Usable Privacy and Security (SOUPS 2014)* (Menlo Park, CA), July, 1–18. <https://www.usenix.org/conference/soups2014/proceedings/presentation/woodruff>.

</div>

</div>

[^1]: Boston University Questrom School of Business; <tesary@bu.edu>

[^2]: University of Chicago Booth School of Business; <avner.strulov-shlain@chicagobooth.edu>.  
    The authors thank Guy Aridor, Dan Bartels, Josh Dean, Berkeley Dietvorst, Dante Donati, Kwabena Donkor, Andrey Fradkin, Sam Goldberg, Ali Goli, Avi Goldfarb, Michael Grubb, Tanjim Hossain, Yufeng Huang, Alex Imas, Jihye Jeon, Garrett Johnson, Yucheng Liang, Nina Mazar, Sanjog Misra, Ilya Morozov, Olivia Natan, Omid Rafieian, Heather Sarsons, Ananya Sen, Tim Simcoe, K. Sudhir, Oleg Urminsky, Giorgos Zervas, and Jinglong Zhao for their helpful comments. We thank Christy Kang, Paulina Koenig, and Kaushal Addanki for their excellent research assistance. This research is funded by the Becker Friedman Institute at the University of Chicago and the Willard Graham Research Fund at Chicago Booth. It was approved by the Institutional Review Boards at the University of Chicago (IRB21-1376) and Boston University (IRB-6239X).

[^3]: We use “choice architecture”, “choice frames”, and “frames” interchangeably throughout the paper.

[^4]: As one of the leading consent optimization platforms, OneTrust promotes consent rate as the key objective for evaluating their banner testing and optimization services. See: <https://www.onetrust.com/blog/onetrust-launches-consent-rate-optimization-to-maximize-opt-ins/>; <https://usercentrics.com/resources/opt-in-optimization/> Similarly, efforts to optimize pre-prompts for iOS devices often feature phrases like “increase your ATT opt-in rates” and “how to maximize opt-ins”. See: https://www.appsflyer.com/blog/tips-strategy/apps-boost-att-opt-in/, https://www.inmobi.com/blog/how-to-increase-your-att-opt-in-rates

[^5]: This result is driven by the fact that in our setting, the frame that encourages data sharing the most is generally the same (low anchor + opt-out) across consumer segments, while personalization brings a more substantial gain in bias reduction.

[^6]: Our focus excludes B2B data marketplaces, which involve data trades between intermediaries and end user firms, as our goal is to understand how choice architecture affects consumers’ data sharing decisions and data quality.

[^7]: Source: <https://loyaltyrewardco.com/the-true-history-of-loyalty-programs/>

[^8]: According to a recent large-scale web crawl, 317 out of 431 top publisher sites in Germany have adopted the pay-or-be-tracked interface <span class="citation" cites="morel2023">(<a href="#ref-morel2023" role="doc-biblioref">Morel et al. 2023</a>)</span>. These models give consumers three options: use the product for free while allowing tracking, pay to use the product without tracking, or forgo the product altogether.

[^9]: Examples include *Datacy*, *Datacoup*, *Rewarded Interest*, *TIKI*, and *Tartle*. See: <https://datacy.com>, <https://datacoup.com>, <https://rewardedinterest.com>, <https://mytiki.com>, <https://tartle.co/sellers>.

[^10]: When recruiting the Facebook participants, we restrict our ad placement to positions only viewable by logged-in Facebook users, which excludes Instagram and websites/apps in the Facebook Audience Network. For Prolific recruiting, we use the internal selection tool provided by the platform to enlist only Facebook users.

[^11]: This information includes their data sharing behavior and privacy attitudes on social media, but to minimize selection bias, we did not explicitly mention that on the introduction page.

[^12]: Since the price anchor treatments do not span the entire incentivized valuation range (\$0-\$95), we also train participants to report values outside their assigned price range treatment. For example, a participant in the low price range treatment (seeing an MPL with a \$0-\$50 range) is asked to report the value of a hypothetical \$60 gift card. To do so, they need to choose “No” for all prices in the MPL, then type in \$60 in the free-text question. Similarly, the high price range participants are asked to practice reporting the value of a hypothetical \$40 gift card.

[^13]: <https://www.census.gov/quickfacts/fact/table/US/PST045221>; <https://www.census.gov/library/visualizations/2022/comm/aging-nation-median-age.html>.

[^14]: One concern about the endline survey responses is that they may be influenced by the treatments, especially when it comes to beliefs about data usage. Table C.3 shows that the endline responses do not differ significantly across treatments and thus can be included in our heterogeneity analysis.

[^15]: In Appendix D.2, we repeat our analyses for different top-coding and specifications.

[^16]: For log outcome models, we transform the outcome using $\log (Y+1)$ instead of $\log(Y)$ to account for the presence of zero valuations. In our setting, $Y$ is often reasonably large, thus we directly read off the coefficients as percentage changes in the outcome induced by the treatments.

[^17]: Although bunching is prevalent, it is not persistent within individual. In fact, only 3% of our participants choose their valuations at one of the price range endpoints persistently across five personal variables.

[^18]: Appendix Table D.2 includes further controls and variables of interest. Consumers who ask for more than the token’s value in the practice round also report higher WTA for their data. In addition, consumers who believe specific data are already available to Facebook and to the public value their data less. Interacting these beliefs with the treatments leads to mixed and insignificant results: price range effects are stronger for those who believe data are available, while the default effects are weaker.

[^19]: In comparison, simpler models such as linear regression do not have regularization built in and can perform poorly with a large number of consumer feature covariates.

[^20]: Selling derived data can mean selling impressions from certain consumer segments, where advertisers specify their target segments based on demographics or inferred consumer interests.

[^21]: We averaged each consumer’s valuations across 5 personal variables when constructing the supply curve, as our focus is not distinguishing between these variables in the counterfactual.

[^22]: We choose the lowest price such that it still ensures a nonzero percentage of consumers sharing data in the average frame, as we cannot calculate the bias metric otherwise. We cap the price at \$90 due to the diminishing impact of price increases on data sharing at higher price points, a result of the long-tail nature of consumer valuation.

[^23]: To create a simple and transparent index, we standardize each covariate and take an average. The interpretation is that more is better—higher in income, education, age, being female, and engaging more digitally online.

[^24]: In Appendix D.8, we take an alternative approach, where we calculate the standardized bias for each covariate separately, then average across these biases as our bias measure.

[^25]: To demonstrate the potential of personalization while adhering to a model-free visualization scheme, we divide participants into above and below median covariate index levels and search for the best among all $6 \times 6$ potential frame assignments.

[^26]: $N$ and $B$ are both conditional on $\theta$, but we omit $\theta$ for brevity.

[^27]: Depending on the specific value function, a choice architecture that balances volume and bias can be better than either the volume-maximizing or bias-minimizing frames, but we choose these two frames to represent the bounds of the firm’s preferences.

[^28]: If the firm is able to personalize price, then the problem becomes trivial as it can use personalized prices and the volume-maximizing frame to maximize volume and representativeness. However, existing regulations, such as CCPA, prohibit price discrimination based on data-sharing decisions, thus we believe that this scenario is empirically less likely.

[^29]: In contrast, in our second example we assume the firm has no means to correct for sample bias when estimating the parameter; the first example is agnostic about this possibility.

[^30]: Here, we follow the convention in optimal sampling research and ignore selection on unobservables.
