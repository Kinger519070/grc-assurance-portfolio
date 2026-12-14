const DATA = {
  "risks": [
    {
      "id": "R01",
      "title": "Excessive privileged access",
      "owner": "IAM Manager",
      "inherent_likelihood": 4,
      "inherent_impact": 5,
      "residual_likelihood": 3,
      "residual_impact": 5,
      "target_likelihood": 2,
      "target_impact": 5,
      "control_id": "C01",
      "response": "Mitigate"
    },
    {
      "id": "R02",
      "title": "Delayed critical security patches",
      "owner": "IT Operations",
      "inherent_likelihood": 4,
      "inherent_impact": 5,
      "residual_likelihood": 3,
      "residual_impact": 4,
      "target_likelihood": 2,
      "target_impact": 4,
      "control_id": "C02",
      "response": "Mitigate"
    },
    {
      "id": "R03",
      "title": "Unresolved critical vulnerabilities",
      "owner": "Security Operations",
      "inherent_likelihood": 4,
      "inherent_impact": 5,
      "residual_likelihood": 4,
      "residual_impact": 4,
      "target_likelihood": 2,
      "target_impact": 4,
      "control_id": "C03",
      "response": "Mitigate"
    },
    {
      "id": "R04",
      "title": "Unauthorised production changes",
      "owner": "Change Manager",
      "inherent_likelihood": 3,
      "inherent_impact": 5,
      "residual_likelihood": 2,
      "residual_impact": 4,
      "target_likelihood": 2,
      "target_impact": 4,
      "control_id": "C04",
      "response": "Monitor"
    },
    {
      "id": "R05",
      "title": "Failed recovery of policy systems",
      "owner": "Resilience Manager",
      "inherent_likelihood": 4,
      "inherent_impact": 5,
      "residual_likelihood": 3,
      "residual_impact": 5,
      "target_likelihood": 2,
      "target_impact": 5,
      "control_id": "C05",
      "response": "Mitigate"
    },
    {
      "id": "R06",
      "title": "Supplier security failure",
      "owner": "Supplier Risk Manager",
      "inherent_likelihood": 4,
      "inherent_impact": 5,
      "residual_likelihood": 2,
      "residual_impact": 5,
      "target_likelihood": 2,
      "target_impact": 5,
      "control_id": "C06",
      "response": "Monitor"
    }
  ],
  "controls": [
    {
      "id": "C01",
      "title": "Quarterly privileged access review",
      "risk_id": "R01",
      "iso27001_annex_a": "8.2",
      "frequency": "Quarterly",
      "owner": "IAM Manager",
      "objective": "All privileged assignments reviewed and approved; unnecessary access removed.",
      "evidence_required": "Access inventory, review sign-off, removal tickets"
    },
    {
      "id": "C02",
      "title": "Critical patch compliance",
      "risk_id": "R02",
      "iso27001_annex_a": "8.8",
      "frequency": "Monthly",
      "owner": "IT Operations",
      "objective": "Critical patches applied within 14 days or approved exception.",
      "evidence_required": "Patch inventory, deployment timestamps, exception register"
    },
    {
      "id": "C03",
      "title": "Vulnerability remediation",
      "risk_id": "R03",
      "iso27001_annex_a": "8.8",
      "frequency": "Monthly",
      "owner": "Security Operations",
      "objective": "Critical vulnerabilities resolved within 15 days or approved exception.",
      "evidence_required": "Scan exports, tickets, exception register"
    },
    {
      "id": "C04",
      "title": "Production change approval",
      "risk_id": "R04",
      "iso27001_annex_a": "8.32",
      "frequency": "Per change",
      "owner": "Change Manager",
      "objective": "Production changes approved and tested before implementation.",
      "evidence_required": "Change tickets, approvals, test records"
    },
    {
      "id": "C05",
      "title": "Recovery testing",
      "risk_id": "R05",
      "iso27001_annex_a": "8.13",
      "frequency": "Quarterly",
      "owner": "Resilience Manager",
      "objective": "Quarterly restore test demonstrates successful recovery.",
      "evidence_required": "Restore test report, timestamps, sign-off"
    },
    {
      "id": "C06",
      "title": "Supplier security assurance",
      "risk_id": "R06",
      "iso27001_annex_a": "5.19, 5.22",
      "frequency": "Annual",
      "owner": "Supplier Risk Manager",
      "objective": "Critical suppliers assessed and findings tracked.",
      "evidence_required": "Due diligence records, assurance reports, action log"
    }
  ],
  "tests": [
    {
      "id": "E-C01-01",
      "control_id": "C01",
      "item": "C01-ITEM-01",
      "criterion": "Continued-access approval",
      "result": "Fail",
      "observation": "No documented continued-access approval",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-02",
      "control_id": "C01",
      "item": "C01-ITEM-02",
      "criterion": "Continued-access approval",
      "result": "Fail",
      "observation": "No documented continued-access approval",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-03",
      "control_id": "C01",
      "item": "C01-ITEM-03",
      "criterion": "Continued-access approval",
      "result": "Fail",
      "observation": "No documented continued-access approval",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-04",
      "control_id": "C01",
      "item": "C01-ITEM-04",
      "criterion": "Continued-access approval",
      "result": "Fail",
      "observation": "No documented continued-access approval",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-05",
      "control_id": "C01",
      "item": "C01-ITEM-05",
      "criterion": "Continued-access approval",
      "result": "Fail",
      "observation": "No documented continued-access approval",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-06",
      "control_id": "C01",
      "item": "C01-ITEM-06",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-07",
      "control_id": "C01",
      "item": "C01-ITEM-07",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-08",
      "control_id": "C01",
      "item": "C01-ITEM-08",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-09",
      "control_id": "C01",
      "item": "C01-ITEM-09",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-10",
      "control_id": "C01",
      "item": "C01-ITEM-10",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-11",
      "control_id": "C01",
      "item": "C01-ITEM-11",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-12",
      "control_id": "C01",
      "item": "C01-ITEM-12",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-13",
      "control_id": "C01",
      "item": "C01-ITEM-13",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-14",
      "control_id": "C01",
      "item": "C01-ITEM-14",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-15",
      "control_id": "C01",
      "item": "C01-ITEM-15",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-16",
      "control_id": "C01",
      "item": "C01-ITEM-16",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-17",
      "control_id": "C01",
      "item": "C01-ITEM-17",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-18",
      "control_id": "C01",
      "item": "C01-ITEM-18",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-19",
      "control_id": "C01",
      "item": "C01-ITEM-19",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-20",
      "control_id": "C01",
      "item": "C01-ITEM-20",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-21",
      "control_id": "C01",
      "item": "C01-ITEM-21",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-22",
      "control_id": "C01",
      "item": "C01-ITEM-22",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-23",
      "control_id": "C01",
      "item": "C01-ITEM-23",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-24",
      "control_id": "C01",
      "item": "C01-ITEM-24",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C01-25",
      "control_id": "C01",
      "item": "C01-ITEM-25",
      "criterion": "Continued-access approval",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-01",
      "control_id": "C02",
      "item": "C02-ITEM-01",
      "criterion": "Patch within 14 days or exception",
      "result": "Fail",
      "observation": "Patch overdue; no approved exception",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-02",
      "control_id": "C02",
      "item": "C02-ITEM-02",
      "criterion": "Patch within 14 days or exception",
      "result": "Fail",
      "observation": "Patch overdue; no approved exception",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-03",
      "control_id": "C02",
      "item": "C02-ITEM-03",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-04",
      "control_id": "C02",
      "item": "C02-ITEM-04",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-05",
      "control_id": "C02",
      "item": "C02-ITEM-05",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-06",
      "control_id": "C02",
      "item": "C02-ITEM-06",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-07",
      "control_id": "C02",
      "item": "C02-ITEM-07",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-08",
      "control_id": "C02",
      "item": "C02-ITEM-08",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-09",
      "control_id": "C02",
      "item": "C02-ITEM-09",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C02-10",
      "control_id": "C02",
      "item": "C02-ITEM-10",
      "criterion": "Patch within 14 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-01",
      "control_id": "C03",
      "item": "C03-ITEM-01",
      "criterion": "Remediation within 15 days or exception",
      "result": "Fail",
      "observation": "Critical item overdue; no approved exception",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-02",
      "control_id": "C03",
      "item": "C03-ITEM-02",
      "criterion": "Remediation within 15 days or exception",
      "result": "Fail",
      "observation": "Critical item overdue; no approved exception",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-03",
      "control_id": "C03",
      "item": "C03-ITEM-03",
      "criterion": "Remediation within 15 days or exception",
      "result": "Fail",
      "observation": "Critical item overdue; no approved exception",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-04",
      "control_id": "C03",
      "item": "C03-ITEM-04",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-05",
      "control_id": "C03",
      "item": "C03-ITEM-05",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-06",
      "control_id": "C03",
      "item": "C03-ITEM-06",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-07",
      "control_id": "C03",
      "item": "C03-ITEM-07",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-08",
      "control_id": "C03",
      "item": "C03-ITEM-08",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-09",
      "control_id": "C03",
      "item": "C03-ITEM-09",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C03-10",
      "control_id": "C03",
      "item": "C03-ITEM-10",
      "criterion": "Remediation within 15 days or exception",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-01",
      "control_id": "C04",
      "item": "C04-ITEM-01",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-02",
      "control_id": "C04",
      "item": "C04-ITEM-02",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-03",
      "control_id": "C04",
      "item": "C04-ITEM-03",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-04",
      "control_id": "C04",
      "item": "C04-ITEM-04",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-05",
      "control_id": "C04",
      "item": "C04-ITEM-05",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-06",
      "control_id": "C04",
      "item": "C04-ITEM-06",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-07",
      "control_id": "C04",
      "item": "C04-ITEM-07",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-08",
      "control_id": "C04",
      "item": "C04-ITEM-08",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-09",
      "control_id": "C04",
      "item": "C04-ITEM-09",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C04-10",
      "control_id": "C04",
      "item": "C04-ITEM-10",
      "criterion": "Prior approval and test evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C05-01",
      "control_id": "C05",
      "item": "C05-ITEM-01",
      "criterion": "Successful restore evidence",
      "result": "Fail",
      "observation": "Restore test evidence missing",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C05-02",
      "control_id": "C05",
      "item": "C05-ITEM-02",
      "criterion": "Successful restore evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C05-03",
      "control_id": "C05",
      "item": "C05-ITEM-03",
      "criterion": "Successful restore evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C05-04",
      "control_id": "C05",
      "item": "C05-ITEM-04",
      "criterion": "Successful restore evidence",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-01",
      "control_id": "C06",
      "item": "C06-ITEM-01",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-02",
      "control_id": "C06",
      "item": "C06-ITEM-02",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-03",
      "control_id": "C06",
      "item": "C06-ITEM-03",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-04",
      "control_id": "C06",
      "item": "C06-ITEM-04",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-05",
      "control_id": "C06",
      "item": "C06-ITEM-05",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    },
    {
      "id": "E-C06-06",
      "control_id": "C06",
      "item": "C06-ITEM-06",
      "criterion": "Assessment and action tracking",
      "result": "Pass",
      "observation": "Required evidence present in synthetic record",
      "provenance": "Synthetic"
    }
  ],
  "findings": [
    {
      "id": "F01",
      "control_id": "C01",
      "risk_id": "R01",
      "title": "Missing continued-access approvals",
      "severity": "High",
      "status": "Open",
      "owner": "IAM Manager",
      "due": "2026-12-21",
      "action": "Validate all privileged roles; remove unnecessary access; enforce review sign-off",
      "retest_criteria": "Fresh role export and signed review; verify removals"
    },
    {
      "id": "F02",
      "control_id": "C02",
      "risk_id": "R02",
      "title": "Overdue critical patches",
      "severity": "High",
      "status": "In progress",
      "owner": "IT Operations",
      "due": "2026-12-10",
      "action": "Resolve overdue patches and enforce exception escalation",
      "retest_criteria": "Fresh patch report and exception approvals"
    },
    {
      "id": "F03",
      "control_id": "C03",
      "risk_id": "R03",
      "title": "Critical vulnerabilities overdue",
      "severity": "High",
      "status": "Open",
      "owner": "Security Operations",
      "due": "2026-12-18",
      "action": "Resolve overdue items and implement SLA alerts",
      "retest_criteria": "Rescan and verify ticket timestamps"
    },
    {
      "id": "F04",
      "control_id": "C05",
      "risk_id": "R05",
      "title": "Missing recovery test evidence",
      "severity": "High",
      "status": "In progress",
      "owner": "Resilience Manager",
      "due": "2026-12-23",
      "action": "Perform documented recovery test and retain sign-off",
      "retest_criteria": "Observe restore or inspect fresh test report and sign-off"
    }
  ]
};
