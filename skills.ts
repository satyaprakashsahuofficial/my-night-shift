import { defineSkill } from "@future-agi/omega-core";

export const scaffoldSkills = [
  defineSkill({
    name: "scholarship-eligibility-evaluation",
    version: "1.0.0",
    description: "Evaluates user profiles against structured government scholarship criteria with confidence scores and official source links in English, Hindi, or Hinglish.",
    instructions: "When evaluating scholarship eligibility, parse user constraints (income, caste, state, course, category, disability status), match against criteria on NSP and state portals, calculate confidence scores, and cite official source links.",
    metadata: { source: "Aidex builder", preview: true }
  }),
  defineSkill({
    name: "document-checklist-generator",
    version: "1.0.0",
    description: "Generates personalized document checklists and deadline-aware application preparation plans for Indian government scholarships.",
    instructions: "When generating document checklists and application plans, identify mandatory versus conditional documents (Aadhaar, income certificate, caste certificate, fee receipt, marksheets) and outline milestone timelines leading up to scholarship deadlines.",
    metadata: { source: "Aidex builder", preview: true }
  }),
  defineSkill({
    name: "approval-aware-execution",
    version: "1.0.0",
    description: "Ensures explicit user approval is obtained before any consequential action such as submitting or exporting scholarship application data.",
    instructions: "Before executing any consequential action like submitting data or exporting applications, invoke approval_request and wait for explicit confirmation.",
    metadata: { source: "Aidex builder", preview: true }
  })
];
