import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import Module from "node:module";
import test from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("../", import.meta.url));
function loadSource(relative) {
  const filename = path.join(root, relative);
  const loaded = new Module(filename);
  loaded.filename = filename;
  loaded.paths = Module._nodeModulePaths(path.dirname(filename));
  loaded._compile(ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX },
  }).outputText, filename);
  return loaded.exports;
}

function findFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const filename = path.join(dir, entry.name);
    return entry.isDirectory() ? findFiles(filename) : [filename];
  });
}
const javaFiles = findFiles(path.join(root, "../cyclosa_be/src/main/java"));
const cases = [
  ["contract", "TemplateKind", "TEMPLATE_KIND_LABELS", "contractTemplateSchema", "kind"],
  ["contract", "ContractType", "CONTRACT_TYPE_LABELS", "contractFormSchema", "contractType"],
  ["contract", "SigningForm", "SIGNING_FORM_LABELS", "contractFormSchema", "signingForm"],
  ["career", "Readiness", "READINESS_CONFIG", "addCandidateFormSchema", "readiness"],
  ["career", "TalentTag", "TALENT_TAG_CONFIG", "addTalentPoolFormSchema", "tag"],
  ["payroll", "SalaryComponentCategory", "SALARY_COMPONENT_CATEGORY_LABELS", "createSalaryComponentSchema", "category"],
  ["payroll", "ComponentFrequency", "COMPONENT_FREQUENCY_LABELS", "createSalaryComponentSchema", "frequency"],
  ["performance", "PerformanceCycleType", "PERFORMANCE_CYCLE_TYPE_LABELS", "cycleFormSchema", "cycleType"],
  ["recruitment", "EmploymentType", "EMPLOYMENT_TYPE_LABELS", "recruitmentRequestFormSchema", "employmentType"],
  ["recruitment", "InternalOpportunityType", "INTERNAL_OPPORTUNITY_TYPE_LABELS", "internalOppFormSchema", "opportunityType"],
  ["reward", "RewardType", "REWARD_TYPE_LABELS", "createRewardDecisionSchema", "rewardType"],
  ["reward", "ViolationCategory", "VIOLATION_CATEGORY_LABELS", "createDisciplineCaseSchema", "violationCategory"],
  ["reward", "ComplaintCategory", "COMPLAINT_CATEGORY_LABELS"],
  ["onboarding", "OnboardingTaskGroup", "ONBOARDING_TASK_GROUP_LABELS", "templateItemSchema", "taskGroup"],
];

for (const [feature, enumName, labelsName, schemaName, field] of cases) {
  test(`${feature}.${enumName}: option labels and validation match the backend`, () => {
    const matching = javaFiles.filter((file) => path.basename(file) === `${enumName}.java`);
    const javaFile = matching.find((file) => file.includes(`${path.sep}${feature}${path.sep}`)) || matching[0];
    assert.ok(javaFile, `Missing backend enum ${enumName}`);
    const java = fs.readFileSync(javaFile, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");
    const values = [...java.matchAll(/^\s*([A-Z][A-Z0-9_]*)\s*(?=\(|[,;]|$)/gm)].map((match) => match[1]);
    const labels = loadSource(`src/features/${feature}/constants/${feature}.constants.ts`)[labelsName];
    assert.deepEqual(Object.keys(labels).filter((value) => value !== "ALL").sort(), values.sort());
    if (schemaName) {
      let schema = loadSource(`src/features/${feature}/schemas/${feature}.schema.ts`)[schemaName];
      while (!schema.shape && schema.innerType) schema = schema.innerType();
      for (const value of values) assert.equal(schema.shape[field].safeParse(value).success, true, value);
    }
    for (const value of values) {
      const label = typeof labels[value] === "string" ? labels[value] : labels[value].label;
      assert.ok(label && label !== value, `Missing readable label for ${value}`);
    }
  });
}
