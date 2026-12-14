> Markdown copy of "Impacts of Home-Care Subsidies: Evidence from Quasi-Random Assignment" by Yuval Ofek-Shanny, Avner Strulov-Shlain, Dan Zeltzer. Journal of Public Economics 248: 105438, 2025. https://doi.org/10.1016/j.jpubeco.2025.105438
> Automatically converted from the LaTeX source; tables, equations and figures may contain conversion errors. The authoritative text is the PDF: https://shavner.github.io/papers/pdf/ofek-shanny-strulov-shlain-zeltzer-2025-home-care-subsidies.pdf
> Paper page: https://shavner.github.io/papers/home-care-subsidies/

# Impacts of Home-Care Subsidies: Evidence from Quasi-Random Assignment

Yuval Ofek-Shanny, Avner Strulov-Shlain, and Dan Zeltzer[^1]

## Abstract

<div class="abs">

We study the impact of subsidizing home-based long-term care on recipients’ health and the labor supply of their working-age children. We use administrative data from Israel on the universe of welfare benefit applications linked with tax records of applicants and their adult children. To address the endogeneity of benefit recipients’ health status, we instrument for benefit receipt using the leniency of randomly assigned evaluators who assess the applicant’s functional status and determine benefit eligibility. We find that for compliers—applicants who receive subsidies only from more lenient evaluators—subsidizing home-based care has large adverse effects on recipient health ($+5.2$ p.p. one-year mortality, 95% CI: $1.5$ to $8.9$ p.p.) but no detectable effects on their children’s labor market outcomes (child labor market participation: $-0.5$ p.p., 95% CI: $-5.2$ to $+4.2$ p.p.; child income: $-5.5$ log points, 95% CI: $-46$ to $+35$ log points). The results are consistent with the crowd-out of self-care for the marginal recipient, highlighting the need to assess the heterogeneous effects of home-care subsidies.

</div>

keywords: home-based long-term care; labor supply  
JEL Codes: I13, I18, J22, H53

## 1  Introduction

The growing need for home-based care among the aging, particularly the disabled older adults, ranges from help with simple chores to extensive assistance with daily activities. This need is met through a mix of formal and informal care, with adult children often providing the latter. Subsidies for formal care can thus affect both the type of care older adult recipients get and the work availability of their adult children. Understanding these effects is key for evaluating the impacts of long-term care subsidies, which have implications for both older adult health and child labor market outcomes <span class="citation" cites="van2013effect">(<a href="#ref-van2013effect" role="doc-biblioref">Van Houtven et al. 2013</a>)</span>. However, estimating the causal impact of formal care subsidies or programs is complicated by the endogeneity of the need for care and access to formal and informal assistance.

This study examines the effects of subsidizing home-based long-term care on recipient health and their working-age children’s labor supply. We utilize comprehensive administrative data from Israel’s Social Security Administration, encompassing welfare benefit applications from 2010 to 2015, matched with tax records of the applicants, their spouses, and adult children. These data allow us to consider the impacts of care subsidies on precisely measured health and labor outcomes in a large population.

The primary identification concern is the endogeneity of assistance, which is inherently targeted toward applicants with a greater need. Our empirical approach leverages Israel’s approach to determining care subsidy eligibility. Unlike the near-universal systems in Nordic countries or the more limited ones in other countries, in Israel, subsidies are based on individual assessments of need <span class="citation" cites="van2013effect">(<a href="#ref-van2013effect" role="doc-biblioref">Van Houtven et al. 2013</a>)</span>. This individualized assessment introduces arbitrary variation between evaluators, establishing a quasi-experimental framework for inferring the causal effects of subsidies. We exploit this variation through an instrumental variable strategy, focusing on the leniency of randomly assigned professional evaluators who assess applicants’ functional status and eligibility for benefits <span class="citation" cites="Gaudet1932-ig Imbens1994-fl kling2006incarceration">(seminal uses of this strategy in domains such as evaluation of children’s needs, criminal risk, include <a href="#ref-Gaudet1932-ig" role="doc-biblioref">Gaudet et al. 1932</a>; <a href="#ref-Imbens1994-fl" role="doc-biblioref">Imbens and Angrist 1994</a>; <a href="#ref-kling2006incarceration" role="doc-biblioref">Kling 2006</a>)</span>. We follow best practices of evaluators design as laid out in <span class="citation" cites="Chyn2024">(<a href="#ref-Chyn2024" role="doc-biblioref">Chyn et al. 2024</a>)</span>. After adjusting for variables reported on the application forms, including the applicant’s income and city of residence, we find that the residualized assignment of evaluators is uncorrelated with other observable applicant characteristics, supporting our instrument exogeneity. We also show evidence supporting (average) instrument monotonicity <span class="citation" cites="frandsen2023judging">(<a href="#ref-frandsen2023judging" role="doc-biblioref">Frandsen et al. 2023</a>)</span>. Furthermore, the residualized leniency is fairly dispersed: The evaluator in the 90th percentile of the leniency distribution approves 75% of the applications, whereas the 10th percentile approves only 52%. This evidence supports using the conditional assignment of evaluators for studying the impacts of home-based long-term care subsidies.

Using a flexible empirical specification, we find that the subsidization of long-term care in the home has notable adverse effects on the health of the recipient. Specifically, subsidy eligibility is associated with a 5.2 percentage point increase in one-year mortality rates, a considerable increase relative to baseline mortality of 8.5% of the applicant population. These findings were surprising to us, but not so surprising to practitioners, social security administrators, and physicians.

At the same time, we find inconclusive evidence on labor market outcomes for children of recipients. Our estimates do not permit us to reject the null hypothesis that there are no effects on labor market participation or labor market income up to 7 quarters post-initial care application, although our estimates are not precise enough to reject substantive effects either. <span id="Q:ciIntro" data-label="Q:ciIntro"></span>For example, by the end of the study period, the estimated impact of the subsidy is $-0.5$ p.p. for labor market participation (95% CI: $-5.2$ to $+4.2$) and $-5.5$ log points (95% CI: $-46$ to $+35$) for income. Findings are consistent with a scenario in which formal caregivers primarily displace *self-care* rather than informal care, particularly among compliers—applicants whose functional statuses hover at the borderline of subsidy eligibility and are most susceptible to evaluator leniency.

This work adds to the literature that evaluates the impacts of home-based care on recipients’ health, where findings are generally mixed, but the studies do not enjoy the same level of empirical design and data. For example, <span class="citation" cites="loken2017lifting">Løken et al. (<a href="#ref-loken2017lifting" role="doc-biblioref">2017</a>)</span> find that increased government support for home-based care had no impact on the health of older adult parents. Likewise, <span class="citation" cites="hollingsworth2022does">Hollingsworth et al. (<a href="#ref-hollingsworth2022does" role="doc-biblioref">2022</a>)</span>, studying a policy reform in Scotland that introduced free formal home care, found no significant impact on hospital use and health outcomes. In contrast, <span class="citation" cites="van2004informal">Van Houtven and Norton (<a href="#ref-van2004informal" role="doc-biblioref">2004</a>)</span> found that informal care reduces home health care use and delays nursing home entry. <span class="citation" cites="barnay2016does">Barnay and Juin (<a href="#ref-barnay2016does" role="doc-biblioref">2016</a>)</span>, using the number and gender of children as an instrument for informal care, find that such care reduces the risk of depression. <span class="citation" cites="lei2022long">Lei et al. (<a href="#ref-lei2022long" role="doc-biblioref">2022</a>)</span>, examining long-term care insurance pilot programs in China, find improvements in self-reported health and one-year mortality. <span class="citation" cites="massner2023does">Massner and Wikström (<a href="#ref-massner2023does" role="doc-biblioref">2024</a>)</span>, analyzing a Swedish policy reform aimed at reducing the fees for formal older adult care, found it was associated with decreased healthcare use. Our study contributes credible evidence using administrative data and a quasi-experimental leniency IV design.

Existing work also explores the impact of care for older adult parents on their children’s labor supply. These studies find negative associations between informal and formal care <span class="citation" cites="bonsang2009does hollingsworth2022does lei2022long perdrix2022does">(<a href="#ref-bonsang2009does" role="doc-biblioref">Bonsang 2009</a>; <a href="#ref-hollingsworth2022does" role="doc-biblioref">Hollingsworth et al. 2022</a>; <a href="#ref-lei2022long" role="doc-biblioref">Lei et al. 2022</a>; <a href="#ref-perdrix2022does" role="doc-biblioref">Perdrix and Roquebert 2022</a>)</span>, substitution between multiple children providing care <span class="citation" cites="fontaine2009providing">(<a href="#ref-fontaine2009providing" role="doc-biblioref">Fontaine et al. 2009</a>)</span>, and between caring for parents and labor market opportunities <span class="citation" cites="bolin2008your ettner1995impact johnson2006impact van2013effect shen2023benefits massner2023does">(<a href="#ref-bolin2008your" role="doc-biblioref">Bolin et al. 2008</a>; <a href="#ref-ettner1995impact" role="doc-biblioref">Ettner 1995</a>; <a href="#ref-johnson2006impact" role="doc-biblioref">Johnson and Lo Sasso 2006</a>; <a href="#ref-van2013effect" role="doc-biblioref">Van Houtven et al. 2013</a>; <a href="#ref-shen2023benefits" role="doc-biblioref">Shen 2024</a>; <a href="#ref-massner2023does" role="doc-biblioref">Massner and Wikström 2024</a>)</span>. However, results in this area are also mixed. For instance, <span class="citation" cites="fu2017spillover">Fu et al. (<a href="#ref-fu2017spillover" role="doc-biblioref">2017</a>)</span>, examining policy changes in Japan’s long-term care insurance, found that these initially significantly boosted caregivers’ labor force participation, but a subsequent amendment had a negative effect on their employment. <span class="citation" cites="coe2023family">Coe et al. (<a href="#ref-coe2023family" role="doc-biblioref">2023</a>)</span>, using changes in the state tax treatment of long-term care insurance policies as an instrument, finds no reduction in informal care usage over eight years but observed lower co-residence rates. The closest to this study is <span class="citation" cites="loken2017lifting">Løken et al. (<a href="#ref-loken2017lifting" role="doc-biblioref">2017</a>)</span>, which studies a reform that expands government funding of formal home-based care for older adults using administrative data from Norway. It finds no impact on mobility or employment of children of formal care expansion, except for an increase in hours worked by only-child daughters.

This paper continues as follows. Section 2 provides background on home-based long-term care in general and on the institutional details of its provision in Israel. Section 3 presents the data. Section 4 presents the empirical specification. Section 5 presents our results. Section 6 further discusses the results and concludes.

## 2  Background<span id="sec:background" data-label="sec:background"></span>

### 2.1  Home-Based Long-Term Care

The older adult population is large and fast-growing, and their need for long-term care is increasing. By recent estimates, more than one-half of U.S. residents above the age of 65 develop disabilities that require long-term care <span class="citation" cites="Johnson2021-mu">(<a href="#ref-Johnson2021-mu" role="doc-biblioref">Johnson et al. 2021</a>)</span>. According to the <span class="citation" cites="nia2021">National Institute on Aging (<a href="#ref-nia2021" role="doc-biblioref">2021</a>)</span>, most people prefer to stay in their own homes for as long as possible, and most long-term care is provided at home. Home-based long-term care (henceforth, home care for short) includes health, personal, and support services to help people stay at home and live as independently as possible. The caregiving responsibilities span activities of daily living (ADLs) and instrumental activities of daily living (IADLs).[^2] Home care can be provided either informally, by unpaid family members, or formally, by paid professional caregivers.

Traditionally, home-based care has largely been informal, often provided by family members who balance caregiving with other employment responsibilities <span class="citation" cites="iom2008retooling">(<a href="#ref-iom2008retooling" role="doc-biblioref">Institute of Medicine 2008</a>)</span>. However, demographic and economic factors, including increased life expectancy and greater female labor force participation, contribute to a growing reliance on formal, paid care <span class="citation" cites="spillman2021">(<a href="#ref-spillman2021" role="doc-biblioref">Spillman et al. 2021</a>)</span>. Although research on this topic is limited, several studies suggest that greater access to formal caregiving reduces the reliance on informal caregiving <span class="citation" cites="lei2022long perdrix2022does hollingsworth2022does">(<a href="#ref-lei2022long" role="doc-biblioref">Lei et al. 2022</a>; <a href="#ref-perdrix2022does" role="doc-biblioref">Perdrix and Roquebert 2022</a>; <a href="#ref-hollingsworth2022does" role="doc-biblioref">Hollingsworth et al. 2022</a>)</span>.

Given that formal home care is generally less expensive than professional institutional care, supporting formal home care is also a priority for funding agencies anticipating an increase in the number of people in need of care. For example, in Israel, where our study takes place, national expenditure on long-term care, recently estimated at 1.2% of GDP, is likely to grow as the country’s relatively young population ages <span class="citation" cites="boi2018ltc">(<a href="#ref-boi2018ltc" role="doc-biblioref">Rosen et al. 2018</a>)</span>. Due to its importance for working-age adults and the substantial financial burden of privately funding formal care, public funding of formal home-based care is also an increasingly central policy issue. Survey data reveal strong public support in the U.S. for budgetary increases aimed at expanding access to long-term home care <span class="citation" cites="Nilsen2021-iv">(<a href="#ref-Nilsen2021-iv" role="doc-biblioref">Nilsen 2021</a>)</span>.

In addition to its direct economic implications, the transition from informal to formal care may introduce a change in the quality and scope of care, with uncertain effects on the health and well-being of older adults. On the one hand, formal caregivers are available for longer hours and may provide more continuous support. On the other hand, formal caregivers often have limited geriatric training sourced from agencies providing minimal screening and basic training. As such, a subset of formal caregivers consists of migrant workers, who may not share the applicant’s native language. Further, <span class="citation" cites="iom2008retooling">Institute of Medicine (<a href="#ref-iom2008retooling" role="doc-biblioref">2008</a>)</span> suggests that informal caregiving yields benefits like shorter hospital stays and fewer problematic discharges. Another downside of more services by a formal caregiver is reducing the recipient’s independence by crowding out activities they could perform themselves.[^3] Hence, the net effect of replacing informal care with formal care on the health of recipients remains ambiguous.

### 2.2  Institutional Context<span id="sec:institutional" data-label="sec:institutional"></span>

Our study takes place in Israel, where government subsidies for long-term home care are provided under the Long-Term Care Law, enacted in 1988 in response to growing reliance on formal care, a trend seen in many other developed countries. The law mandates need-based (but not universal) subsidies, primarily used to hire formal caregivers. The eligibility test, which involves functional need assessments, facilitates our identification strategy by exploiting arbitrary variation in evaluator stringency.

Subsidy eligibility is determined based on age, income, and need. Age thresholds are set at 62 for women and 67 for men. Financial eligibility is defined by an income cap that varies based on household size and is linked to the Israeli average monthly wage. Need is based on ADL assessment of functional performance in the areas of personal self-care and general activities in and around the home.

Administered by the Israeli National Social Security, the application process involves submission to central district offices using a standardized form (Appendix B lists the fields on this form).[^4] Upon submission, financial eligibility is ascertained through administrative data, and those failing to meet the criteria are rejected. Applicants who are older than 80 years at the time of application may be approved without further review (therefore, we exclude them from our sample). The functional status of applicants younger than 80 is evaluated by a professional evaluator—a nurse, occupational therapist, or physical therapist—employed by the Social Security Administration.

Evaluators are randomly assigned to applicants within geographical units, taking into consideration geographic proximity and language concordance between the evaluator and the applicant. During home visits, evaluators assess ADL capabilities using a standardized questionnaire, scoring applicants on a four-level need scale. The level of subsidy (measured in caregiver hours) is increasing in the approved level of need.[^5] While the mandated maximum evaluation period for a request is two months, most cases are processed within a month.

<span id="Q:context" data-label="Q:context"></span> Subsidies are primarily used to hire caregivers through authorized private agencies, which are reimbursed directly by the government.[^6]

## 3  Data

### 3.1  Sample

We combine data from two administrative sources: applications and approvals for home care subsidies from the Social Security Administration, including the date of death where applicable, and income records panel (for children of applicants) from the Israeli Tax Authority.

The study population consists of the universe of all applications from 2010 to 2015. To construct the main sample, we restrict attention to first-time applications by applicants who applied for a permanent LTC subsidy aimed at custodial care (excluding temporary assistance for post-acute care). We further restrict the sample to applicants living in households of one or two members and under the age of 80 at the time of application, as an evaluator review is only required before age 80. <span id="Q:arabExclusion" data-label="Q:arabExclusion"></span>We also exclude 11,020 Arab applicants, for whom the evaluator assignment process may differ from the quasi-random assignment within geographic areas due to the more limited availability of Arabic-speaking evaluators. In addition, formal and informal care institutions in Arab communities differ from those in the general population, potentially affecting both care utilization and subsidy uptake. We include this population in sensitivity analyses to assess the impact of their exclusion. To reduce noise in the measurement of evaluator leniency, we further restrict attention to applications reviewed by one of 299 evaluators who performed at least 100 evaluations over the six-year study period. These evaluators reviewed 73.2% of the total applications. The resulting sample contains 51,112 applications, described in Table 1. For instrumental variable estimation described below, we further exclude cells in which the instrumental variable does not vary within fixed effects, yielding a sample of 50,802 observations.

<span id="Q:levels" data-label="Q:levels"></span>Of all applications in our sample, 63.8% were approved. Of the approved applications, the vast majority (78%) were classified as Level 1 need—the lowest level of assessed need, and the remaining were classified as Level 2 or Level 3. In our analysis, we pool all three levels together.

Panel A of Table 1 describes the characteristics of applicants in our sample. The average applicant is 72.2 years old and 96.4% of applicants are married or were married in the past. 71.1% of applicants have children.[^7] Like many older Israelis, most applicants are foreign-born. 59% of the applicants list Hebrew as their main language; Russian, common among immigrants from the former Soviet Union, is the second most common language.

<span id="Q:balance" data-label="Q:balance"></span>When studying labor market outcomes of adult children, we narrow our focus to applicants with children, linking the application records with monthly child income data from tax records. We further restrict attention to a balanced panel of applicant children for which we have tax records seven quarters before the application time and seven quarters after it (including after decedent applicants’ death).We include all children, including those who did not work during the study period or any subset thereof. The resulting sample comprises 77,397 Applicant-child combinations of 24,203 applicants. Appendix Table A1 describes this sample. Appendix Table A2 describes the household characteristics of these applicants. The average applicant with children has three children. Most children are in their prime working age. The average child is 42.6 years old at the time of their parent’s application.

### 3.2  Main Variables

##### Applicant Health

Our only universally available measure of applicant health is all-cause mortality. We observe the date of death from administrative sources for all applicants in our sample, regardless of their subsidy eligibility status. We measure mortality one, two, and three years from the date of application. Panel B of Table 1 describes the mortality of applicants in our sample. Reflecting the frailty of long-term care applicants, this mortality rate is, unsurprisingly, fairly high: 8.5% die within a year and 18.4% die within three years from the initial application. It is even higher among approved applicants, for which the respective one- and three-year mortality rates are 11.6% and 23.1%. The unsurprising higher mortality rates of approved applicants highlight the need to account for the endogeneity of subsidy approval, as we do later.

##### Labor Market Outcomes

We observe the applicants’ children’s labor market participation and their labor income. Based on their national ID number, the Social Security Administration exactly matches the applicant’s children with their income data from tax records. Our dataset includes encrypted IDs, which protect privacy but allow us to track individuals over time. These records include both wage income and income from self-employment, reported on an annual basis. For every calendar year, we observe total earnings and indicators for months with any income reported from either employment or self-employment. We calculate the monthly income by averaging the total annual income across all months with reported earnings. Appendix Table A2 describes these measures in our sample. During the study period, 85.1% of children were ever employed and 9.2% were ever self-employed. The average child in our sample is observed to be employed 72.9% of the months, which is consistent with prior work showing that informal family caregivers often work while providing assistance to those in need.

##### Control Variables

The benefits application form (Form number 2600, “Claim for Long-term Care Benefits”; see Appendix A for a detailed translation) is the sole source of information on applicants for the Social Security field office. The form includes information on the following: application date, city, language, gender, birth date, number of people living in the household, number of children, income, marital status, and whether they are Israeli-born. We use all these variables as control variables. This allows us to compare applicants within narrowly defined cells that could potentially influence evaluator assignment. We further use these variables to conduct heterogeneity analyses of the impacts of home-care subsidies on applicant health by several applicant characteristics.

We augmented data sourced from the application forms with additional administratively sourced demographic information on applicant children. These additional data are not available to field offices and were provided to us by the Social Security Administration research center. For children of applicants, we observe age, gender, city, marital status, and whether they are Israeli-born.

## 4  Empirical Specification

The main challenge with identifying the impacts of subsidized care is that subsidies are, obviously, endogenous: they are given to sicker applicants. To address this challenge, we use a leniency instrumental-variable (IV) design <span class="citation" cites="kling2006incarceration">(<a href="#ref-kling2006incarceration" role="doc-biblioref">Kling 2006</a>)</span> that exploits the random assignment of evaluators to first-time applicants. <span id="Q:minortypo1" data-label="Q:minortypo1"></span> Because, conditional on information observed on the initial application form, evaluators are randomly assigned to applicants, differences in evaluator leniency generate random variation in the provision of subsidies. We use this variation to estimate the effects of applicant’s eligibility for subsidy on outcomes, by using the evaluator’s (leave-one-out) approval rate of first-time applicants, conditional on all observed characteristics as an instrument for the actual approval of a subsidy. The rest of this section discusses the empirical specifications in detail.

Define the leniency of the evaluation of applicant $i$, who is evaluated by evaluator $j$, as the evaluator’s leave-one-out application approval rate: 

$$
\begin{equation}
\tag{1}
        Leniency_{ij}=\dfrac{\sum_{i'\neq i}Approved_{i'j}}{\sum_{i'\neq i}Evaluated_{i'j}}
\end{equation}
$$

 where $Approved$ is an indicator that equals zero for rejected applications and one for approved applications of any level of need; $Evaluated_{i'j}$ is an indicator that equals one for any applicant $i'$ evaluated by $j$, regardless of approval status. Because the evaluator and their associated leave-one-out leniency score are unique to $i$, we use the subscript notation $Leniency_{i,j(i)}$.

Using this definition, we estimate two-stage least squares specifications. For mortality, we estimate:



$$
\begin{align}
\tag{2}
        {Eligible}_{i} &= \alpha {Leniency}_{i,j(i)} +  \eta'_i \gamma + \nu_{i}\nonumber\\
        {Y}_{i} &= \beta \widehat{Eligible}_{i} + \eta'_i \delta  + \epsilon_{i},
\end{align}
$$

 $Eligible$ is an indicator for the applicant eligibility; $Leniency_{i,j(i)}$ is the evaluator leave-one-out approval rate defined above; and $\eta_i$ is a vector of individual controls (which include the following applicant characteristics: gender, age, city, language, calendar year and month-of-year of application, income decile, immigrant status, marital status, household size). $Y$ is one of several measures for applicant mortality (all-cause mortality within two months and one, two, or three years). The parameter of interest is $\beta$, the impact of home-based long-term care subsidy on outcomes.[^8]

To estimate the effects of subsidies on child labor-market outcomes, we conduct a series of second-stage regressions for each quarter relative to the time of application. We use the following specification: 

$$
\begin{align}
\tag{3}
        {\Delta Y}_{kt} &= \tau_t \widehat{Eligible}_{i(k)} + \eta'_{i(k)} \delta  + \epsilon_{kt},
\end{align}
$$

 Where $k$ indexes children of first-time applicants and $i(k)$ is used to index the applicant associated with child $k$; the index $t$ refers to the time (in quarters) relative to the time of application, with quarter zero being the quarter beginning with the month of application; $\Delta Y_{kt}$ stands for one of two labor market outcomes: either participation, defined as an indicator for any work during the quarter, or the log of the average monthly wage <span id="pt:log0" data-label="pt:log0"></span>(using the transformation $log(x+1)$ to handle zeros).[^9] Outcomes are calculated as the difference from their value in the reference period, which we designate as one quarter prior to the application (i.e., $\Delta Y_{kt}=Y_{kt}-Y_{k,-1}$). Since some applicants have more than one child, we weight this regression so that each applicant’s children’s weights sum to one. The parameters of interest here are $\tau_t$, for $t>0$ which capture how home-care subsidy impacts the labor market trajectory of the recipient’s children upon its receipt.

We build on the recent innovations in judge and examiner IV designs and require the following identification assumptions: average exclusion, independence, and average monotonicity <span class="citation" cites="frandsen2023judging Chyn2024">(<a href="#ref-frandsen2023judging" role="doc-biblioref">Frandsen et al. 2023</a>; <a href="#ref-Chyn2024" role="doc-biblioref">Chyn et al. 2024</a>)</span>. The exclusion restriction is that evaluator assignment only affects applicant outcomes through its impact on the treatment (in our case, the eligibility for subsidy), not directly. This seems plausible in our context, since most evaluators only meet the applicants once for a structured assessment based on the ADL questionnaire.

Independence means that, conditional on observed applicant characteristics (namely, within cells defined by a combination of the controls for these characteristics), the assignment of evaluators is independent of the potential outcomes of the applicant. In interviews with current administrators and evaluators, we learned that the assignment of evaluators is indeed conditionally random. The assignment is done at the local level, with a pool of evaluators responsible for each area. A new application is assigned an evaluator in that area that matches their spoken language. Formally, no other factors should underlie the match. However, as excess caution, to mitigate the possibility that other factors that are observed on the application forms (such as the applicant’s age, gender, ethnicity, or even income) do, in fact, influence the match, we also include specifications that condition on all these observed factors.

We further conduct falsification tests to support the independence and exclusion assumptions <span class="citation" cites="danieli2023negative">(<a href="#ref-danieli2023negative" role="doc-biblioref">Danieli et al. 2023</a>)</span>. These tests are based on the idea that leniency-driven benefits receipt status, to the extent that it is quasi-randomly assigned, should not be associated with outcomes that were determined prior to the application. First, we evaluate the (conditional) independence of assignment with child income and number of children—observed predetermined covariates that are not available to field offices at the time of assignment. Second, the parameters $\tau_t$ for $t<0$ in (3) also serve as a falsification test, as benefit receipt should not impact child labor market outcomes prior to the application.

The last requirement is average monotonicity <span class="citation" cites="frandsen2023judging">(<a href="#ref-frandsen2023judging" role="doc-biblioref">Frandsen et al. 2023</a>)</span>, a weaker identification condition than the standard strict monotonicity. Strict monotonicity <span class="citation" cites="Imbens1994-fl">(<a href="#ref-Imbens1994-fl" role="doc-biblioref">Imbens and Angrist 1994</a>)</span>, which is not testable, was commonly assumed in similar studies <span class="citation" cites="kling2006incarceration doyle2007child anwar2012impact dahl2014family aizer2015juvenile dobbie2018effects bhuller2020incarceration bakx2020better">(<a href="#ref-kling2006incarceration" role="doc-biblioref">Kling 2006</a>; <a href="#ref-doyle2007child" role="doc-biblioref">Doyle Jr 2007</a>; <a href="#ref-anwar2012impact" role="doc-biblioref">Anwar et al. 2012</a>; <a href="#ref-dahl2014family" role="doc-biblioref">Dahl et al. 2014</a>; <a href="#ref-aizer2015juvenile" role="doc-biblioref">Aizer and Doyle Jr 2015</a>; <a href="#ref-dobbie2018effects" role="doc-biblioref">Dobbie et al. 2018</a>; <a href="#ref-bhuller2020incarceration" role="doc-biblioref">Bhuller et al. 2020</a>; <a href="#ref-bakx2020better" role="doc-biblioref">Bakx et al. 2020</a>)</span>, but <span class="citation" cites="frandsen2023judging">Frandsen et al. (<a href="#ref-frandsen2023judging" role="doc-biblioref">2023</a>)</span> show that a weaker assumption suffices for a causal interpretation of the estimates. Within our context, average monotonicity requires that for every applicant, a more lenient nurse is on average more likely to approve a subsidy. This means that while some individuals may encounter violations of strict monotonicity (i.e., a more lenient nurse might reject benefits that a stricter one would approve), across all nurses, greater leniency predicts a higher likelihood of treatment. Following the suggested approach by <span class="citation" cites="frandsen2023judging">Frandsen et al. (<a href="#ref-frandsen2023judging" role="doc-biblioref">2023</a>)</span>, we provide two types of evidence for average monotonicity. The more formal approach is estimating the first stage for different applicant groups defined by observed characteristics. If average monotonicity holds, the first stage coefficient should be positive and significant within each subgroup. As Appendix Table A3 shows, this condition holds for all subgroups. We also provide an informal test that is similar in nature and gained some popularity in applied work <span class="citation" cites="Bhuller2018-wo dobbie2018effects">(<a href="#ref-Bhuller2018-wo" role="doc-biblioref">Bhuller et al. 2018</a>; <a href="#ref-dobbie2018effects" role="doc-biblioref">Dobbie et al. 2018</a>)</span>. Namely, measure for each evaluator their average leniency separately for different subgroups and see if these measures are strongly and positively correlated across nurses. E.g., is an evaluator lenient toward men also lenient toward women? This is indeed the case in our setting across all subgroups, as shown in Appendix Figure A4.

These tests support the underlying identifying assumptions, making us more confident in the validity of the results as causal estimates of the average effects on the compliers.

## 5  Results<span id="sec:results" data-label="sec:results"></span>

### Variation in Leniency and IV Validity

Before discussing our main results, we review evidence related to the key identifying variation: the approval rates of different evaluators. The histogram in Figure 1 shows the distribution of our leniency measure among evaluators in our sample, after residualizing by all fixed-effects included in our specification, which account for information available through the application form. Residualized approval rates are fairly symmetric, ranging between 0.52 and 0.75 on the 10<sup>th</sup>–90<sup>th</sup> percentiles. Important for our design, approval rates exhibit a fair amount of dispersion, even conditional on applicant characteristics (Appendix Figure A1 shows the raw rates, which are slightly more dispersed, as expected). Since we focus on first-time applicants, it is unlikely that any additional information that could have affected the match was available before the first encounter with the applicant. This dispersion, therefore, most likely reflects between-evaluator noise <span class="citation" cites="kahneman2021noise">(<a href="#ref-kahneman2021noise" role="doc-biblioref">Kahneman et al. 2021</a>)</span>. In further support of the independence assumption, Appendix Figure A2 shows that conditional on observables, evaluator leniency does not depend on the number of children applicants have or their children’s income—two variables that are unavailable to the field offices and therefore should not have impacted evaluator assignment. Figure 1 further shows evidence for a strong first stage: application acceptance rate is highly correlated with the leave-one-out rate.

### The Impacts of Home-Care Subsidies

##### Recipient Health.

Table 2 shows estimates for the impact of receiving a subsidy for home-based long-term care on recipient one-year mortality. OLS estimates show that applicants approved for subsidized home care are 8.6 percentage points more likely to die within a year compared to applicants who were declined. Naturally, subsidy recipients are sicker, so this estimate may purely reflect this. However, IV estimates from equation (2) also suggest that subsidy-eligibility for home care negatively impacts applicant health. For the marginal recipient, subsidy approval is associated with a 5.2 percentage-point increase in mortality within a year from application. These estimates instrument for subsidy eligibility using evaluator leniency, conditional on the applicant’s city, language, and time of application. Further supporting the independence assumption is the fact that estimates (presented in Column 2) are unchanged when we saturate (in Column 3) the set of fixed-effects to include all applicant characteristics observed on the application form. <span id="Q:arab" data-label="Q:arab"></span>Results also remain unchanged when Arab applicants are included in the sample (see Appendix Table A6).

To gain more insight into the timing of the effect of formal home-care subsidy on mortality, Appendix Table A5 shows additional estimates of the impact of a subsidy on mortality measured at different horizons. Two key findings emerge. First, consider mortality during the short term—the first two months after the application. While subsidy recipients have higher baseline mortality risk than non-recipients (the OLS estimate is 3.1 percentage points and highly significant), our leniency-IV estimate detects no significant impact of the subsidy on short-term mortality.

To further evaluate the timing of estimated effects, <span id="Q:ShortTerm" data-label="Q:ShortTerm"></span> Appendix Figure A3 further shows the dynamic effects over different horizons. The impact of subsidy on mortality appears to be accumulating over time and becomes significant over longer horizons. Second, consider the impact of the subsidy on mortality over the longer term. We find that IV estimates for the impacts of a subsidy on two- and three-year mortality are very similar to its impact on one-year mortality: we estimate a 4.3 percentage point increase in two-year mortality and 4.4 percentage point increase in three-year mortality. Together, these results indicate that most of the (adverse) health effects of the subsidy accrue during the first year.

The finding that subsidizing formal home care adversely affects older adult health may seem counterintuitive. However, as discussed in Section 2, formal care may substitute for both self-care and informal care by family members of the recipient. Therefore, it is possible that subsidizing formal care changes the nature and quality of care received, including crowding out of essential aspects present only in other forms of care, such as emotional support and encouragement of recipient independence, with detrimental impacts. While we do not have granular outcome data that would be required for a detailed examination of such mechanisms, we return to this discussion in Section 6.

Figure 2 shows additional heterogeneity analyses by all observed covariates (the underlying subsamples are described in Appendix Table A7). We could not reject the null of no differences between subgroups in mortality effects, though these estimates are obviously less powered due to the restriction of sample sizes. We observe a statistically significant effect only for women or for individuals who are married or do not live alone in their households. This hints at crowding out of informal care by co-residents as another possible mechanism, but should be interpreted cautiously.

##### Child Labor Market Outcomes.

Figure 3 shows estimates for the impact of home-care subsidy on labor market outcomes of children, obtained from estimating the event-study model specified in equation (3) using the sample of adult children of applicants. Figure 3a shows the impact on participation and Figure 3b shows the impact on income. In both cases, the parallel-trends assumption seems to hold: in the year and a half leading to the application, there is no detectable difference between the labor market outcomes of children of applicants whose (later) evaluators have high and low leniency. We do not find any significant impact on either outcome for the seven quarters after applications. <span id="Q:ciResults" data-label="Q:ciResults"></span> These null estimates are imprecise, as seen in Figure 3 and in Appendix Table A4, which tabulates these same results. For instance, seven quarters after the application—the end of the observation period, the estimated impacts are $-0.5$ p.p. (95% CI $-5.2$ to $+4.2$ p.p.) on child labor market participation, and $-5.5$ log points on child wage (95% CI $-45.7$ to $+34.7$ log points). Estimates are similarly imprecise for other time horizons. Considering the upper end of these confidence intervals, results rule out a very large increase in labor market participation following applicant home-care subsidy, but offer no definitive conclusions regarding child wages. Appendix Table A4 also shows an additional breakdown of the impacts by the gender of the adult child. We find no detectable effects of the subsidy on labor market outcomes of either gender.

## 6  Discussion and Conclusion<span id="sec:discussion" data-label="sec:discussion"></span><span id="sec:conclusion" data-label="sec:conclusion"></span>

We study the impact of subsidizing home-based long-term care on recipient mortality and the labor market outcomes of their adult children. Our design exploits the variation in subsidy eligibility induced by the quasi-random assignment of evaluators. We focus on first-time applications, for which both administration and evaluators lack prior information unavailable to us, and provide falsification test evidence supporting the conditional independence of evaluator assignment.

Using this IV design, we find that subsidizing home care seems to worsen recipients’ health: we estimate that subsidizing home care leads to a greater one-year mortality risk. Our findings are consistent with an impact that appears to occur only within several months to a year after subsidy approval—we fail to reject no mortality impacts immediately following the application. Further, we fail to reject the null of no impact of home-care subsidies on the participation and earnings of applicant children, though our estimates are admittedly noisy.

The increase in mortality was surprising to us. Why might a subsidy for formal home care result in greater mortality risk? One possible post-hoc explanation is that formal care may crowd out self-care, particularly among compliers—marginal recipients who exhibit sufficient functional capability for some evaluators to consider them ineligible for home care subsidy. For such (relatively) high-functioning individuals, a formal caregiver may reduce the level of independence and physical exercise, leading to lower physical fitness and health over time, as well as to possibly lower mental health.[^10] An alternative mechanism, which should be consistent with increased participation of children in the labor market, is that home care by a hired caregiver substitutes for higher quality care by informal child caregivers. Formal home care may also delay moving to a long-term care facility that might be better at extending life.<span id="Q:otherMechanisms" data-label="Q:otherMechanisms"></span> Other mechanisms could be at play, and separating between mechanisms would require more granular data and a different research design.

We stress that our results should be interpreted with caution and warn against unwarranted extrapolation from these findings. Our estimates are localized, being identified through evaluator-induced variation, specifically among borderline cases which may not generalize to more severe instances. Moreover, we do not observe detailed applicant health records, which limits our ability to explore the mechanisms underlying the adverse health impacts of subsidies. This calls for further research.<span id="Q:uptake" data-label="Q:uptake"></span> Another consideration is the high uptake rate of subsidized home care in Israel. Unlike in settings where uptake is low due to financial constraints or household preferences, nearly all eligible recipients in Israel use the subsidy for formal care. This strengthens the internal validity of our estimates by mitigating selective uptake concerns, but external validity may depend on uptake constraints and individual selection into services.

<span id="Q:discussion" data-label="Q:discussion"></span> While we do not view the current evidence as compelling enough to have direct policy implications, these results illuminate potential tradeoffs inherent to subsidizing home care. They highlight the need to further study the impact and substitution patterns related to subsidized formal home care and to acknowledge that, at least in some cases, subsidies may adversely impact recipients, as the induced substitution from self or informal care to formal care may alter both the nature and quality of care received. Understanding the underlying mechanisms and quantifying how subsidized care affects recipients’ well-being and health outcomes beyond mortality will be important for designing effective policies. Future research should explore strategies to mitigate potential downsides, such as incorporating complementary support measures like mobility or rehabilitation programs, to ensure that subsidies enhance, rather than diminish, both the quality of life and longevity for recipients.

<div id="main_tbl1_application_descriptives">

<table>
<caption>Table 1: Descriptive Statistics for the Sample of Applicants</caption>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="3" style="text-align: center;">Sample, by Application Approval Status</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-4</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">Approved</td>
<td style="text-align: center;">Not Approved</td>
<td style="text-align: center;">All</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>A. Applicant Characteristics</strong></td>
</tr>
<tr>
<td style="text-align: left;">Age</td>
<td style="text-align: center;">72.2</td>
<td style="text-align: center;">72.3</td>
<td style="text-align: center;">72.2</td>
</tr>
<tr>
<td style="text-align: left;">Female (%)</td>
<td style="text-align: center;">64.7</td>
<td style="text-align: center;">71.6</td>
<td style="text-align: center;">67.2</td>
</tr>
<tr>
<td style="text-align: left;">Living Alone (%)</td>
<td style="text-align: center;">42.0</td>
<td style="text-align: center;">53.4</td>
<td style="text-align: center;">46.1</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Marital Status (%)</em></td>
</tr>
<tr>
<td style="text-align: left;">   Single</td>
<td style="text-align: center;">3.2</td>
<td style="text-align: center;">4.1</td>
<td style="text-align: center;">3.6</td>
</tr>
<tr>
<td style="text-align: left;">   Married</td>
<td style="text-align: center;">57.7</td>
<td style="text-align: center;">49.0</td>
<td style="text-align: center;">54.6</td>
</tr>
<tr>
<td style="text-align: left;">   Divorced</td>
<td style="text-align: center;">14.5</td>
<td style="text-align: center;">18.8</td>
<td style="text-align: center;">16.0</td>
</tr>
<tr>
<td style="text-align: left;">   Widowed</td>
<td style="text-align: center;">24.6</td>
<td style="text-align: center;">28.0</td>
<td style="text-align: center;">25.8</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Number of Children (%)</em></td>
</tr>
<tr>
<td style="text-align: left;">   0</td>
<td style="text-align: center;">25.5</td>
<td style="text-align: center;">34.9</td>
<td style="text-align: center;">28.9</td>
</tr>
<tr>
<td style="text-align: left;">   1</td>
<td style="text-align: center;">13.5</td>
<td style="text-align: center;">14.8</td>
<td style="text-align: center;">14.0</td>
</tr>
<tr>
<td style="text-align: left;">   2</td>
<td style="text-align: center;">15.6</td>
<td style="text-align: center;">12.7</td>
<td style="text-align: center;">14.5</td>
</tr>
<tr>
<td style="text-align: left;">   3</td>
<td style="text-align: center;">18.3</td>
<td style="text-align: center;">13.3</td>
<td style="text-align: center;">16.5</td>
</tr>
<tr>
<td style="text-align: left;">   4</td>
<td style="text-align: center;">12.4</td>
<td style="text-align: center;">9.8</td>
<td style="text-align: center;">11.4</td>
</tr>
<tr>
<td style="text-align: left;">   5 or more</td>
<td style="text-align: center;">14.8</td>
<td style="text-align: center;">14.5</td>
<td style="text-align: center;">14.7</td>
</tr>
<tr>
<td style="text-align: left;">Income (NIS)</td>
<td style="text-align: center;">5,776</td>
<td style="text-align: center;">3,660</td>
<td style="text-align: center;">5,010</td>
</tr>
<tr>
<td style="text-align: left;">Native Hebrew Speaker (%)</td>
<td style="text-align: center;">63.5</td>
<td style="text-align: center;">51.0</td>
<td style="text-align: center;">59.0</td>
</tr>
<tr>
<td style="text-align: left;">Israeli Born (%)</td>
<td style="text-align: center;">16.9</td>
<td style="text-align: center;">11.4</td>
<td style="text-align: center;">14.9</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>B. Mortality (%)</strong></td>
</tr>
<tr>
<td style="text-align: left;">Within 1 year of application</td>
<td style="text-align: center;">11.6</td>
<td style="text-align: center;">3.1</td>
<td style="text-align: center;">8.5</td>
</tr>
<tr>
<td style="text-align: left;">Within 2 years</td>
<td style="text-align: center;">18.2</td>
<td style="text-align: center;">6.3</td>
<td style="text-align: center;">13.9</td>
</tr>
<tr>
<td style="text-align: left;">Within 3 years</td>
<td style="text-align: center;">23.1</td>
<td style="text-align: center;">9.7</td>
<td style="text-align: center;">18.4</td>
</tr>
<tr>
<td style="text-align: left;">Observations</td>
<td style="text-align: center;">32,601</td>
<td style="text-align: center;">18,511</td>
<td style="text-align: center;">51,112</td>
</tr>
<tr>
<td style="text-align: left;">Percent of total</td>
<td style="text-align: center;">63.8</td>
<td style="text-align: center;">36.2</td>
<td style="text-align: center;">100</td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows descriptive statistics for applicants in our sample. Different columns show different subsamples, by application approval status. For detailed sample and variable definitions, see Section 3.

<div id="main_tbl2_mortality_iv">

<table>
<caption>Table 2: The Impact of Subsidized Home-Based Long-Term Care on Applicant Mortality</caption>
<tbody>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"><em>IV</em></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>A. IV First Stage</strong></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;"></td>
<td colspan="2" style="text-align: center;"><em>Dependent Variable:</em> Subsidy Approved</td>
</tr>
<tr>
<td style="text-align: left;"><span>3-4</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Evaluator Leave-One-Out Leniency</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">0.764</td>
<td style="text-align: center;">0.702</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">(0.022)</td>
</tr>
<tr>
<td style="text-align: left;">F Statistic [d.f.]</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"><span>1227.38</span></td>
<td style="text-align: center;"><span>1059.67</span></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">[1,50176]</td>
<td style="text-align: center;">[1,50123]</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>B. OLS and IV Second Stage</strong></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="3" style="text-align: center;"><span><em>Dependent Variable:</em> 1-Year Mortality</span></td>
</tr>
<tr>
<td style="text-align: left;"><span>2-4</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">Subsidy Approved</td>
<td style="text-align: center;">0.086</td>
<td style="text-align: center;">0.054</td>
<td style="text-align: center;">0.052</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.002)</td>
<td style="text-align: center;">(0.017)</td>
<td style="text-align: center;">(0.019)</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Included Fixed Effects:</em></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant City</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Language</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Application Year</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Application Month</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Martial Status</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Gender</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Age</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Income Percentile</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Israeli Born</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Living Alone</td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
</tr>
<tr>
<td style="text-align: left;">N Obs (Applicants)</td>
<td style="text-align: center;">51,112</td>
<td style="text-align: center;">50,803</td>
<td style="text-align: center;">50,802</td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows estimates of the impact of subsidized home care on applicant one-year all-cause mortality with robust standard errors. The sample consists of all first-time applications. Column 1 shows OLS estimates (which do not adjust for selection). Columns 2 and 3 show IV estimates that use evaluator leave-one-out leniency as an instrument for subsidy approval, obtained by estimating equation (2) with different sets of controls. For details of the sample and variable definitions, see Section 3. The slight reduction in sample size in Columns 2 and 3 is due to the exclusion of observation groups where the instrumental variable does not vary within fixed effects.

<figure id="first_stage_plot">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/first_stage_plot.png" alt="Figure 1: Distribution of Evaluator Leniency and approval rates" />
<p><em>Notes:</em> The figure shows the distribution of evaluator application approval rates—our measure of evaluator leniency defined in equation (1). Leniency shown is residualized by applicant characteristics that appeared on the application form and, therefore, may have affected the assignment of evaluators. Each dot represents the average acceptance rate for each bin. The blue line represents the smoothed local mean. Raw rates are shown in Appendix Figure A1. The figure is based on our main sample of 50,802 observations, excluding cells with fewer than 10 observations and cells in which the instrumental variable does not vary within fixed effects and hence are not used in the IV estimation procedure.</p>
<figcaption>Figure 1: Distribution of Evaluator Leniency and approval rates</figcaption>
</figure>

<figure id="mortality_hetero_coefplot">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/mortality_hetero_coefplot.png" alt="Figure 2: Analyses of Heterogeneity in Estimated Impact of Subsidized Home-Based Long-Term Care on One-Year Mortality" />
<p><em>Notes:</em> The figure summarizes the results of multiple heterogeneity analysis in which we reestimated equation 3 using subsamples defined based on observed applicant covariates. Point values represent the point estimate. The analysis is based on our main sample of 50,802 applicants, removing cells where the instrumental variable does not vary within fixed effects.</p>
<figcaption>Figure 2: Analyses of Heterogeneity in Estimated Impact of Subsidized Home-Based Long-Term Care on One-Year Mortality</figcaption>
</figure>

<figure id="Fig:labor_event_study" data-latex-placement="p">
<figure id="Fig_02a_participation_event_study">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/participation_effect.png" alt="Figure 3a: Labor Market Participation" />
<figcaption aria-hidden="true">Figure 3a: Labor Market Participation</figcaption>
</figure>
<p><br />
</p>
<figure id="Fig_02b_income_event_study">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/income_effect.png" alt="Figure 3b: Income" />
<figcaption aria-hidden="true">Figure 3b: Income</figcaption>
</figure>
<div class="minipage">
<p><span><em>Notes:</em> The figure shows estimates from equation (3) for the impact of subsidizing home-based long-term care on the labor market outcomes of children of subsidy recipients. Panel (a) shows results for labor market participation, where the outcome variable is an indicator for any income from employment or self-employment during the quarter. Panel (b) shows results for income, where the outcome is the log of the income from employment or self-employment. Each point represents one quarter. Both measures are estimated as the difference from the quarter prior to the application date. Error bars show 95% confidence intervals for the point estimates. The sample consists of 77,397 child-parent pairs.</span></p>
</div>
<figcaption>Figure 3: The Impact of Subsidized Home-Based Long-Term Care on Labor Market Outcomes of Applicants’ Children</figcaption>
</figure>

<div class="appendices">

## Online Appendix Material

## A  Application Form

To initiate the process, applicants submit a form to any branch of the Israeli National Insurance. The fields in the application form include:

1.  Applicant’s details: name, ID number, birth-date, sex, and marital status.

2.  Applicant’s current location: home, hospital or other, address and contact details.

3.  Address for mail (if different from home address).

4.  Details of a family member or a guardian: name, connection to the applicant, contact details, checkbox for “interested to be present during evaluation visit.”

5.  Additional information: spoken languages, checkbox for “interest in advice of a volunteer,” details of spouse (name and ID), checkbox for “the spouse applied for or eligible to long-term care subsidy.”

6.  Details of people living with the applicant: ID, name, relation, year of birth, eligibility for long-term care or other special subsidy.

7.  Applicant and spouse’s income details.

8.  Constant expenses: payment for stay in an institution, alimony, and rent (rent is included only if the applicant has income from another apartment).

9.  Activities of daily living: clothing, washing, eating, treatment of excretions. For each of the four, the applicant can mention if done independently or needs help. If checked “need help,” there is place for a short explanation (this field is not mandatory and is rarely answered).

10. Checkbox for eligibility for veteran assistance from the Ministry of Defense.

11. Details of the nursing home or other institution where the applicant is staying in case the applicant is not staying at home, filled by the institution: approval of stay; date of entrance; type of license of the institution (Ministry of Welfare, Ministry of Health, no license); type of unit/department in the institution; services provided in the institution: food, cleaning, laundry; and whether the stay is subsidized.

12. Was the reason for the elder’s dependency caused by an accident? If so, what type of accident? (car or other, date, place and circumstances); Was the police notified? was there a tort claim filed (details of representing lawyer, details of any compensation received).

13. Bank account details.

14. Signature and declaration that the content of the form is truthful.

<div id="applicants_with_children">

<table>
<caption>Appendix Table A1: Descriptive Statistics of Applicants with Children</caption>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="3" style="text-align: center;">Sample, by Application Approval Status</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-4</span></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">Approved</td>
<td style="text-align: center;">Not Approved</td>
<td style="text-align: center;">All</td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>A. Applicant Characteristics</strong></td>
</tr>
<tr>
<td style="text-align: left;">Age</td>
<td style="text-align: center;">71.9</td>
<td style="text-align: center;">71.6</td>
<td style="text-align: center;">71.8</td>
</tr>
<tr>
<td style="text-align: left;">Female (%)</td>
<td style="text-align: center;">63.4%</td>
<td style="text-align: center;">72.0%</td>
<td style="text-align: center;">66.2%</td>
</tr>
<tr>
<td style="text-align: left;">Living Alone (%)</td>
<td style="text-align: center;">37.6%</td>
<td style="text-align: center;">48.2%</td>
<td style="text-align: center;">40.9%</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Marital Status (%)</em></td>
</tr>
<tr>
<td style="text-align: left;">   Single</td>
<td style="text-align: center;">0.5%</td>
<td style="text-align: center;">0.9%</td>
<td style="text-align: center;">0.6%</td>
</tr>
<tr>
<td style="text-align: left;">   Married</td>
<td style="text-align: center;">61.8%</td>
<td style="text-align: center;">54.1%</td>
<td style="text-align: center;">59.3%</td>
</tr>
<tr>
<td style="text-align: left;">   Divorced</td>
<td style="text-align: center;">12.7%</td>
<td style="text-align: center;">16.8%</td>
<td style="text-align: center;">14.0%</td>
</tr>
<tr>
<td style="text-align: left;">   Widowed</td>
<td style="text-align: center;">24.9%</td>
<td style="text-align: center;">28.3%</td>
<td style="text-align: center;">26.0%</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Number of Children (%)</em></td>
</tr>
<tr>
<td style="text-align: left;">   1</td>
<td style="text-align: center;">18.3%</td>
<td style="text-align: center;">23.0%</td>
<td style="text-align: center;">19.8%</td>
</tr>
<tr>
<td style="text-align: left;">   2</td>
<td style="text-align: center;">21.1%</td>
<td style="text-align: center;">19.3%</td>
<td style="text-align: center;">20.5%</td>
</tr>
<tr>
<td style="text-align: left;">   3</td>
<td style="text-align: center;">24.2%</td>
<td style="text-align: center;">20.5%</td>
<td style="text-align: center;">23.0%</td>
</tr>
<tr>
<td style="text-align: left;">   4</td>
<td style="text-align: center;">16.2%</td>
<td style="text-align: center;">14.5%</td>
<td style="text-align: center;">15.7%</td>
</tr>
<tr>
<td style="text-align: left;">   5 or more</td>
<td style="text-align: center;">20.3%</td>
<td style="text-align: center;">22.7%</td>
<td style="text-align: center;">21.0%</td>
</tr>
<tr>
<td style="text-align: left;">Income (NIS)</td>
<td style="text-align: center;">6751</td>
<td style="text-align: center;">4750</td>
<td style="text-align: center;">6111</td>
</tr>
<tr>
<td style="text-align: left;">Native Hebrew Speaker (%)</td>
<td style="text-align: center;">72.8%</td>
<td style="text-align: center;">64.2%</td>
<td style="text-align: center;">70.1%</td>
</tr>
<tr>
<td style="text-align: left;">Israeli Born (%)</td>
<td style="text-align: center;">19.8%</td>
<td style="text-align: center;">13.9%</td>
<td style="text-align: center;">18.0%</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><strong>B. Mortality (%)</strong></td>
</tr>
<tr>
<td style="text-align: left;">Within 1 year of application</td>
<td style="text-align: center;">11.0%</td>
<td style="text-align: center;">3.0%</td>
<td style="text-align: center;">8.5%</td>
</tr>
<tr>
<td style="text-align: left;">Within 2 years</td>
<td style="text-align: center;">17.7%</td>
<td style="text-align: center;">6.2%</td>
<td style="text-align: center;">14.0%</td>
</tr>
<tr>
<td style="text-align: left;">Within 3 years</td>
<td style="text-align: center;">23.1%</td>
<td style="text-align: center;">9.7%</td>
<td style="text-align: center;">18.8%</td>
</tr>
<tr>
<td style="text-align: left;">Observations</td>
<td style="text-align: center;">16,456</td>
<td style="text-align: center;">7,747</td>
<td style="text-align: center;">24,203</td>
</tr>
<tr>
<td style="text-align: left;">Percent of total</td>
<td style="text-align: center;">68.0%</td>
<td style="text-align: center;">32.0%</td>
<td style="text-align: center;">100.0%</td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows descriptive statistics for the sample of applicants with children, which we used to analyze the impacts of subsidies on child outcomes. Different columns show different subsamples, by application approval status. For detailed sample and variable definitions, see Section 3.

<div id="main_tbl4_kids_descriptives">

<table>
<caption>Appendix Table A2: Characteristics of Applicant Households with Children</caption>
<thead>
<tr>
<th style="text-align: left;"></th>
<th colspan="3" style="text-align: center;">Sample, by Application Approval Status</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;"><span>2-4</span></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">Approved</td>
<td style="text-align: center;">Not Approved</td>
<td style="text-align: center;">All</td>
</tr>
<tr>
<td style="text-align: left;">Household Characteristics</td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
</tr>
<tr>
<td style="text-align: left;">Applicant Number of Children</td>
<td style="text-align: center;">3.26</td>
<td style="text-align: center;">3.26</td>
<td style="text-align: center;">3.26</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Female Children</td>
<td style="text-align: center;">49.0</td>
<td style="text-align: center;">47.5</td>
<td style="text-align: center;">48.5</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Children in Same City as Applicant</td>
<td style="text-align: center;">53.3</td>
<td style="text-align: center;">55.5</td>
<td style="text-align: center;">53.97</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Children born in Israel</td>
<td style="text-align: center;">75.1</td>
<td style="text-align: center;">65.3</td>
<td style="text-align: center;">71.96</td>
</tr>
<tr>
<td style="text-align: left;">Children Age</td>
<td style="text-align: center;">42.76</td>
<td style="text-align: center;">42.14</td>
<td style="text-align: center;">42.56</td>
</tr>
<tr>
<td colspan="4" style="text-align: left;"><em>Children Marital Status</em></td>
</tr>
<tr>
<td style="text-align: left;">   Single</td>
<td style="text-align: center;">16.3</td>
<td style="text-align: center;">18.8</td>
<td style="text-align: center;">17.1</td>
</tr>
<tr>
<td style="text-align: left;">   Married</td>
<td style="text-align: center;">70.8</td>
<td style="text-align: center;">67.2</td>
<td style="text-align: center;">69.7</td>
</tr>
<tr>
<td style="text-align: left;">   Divorced</td>
<td style="text-align: center;">12.1</td>
<td style="text-align: center;">13.2</td>
<td style="text-align: center;">12.4</td>
</tr>
<tr>
<td style="text-align: left;">   Widowed</td>
<td style="text-align: center;">0.8</td>
<td style="text-align: center;">0.8</td>
<td style="text-align: center;">0.8</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Children Self-Employed</td>
<td style="text-align: center;">9.6</td>
<td style="text-align: center;">8.4</td>
<td style="text-align: center;">9.2</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Children Ever Employed</td>
<td style="text-align: center;">85.3</td>
<td style="text-align: center;">84.7</td>
<td style="text-align: center;">85.1</td>
</tr>
<tr>
<td style="text-align: left;">Percent of Months Child Employed</td>
<td style="text-align: center;">73.4</td>
<td style="text-align: center;">71.8</td>
<td style="text-align: center;">72.9</td>
</tr>
<tr>
<td style="text-align: left;">Child Mean Monthly Income (NIS)</td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
<td style="text-align: right;"></td>
</tr>
<tr>
<td style="text-align: left;">at the Time of Application</td>
<td style="text-align: center;">9,060</td>
<td style="text-align: center;">7,785</td>
<td style="text-align: center;">8,652</td>
</tr>
<tr>
<td style="text-align: left;">Share of Applicants/Households</td>
<td style="text-align: center;">68.0%</td>
<td style="text-align: center;">32.0%</td>
<td style="text-align: center;">100%</td>
</tr>
<tr>
<td style="text-align: left;">Number of Applicants/Households</td>
<td style="text-align: center;">16,456</td>
<td style="text-align: center;">7,747</td>
<td style="text-align: center;">24,203</td>
</tr>
<tr>
<td style="text-align: left;">Number of Children</td>
<td style="text-align: center;">51,254</td>
<td style="text-align: center;">24,275</td>
<td style="text-align: center;">74,137</td>
</tr>
<tr>
<td style="text-align: left;">Observations (Applicant-Child)</td>
<td style="text-align: center;">52,552</td>
<td style="text-align: center;">24,845</td>
<td style="text-align: center;">77,397</td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows descriptive statistics for children of applicants, for the sample of applicants with children with at least two years of labor outcomes under observations. Different columns show different subsamples, by application approval status. Measures are weighted so that all families (namely, sets of children of one applicant) receive equal weights, regardless of the family size. For detailed sample and variable definitions, see Section 3.

<div id="tab_average_monotonicity">

<table>
<caption>Appendix Table A3: Average Monotonicity Test</caption>
<thead>
<tr>
<th style="text-align: left;">Applicant Characteristic</th>
<th style="text-align: center;">Coefficient</th>
<th style="text-align: center;">Standard Error</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: left;">Age Below Median</td>
<td style="text-align: center;">0.64</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Age Above Median</td>
<td style="text-align: center;">0.72</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Income Below Median</td>
<td style="text-align: center;">0.68</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Income Above Median</td>
<td style="text-align: center;">0.62</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">No Coresidents</td>
<td style="text-align: center;">0.75</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Coresidents</td>
<td style="text-align: center;">0.63</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Female</td>
<td style="text-align: center;">0.70</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Male</td>
<td style="text-align: center;">0.65</td>
<td style="text-align: center;">0.04</td>
</tr>
<tr>
<td style="text-align: left;">Nonimmigrant</td>
<td style="text-align: center;">0.71</td>
<td style="text-align: center;">0.06</td>
</tr>
<tr>
<td style="text-align: left;">Immigrant</td>
<td style="text-align: center;">0.68</td>
<td style="text-align: center;">0.02</td>
</tr>
<tr>
<td style="text-align: left;">Not Married</td>
<td style="text-align: center;">0.77</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Married</td>
<td style="text-align: center;">0.61</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td colspan="3" style="text-align: left;"><em>Applicants with Children:</em></td>
</tr>
<tr>
<td style="text-align: left;">1 or 2 Children</td>
<td style="text-align: center;">0.71</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">2 or More Children</td>
<td style="text-align: center;">0.66</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">No Child Living in Same City</td>
<td style="text-align: center;">0.74</td>
<td style="text-align: center;">0.03</td>
</tr>
<tr>
<td style="text-align: left;">Any Child Living in Same City</td>
<td style="text-align: center;">0.62</td>
<td style="text-align: center;">0.03</td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows evidence supporting average monotonicity. Each row presents estimates and their robust standard errors for the first-stage coefficient from equation (2). For a discussion of the test rationale, see Section 4. The analysis includes all evaluators from our main sample, with a total of 50,802 observations.

<div id="app_tbl_labor_qtr">

<table>
<caption>Appendix Table A4: The Impact of Subsidized Home-Based Long-Term Care on Labor Market Outcomes of Applicants’ Children</caption>
<thead>
<tr>
<th style="text-align: right;"></th>
<th colspan="3" style="text-align: center;">Full Sample</th>
<th colspan="3" style="text-align: center;">Female Child</th>
<th colspan="3" style="text-align: center;">Male Child</th>
</tr>
</thead>
<tbody>
<tr>
<td style="text-align: right;"><span>2-4</span> (lr)<span>5-7</span> (lr)<span>8-10</span></td>
<td style="text-align: center;">Estimate</td>
<td style="text-align: center;">S.E.</td>
<td style="text-align: center;">95% CI</td>
<td style="text-align: center;">Estimate</td>
<td style="text-align: center;">S.E.</td>
<td style="text-align: center;">95% CI</td>
<td style="text-align: center;">Estimate</td>
<td style="text-align: center;">S.E.</td>
<td style="text-align: center;">95% CI</td>
</tr>
<tr>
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
<td colspan="10" style="text-align: left;"><strong>A. Labor Market Income (Log)</strong></td>
</tr>
<tr>
<td style="text-align: right;">$-$7</td>
<td style="text-align: right;">$-0.007$</td>
<td style="text-align: right;">$0.193$</td>
<td style="text-align: right;">[$-$0.385, 0.371]</td>
<td style="text-align: right;">$0.018$</td>
<td style="text-align: right;">$0.228$</td>
<td style="text-align: right;">[$-$0.428, 0.464]</td>
<td style="text-align: right;">$0.053$</td>
<td style="text-align: right;">$0.368$</td>
<td style="text-align: right;">[$-$0.669, 0.775]</td>
</tr>
<tr>
<td style="text-align: right;">$-$6</td>
<td style="text-align: right;">$0.005$</td>
<td style="text-align: right;">$0.188$</td>
<td style="text-align: right;">[$-$0.363, 0.373]</td>
<td style="text-align: right;">$0.031$</td>
<td style="text-align: right;">$0.222$</td>
<td style="text-align: right;">[$-$0.405, 0.467]</td>
<td style="text-align: right;">$0.027$</td>
<td style="text-align: right;">$0.356$</td>
<td style="text-align: right;">[$-$0.671, 0.724]</td>
</tr>
<tr>
<td style="text-align: right;">$-$5</td>
<td style="text-align: right;">$0.064$</td>
<td style="text-align: right;">$0.179$</td>
<td style="text-align: right;">[$-$0.287, 0.415]</td>
<td style="text-align: right;">$0.292$</td>
<td style="text-align: right;">$0.213$</td>
<td style="text-align: right;">[$-$0.125, 0.709]</td>
<td style="text-align: right;">$-0.336$</td>
<td style="text-align: right;">$0.336$</td>
<td style="text-align: right;">[$-$0.995, 0.323]</td>
</tr>
<tr>
<td style="text-align: right;">$-$4</td>
<td style="text-align: right;">$0.119$</td>
<td style="text-align: right;">$0.165$</td>
<td style="text-align: right;">[$-$0.204, 0.442]</td>
<td style="text-align: right;">$0.318$</td>
<td style="text-align: right;">$0.196$</td>
<td style="text-align: right;">[$-$0.067, 0.703]</td>
<td style="text-align: right;">$-0.182$</td>
<td style="text-align: right;">$0.309$</td>
<td style="text-align: right;">[$-$0.787, 0.424]</td>
</tr>
<tr>
<td style="text-align: right;">$-$3</td>
<td style="text-align: right;">$0.101$</td>
<td style="text-align: right;">$0.145$</td>
<td style="text-align: right;">[$-$0.183, 0.385]</td>
<td style="text-align: right;">$0.220$</td>
<td style="text-align: right;">$0.174$</td>
<td style="text-align: right;">[$-$0.122, 0.561]</td>
<td style="text-align: right;">$-0.083$</td>
<td style="text-align: right;">$0.263$</td>
<td style="text-align: right;">[$-$0.599, 0.433]</td>
</tr>
<tr>
<td style="text-align: right;">$-$2</td>
<td style="text-align: right;">$-0.048$</td>
<td style="text-align: right;">$0.112$</td>
<td style="text-align: right;">[$-$0.268, 0.171]</td>
<td style="text-align: right;">$0.036$</td>
<td style="text-align: right;">$0.137$</td>
<td style="text-align: right;">[$-$0.232, 0.304]</td>
<td style="text-align: right;">$-0.210$</td>
<td style="text-align: right;">$0.197$</td>
<td style="text-align: right;">[$-$0.596, 0.175]</td>
</tr>
<tr>
<td style="text-align: right;">$-$1</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
</tr>
<tr>
<td style="text-align: right;">0</td>
<td style="text-align: right;">$-0.022$</td>
<td style="text-align: right;">$0.111$</td>
<td style="text-align: right;">[$-$0.240, 0.195]</td>
<td style="text-align: right;">$0.078$</td>
<td style="text-align: right;">$0.135$</td>
<td style="text-align: right;">[$-$0.188, 0.343]</td>
<td style="text-align: right;">$-0.246$</td>
<td style="text-align: right;">$0.197$</td>
<td style="text-align: right;">[$-$0.633, 0.141]</td>
</tr>
<tr>
<td style="text-align: right;">1</td>
<td style="text-align: right;">$-0.027$</td>
<td style="text-align: right;">$0.136$</td>
<td style="text-align: right;">[$-$0.294, 0.240]</td>
<td style="text-align: right;">$0.110$</td>
<td style="text-align: right;">$0.162$</td>
<td style="text-align: right;">[$-$0.207, 0.427]</td>
<td style="text-align: right;">$-0.324$</td>
<td style="text-align: right;">$0.262$</td>
<td style="text-align: right;">[$-$0.837, 0.189]</td>
</tr>
<tr>
<td style="text-align: right;">2</td>
<td style="text-align: right;">$-0.156$</td>
<td style="text-align: right;">$0.158$</td>
<td style="text-align: right;">[$-$0.465, 0.153]</td>
<td style="text-align: right;">$0.009$</td>
<td style="text-align: right;">$0.188$</td>
<td style="text-align: right;">[$-$0.359, 0.378]</td>
<td style="text-align: right;">$-0.522$</td>
<td style="text-align: right;">$0.298$</td>
<td style="text-align: right;">[$-$1.107, 0.062]</td>
</tr>
<tr>
<td style="text-align: right;">3</td>
<td style="text-align: right;">$-0.290$</td>
<td style="text-align: right;">$0.171$</td>
<td style="text-align: right;">[$-$0.625, 0.046]</td>
<td style="text-align: right;">$-0.050$</td>
<td style="text-align: right;">$0.202$</td>
<td style="text-align: right;">[$-$0.446, 0.347]</td>
<td style="text-align: right;">$-0.756$</td>
<td style="text-align: right;">$0.330$</td>
<td style="text-align: right;">[$-$1.403, $-$0.108]</td>
</tr>
<tr>
<td style="text-align: right;">4</td>
<td style="text-align: right;">$-0.184$</td>
<td style="text-align: right;">$0.181$</td>
<td style="text-align: right;">[$-$0.539, 0.170]</td>
<td style="text-align: right;">$-0.060$</td>
<td style="text-align: right;">$0.218$</td>
<td style="text-align: right;">[$-$0.486, 0.367]</td>
<td style="text-align: right;">$-0.369$</td>
<td style="text-align: right;">$0.334$</td>
<td style="text-align: right;">[$-$1.023, 0.285]</td>
</tr>
<tr>
<td style="text-align: right;">5</td>
<td style="text-align: right;">$-0.034$</td>
<td style="text-align: right;">$0.192$</td>
<td style="text-align: right;">[$-$0.411, 0.342]</td>
<td style="text-align: right;">$0.092$</td>
<td style="text-align: right;">$0.232$</td>
<td style="text-align: right;">[$-$0.362, 0.546]</td>
<td style="text-align: right;">$-0.272$</td>
<td style="text-align: right;">$0.354$</td>
<td style="text-align: right;">[$-$0.966, 0.421]</td>
</tr>
<tr>
<td style="text-align: right;">6</td>
<td style="text-align: right;">$-0.009$</td>
<td style="text-align: right;">$0.200$</td>
<td style="text-align: right;">[$-$0.401, 0.382]</td>
<td style="text-align: right;">$0.013$</td>
<td style="text-align: right;">$0.238$</td>
<td style="text-align: right;">[$-$0.453, 0.479]</td>
<td style="text-align: right;">$-0.024$</td>
<td style="text-align: right;">$0.377$</td>
<td style="text-align: right;">[$-$0.763, 0.715]</td>
</tr>
<tr>
<td style="text-align: right;">7</td>
<td style="text-align: right;">$-0.055$</td>
<td style="text-align: right;">$0.205$</td>
<td style="text-align: right;">[$-$0.457, 0.347]</td>
<td style="text-align: right;">$-0.035$</td>
<td style="text-align: right;">$0.242$</td>
<td style="text-align: right;">[$-$0.510, 0.440]</td>
<td style="text-align: right;">$-0.089$</td>
<td style="text-align: right;">$0.394$</td>
<td style="text-align: right;">[$-$0.860, 0.683]</td>
</tr>
<tr>
<td colspan="10" style="text-align: left;"><strong>B. Labor Market Participation (Share)</strong></td>
</tr>
<tr>
<td style="text-align: right;">$-$7</td>
<td style="text-align: right;">$0.003$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.042, 0.048]</td>
<td style="text-align: right;">$0.003$</td>
<td style="text-align: right;">$0.027$</td>
<td style="text-align: right;">[$-$0.050, 0.056]</td>
<td style="text-align: right;">$0.018$</td>
<td style="text-align: right;">$0.044$</td>
<td style="text-align: right;">[$-$0.067, 0.103]</td>
</tr>
<tr>
<td style="text-align: right;">$-$6</td>
<td style="text-align: right;">$0.005$</td>
<td style="text-align: right;">$0.022$</td>
<td style="text-align: right;">[$-$0.039, 0.048]</td>
<td style="text-align: right;">$0.006$</td>
<td style="text-align: right;">$0.026$</td>
<td style="text-align: right;">[$-$0.045, 0.058]</td>
<td style="text-align: right;">$0.008$</td>
<td style="text-align: right;">$0.041$</td>
<td style="text-align: right;">[$-$0.073, 0.089]</td>
</tr>
<tr>
<td style="text-align: right;">$-$5</td>
<td style="text-align: right;">$-0.002$</td>
<td style="text-align: right;">$0.021$</td>
<td style="text-align: right;">[$-$0.044, 0.039]</td>
<td style="text-align: right;">$0.024$</td>
<td style="text-align: right;">$0.025$</td>
<td style="text-align: right;">[$-$0.025, 0.074]</td>
<td style="text-align: right;">$-0.050$</td>
<td style="text-align: right;">$0.039$</td>
<td style="text-align: right;">[$-$0.126, 0.026]</td>
</tr>
<tr>
<td style="text-align: right;">$-$4</td>
<td style="text-align: right;">$0.010$</td>
<td style="text-align: right;">$0.019$</td>
<td style="text-align: right;">[$-$0.028, 0.048]</td>
<td style="text-align: right;">$0.031$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.014, 0.076]</td>
<td style="text-align: right;">$-0.019$</td>
<td style="text-align: right;">$0.036$</td>
<td style="text-align: right;">[$-$0.090, 0.052]</td>
</tr>
<tr>
<td style="text-align: right;">$-$3</td>
<td style="text-align: right;">$0.004$</td>
<td style="text-align: right;">$0.017$</td>
<td style="text-align: right;">[$-$0.029, 0.037]</td>
<td style="text-align: right;">$0.017$</td>
<td style="text-align: right;">$0.020$</td>
<td style="text-align: right;">[$-$0.022, 0.057]</td>
<td style="text-align: right;">$-0.011$</td>
<td style="text-align: right;">$0.031$</td>
<td style="text-align: right;">[$-$0.071, 0.050]</td>
</tr>
<tr>
<td style="text-align: right;">$-$2</td>
<td style="text-align: right;">$-0.008$</td>
<td style="text-align: right;">$0.013$</td>
<td style="text-align: right;">[$-$0.033, 0.017]</td>
<td style="text-align: right;">$-0.007$</td>
<td style="text-align: right;">$0.015$</td>
<td style="text-align: right;">[$-$0.037, 0.023]</td>
<td style="text-align: right;">$-0.009$</td>
<td style="text-align: right;">$0.022$</td>
<td style="text-align: right;">[$-$0.053, 0.034]</td>
</tr>
<tr>
<td style="text-align: right;">$-$1</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">–</td>
<td style="text-align: right;">–</td>
</tr>
<tr>
<td style="text-align: right;">0</td>
<td style="text-align: right;">$-0.005$</td>
<td style="text-align: right;">$0.013$</td>
<td style="text-align: right;">[$-$0.030, 0.020]</td>
<td style="text-align: right;">$0.006$</td>
<td style="text-align: right;">$0.015$</td>
<td style="text-align: right;">[$-$0.024, 0.036]</td>
<td style="text-align: right;">$-0.028$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.073, 0.016]</td>
</tr>
<tr>
<td style="text-align: right;">1</td>
<td style="text-align: right;">$-0.011$</td>
<td style="text-align: right;">$0.016$</td>
<td style="text-align: right;">[$-$0.043, 0.020]</td>
<td style="text-align: right;">$0.003$</td>
<td style="text-align: right;">$0.019$</td>
<td style="text-align: right;">[$-$0.034, 0.041]</td>
<td style="text-align: right;">$-0.043$</td>
<td style="text-align: right;">$0.031$</td>
<td style="text-align: right;">[$-$0.103, 0.017]</td>
</tr>
<tr>
<td style="text-align: right;">2</td>
<td style="text-align: right;">$-0.018$</td>
<td style="text-align: right;">$0.019$</td>
<td style="text-align: right;">[$-$0.055, 0.019]</td>
<td style="text-align: right;">$-0.003$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.047, 0.041]</td>
<td style="text-align: right;">$-0.049$</td>
<td style="text-align: right;">$0.035$</td>
<td style="text-align: right;">[$-$0.118, 0.020]</td>
</tr>
<tr>
<td style="text-align: right;">3</td>
<td style="text-align: right;">$-0.024$</td>
<td style="text-align: right;">$0.020$</td>
<td style="text-align: right;">[$-$0.064, 0.015]</td>
<td style="text-align: right;">$0.000$</td>
<td style="text-align: right;">$0.024$</td>
<td style="text-align: right;">[$-$0.048, 0.047]</td>
<td style="text-align: right;">$-0.066$</td>
<td style="text-align: right;">$0.038$</td>
<td style="text-align: right;">[$-$0.141, 0.009]</td>
</tr>
<tr>
<td style="text-align: right;">4</td>
<td style="text-align: right;">$-0.014$</td>
<td style="text-align: right;">$0.021$</td>
<td style="text-align: right;">[$-$0.056, 0.028]</td>
<td style="text-align: right;">$-0.002$</td>
<td style="text-align: right;">$0.026$</td>
<td style="text-align: right;">[$-$0.053, 0.048]</td>
<td style="text-align: right;">$-0.026$</td>
<td style="text-align: right;">$0.039$</td>
<td style="text-align: right;">[$-$0.103, 0.051]</td>
</tr>
<tr>
<td style="text-align: right;">5</td>
<td style="text-align: right;">$0.003$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.041, 0.047]</td>
<td style="text-align: right;">$0.014$</td>
<td style="text-align: right;">$0.027$</td>
<td style="text-align: right;">[$-$0.040, 0.067]</td>
<td style="text-align: right;">$-0.018$</td>
<td style="text-align: right;">$0.042$</td>
<td style="text-align: right;">[$-$0.100, 0.063]</td>
</tr>
<tr>
<td style="text-align: right;">6</td>
<td style="text-align: right;">$0.004$</td>
<td style="text-align: right;">$0.023$</td>
<td style="text-align: right;">[$-$0.042, 0.050]</td>
<td style="text-align: right;">$0.008$</td>
<td style="text-align: right;">$0.028$</td>
<td style="text-align: right;">[$-$0.046, 0.063]</td>
<td style="text-align: right;">$-0.004$</td>
<td style="text-align: right;">$0.044$</td>
<td style="text-align: right;">[$-$0.090, 0.083]</td>
</tr>
<tr>
<td style="text-align: right;">7</td>
<td style="text-align: right;">$-0.005$</td>
<td style="text-align: right;">$0.024$</td>
<td style="text-align: right;">[$-$0.052, 0.042]</td>
<td style="text-align: right;">$-0.003$</td>
<td style="text-align: right;">$0.029$</td>
<td style="text-align: right;">[$-$0.060, 0.053]</td>
<td style="text-align: right;">$-0.009$</td>
<td style="text-align: right;">$0.045$</td>
<td style="text-align: right;">[$-$0.098, 0.079]</td>
</tr>
</tbody>
</table>

</div>

*Notes:* Estimates from equation (3) for the impact of subsidizing home-based long-term care on the labor market outcomes of children of subsidy recipients. Panel A shows results for log labor market income from employment or self-employment. Panel B shows results for labor market participation, coded as an indicator for any income from employment or self-employment during the quarter. Each row represents estimates for the impact on the difference in the outcome in the quarter (listed in column 1) relative to the reference period, one quarter before the application date (Quarter $-1$; Quarter 0 is the quarter of application). Column groups show results for the full sample of 77,397 applicant children of both genders (columns 2–4) and separately by the gender of the applicant child for the subsamples of 49,535 female children (columns 5–7), and 27,862 male children (columns 8–10).

<div id="app_tbl_alternative_mortality">

<table>
<caption>Appendix Table A5: The Impact of Subsidized Home Care on Alternative Mortality Measures</caption>
<colgroup>
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
</colgroup>
<tbody>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
<td style="text-align: center;">(4)</td>
<td style="text-align: center;">(5)</td>
<td style="text-align: center;">(6)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><strong>A. IV First Stage</strong></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><em>Dependent Variable:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><span>Subsidy Approved</span></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><span>2-7</span> <span>Evaluator Leave-One-Out Leniency</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.702</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.716</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.740</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.024)</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.027)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">F Statistic [d.f.]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>1059.67</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>913.04</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>768.26</span></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,50123]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,40948]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,31697]</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><strong>B. OLS and IV Second Stage</strong></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><em>Dependent Variable:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="2" style="text-align: center;">Two-Month Mortality</td>
<td colspan="2" style="text-align: center;">Two-Year Mortality</td>
<td colspan="2" style="text-align: center;">Three-Year Mortality</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><p><span>2-7</span></p>
<p><span>Subsidy Approved</span></p></td>
<td style="text-align: center;">0.031</td>
<td style="text-align: center;">0.016</td>
<td style="text-align: center;">0.120</td>
<td style="text-align: center;">0.043</td>
<td style="text-align: center;">0.134</td>
<td style="text-align: center;">0.044</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.001)</td>
<td style="text-align: center;">(0.010)</td>
<td style="text-align: center;">(0.003)</td>
<td style="text-align: center;">(0.025)</td>
<td style="text-align: center;">(0.004)</td>
<td style="text-align: center;">(0.031)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><em>Included Fixed Effects:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant City</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Language</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Application Year</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Application Month</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Martial Status</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Gender</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Age</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Income Percentile</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Israeli Born</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Living Alone</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">N Obs (Applicants)</td>
<td style="text-align: center;">51,112</td>
<td style="text-align: center;">50,802</td>
<td style="text-align: center;">41,903</td>
<td style="text-align: center;">41,551</td>
<td style="text-align: center;">32,581</td>
<td style="text-align: center;">32,200</td>
<td style="text-align: center;"></td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows estimates of the impact of subsidized home care on all-cause mortality of applicants at various time horizons. The sample consists of all first-time applications. Columns 1, 3, and 5 show OLS estimates (which do not adjust for selection). Columns 2, 4, and 6 show IV estimates that use evaluator leave-one-out leniency as an instrument for subsidy approval, obtained by estimating equation (2) with different time horizons. Standard errors are robust. For details of the sample and variable definitions, see Section 3. The reduction in sample size is because our data is restricted to 2010-2016, so we have a two (three) years mortality horizon only for applications before 2015 (2014).

<div id="app_tbl_arab_mortality">

<table>
<caption>Appendix Table A6: The Impact of Subsidized Home Care on Mortality - With and Without Arab Applicants</caption>
<colgroup>
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
<col style="width: 12%" />
</colgroup>
<tbody>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"><em>OLS</em></td>
<td style="text-align: center;"><em>IV</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td style="text-align: center;">(1)</td>
<td style="text-align: center;">(2)</td>
<td style="text-align: center;">(3)</td>
<td style="text-align: center;">(4)</td>
<td style="text-align: center;">(5)</td>
<td style="text-align: center;">(6)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><strong>A. IV First Stage</strong></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><em>Dependent Variable:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><span>Subsidy Approved</span></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><span>2-7</span> <span>Evaluator Leave-One-Out Leniency</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.702</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.510</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">0.678</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.022)</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.067)</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">(0.020)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">F Statistic [d.f.]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>1059.52</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>58.6</span></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;"><span>1198.15</span></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,50123]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,10743]</td>
<td style="text-align: center;">—</td>
<td style="text-align: center;">[1,63808]</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><strong>B. OLS and IV Second Stage</strong></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="6" style="text-align: center;"><em>Dependent Variable:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: right;"></td>
<td colspan="2" style="text-align: center;">Non-Arab Applicants</td>
<td colspan="2" style="text-align: center;">Arab Applicants</td>
<td colspan="2" style="text-align: center;">Full Sample</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"><p><span>2-7</span></p>
<p><span>Subsidy Approved</span></p></td>
<td style="text-align: center;">0.086</td>
<td style="text-align: center;">0.052</td>
<td style="text-align: center;">0.070</td>
<td style="text-align: center;">-0.005</td>
<td style="text-align: center;">0.087</td>
<td style="text-align: center;">0.043</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;"></td>
<td style="text-align: center;">(0.002)</td>
<td style="text-align: center;">(0.019)</td>
<td style="text-align: center;">(0.004)</td>
<td style="text-align: center;">(0.059)</td>
<td style="text-align: center;">(0.002)</td>
<td style="text-align: center;">(0.017)</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td colspan="7" style="text-align: left;"><em>Included Fixed Effects:</em></td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant City</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Language</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Application Year</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Application Month</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Martial Status</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Gender</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Age</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Income Percentile</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Israeli Born</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">   Applicant Is Living Alone</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
<td style="text-align: center;">V</td>
<td style="text-align: center;"></td>
</tr>
<tr>
<td style="text-align: left;">N Obs (Applicants)</td>
<td style="text-align: center;">51,111</td>
<td style="text-align: center;">50,802</td>
<td style="text-align: center;">11,020</td>
<td style="text-align: center;">10,965</td>
<td style="text-align: center;">64,899</td>
<td style="text-align: center;">64,644</td>
<td style="text-align: center;"></td>
</tr>
</tbody>
</table>

</div>

*Notes:* The table shows estimates of the impact of subsidized home care on all-cause mortality of applicants, comparing our preferred specification to a sample that includes only Arab speaking applicants and a one that includes both Arab and non Arab applicants. The sample consists of all first-time applications, excluding in each subsample nurse evaluators who had fewer than 100 observations. Columns 1, 3, and 5 show OLS estimates (which do not adjust for selection). Columns 2, 4, and 6 show IV estimates that use evaluator leave-one-out leniency as an instrument for subsidy approval, obtained by estimating equation (2). Standard errors are robust. For details of the sample and variable definitions, see Section 3.

<span id="subgroups_descriptives_edited" data-label="subgroups_descriptives_edited"></span>

<div class="subtable">

<div id="subtab:subtable-3">

|  | Female | Male | Above 2 Kids | 2 Kids or Below | Above Median Inc. | Median Inc. or Below |
|:---|---:|---:|---:|---:|---:|---:|
| N | $34,342$ | $16,770$ | $21,771$ | $29,341$ | $25,529$ | $25,583$ |
| Mean Age | $71.86$ | $74.20$ | $72.14$ | $72.99$ | $72.48$ | $72.77$ |
| Mean HH Members | $1.46$ | $1.69$ | $1.65$ | $1.46$ | $1.72$ | $1.36$ |
| Married | $0.46$ | $0.72$ | $0.64$ | $0.47$ | $0.70$ | $0.39$ |
| Widow | $0.33$ | $0.12$ | $0.24$ | $0.27$ | $0.20$ | $0.31$ |
| Divorced | $0.17$ | $0.13$ | $0.12$ | $0.19$ | $0.07$ | $0.25$ |
| Single | $0.04$ | $0.03$ | $0.00$ | $0.06$ | $0.02$ | $0.05$ |
| Number of Kids | $2.21$ | $2.55$ | $4.45$ | $0.75$ | $3.12$ | $1.53$ |
| Income | $4,730$ | $5,581$ | $7,137$ | $3,431$ | $9,137$ | $891$ |
| Approved Subsidy | $0.61$ | $0.69$ | $0.68$ | $0.61$ | $0.73$ | $0.54$ |
| Mortality in 2 months | $0.02$ | $0.04$ | $0.02$ | $0.02$ | $0.03$ | $0.02$ |
| Mortality in 1 | $0.06$ | $0.14$ | $0.08$ | $0.09$ | $0.10$ | $0.08$ |
| Mortality in 2 | $0.10$ | $0.22$ | $0.14$ | $0.14$ | $0.16$ | $0.12$ |
| Mortality in 3 | $0.13$ | $0.29$ | $0.18$ | $0.18$ | $0.20$ | $0.17$ |
| Share of Applicants | $0.67$ | $0.33$ | $0.43$ | $0.57$ | $0.50$ | $0.50$ |

Appendix Table A7: Descriptive Statistics for Subgroups of Applicants Used in Heterogeneity Analyses

</div>

</div>

<div class="subtable">

<div id="subtab:subtable-3">

|  | Above Median Age | Median Age or Below | Same City | Diff. City | Married | Not Married |
|:---|---:|---:|---:|---:|---:|---:|
| N | $25,288$ | $25,824$ | $27,503$ | $23,609$ | $27,888$ | $23,223$ |
| Mean Age | $76.79$ | $68.56$ | $71.92$ | $73.46$ | $72.65$ | $72.60$ |
| Mean HH Members | $1.53$ | $1.54$ | $1.61$ | $1.45$ | $1.92$ | $1.08$ |
| Married | $0.54$ | $0.55$ | $0.61$ | $0.47$ | $1.00$ | $0.00$ |
| Widow | $0.31$ | $0.20$ | $0.26$ | $0.26$ | $0.00$ | $0.57$ |
| Divorced | $0.12$ | $0.20$ | $0.13$ | $0.20$ | $0.00$ | $0.35$ |
| Single | $0.02$ | $0.05$ | $0.01$ | $0.07$ | $0.00$ | $0.08$ |
| Number of Kids | $2.09$ | $2.55$ | $3.58$ | $0.86$ | $2.67$ | $1.91$ |
| Income | $4,796$ | $5,218$ | $6,365$ | $3,431$ | $6,678$ | $3,006$ |
| Approved Subsidy | $0.63$ | $0.64$ | $0.67$ | $0.60$ | $0.67$ | $0.59$ |
| Mortality in 2 months | $0.02$ | $0.02$ | $0.02$ | $0.02$ | $0.03$ | $0.02$ |
| Mortality in 1 | $0.09$ | $0.08$ | $0.08$ | $0.09$ | $0.10$ | $0.07$ |
| Mortality in 2 | $0.15$ | $0.13$ | $0.14$ | $0.14$ | $0.16$ | $0.11$ |
| Mortality in 3 | $0.19$ | $0.17$ | $0.18$ | $0.19$ | $0.21$ | $0.15$ |
| Share of Applicants | $0.49$ | $0.51$ | $0.54$ | $0.46$ | $0.55$ | $0.45$ |

Appendix Table A7: Descriptive Statistics for Subgroups of Applicants Used in Heterogeneity Analyses

</div>

</div>

<div class="subtable">

<div id="subtab:subtable-3">

|  | One Person HH | Mult. People HH | Immigrant | Non-Immigrant |
|:---|---:|---:|---:|---:|
| N | $23,585$ | $27,527$ | $43,502$ | $7,610$ |
| Mean Age | $72.64$ | $72.62$ | $72.79$ | $71.72$ |
| Mean HH Members | $1.00$ | $2.00$ | $1.53$ | $1.57$ |
| Married | $0.09$ | $0.94$ | $0.54$ | $0.56$ |
| Widow | $0.52$ | $0.04$ | $0.27$ | $0.21$ |
| Divorced | $0.32$ | $0.02$ | $0.16$ | $0.17$ |
| Single | $0.07$ | $0.00$ | $0.03$ | $0.05$ |
| Number of Kids | $1.86$ | $2.72$ | $2.21$ | $2.99$ |
| Income | $2,782$ | $6,918$ | $4,558$ | $7,594$ |
| Approved Subsidy | $0.58$ | $0.69$ | $0.62$ | $0.72$ |
| Mortality in 2 months | $0.02$ | $0.03$ | $0.02$ | $0.03$ |
| Mortality in 1 | $0.07$ | $0.10$ | $0.08$ | $0.10$ |
| Mortality in 2 | $0.11$ | $0.16$ | $0.13$ | $0.17$ |
| Mortality in 3 | $0.15$ | $0.21$ | $0.18$ | $0.22$ |
| Share of Applicants | $0.46$ | $0.54$ | $0.85$ | $0.15$ |

Appendix Table A7: Descriptive Statistics for Subgroups of Applicants Used in Heterogeneity Analyses

</div>

</div>

<div class="minipage">

*Notes:* This table presents the main sample divided into subsamples defined based on observed applicat covariates. The analysis uses our main sample of 51,112 applicants. Figure 2 shows the estimated impact of subsidized home-based long-term care on one-year mortality for each subgroup.

</div>

<figure id="first_stage_plot_unresid">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/first_stage_plot_unresid.png" alt="Appendix Figure A1: Distribution of Unadjusted Leave-One-Out Leniency" />
<p><em>Notes:</em> The figure shows the distribution of evaluator application approval rates—our measure of evaluator leniency defined in equation (1). Residualized rates are shown in Figure 1. The figure is based on our main sample of 50,802 observations.</p>
<figcaption>Appendix Figure A1: Distribution of Unadjusted Leave-One-Out Leniency</figcaption>
</figure>

<figure id="fig_binned_loo" data-latex-placement="p">
<figure id="fig_num_kids_binned_loo_raw">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/N_children_loo_unresid.png" alt="Appendix Figure A2a: Number of Children (Unadjusted)" />
<figcaption aria-hidden="true">Appendix Figure A2a: Number of Children (Unadjusted)</figcaption>
</figure>
<figure id="fig_num_kids_binned_loo_resid">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/N_children_loo.png" alt="Appendix Figure A2b: Number of Children (Residualized)" />
<figcaption aria-hidden="true">Appendix Figure A2b: Number of Children (Residualized)</figcaption>
</figure>
<p><br />
</p>
<figure id="fig_kid_income_m12_binned_loo_raw">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/child_income_loo_unresid.png" alt="Appendix Figure A2c: Child Income (Unadjusted)" />
<figcaption aria-hidden="true">Appendix Figure A2c: Child Income (Unadjusted)</figcaption>
</figure>
<figure id="fig_kid_income_m12_binned_loo_resid">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/child_income_loo.png" alt="Appendix Figure A2d: Child Income (Residualized)" />
<figcaption aria-hidden="true">Appendix Figure A2d: Child Income (Residualized)</figcaption>
</figure>
<div class="minipage">
<p><em>Notes:</em> The figure shows the average leniency (leave-one-out average application approval rate) as a function of two applicant characteristics: number of children and average child income. These characteristics are not observed by the Administration before the evaluation is made, and thus serve as a way to evaluate the independence assumption. In Panels (a) and (c), we estimate non-parametrically the association between leniency and each of the two characteristics by showing the average leniency for each value separately. In Panels (b) and (d) we repeat this, but this time residualizing leniency by observed characteristics. For details of the sample and variable definitions, see Section 3. We use our main samples of 50,802 applicants for panels (a) and (b) and 77,397 applicant-children pairs for panels (c) and (d).</p>
</div>
<figcaption>Appendix Figure A2: Evaluator Leniency by Applicant’s Characteristics</figcaption>
</figure>

<figure id="mortality_horizons_accepted_rejected">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/mortality_horizons_accepted_rejected.png" alt="Appendix Figure A3: Mortality Impacts and Baseline Mortality Over Different Horizons" />
<p><em>Notes:</em> The figure summarizes the results of multiple separate regression estimates from equation 3 for the mortality impacts of subsidy receipt over different horizons. Point estimates (black circles) and 95% confidence intervals are shown. The lines show the baseline mortality rate over the same horizon for the subsamples of applicants whose application for subsidy was accepted (dashed) and denied (dotted). The sample includes all 41,551 applicants, which we observe for two years after the initial application (or until death).</p>
<figcaption>Appendix Figure A3: Mortality Impacts and Baseline Mortality Over Different Horizons</figcaption>
</figure>

<figure id="fig:informal-test" data-latex-placement="p">
<figure id="fig_age">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_above_med_age.png" alt="Appendix Figure A4a: Age" />
<figcaption aria-hidden="true">Appendix Figure A4a: Age</figcaption>
</figure>
<figure id="fig_income">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_above_med_income.png" alt="Appendix Figure A4b: Income" />
<figcaption aria-hidden="true">Appendix Figure A4b: Income</figcaption>
</figure>
<figure id="fig_coresidency">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_bb_1.png" alt="Appendix Figure A4c: Coresidency" />
<figcaption aria-hidden="true">Appendix Figure A4c: Coresidency</figcaption>
</figure>
<figure id="fig_gender">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_female.png" alt="Appendix Figure A4d: Gender" />
<figcaption aria-hidden="true">Appendix Figure A4d: Gender</figcaption>
</figure>
<figure id="fig_imm_status">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_immigrant.png" alt="Appendix Figure A4e: Immigration Status" />
<figcaption aria-hidden="true">Appendix Figure A4e: Immigration Status</figcaption>
</figure>
<figure id="fig_marital_status">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_married.png" alt="Appendix Figure A4f: Marital Status" />
<figcaption aria-hidden="true">Appendix Figure A4f: Marital Status</figcaption>
</figure>
<figure id="fig_num_children">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_above_2_kids.png" alt="Appendix Figure A4g: Number of Children" />
<figcaption aria-hidden="true">Appendix Figure A4g: Number of Children</figcaption>
</figure>
<figure id="fig_child_in_city">
<img src="https://shavner.github.io/papers/home-care-subsidies/img/leniency_scatter_same_city.png" alt="Appendix Figure A4h: Child in Same City" />
<figcaption aria-hidden="true">Appendix Figure A4h: Child in Same City</figcaption>
</figure>
<div class="minipage">
<p><em>Notes:</em> The figure illustrates the correlation in evaluator leniency across different partitions of the sample into subgroups. Each point represents one evaluator. In each facet, the scatterplot displays evaluators’ average leniency for two subgroups corresponding to one characteristic, plotted on the horizontal and vertical axes.</p>
</div>
<figcaption>Appendix Figure A4: Evaluator Leniency by Applicant’s Characteristics</figcaption>
</figure>

</div>

## References

<div id="refs" class="references csl-bib-body hanging-indent" role="list">

<div id="ref-aizer2015juvenile" class="csl-entry" role="listitem">

Aizer, Anna, and Joseph J Doyle Jr. 2015. “Juvenile Incarceration, Human Capital, and Future Crime: Evidence from Randomly Assigned Judges.” *The Quarterly Journal of Economics* 130 (2): 759–803.

</div>

<div id="ref-anwar2012impact" class="csl-entry" role="listitem">

Anwar, Shamena, Patrick Bayer, and Randi Hjalmarsson. 2012. “The Impact of Jury Race in Criminal Trials.” *The Quarterly Journal of Economics* 127 (2): 1017–55.

</div>

<div id="ref-bakx2020better" class="csl-entry" role="listitem">

Bakx, Pieter, Bram Wouterse, Eddy Van Doorslaer, and Albert Wong. 2020. “Better Off at Home? Effects of Nursing Home Eligibility on Costs, Hospitalizations and Survival.” *Journal of Health Economics* 73: 102354.

</div>

<div id="ref-barnay2016does" class="csl-entry" role="listitem">

Barnay, Thomas, and Sandrine Juin. 2016. “Does Home Care for Dependent Elderly People Improve Their Mental Health?” *Journal of Health Economics* 45: 149–60.

</div>

<div id="ref-Bhuller2018-wo" class="csl-entry" role="listitem">

Bhuller, Manudeep, Gordon B Dahl, Katrine V Loken, and Magne Mogstad. 2018. “Intergenerational Effects of Incarceration.” *AEA Papers and Proceedings* 108 (May): 234–40.

</div>

<div id="ref-bhuller2020incarceration" class="csl-entry" role="listitem">

Bhuller, Manudeep, Gordon B Dahl, Katrine V Løken, and Magne Mogstad. 2020. “Incarceration, Recidivism, and Employment.” *Journal of Political Economy* 128 (4): 1269–324.

</div>

<div id="ref-bolin2008your" class="csl-entry" role="listitem">

Bolin, Kristian, Björn Lindgren, and Petter Lundborg. 2008. “Your Next of Kin or Your Own Career?: Caring and Working Among the 50+ of Europe.” *Journal of Health Economics* 27 (3): 718–38.

</div>

<div id="ref-bonsang2009does" class="csl-entry" role="listitem">

Bonsang, Eric. 2009. “Does Informal Care from Children to Their Elderly Parents Substitute for Formal Care in Europe?” *Journal of Health Economics* 28 (1): 143–54.

</div>

<div id="ref-Chyn2024" class="csl-entry" role="listitem">

Chyn, Eric, Brigham Frandsen, and Emily C Leslie. 2024. *Examiner and Judge Designs in Economics: A Practitioner’s Guide*. No. w32348. National Bureau of Economic Research.

</div>

<div id="ref-coe2023family" class="csl-entry" role="listitem">

Coe, Norma B, Gopi Shah Goda, and Courtney Harold Van Houtven. 2023. “Family Spillovers and Long-Term Care Insurance.” *Journal of Health Economics* 90: 102781.

</div>

<div id="ref-dahl2014family" class="csl-entry" role="listitem">

Dahl, Gordon B, Andreas Ravndal Kostøl, and Magne Mogstad. 2014. “Family Welfare Cultures.” *The Quarterly Journal of Economics* 129 (4): 1711–52.

</div>

<div id="ref-danieli2023negative" class="csl-entry" role="listitem">

Danieli, Oren, Daniel Nevo, Itai Walk, Bar Weinstein, and Dan Zeltzer. 2023. “Negative Controls for Instrumental Variable Designs.” *arXiv Preprint arXiv:2312.15624*.

</div>

<div id="ref-dobbie2018effects" class="csl-entry" role="listitem">

Dobbie, Will, Jacob Goldin, and Crystal S Yang. 2018. “The Effects of Pre-Trial Detention on Conviction, Future Crime, and Employment: Evidence from Randomly Assigned Judges.” *American Economic Review* 108 (2): 201–40.

</div>

<div id="ref-doyle2007child" class="csl-entry" role="listitem">

Doyle Jr, Joseph J. 2007. “Child Protection and Child Outcomes: Measuring the Effects of Foster Care.” *American Economic Review* 97 (5): 1583–610.

</div>

<div id="ref-ettner1995impact" class="csl-entry" role="listitem">

Ettner, Susan L. 1995. “The Impact of ‘Parent Care’ on Female Labor Supply Decisions.” *Demography* 32 (1): 63–80.

</div>

<div id="ref-fontaine2009providing" class="csl-entry" role="listitem">

Fontaine, Romeo, Agnes Gramain, and Jérôme Wittwer. 2009. “Providing Care for an Elderly Parent: Interactions Among Siblings?” *Health Economics* 18 (9): 1011–29.

</div>

<div id="ref-frandsen2023judging" class="csl-entry" role="listitem">

Frandsen, Brigham, Lars Lefgren, and Emily Leslie. 2023. “Judging Judge Fixed Effects.” *American Economic Review* 113 (1): 253–77.

</div>

<div id="ref-fu2017spillover" class="csl-entry" role="listitem">

Fu, Rong, Haruko Noguchi, Akira Kawamura, Hideto Takahashi, and Nanako Tamiya. 2017. “Spillover Effect of Japanese Long-Term Care Insurance as an Employment Promotion Policy for Family Caregivers.” *Journal of Health Economics* 56: 103–12.

</div>

<div id="ref-Gaudet1932-ig" class="csl-entry" role="listitem">

Gaudet, Frederick J, George S Harris, John St, and W Charles. 1932. “Individual Differences in the Sentencing Tendencies of Judges.” *Am. Inst. Crim. L. & Criminology* 23: 811.

</div>

<div id="ref-gitlin2009long" class="csl-entry" role="listitem">

Gitlin, Laura N, Walter W Hauck, Marie P Dennis, Laraine Winter, Nancy Hodgson, and Sandy Schinfeld. 2009. “Long-Term Effect on Mortality of a Home Intervention That Reduces Functional Difficulties in Older Adults: Results from a Randomized Trial.” *Journal of the American Geriatrics Society* 57 (3): 476–81.

</div>

<div id="ref-hollingsworth2022does" class="csl-entry" role="listitem">

Hollingsworth, Bruce, Asako Ohinata, Matteo Picchio, and Ian Walker. 2022. “The Impacts of Free Universal Elderly Care on the Supply of Informal Care and Labour Supply.” *Oxford Bulletin of Economics and Statistics* 84 (4): 933–60.

</div>

<div id="ref-Imbens1994-fl" class="csl-entry" role="listitem">

Imbens, Guido W, and Joshua D Angrist. 1994. “Identification and Estimation of Local Average Treatment Effects.” *Econometrica* 62 (2): 467.

</div>

<div id="ref-iom2008retooling" class="csl-entry" role="listitem">

Institute of Medicine. 2008. *Retooling for an Aging America: Building the Health Care Workforce*. The National Academies Press.

</div>

<div id="ref-Johnson2021-mu" class="csl-entry" role="listitem">

Johnson, Richard W, Melissa M Favreault, Judith Dey, William Marton, and Lauren Andreson. 2021. *Most Older Adults Are Likely to Need and Use Long-Term Services and Support*. ASPE.

</div>

<div id="ref-johnson2006impact" class="csl-entry" role="listitem">

Johnson, Richard W, and Anthony T Lo Sasso. 2006. “The Impact of Elder Care on Women’s Labor Supply.” *INQUIRY: The Journal of Health Care Organization, Provision, and Financing* 43 (3): 195–210.

</div>

<div id="ref-kahneman2021noise" class="csl-entry" role="listitem">

Kahneman, Daniel, Olivier Sibony, and Cass R Sunstein. 2021. *Noise: A Flaw in Human Judgment*. Little, Brown.

</div>

<div id="ref-kling2006incarceration" class="csl-entry" role="listitem">

Kling, Jeffrey R. 2006. “Incarceration Length, Employment, and Earnings.” *American Economic Review* 96 (3): 863–76.

</div>

<div id="ref-lei2022long" class="csl-entry" role="listitem">

Lei, Xiaoyan, Chen Bai, Jingpeng Hong, and Hong Liu. 2022. “Long-Term Care Insurance and the Well-Being of Older Adults and Their Families: Evidence from China.” *Social Science & Medicine* 296: 114745.

</div>

<div id="ref-loken2017lifting" class="csl-entry" role="listitem">

Løken, Katrine V, Shelly Lundberg, and Julie Riise. 2017. “Lifting the Burden Formal Care of the Elderly and Labor Supply of Adult Children.” *Journal of Human Resources* 52 (1): 247–71.

</div>

<div id="ref-massner2023does" class="csl-entry" role="listitem">

Massner, Patrizia, and Jens Wikström. 2024. *Should Elder Care Be Subsidized? Theory and Evidence from Sweden*.

</div>

<div id="ref-nia2021" class="csl-entry" role="listitem">

National Institute on Aging. 2021. *What Is Long Term Care?*

</div>

<div id="ref-Nilsen2021-iv" class="csl-entry" role="listitem">

Nilsen, Ella. 2021. *Biden’s Plan to Invest \$400 Billion to Make Long-Term Care Cheaper Is Really Popular*. <a href="https://www.vox.com/2021/4/15/22383587/biden-american-jobs-plan-long-term-care" class="uri">Https://www.vox.com/2021/4/15/22383587/biden-american-jobs-plan-long-term-care</a>.

</div>

<div id="ref-perdrix2022does" class="csl-entry" role="listitem">

Perdrix, Elsa, and Quitterie Roquebert. 2022. “Does the Amount of Formal Care Affect Informal Care? Evidence Among over-60s in France.” *The European Journal of Health Economics*, 1–13.

</div>

<div id="ref-boi2018ltc" class="csl-entry" role="listitem">

Rosen, Maya Haran, Gilad Cohen Kovacs, and Tamar Ramot-Nyska. 2018. *Long Term Care in Israel*.

</div>

<div id="ref-shen2023benefits" class="csl-entry" role="listitem">

Shen, Karen. 2024. “Who Benefits from Public Financing of Home-Based Long Term Care? Evidence from Medicaid.” *Journal of Public Economics* 236: 105151.

</div>

<div id="ref-spillman2021" class="csl-entry" role="listitem">

Spillman, B. C., E. H. Allen, and M. Favreault. 2021. *Informal Caregiver Supply and Demographic Changes: Review of the Literature*. Office of the Assistant Secretary for Planning; Evaluation.

</div>

<div id="ref-van2013effect" class="csl-entry" role="listitem">

Van Houtven, Courtney Harold, Norma B Coe, and Meghan M Skira. 2013. “The Effect of Informal Care on Work and Wages.” *Journal of Health Economics* 32 (1): 240–52.

</div>

<div id="ref-van2004informal" class="csl-entry" role="listitem">

Van Houtven, Courtney Harold, and Edward C Norton. 2004. “Informal Care and Health Care Use of Older Adults.” *Journal of Health Economics* 23 (6): 1159–80.

</div>

</div>

[^1]: Yuval Ofek-Shanny: Friedrich-Alexander-Universität Erlangen-Nürnberg School of Business Economics and Society. Yuval.Ofek-Shanny@fau.de. Avner Strulov-Shlain: University of Chicago Booth School of Business. avner.strulov-shlain@chicagobooth.edu. Dan Zeltzer: Tel Aviv University Berglas School of Economics. dzeltzer@tauex.tau.ac.il. Shai Gilat provided outstanding research assistance. We thank Oren Danieli, Evan Rose, and Yotam Shem-Tov for their helpful comments and suggestions. We thank the Israeli Social Security Administration for data access and financial support for this project. Opinions expressed in this study represent only the authors and not the Administration. Strulov-Shlain acknowledges support from the Willard Graham Research Fund at Chicago Booth. Zeltzer acknowledges support from the Foerder Institute for Economic Research and the Pinhas Sapir Center for Development at Tel Aviv University.

[^2]: Caregivers assume many different responsibilities, including support with activities of daily living (ADLs, typically bathing, dressing, eating, toileting, and transferring; these activities are also used to assess physical functionality and formal care eligibility). Caregivers may also assist with instrumental activities of daily living (IADL, such as shopping, meal preparation, money management, light housework, and laundry), with health care management, and with monitoring of health status.

[^3]: <span class="citation" cites="gitlin2009long">Gitlin et al. (<a href="#ref-gitlin2009long" role="doc-biblioref">2009</a>)</span> find that increasing the independence of older adults contributed to elders’ health. In conversations with Geriatric specialists at the Israeli Ministry of Health, concerns were raised that formal care may reduce recipient independence by prioritizing task efficiency over engagement.

[^4]: <span id="Q:capped" data-label="Q:capped"></span>Subsidy criteria are uniform nationally, with district offices responsible only for implementation. Subsidies are need-based, and their budget is not capped.

[^5]: Subsidies for need levels 1, 2, and 3 cover 9.75, 19, and 22 weekly hours of home care, respectively. In practice, the vast majority of approved applications are eligible for Level 1—the basic level of support. Applicants with above-median income qualify for half the number of hours. <span id="Q:carehomes" data-label="Q:carehomes"></span>Eligibility for other government-funded long-term care arrangements, such as comprehensive long-term care in health, is determined by a different government agency and is based on far more stringent functional and financial criteria that do not apply to most cases at the focus of this current study.

[^6]: During the study period, 98.2% of subsidy recipients used the benefit for home care services, with the vast majority relying on agency-provided caregiver services. Fewer than 5% of applicants received cash transfers, through a pilot program in three localities that allowed recipients to opt for cash in lieu of services. Applicants may choose the agency they work with but are not permitted to employ family members. Eligibility for a subsidy also reduces the hassle cost of hiring a foreign caregiver by automatically granting an employment authorization. Additional care hours beyond those subsidized may be purchased out-of-pocket. These same agencies also serve applicants who do not qualify for financial support, although uptake among non-eligible individuals is likely significantly lower given the cost of care (we do not have data on privately funded home-based care). In addition to subsidized home care, the benefit may also be used for other services, including medical alert systems, laundry services, and transportation, though such use is de minimis. For details, see <https://www.btl.gov.il/Publications/Skira_shnatit/2012/Pages/default.aspx> (in Hebrew).

[^7]: Children who are born in Israel are registered on their parents file at birth. Even though 85.1% of applicants were not born in Israel themselves, 72% of linked children were born in Israel. Data on children might be missing for people who immigrated with already-adult children, but unlikely missing for people who immigrated with children under 18 since there are significant tax benefits for having children. See Table 1 for the distribution of the number of children.

[^8]: We use robust standard errors <span class="citation" cites="Chyn2024">(<a href="#ref-Chyn2024" role="doc-biblioref">Chyn et al. 2024</a>)</span>.

[^9]: We confirmed that results are robust to using alternative approaches.

[^10]: This is a very real possibility in the eyes of geriatric specialists we consulted. For example, <span class="citation" cites="gitlin2009long">Gitlin et al. (<a href="#ref-gitlin2009long" role="doc-biblioref">2009</a>)</span> find that randomized intervention aimed at increasing the independence of older adults at home reduced mortality after two years by 7.6 percentage points. The largest effect—11.5 percentage points—was for participants defined ex-ante as moderate mortality risk. This group might be similar to our borderline recipients. In our context, the key concern is that formal workers may not take into account the value of engaging disabled individuals. It may seem simpler and safer to substitute for the care recipients, even in tasks they are able to do, with the result being a deterioration of fitness by the subsidized recipients.
