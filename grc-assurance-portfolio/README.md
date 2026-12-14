# Northbridge Insurance | Information security risk and control assurance

**Author:** Samuel Addo-Boamah  
**Project type:** Independent simulated GRC portfolio case study. All organisations, records, scores, evidence and findings are fictional. No employer or client information is used.

## Overview

A risk-based assurance exercise for a fictional UK insurer, covering identity, patching, vulnerabilities, change management, recovery and supplier assurance. The project demonstrates risk assessment, control design and operating effectiveness, evidence traceability, issue management and management reporting.

## Run locally

Open `index.html` in a browser. No dependencies, backend or credentials required. Use the navigation, filters and linked record IDs to explore the case. The snapshot is fixed at 14 December 2026 for reproducibility.

## Publish on GitHub Pages

1. Create a repository named `grc-assurance-portfolio` and upload the extracted files to its root.
2. Open Settings > Pages. Select Deploy from a branch, then `main` and `/ (root)`.
3. Open the URL GitHub displays after deployment. Public publishing is optional; check repository visibility before publishing.

## Results

- 6 risks; 3 above the illustrative appetite threshold of 12.
- 6 controls; 65 synthetic sample records, 11 exceptions.
- 4 open or in-progress findings; 1 overdue action.
- Target scores represent planned outcomes, not achieved reductions.

## Repository map

- `index.html`, `data.js`: read-only interactive dashboard.
- `data/`: CSV risk register, control register, test workpapers and findings.
- `docs/assurance-case.md`: detailed test plan and presentation guide.
- `build.py`: reproducible synthetic data generator. Edit the generator and run `python build.py` to regenerate CSV and JavaScript data.
- `validate.py`: consistency and KPI checks, run `python validate.py`.

## Limitations

The control mappings reference selected ISO/IEC 27001:2022 Annex A identifiers; this is not a complete ISMS assessment, legal compliance determination or certification audit. Sampling populations, design conclusions and scoring assumptions are illustrative. No live system evidence or completed remediation is claimed. Browser dashboard is read-only, with no authentication or persistent editing.
