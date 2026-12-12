export const disciplineMeta = [
  { id: "mathematics", domain: "formal_computational", zh: "数学与统计", en: "Mathematics & Statistics", color: "#21695e" },
  { id: "computer_information", domain: "formal_computational", zh: "计算机与信息", en: "Computing & Information", color: "#315d91" },
  { id: "astronomy", domain: "physical_material", zh: "天文学与空间", en: "Astronomy & Space", color: "#485f91" },
  { id: "physics", domain: "physical_material", zh: "物理学", en: "Physics", color: "#aa512b" },
  { id: "chemistry", domain: "physical_material", zh: "化学", en: "Chemistry", color: "#963e62" },
  { id: "materials_science", domain: "physical_material", zh: "材料科学", en: "Materials Science", color: "#765044" },
  { id: "earth_environment", domain: "earth_environment", zh: "地球与环境", en: "Earth & Environment", color: "#39726b" },
  { id: "biology", domain: "life_health", zh: "生物学", en: "Biology", color: "#367641" },
  { id: "medicine_health", domain: "life_health", zh: "医学与健康", en: "Medicine & Health", color: "#a24751" },
  { id: "agriculture_food", domain: "life_health", zh: "农业与食品", en: "Agriculture & Food", color: "#73812f" },
  { id: "engineering_technology", domain: "engineering_technology", zh: "工程与技术", en: "Engineering & Technology", color: "#53636b" },
] as const;

export type FieldId = (typeof disciplineMeta)[number]["id"];

export const domainMeta = [
  { id: "formal_computational", zh: "形式与计算", en: "Formal & Computational", color: "#236e79" },
  { id: "physical_material", zh: "物质与宇宙", en: "Matter & Cosmos", color: "#765276" },
  { id: "earth_environment", zh: "地球与环境", en: "Earth & Environment", color: "#39726b" },
  { id: "life_health", zh: "生命与健康", en: "Life & Health", color: "#607438" },
  { id: "engineering_technology", zh: "技术科学", en: "Technological Sciences", color: "#53636b" },
] as const;

export type DomainId = (typeof domainMeta)[number]["id"];

export function disciplineFor(field: string) {
  return disciplineMeta.find((item) => item.id === field);
}

export function domainForField(field: string) {
  const discipline = disciplineFor(field);
  return discipline && domainMeta.find((item) => item.id === discipline.domain);
}
