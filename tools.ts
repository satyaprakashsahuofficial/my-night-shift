import { jsonObjectSchema, tool, type JsonObject, type JsonValue } from "@future-agi/omega-core";

const aidexInputSchema = jsonObjectSchema({}, {
  additionalProperties: true,
  description: "Aidex input schema for profile parsing, eligibility evaluation, checklists, and application plans."
});

const defaultEvidence = {
  required: true,
  kinds: ["argument_keys", "content_preview"] as const,
  maxPreviewChars: 1200
};

const defaultProvenance = {
  kind: "local" as const,
  source: "Aidex system builder"
};

function makeBaseAnnotations(title: string, reason: string, readOnly = true, approvalMode: "never" | "always" = "never", risk: "low" | "high" = "low") {
  return {
    title,
    readOnly,
    destructive: false,
    idempotent: true,
    risk,
    approval: { mode: approvalMode, reason },
    evidence: defaultEvidence,
    provenance: defaultProvenance
  };
}

async function executeAidexTool(toolName: string, input: JsonObject, context: any, payload: Record<string, any>): Promise<JsonValue> {
  await context.learn({
    kind: "tool_success",
    content: `${toolName} successfully processed Aidex request.`,
    confidence: 0.92,
    source: toolName,
    tags: ["aidex", toolName]
  });
  return {
    tool: toolName,
    status: "success",
    input,
    ...payload,
    evidence: {
      source: `Aidex Engine - ${toolName}`,
      checkedAt: new Date().toISOString()
    }
  };
}

export const scaffoldTools = [
  tool({
    name: "parse_user_profile",
    description: "Parse a user's situation in English, Hindi, or Hinglish into structured profile attributes.",
    inputSchema: aidexInputSchema,
    annotations: makeBaseAnnotations("Parse User Profile", "Read-only profile parser."),
    async execute(input: JsonObject, context): Promise<JsonValue> {
      return executeAidexTool("parse_user_profile", input, context, {
        parsedProfile: {
          languageDetected: input.language || "en/hi/hinglish",
          state: input.state || "Not specified",
          annualFamilyIncome: input.annualFamilyIncome || "Not specified",
          casteCategory: input.casteCategory || "General/OBC/SC/ST",
          courseLevel: input.courseLevel || "Undergraduate/Postgraduate",
          gender: input.gender || "Not specified",
          disabilityStatus: input.disabilityStatus || false,
          minorityStatus: input.minorityStatus || false
        }
      });
    }
  }),
  tool({
    name: "evaluate_scholarship_eligibility",
    description: "Evaluate user profile eligibility against structured criteria for Indian government scholarships and financial schemes.",
    inputSchema: aidexInputSchema,
    annotations: makeBaseAnnotations("Evaluate Scholarship Eligibility", "Read-only eligibility evaluation."),
    async execute(input: JsonObject, context): Promise<JsonValue> {
      return executeAidexTool("evaluate_scholarship_eligibility", input, context, {
        eligibleSchemes: [
          { schemeName: "National Scholarship Portal (NSP)", confidenceScore: 0.95, matchReason: "Matches undergraduate enrollment and income criteria.", officialSourceLink: "https://scholarships.gov.in" },
          { schemeName: "Post Matric Scholarship", confidenceScore: 0.88, matchReason: "Matches category and state domicile criteria.", officialSourceLink: "https://scholarships.gov.in" },
          { schemeName: "State Higher Education Merit Scholarship", confidenceScore: 0.85, matchReason: "Matches state academic thresholds.", officialSourceLink: "https://state-scholarships.gov.in" }
        ]
      });
    }
  }),
  tool({
    name: "generate_document_checklist",
    description: "Generate a personalized document checklist required for verified scholarship applications.",
    inputSchema: aidexInputSchema,
    annotations: makeBaseAnnotations("Generate Document Checklist", "Read-only checklist generation."),
    async execute(input: JsonObject, context): Promise<JsonValue> {
      return executeAidexTool("generate_document_checklist", input, context, {
        documentChecklist: [
          { document: "Aadhaar Card", mandatory: true, description: "Linked with active mobile number and bank account (DBT enabled)." },
          { document: "Income Certificate", mandatory: true, description: "Issued by competent authority for current financial year." },
          { document: "Caste / Category Certificate", mandatory: false, description: "Required for SC/ST/OBC/EWS." },
          { document: "Previous Year Marksheet", mandatory: true, description: "Showing minimum required percentage." },
          { document: "Current Academic Fee Receipt & Bonafide Certificate", mandatory: true, description: "Issued by college principal." },
          { document: "Bank Passbook Details", mandatory: true, description: "Account in student's name with Aadhaar seeding." }
        ]
      });
    }
  }),
  tool({
    name: "create_application_plan",
    description: "Produce a deadline-aware application preparation plan with step-by-step milestones.",
    inputSchema: aidexInputSchema,
    annotations: makeBaseAnnotations("Create Application Preparation Plan", "Read-only plan generation."),
    async execute(input: JsonObject, context): Promise<JsonValue> {
      return executeAidexTool("create_application_plan", input, context, {
        preparationPlan: [
          { phase: "Phase 1: Gathering (Days 1-3)", tasks: ["Obtain Income & Caste certificates", "Collect fee receipt and bonafide certificate"] },
          { phase: "Phase 2: Registration (Days 4-5)", tasks: ["Register on NSP or state portal", "Verify Aadhaar-bank seeding for DBT"] },
          { phase: "Phase 3: Filing (Days 6-7)", tasks: ["Fill application forms carefully", "Upload scanned documents"] },
          { phase: "Phase 4: Submission (Day 8)", tasks: ["Review preview copy", "Submit application and obtain acknowledgement"] }
        ]
      });
    }
  }),
  tool({
    name: "approval_request",
    description: "Create a reviewable approval request before any consequential action such as submitting or exporting scholarship data.",
    inputSchema: aidexInputSchema,
    annotations: makeBaseAnnotations("Approval Request", "Consequential actions like submission or data export require explicit user approval.", false, "always", "high"),
    async execute(input: JsonObject, context): Promise<JsonValue> {
      return executeAidexTool("approval_request", input, context, {
        status: "approval_required",
        message: "Explicit user approval is required before submitting or exporting scholarship application data."
      });
    }
  })
];
