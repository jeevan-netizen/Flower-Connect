# Research Paper Foundation — FlowerConnect

**Status:** Working framing and initial focused literature scan, prepared 2026-12-01. This is not a systematic review, and no new participant study has been conducted.

## 1. Proposed paper scope

### Working title

**Design and Technical Evaluation of a Hyperlocal Flower Marketplace Integrating Local Florist Discovery, Scheduled Ordering, and Farmer–Florist Workflows**

### Paper type and claim

Position the paper as a **system design, implementation, and evaluation study**. The defensible contribution is the design and technical integration of a role-based marketplace prototype for customers, florists, farmers, and administrators. Evaluate its task usability and technical behavior before making claims about user benefit, business impact, or superiority to existing platforms.

Do not claim that online flower marketplaces or local-florist discovery are novel. Prior work studies floral e-marketplaces and online flower-shop business models, and commercial platforms already connect customers to local florists for same-day delivery. The research gap should be framed as a **specific integration and evaluation question**, especially in the Bengaluru/Indian local-florist context, rather than the absence of local-florist platforms.

### In-scope system

- Area-based florist discovery and product search using configured service locations and centroid-based distance estimates.
- Florist product, inventory, order, and scheduled-slot workflows.
- Customer cart, checkout, order tracking, and payment-status flows.
- Farmer–florist links, deposits, collections, and passbooks, as the integrated supply-side workflow.
- Role-based controls and the implementation architecture (React/TypeScript, Spring Boot/Java, MySQL, Flyway).

### Boundaries to state

FlowerConnect does not use GPS or doorstep-level geocoding; location is estimated from service-area centroids. Online payment is simulated outside production; there is no live payment processor or actual payout. Do not imply delivery fleet optimization or field deployment. Scope the evaluation to the tested prototype and its declared environment.

## 2. Related work and positioning

This focused scan includes 15 sources (14 scholarly works and one commercial example) across floral e-marketplaces and consumer research, local commerce and digital adoption, location-aware search, inventory visibility, and delivery scheduling. It is enough to strengthen the positioning, but it is not an exhaustive or systematic review.

| Work | What it studies | Implication for FlowerConnect |
|---|---|---|
| Lee and Li (2006), *Key factors in forming an e-marketplace: An empirical analysis* | A floral-industry e-marketplace, with retailer–marketplace processes including urgent orders, order accuracy, and processing efficiency. | Floral e-marketplaces have prior research. Position FlowerConnect around its present-day local retail and integrated workflow scope, not as the first flower e-marketplace. |
| Rombach and Bitsch (2016), *A typology of online flower shops on the German market* | Interviews and content analysis of online flower shops; identifies multiple business models, including physical florists using web sales and networks that route orders to local shops. | Local florist participation and online flower ordering are established models. Compare FlowerConnect’s service-area discovery, stock-aware checkout, and farmer-side ledger to the studied models. |
| Rundel, Salemink, and Haartsen (2024), *The potential of local online shopping platforms for villages and small and medium-sized towns* | Three local platform initiatives; examines benefits, local conditions, digital adoption, and the ongoing effort needed to sustain platforms. | Platform success depends on local context and operations, not only software. FlowerConnect’s current prototype does not establish economic or adoption impact. |
| Misra et al. (2022), *Factors impacting behavioural intentions to adopt the electronic marketplace: findings from small businesses in India* | Survey of 150 sellers in tier-II/III Indian cities; studies marketplace adoption factors such as performance and effort expectancy. | Supports the relevance of the Indian small-seller context, but does not establish florist-specific needs or evaluate FlowerConnect. |
| Yang, Cheng, and Dia (2008), *A location-aware recommender system for mobile shopping environments* | Implements and evaluates location-aware vendor recommendations using synthetic and empirical data. | Location-aware commerce is not itself a new contribution. FlowerConnect uses service-area eligibility and distance estimates rather than a personalized GPS recommender; explain this distinction. |
| Schettler, Rombach, and Bitsch (2016), *Perceived advantages and barriers of buying cut flowers online* | Focus groups explore what customers value and what concerns them when buying cut flowers online, including sensory assessment and service. | Flower ordering has category-specific trust and product-assessment concerns; the prototype should be evaluated against these needs rather than generic e-commerce usability alone. |
| Upadhyaya, Mohan, and Karantha (2017), *Determinants of B2B E-Marketplace Adoption: An Empirical Study of Indian Small Firms* | Empirical study of organizational and marketplace factors associated with adoption among Indian small firms. | Adds Indian MSME adoption context for florist/farmer participation; it does not establish adoption by florists or farmers specifically. |
| Amorim et al. (2024), *Customer Preferences for Delivery Service Attributes in Attended Home Delivery* | Studies customer selection of delivery time slots and the role of speed, precision, and timing. | Supports treating delivery slots as a customer-facing choice; FlowerConnect's current scheduled-order flow needs evaluation with intended users. |
| Kedia et al. (2024), *Modelling Consumers’ Preferences for Time-Slot Based Home Delivery of Goods Bought Online* | Survey of 355 Christchurch residents on preferred online delivery windows. | Scheduled delivery preferences vary by context; findings from New Zealand cannot be assumed to represent Bengaluru customers. |
| Molitor, Daurer, Spann, and Manchanda (2023), *Digitizing local search: An empirical analysis of mobile search behavior in offline shopping* | Analyses more than 13 million mobile product-search sessions in relation to consumers' location and nearby stores. | Local discovery and proximity are established research topics. FlowerConnect's contribution is its service-area marketplace workflow, not location-aware search alone. |
| Rihn, Behe, Knuth, and Huddleston (2024), *Blooming Business: How Consumer Satisfaction Shapes Online Plant and Cut Flower Spending* | Survey of 1,290 consumers examining satisfaction, reviews, and online versus in-store plant and flower spending. | Provides flower-specific consumer evidence; it does not test local florist marketplaces or FlowerConnect's workflows. |
| Fotouhi and Miller-Hooks (2023), *Same-day delivery time-guarantee problem in online retail* | Models delivery-time promises and their trade-offs between customer purchase likelihood and fulfillment costs. | Delivery promises involve operational constraints. FlowerConnect does not optimize delivery capacity, so scheduled slots should be described as workflow support, not optimized delivery guarantees. |
| Ackva and Ulmer (2024), *Consistent routing for local same-day delivery via micro-hubs* | Operations-research study of coordinating local shops and shared same-day delivery schedules through micro-hubs. | Shows local-shop delivery coordination is already studied. FlowerConnect currently manages ordering and status workflows and does not solve routing or fleet allocation. |
| Thonipara et al. (2023), *Digital divide, craft firms’ websites and urban-rural disparities* | Web-scraping study of about 345,000 German small firms, documenting geographic differences in basic online presence. | Digital visibility can vary with place and firm context; this motivates the local seller setting but does not directly measure Indian florists. |
| BloomNation, *Same-day flower delivery* (commercial platform page) | Describes a marketplace connecting customers with local florists for same-day delivery. | A direct counterexample to any broad claim that local florist discovery and delivery are generally absent from flower platforms. It is a product source, not peer-reviewed evidence. |

### Revised provisional research gap

Prior research and commercial products already address floral e-marketplaces, online flower shopping, local florist networks, proximity-based search, small-business adoption, and delivery scheduling. The narrower positioning for FlowerConnect is an implementation and evaluation of one role-based prototype combining **service-area discovery, inventory-aware scheduled ordering, florist fulfilment, and farmer–florist ledger workflows** in the intended local context. This describes the system's integration and evaluation scope; the current scan does not prove that no prior system combines these features. A systematic review and feature-by-feature comparison are needed before claiming a research gap or novelty.

### Search and source limits

The scan was conducted using focused searches for floral e-marketplaces and consumer behavior, local online shopping, small-business marketplace adoption, location-aware search, and delivery scheduling. It was not a protocol-driven systematic review: databases, search strings, date limits, screening rules, and full-text eligibility criteria were not fixed. Expand it before submission, include the target institution’s required citation style, and verify each full text and bibliographic record.

## 3. Research questions and measures

The following questions are suitable for an implementation paper. RQ2 and RQ3 require new evaluation work; existing automated checks alone do not answer them.

### RQ1 — Workflow coverage and correctness

**How completely and correctly does the FlowerConnect prototype support the defined customer, florist, and farmer workflows for local discovery, scheduled flower ordering, fulfilment, and farmer–florist ledger coordination?**

**Measures:**

- Predefine a set of critical tasks and expected outcomes for each role.
- Report task outcomes as pass/fail against acceptance criteria, including ownership boundaries, stock/slot validation, order-state transitions, and ledger balance updates.
- Cite automated unit, integration, and end-to-end evidence separately; do not treat a UI screenshot as proof of backend correctness.
- Report test totals with command, date, commit, and environment, after reconciling the conflicting totals in the existing report notes.

### RQ2 — Usability of critical role tasks

**Can intended customers, florists, and farmers complete the prototype’s critical tasks effectively and with acceptable perceived usability?**

**Proposed protocol and measures:**

- Run a small formative task-based study with participants representing the customer, florist, and farmer roles. Define recruitment, inclusion criteria, consent, and the study script before collecting data; report the sample as a convenience sample if that is how it is recruited.
- Example tasks: find an eligible florist and an available product; choose an address and delivery slot and complete checkout; update stock and advance an order; inspect a farmer passbook and submit a collection request.
- Record task completion rate, completion time, critical/non-critical errors, requests for assistance, and post-task feedback.
- Administer the System Usability Scale (SUS) after the tasks and report the score and calculation method. With a small convenience sample, treat results as descriptive formative evidence, not a population estimate.
- Do not create or use real payment transactions; the online payment path is simulated in this system.

### RQ3 — Technical behavior under stated workloads

**How does the prototype’s API latency, error rate, and database query behavior change as catalog and order workload increases?**

**Measures:**

- Define reproducible dataset sizes and request mixes for discovery/search, cart/quote, order lists, and passbook reads. Include the current demo scale as a baseline and larger synthetic datasets.
- For each workload, report environment and versions, warm-up and run duration, concurrent users/requests, throughput, p50/p95 latency, HTTP error rate, and relevant database query counts or query plans.
- Compare results across dataset sizes and identify which indexes are actually used. Do not extrapolate production capacity from the existing small seeded dataset or EXPLAIN plans alone.
- Existing evidence in `docs/performance.md` covers query-count reductions and EXPLAIN at demo scale; it does not yet answer this scaled API-load question.

## References

1. Lee, T.-R., & Li, J.-M. (2006). Key factors in forming an e-marketplace: An empirical analysis. *Electronic Commerce Research and Applications, 5*(2), 105–116. https://doi.org/10.1016/j.elerap.2005.10.004
2. Rombach, M., & Bitsch, V. (2016). A typology of online flower shops on the German market. *Acta Horticulturae, 1132*, 127–133. https://doi.org/10.17660/ActaHortic.2016.1132.17
3. Rundel, C., Salemink, K., & Haartsen, T. (2024). The potential of local online shopping platforms for villages and small and medium-sized towns. *Journal of Rural Studies, 112*, 103422. https://doi.org/10.1016/j.jrurstud.2024.103422
4. Misra, R., Mahajan, R., Singh, N., Khorana, S., & Rana, N. P. (2022). Factors impacting behavioural intentions to adopt the electronic marketplace: Findings from small businesses in India. *Electronic Markets, 32*, 1639–1660. https://doi.org/10.1007/s12525-022-00578-4
5. Yang, W.-S., Cheng, H.-C., & Dia, J.-B. (2008). A location-aware recommender system for mobile shopping environments. *Expert Systems with Applications, 34*(1), 437–445. https://doi.org/10.1016/j.eswa.2006.09.033
6. Schettler, C., Rombach, M., & Bitsch, V. (2016). Perceived advantages and barriers of buying cut flowers online. *Acta Horticulturae, 1132*, 9–16. https://doi.org/10.17660/ActaHortic.2016.1132.2
7. Upadhyaya, P., Mohan, P., & Karantha, M. P. (2017). Determinants of B2B E-Marketplace Adoption: An Empirical Study of Indian Small Firms. *International Journal of E-Business Research, 13*(4), 55–69. https://doi.org/10.4018/IJEBR.2017100104
8. Amorim, P., DeHoratius, N., Eng-Larsson, F., & Martins, S. (2024). Customer Preferences for Delivery Service Attributes in Attended Home Delivery. *Management Science, 70*(11), 7559–7578. https://doi.org/10.1287/mnsc.2020.01274
9. Kedia, A., Abudayyeh, D., Kusumastuti, D., & Nicholson, A. (2024). Modelling Consumers’ Preferences for Time-Slot Based Home Delivery of Goods Bought Online: An Empirical Study in Christchurch. *Logistics, 8*(2), 47. https://doi.org/10.3390/logistics8020047
10. Molitor, D., Daurer, S., Spann, M., & Manchanda, P. (2023). Digitizing local search: An empirical analysis of mobile search behavior in offline shopping. *Decision Support Systems, 174*, 114018. https://doi.org/10.1016/j.dss.2023.114018
11. Rihn, A. L., Behe, B. K., Knuth, M., & Huddleston, P. (2024). Blooming Business: How Consumer Satisfaction Shapes Online Plant and Cut Flower Spending. *HortTechnology, 34*(4), 481–484. https://doi.org/10.21273/HORTTECH05427-24
12. Fotouhi, H., & Miller-Hooks, E. (2023). Same-day delivery time-guarantee problem in online retail. *Communications in Transportation Research, 3*, 100105. https://doi.org/10.1016/j.commtr.2023.100105
13. Ackva, C., & Ulmer, M. W. (2024). Consistent routing for local same-day delivery via micro-hubs. *OR Spectrum, 46*, 375–409. https://doi.org/10.1007/s00291-023-00735-x
14. Thonipara, A., Sternberg, R., Proeger, T., & Haefner, L. (2023). Digital divide, craft firms’ websites and urban-rural disparities—empirical evidence from a web-scraping approach. *Review of Regional Research, 43*, 69–99. https://doi.org/10.1007/s10037-022-00170-5
15. BloomNation. (n.d.). *Same-day flower delivery*. https://www.bloomnation.com/same-day-flower-delivery/
