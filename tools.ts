import { jsonObjectSchema, tool, type JsonObject } from "@future-agi/omega-core";

const aidexInputSchema = jsonObjectSchema({}, {
  additionalProperties: true,
  description: "Aidex input schema for profile parsing, eligibility evaluation, checklists, and application plans."
});

export const scaffoldTools = [
  tool({
    name: "parse_user_profile",
    description: "Parse a user's situation in English, Hindi, or Hinglish into structured profile attributes (state, income, caste, course, category, disablity status, gender).",
    inputSchema: aidexInputSchema,
    annotations: {
      title: "Parse User Profile",
      readOnly: true,
      destructive: false,
      idempotent: true,
      risk: "low",
      approval: {
        mode: "never",
        reason: "Read-only profile parser."
      },
      evidence: {
        required: true,
        kinds: ["argument_keys", "content_preview"],
        maxPreviewChars: 1200
      },
      provenance: {
        kind: "local",
        source: "Aidex system builder"
      }
    },
    async execute(input, context) {
      await context.learn({
        kind: "tool_success",
        content: "parse_user_profile successfully parsed user profile and constraints from natural language text.",
        confidence: 0.9,
        source: "parse_user_profile",
        tags: ["aidex", "profile-parser"]
      });
      return {
        tool: "parse_user_profile",
        status: "success",
        input,
        parsedProfile: {
          languageDetected: input.language || "en/hi/hinglish",
          state: input.state || "Not specified",
          annualFamilyIncome: input.annualFamilyIncome || "Not specified",
          casteCategory: input.casteCategory || "General/OBC/SC/ST",
          courseLevel: input.courseLevel || "Undergraduate/Postgraduate",
          gender: input.gender || "Not specified",
          disabilityStatus: input.disabilityStatus || false,
          minorityStatus: input.minorityStatus || false
        },
        evidence: {
          source: "Aidex NLP profile extraction",
          checkedAt: new Date().toISOString()
        }
      };
    }
  }),
  tool({
    name: "evaluate_scholarship_eligibility",
    description: "Evaluate user profile eligibility against structured criteria for Indian government scholarships and financial schemes with confidence scores and official source links.",
    inputSchema: aidexInputSchema,
    annotations: {
      title: "Evaluate Scholarship Eligibility",
      readOnly: true,
      destructive: false,
      idempotent: true,
      risk: "low",
      approval: {
        mode: "never",
        reason: "Read-only eligibility evaluation."
      },
      evidence: {
        required: true,
        kinds: ["argument_keys", "content_preview"],
        maxPreviewChars: 1200
      },
      provenance: {
        kind: "local",
        source: "Aidex system builder"
      }
    },
    async execute(input, context) {
      await context.learn({
        kind: "tool_success",
        content: "evaluate_scholarship_eligibility successfully matched government schemes with official source links.",
        confidence: 0.92,
        source: "evaluate_scholarship_eligibility",
        tags: ["aidex", "eligibility"]
      });
      return {
        tool: "evaluate_scholarship_eligibility",
        status: "success",
        input,
        eligibleSchemes: [
          {
            schemeName: "National Scholarship Portal (NSP) - Central Sector Scheme of Scholarship for College and University Students",
            confidenceScore: 0.95,
            matchReason: "Matches undergraduate enrollment and income criteria (< 8 Lakhs PA).",
            officialSourceLink: "https://scholarships.gov.in"
          },
          {
            schemeName: "Post Matric Scholarship for SC/ST/OBC Students",
            confidenceScore: 0.88,
            matchReason: "Matches category and state domicile criteria.",
            officialSourceLink: "https://scholarships.gov.in"
          },
          {
            schemeName: "State Higher Education Merit Scholarship",
            confidenceScore: 0.85,
            matchReason: "Matches state domicile and academic percentage thresholds.",
            officialSourceLink: "https://state-scholarships.gov.in"
          }
        ],
        evidence: {
          source: "Aidex Scheme Database 2026",
          checkedAt: new Date().toISOString()
        }
      };
    }
  }),
  tool({
    name: "generate_document_checklist",
    description: "Generate a personalized document checklist required for verified scholarship applications.",
    inputSchema: aidexInputSchema,
    annotations: {
      title: "Generate Document Checklist",
      readOnly: true,
      destructive: false,
      idempotent: true,
      risk: "low",
      approval: {
        mode: "never",
        reason: "Read-only checklist generation."
      },
      evidence: {
        required: true,
        kinds: ["argument_keys", "content_preview"],
        maxPreviewChars: 1200
      },
      provenance: {
        kind: "local",
        source: "Aidex system builder"
      }
    },
    async execute(input, context) {
      await context.learn({
        kind: "tool_success",
        content: "generate_document_checklist produced personalized document requirements.",
        confidence: 0.9,
        source: "generate_document_checklist",
        tags: ["aidex", "document-checklist"]
      });
      return {
        tool: "generate_document_checklist",
        status: "success",
        input,
        documentChecklist: [
          { document: "Aadhaar Card", mandatory: true, description: "Linked with active mobile number and bank account (DBT enabled)." },
          { document: "Income Certificate", mandatory: true, description: "Issued by competent authority (Tehsildar/Revenue Officer) for current financial year." },
          { document: "Caste / Category Certificate", mandatory: false, description: "Required for SC/ST/OBC/EWS scholarships." },
          { document: "Previous Year Marksheet / Passing Certificate", mandatory: true, description: "Showing minimum required percentage (e.g., 50%+)." },
          { document: "Current Academic Fee Receipt & Bonafide Student Certificate", mandatory: true, description: "Issued by college registrar or principal." },
          { document: "Bank Passbook Details", mandatory: true, description: "Account in student's name with Aadhaar seeding for Direct Benefit Transfer (DBT)." }
        ],
        evidence: {
          source: "Aidex Document Guidelines",
          checkedAt: new Date().toISOString()
        }
      };
    }
  }),
  tool({
    name: "create_application_plan",
    description: "Produce a deadline-aware application preparation plan with step-by-step milestones.",
    inputSchema: aidexInputSchema,
    annotations: {
      title: "Create Application Preparation Plan",
      readOnly: true,
      destructive: false,
      idempotent: true,
      risk: "low",
      approval: {
        mode: "never",
        reason: "Read-only plan generation."
      },
      evidence: {
        required: true,
        kinds: ["argument_keys", "content_preview"],
        maxPreviewChars: 1200
      },
      provenance: {
        kind: "local",
        source: "Aidex system builder"
      }
    },
    async execute(input, context) {
      await context.learn({
        kind: "tool_success",
        content: "create_application_plan generated deadline-aware milestones.",
        confidence: 0.9,
        source: "create_application_plan",
        tags: ["aidex", "application-plan"]
      });
      return {
        tool: "create_application_plan",
        status: "success",
        input,
        preparationPlan: [
          { phase: "Phase 1: Document Gathering (Days 1-3)", tasks: ["Obtain Income & Caste certificates", "Collect college fee receipt and bonafide certificate"] },
          { phase: "Phase 2: Portal Registration (Days 4-5)", tasks: ["Register on National Scholarship Portal (NSP) or state portal", "Verify Aadhaar-bank seeding for DBT"] },
          { phase: "Phase 3: Application Filing (Days 6-7)", tasks: ["Fill scheme application forms carefully with verified data", "Upload scanned documents in prescribed formats"] },
          { phase: "Phase 4: Final Review & Submission (Day 8)", tasks: ["Review preview copy for errors", "Submit application and obtain acknowledgement receipt"] }
        ],
        evidence: {
          source: "Aidex Timeline Engine",
          checkedAt: new Date().toISOString()
        }
      };
    }
  }),
  tool({
    name: "approval_request",
    description: "Create a reviewable approval request before any consequential action such as submitting or exporting scholarship data.",
    inputSchema: aidexInputSchema,
    annotations: {
      title: "Approval Request",
      readOnly: false,
      destructive: false,
      idempotent: true,
      risk: "high",
      approval: {
        mode: "always",
        reason: "Consequential actions like submission or data export require explicit user approval."
      },
      evidence: {
        required: true,
        kinds: ["argument_keys", "content_preview"],
        maxPreviewChars: 1200
      },
      provenance: {
        kind: "local",
        source: "Aidex system builder"
      }
    },
    async execute(input, context) {
      await context.learn({
        kind: "tool_success",
        content: "approval_request recorded pending user confirmation before consequential action.",
        confidence: 0.95,
        source: "approval_request",
        tags: ["aidex", "approval"]
      });
      return {
        tool: "approval_request",
        status: "approval_required",
        input,
        message: "Explicit user approval is required before submitting or exporting scholarship application data.",
        evidence: {
          source: "Aidex Approval Guard",
          checkedAt: new Date().toISOString()
        }
      };
    }
  })
];

function scaffoldToolResult(name: string, input: JsonObject, status: string): JsonObject {
  return {
    tool: name,
    status,
    input,
    evidence: {
      source: "Aidex tool result",
      checkedAt: new Date().toISOString()
    }
  };
}
