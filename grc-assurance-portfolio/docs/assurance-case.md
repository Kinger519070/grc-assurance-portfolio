# Assurance case and interview demonstration

## 1. Scope and risk assessment

Northbridge Insurance is fictional. Its policy and claims systems depend on privileged identities, infrastructure, suppliers and recoverable information. Establish scope with system owners; consider confidentiality, integrity, availability, financial and customer impacts. The proposed assessment uses a 1–5 likelihood and impact scale and an appetite of 12. The risk owner is responsible for treatment and acceptance through approved governance. GRC provides challenge and assurance. These are scenario assumptions, not Ageas policies.

| Score | Illustrative classification |
|---|---|
| 1–7 | Low |
| 8–12 | Medium |
| 15–16 | High |
| 20–25 | Critical |

R01: Inadequate privileged access reviews could allow unnecessary administrative access, leading to unauthorised disclosure or changes to customer information. Inherent score 4×5=20; residual 3×5=15; target 2×5=10. The remaining exposure exceeds appetite. Existing preventative controls are assumed for the case, not independently tested.

## 2. Test plan: C01 privileged access review

Objective: verify that privileged access is periodically reviewed, authorised and removed when no longer required. Mapping: ISO/IEC 27001:2022 Annex A 8.2. Owner: IAM Manager. Frequency: quarterly. Proposed period: January–December 2026.

Design test: inspect procedure, scope, assigned responsibilities, frequency, approval criteria, exception handling and evidence retention; walk through the process with the owner. Adequate design is assumed for this simulation, pending actual evidence.

Operating test: request complete role inventory and review-event records; reconcile inventory to system exports, validate reporting period and scope, select high-risk roles and a representative selection of other roles; inspect access requests, continued-access approvals, review sign-offs and removal tickets. Test all four quarterly events when evidence is available. The supplied case simulates 25 account-level approval checks only; it does not establish that all review events were completed. Actual population size and sampling coverage are not verified. Do not extrapolate the sample rate to the population.

Pass criterion for supplied sample: documented continued-access approval. Results: 20 passes, 5 exceptions. Conclusion: partially effective in this simulated sample, subject to broader testing and severity assessment. Missing approval does not itself prove access was unauthorised.

## 3. Finding and treatment

F01: five sampled accounts lack documented continued-access approval. High severity is an illustrative assessment based on potential privileged access exposure. Root cause is unconfirmed; investigate ownership, incomplete inventory and inconsistent sign-off. Owner: IAM Manager. Due 21 December 2026. Review all privileged assignments, confirm business need, remove unnecessary access, and enforce documented sign-off. Retest using fresh exports, signed review evidence and removal records. Keep the finding open until sufficient evidence is obtained; reassess residual risk with the owner.

## 4. Additional testing plans

- C02: reconcile patch inventory to asset scope; inspect critical patch deployment dates against fictional 14-day SLA and approved exceptions.
- C03: validate scan coverage, inspect vulnerability age and ticket closure against fictional 15-day SLA; require rescan evidence where appropriate.
- C04: sample production changes; inspect approval and test evidence before implementation.
- C05: inspect quarterly recovery test records and verify successful restoration; investigate missing evidence. Missing evidence does not prove recovery failed.
- C06: sample critical suppliers; inspect completed due diligence and finding tracking; verify evidence freshness and scope.

## 5. Five-minute presentation

1. Overview (45 seconds): explain the fictional insurer, scope and assurance goals; show the three risks above appetite and overdue action.
2. Risk register (60 seconds): open R01; explain inherent, residual and target exposure and who owns the treatment decision.
3. Control register (60 seconds): follow C01; distinguish design from operation, and explain test criteria and population validation.
4. Test evidence (60 seconds): filter C01 to Fail; explain the five approval exceptions, evidence limits and why missing approval requires investigation.
5. Findings (60 seconds): open F01; explain accountable owner, deadline, corrective action and independent retest. Show overdue patch finding and escalation.
6. Close (15 seconds): explain management reporting and how the same lifecycle could support a real assurance programme, subject to its methodology and regulatory requirements.

Suggested opening: “I built this independent portfolio case study to demonstrate how I would connect information security risks, control testing, remediation and management reporting in an insurance environment. The records are synthetic, so I can demonstrate the method without disclosing employer information.”
