// Run: node --experimental-strip-types scripts/check-doctoral-programs.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { fcuDba, fcuDcs, fcuEdd } from "../lib/data/fcu-programs.ts";
import { sabalDba, sabalEdd } from "../lib/data/sabal-programs.ts";

const publicDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public");
const read = (url) => {
  const file = path.join(publicDir, url);
  assert.ok(fs.existsSync(file), `missing file: ${url}`);
  return fs.readFileSync(file);
};
const hash = (url) => createHash("sha256").update(read(url)).digest("hex");
const distinct = (list, what) => assert.equal(new Set(list).size, list.length, `duplicate ${what}`);

// width/height in data must match the real file, or the picture gets stretched
async function checkImage(image) {
  const meta = await sharp(read(image.src)).metadata();
  assert.deepEqual([image.width, image.height], [meta.width, meta.height], `wrong size for ${image.src}`);
  assert.ok(image.alt, `no alt text: ${image.src}`);
}

const expected = [
  [fcuDba, ["finance", "information-technology", "management", "marketing"], 4],
  [fcuDcs, ["artificial-intelligence", "cybersecurity", "data-science", "internet-of-things"], 2],
  [fcuEdd, [""], 3],
  [sabalDba, ["strategic-leadership", "technological-innovation"], 2],
  [sabalEdd, [""], 2],
];

distinct(expected.map(([p]) => p.basePath), "page address");

for (const [program, slugs, people] of expected) {
  const at = program.basePath;
  assert.deepEqual(program.specs.map((s) => s.slug), slugs, `${at}: wrong choices`);
  assert.equal(program.people.list.length, people, `${at}: wrong number of people`);
  for (const key of ["university", "degree", "aboutTitle", "curriculumIntro"]) assert.ok(program[key]?.trim(), `${at}: empty ${key}`);
  assert.ok(program.entry.length && program.documents.length && program.applySteps.length, `${at}: admissions missing`);
  await checkImage(program.logo);
  await checkImage(program.aboutImage);
  if (program.careersImage) await checkImage(program.careersImage);
  for (const person of program.people.list) read(person.photo);

  for (const s of program.specs) {
    const id = `${at}/${s.slug}`;
    for (const key of ["name", "degreeName", "choiceName", "leadName", "h1", "tagline", "overview", "focus", "metaTitle", "brochure", "brochureLabel"]) {
      assert.ok(s[key]?.trim(), `${id}: empty ${key}`);
    }
    assert.ok(s.quickFacts.length >= 6, `${id}: quick facts missing`);
    assert.ok(s.fee.items.length >= 2, `${id}: fee missing`);
    assert.equal(s.curriculum.reduce((sum, b) => sum + b.credits, 0), 60, `${id}: credits must total 60`);
    for (const block of s.curriculum) {
      if (!block.courses) continue;
      assert.equal(block.courses.reduce((sum, c) => sum + c.credits, 0), block.credits, `${id}: courses in "${block.title}" do not add up`);
      distinct(block.courses.map((c) => c.code), `course code in ${id}`);
    }
    await checkImage(s.hero);
    assert.equal(read(s.brochure).subarray(0, 5).toString(), "%PDF-", `${id}: brochure is not a PDF`);
    // the hardware kit belongs to the IoT specialisation only
    assert.equal(/hardware kit/i.test(JSON.stringify(s)), s.slug === "internet-of-things", `${id}: hardware kit note`);
  }
}

// FCU words these differently for every specialisation
for (const program of [fcuDba, fcuDcs]) {
  distinct(program.specs.map((s) => s.focus), "focus");
  distinct(program.specs.map((s) => s.careers.intro), "career intro");
}
distinct(fcuDcs.specs.map((s) => s.dissertation.join()), "dissertation list");
distinct([fcuDba, fcuDcs, fcuEdd].flatMap((p) => p.specs.map((s) => hash(s.brochure))), "brochure file");
distinct(fcuDba.specs.map((s) => hash(s.hero.src)), "DBA top photo");
distinct(sabalDba.specs.map((s) => JSON.stringify(s.curriculum)), "concentration courses");

// copy-paste errors seen on the source pages must not reach the Ed.D. pages
for (const program of [fcuEdd, sabalEdd]) {
  assert.doesNotMatch(JSON.stringify(program), /\bIoT\b|Internet of Things|Data Science/, `${program.basePath}: computer science text`);
}

console.log("doctoral programme data ok");
