import type { Text } from "./text";

const han = /\p{Script=Han}/u;

function bilingualHeading(raw: string): Text {
  const [a, b] = raw
    .replace(/^\d+\.\s*/, "")
    .trim()
    .split(" / ");
  if (!b) return { zh: a, en: a };
  return han.test(a) ? { zh: a, en: b } : { zh: b, en: a };
}

// Preserve citation lists, quotations and unpaired paragraphs as one Markdown block.
function pairedParagraphs(raw: string) {
  const parts = raw.split(/\n\s*\n/);
  if (parts.length === 1) {
    const split = raw.match(/^(.+。)\s+(?:\/\s*)?([A-Z][^\n]*)$/);
    if (split) parts.splice(0, 1, split[1], split[2]);
  }
  if (parts.length !== 2 || !han.test(parts[0]) || han.test(parts[1]) || parts.some((p) => /^[-*#>\[|]/m.test(p)))
    return;
  return { zh: parts[0].replace(/^中文：\s*/, ""), en: parts[1].replace(/^English:\s*/, "") };
}

export function readingSections(body: string) {
  const detail = body
    .trim()
    .replace(/^# [^\n]*(\n|$)/, "")
    .trim();
  if (!detail) return [];
  return detail.split(/(?=^## )/m).map((part, index) => {
    const heading = part.match(/^## (.+)/);
    const raw = part.slice(heading?.[0].length ?? 0).trim();
    return {
      id: "section-" + (index + 1),
      heading: heading && bilingualHeading(heading[1]),
      raw,
      pair: pairedParagraphs(raw),
    };
  });
}

const places: Record<string, string> = {
  abbasid_caliphate: "阿拔斯王朝",
  africa: "非洲",
  al_andalus: "安达卢斯",
  alexandria: "亚历山大里亚",
  americas: "美洲",
  ancient_china: "古代中国",
  ancient_egypt: "古埃及",
  ancient_greece: "古希腊",
  ancient_india: "古印度",
  ancient_mesopotamia: "古代两河流域",
  ancient_west_asia: "古代西亚",
  antarctica: "南极洲",
  baghdad: "巴格达",
  balkans: "巴尔干半岛",
  britain: "英国",
  byzantine_empire: "拜占庭帝国",
  cameroon: "喀麦隆",
  canada: "加拿大",
  cascadia: "卡斯卡迪亚",
  central_europe: "中欧",
  chile: "智利",
  china: "中国",
  denmark: "丹麦",
  dutch_republic: "荷兰共和国",
  early_modern_bohemia: "近代早期波希米亚",
  early_modern_denmark: "近代早期丹麦",
  early_modern_england: "近代早期英格兰",
  early_modern_europe: "近代早期欧洲",
  early_modern_france: "近代早期法国",
  early_modern_italy: "近代早期意大利",
  east_africa: "东非",
  east_asia: "东亚",
  eighteenth_nineteenth_century_europe: "18 至 19 世纪欧洲",
  england: "英格兰",
  europe: "欧洲",
  europe_north_america: "欧洲与北美",
  fatimid_egypt: "法蒂玛王朝时期的埃及",
  france: "法国",
  german_speaking_europe: "欧洲德语区",
  germany: "德国",
  ghana: "加纳",
  global: "全球",
  hellenistic_mediterranean: "希腊化时代地中海地区",
  ilkhanid_persia: "伊儿汗国时期的波斯",
  india: "印度",
  industrial_britain: "工业时代英国",
  international: "国际合作",
  ireland: "爱尔兰",
  islamic_world: "伊斯兰世界",
  israel: "以色列",
  italy: "意大利",
  japan: "日本",
  kenya: "肯尼亚",
  kerala: "喀拉拉",
  late_antique_egypt: "古代晚期埃及",
  late_antique_mediterranean: "古代晚期地中海地区",
  lithuania: "立陶宛",
  low_earth_orbit: "近地轨道",
  lunar_space: "月球空间",
  magna_graecia: "大希腊地区",
  malawi: "马拉维",
  mamluk_syria: "马穆鲁克时期的叙利亚",
  mars: "火星",
  medieval_europe: "中世纪欧洲",
  medieval_islamic_world: "中世纪伊斯兰世界",
  mediterranean: "地中海地区",
  modern_europe: "近现代欧洲",
  moon: "月球",
  multiple_centers: "多地",
  netherlands: "荷兰",
  new_zealand: "新西兰",
  nineteenth_century_europe: "19 世纪欧洲",
  north_america: "北美",
  north_america_western_europe: "北美与西欧",
  norway: "挪威",
  perga: "佩尔加",
  rapa_nui: "拉帕努伊岛",
  renaissance_italy: "文艺复兴时期的意大利",
  rhodes: "罗得岛",
  roman_egypt: "罗马统治时期的埃及",
  roman_mediterranean: "罗马时期地中海地区",
  sahara: "撒哈拉",
  salerno: "萨莱诺",
  scotland: "苏格兰",
  shang_china: "中国商代",
  sichuan: "四川",
  song_china: "中国宋代",
  south_asia: "南亚",
  soviet_union: "苏联",
  sweden: "瑞典",
  syracuse: "叙拉古",
  united_kingdom: "英国",
  united_states: "美国",
  western_asia_europe_north_africa: "西亚、欧洲和北非",
  western_europe: "西欧",
  western_han_china: "中国西汉",
  yuan_china: "中国元代",
};

export function regionLabel(id: string, lang: "zh" | "en") {
  const key = id.replaceAll("-", "_");
  return (lang === "zh" && places[key]) || key.replaceAll("_", " ").replace(/\b[a-z]/g, (c) => c.toUpperCase());
}
