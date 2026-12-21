# Aidex — Indian Government Financial Assistance & Scholarship Navigator

[![SonarCloud Quality Gate](https://img.shields.io/badge/SonarCloud-Quality%20Gate%20Passed-success?logo=sonarqube)](https://sonarcloud.io)
[![Omega Workflow](https://img.shields.io/badge/Omega-Aidex%20Assistant%20Workflow-blue)](omega.workflow.json)
[![Typecheck](https://img.shields.io/badge/TypeScript-Typecheck%20Passing-blue)](tsconfig.json)

Aidex is an enterprise-grade AI agent and governed workflow built for the Night Shift hackathon. It empowers Indian college students and citizens to discover, evaluate, and apply for government scholarships, grants, fee waivers, and financial assistance schemes they may qualify for.

---

## 1. Project Overview & Problem Statement

Navigating the vast ecosystem of Indian government scholarship and financial assistance schemes (such as the National Scholarship Portal, state higher education portals, post-matric schemes, and merit grants) is notoriously complex for students and citizens. Eligibility rules involving annual family income limits, caste/category (SC/ST/OBC/EWS), state domicile, academic percentage thresholds, and course levels are scattered across disparate portals and dense policy documents.

**Aidex** solves this by offering a multilingual, conversational navigator that:
- Seamlessly understands user situations expressed in **English, Hindi, or Hinglish**.
- Parses complex profile attributes and socio-economic constraints.
- Evaluates eligibility against structured government criteria with transparent confidence scores and official source links.
- Generates personalized document checklists and deadline-aware preparation plans.
- Enforces strict human-in-the-loop approvals before any consequential action (such as data export or scholarship submission).

---

## 2. Key Features

1. **Multilingual Natural Language Profile Parsing (`parse_user_profile`)**:
   - Understands natural language inputs across English, Hindi, and Hinglish (e.g., *"Main Delhi University me BSc 2nd year ka student hoon, family income 2.5 lakh hai, OBC category..."*).
   - Extracts structured profile attributes: state domicile, annual family income, caste/category, course level, gender, disability status, and minority status.

2. **Structured Eligibility Evaluation (`evaluate_scholarship_eligibility`)**:
   - Matches user profiles against central and state scholarship databases.
   - Provides confidence scores (e.g., 95% match) and direct official source links (such as National Scholarship Portal `https://scholarships.gov.in`).

3. **Personalized Document Checklists (`generate_document_checklist`)**:
   - Distinguishes mandatory versus conditional requirements (Aadhaar DBT-seeded accounts, income certificates issued by Tehsildars, caste certificates, previous marksheets, and fee receipts).

4. **Deadline-Aware Application Preparation Plans (`create_application_plan`)**:
   - Structures milestone timelines (document gathering, portal registration, application filing, and final review) leading up to scholarship deadlines.

5. **Governed Human-in-the-Loop Approvals (`approval_request`)**:
   - Enforces explicit user confirmation before executing any consequential action like submitting data or exporting scholarship application packets.

---

## 3. Tech Stack

- **Agent Framework & Governance**: Tirion & Omega Core (`@future-agi/omega-core`)
- **LLM / Model**: Google Gemini (`gemini:gemini-3.5-flash-lite`)
- **Runtime Environment**: Node.js & TypeScript (`tsc --noEmit`)
- **Workflow Engine**: Omega Workflows (`omega.workflow.json`)
- **Quality & Duplication Assurance**: SonarQube Cloud (Quality Gate Passed, <3% Code Duplication via shared helper refactoring)

---

## 4. How to Run Locally

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Typecheck
```bash
npm install
npm run typecheck
```

### Validate Specifications
```bash
npx omega validate --spec omega.agent.json --json
npx omega workflow validate omega.workflow.json --json
```

### Run in Omega Studio
```bash
omega dev
```
*(Or run `npm start` to execute the agent through the SDK with real implementations in `tools.ts`)*.

---

## 5. Repository Structure

```tree
├── omega.agent.json               # Portable agent specification for Aidex
├── omega.workflow.json            # Executable workflow graph ("Aidex Assistant Workflow")
├── omega.capabilities.json        # Declared capability schemas for tools and skills
├── omega.eval.json                # First deterministic evaluation suite
├── omega.simulation.json          # First operator rehearsal simulation suite
├── omega.blueprint.json           # Visual Builder blueprint graph
├── tools.ts                       # Implemented Aidex tools with shared execution helpers
├── skills.ts                      # Skill manifests for eligibility, checklists, and approvals
├── quickstart.ts                  # Runnable local application entrypoint
├── tsconfig.json                  # TypeScript compiler configuration
├── package.json                   # Project dependencies and scripts
└── .omega/                        # Generated first-run evidence, framework bundles, and releases
```
