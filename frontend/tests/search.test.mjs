import test from "node:test";
import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { filterAndRankSchemes } from "../src/lib/schemeSearch.ts";
import { parseSchemeQuery } from "../src/lib/queryParser.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const schemesPath = path.resolve(__dirname, "../public/schemes.json");
const allSchemes = JSON.parse(fs.readFileSync(schemesPath, "utf8"));

test("filterAndRankSchemes returns matching schemes for English, Hindi, and Tamil queries", () => {
  const enFarmer = filterAndRankSchemes(allSchemes, { q: "Farmer schemes", limit: 5 });
  assert.ok(enFarmer.total > 0, "Expected matches for 'Farmer schemes'");

  const hiFarmer = filterAndRankSchemes(allSchemes, { q: "किसान योजनाएं", limit: 5 });
  assert.ok(hiFarmer.total > 0, "Expected matches for Hindi 'किसान योजनाएं'");

  const taFarmer = filterAndRankSchemes(allSchemes, { q: "விவசாய திட்டங்கள்", limit: 5 });
  assert.ok(taFarmer.total > 0, "Expected matches for Tamil 'விவசாய திட்டங்கள்'");

  const hiWomen = filterAndRankSchemes(allSchemes, { q: "महिला योजनाएं", limit: 5 });
  assert.ok(hiWomen.total > 0, "Expected matches for Hindi 'महिला योजनाएं'");

  const taWomen = filterAndRankSchemes(allSchemes, { q: "மகளிர் உரிமை தொகை", limit: 5 });
  assert.ok(taWomen.total > 0, "Expected matches for Tamil 'மகளிர் உரிமை தொகை'");

  const hiStudent = filterAndRankSchemes(allSchemes, { q: "छात्रवृत्ति योजना", limit: 5 });
  assert.ok(hiStudent.total > 0, "Expected matches for Hindi 'छात्रवृत्ति योजना'");

  const taStudent = filterAndRankSchemes(allSchemes, { q: "மாணவர் கல்வி உதவித்தொகை", limit: 5 });
  assert.ok(taStudent.total > 0, "Expected matches for Tamil 'மாணவர் கல்வி உதவித்தொகை'");

  const hiSenior = filterAndRankSchemes(allSchemes, { q: "वृद्धावस्था पेंशन", limit: 5 });
  assert.ok(hiSenior.total > 0, "Expected matches for Hindi 'वृद्धावस्था पेंशन'");
});

test("filterAndRankSchemes normalizes category aliases to canonical categories", () => {
  const women = filterAndRankSchemes(allSchemes, { category: "women", limit: 5 });
  assert.ok(women.total > 0, "Expected 'women' alias to match 'women_child'");
  assert.ok(women.items.every((s) => s.category === "women_child"));

  const farmer = filterAndRankSchemes(allSchemes, { category: "farmer", limit: 5 });
  assert.ok(farmer.total > 0, "Expected 'farmer' alias to match 'agriculture'");
  assert.ok(farmer.items.every((s) => s.category === "agriculture"));

  const students = filterAndRankSchemes(allSchemes, { category: "students", limit: 5 });
  assert.ok(students.total > 0, "Expected 'students' alias to match 'education'");
  assert.ok(students.items.every((s) => s.category === "education"));
});

test("filterAndRankSchemes respects limit and offset pagination", () => {
  const page1 = filterAndRankSchemes(allSchemes, { limit: 3, offset: 0 });
  const page2 = filterAndRankSchemes(allSchemes, { limit: 3, offset: 3 });
  assert.equal(page1.items.length, 3);
  assert.equal(page2.items.length, 3);
  assert.notEqual(page1.items[0].scheme_id, page2.items[0].scheme_id);
});

test("parseSchemeQuery extracts state and canonical women_child category", () => {
  const tnWomen = parseSchemeQuery("Tamil Nadu women scheme");
  assert.equal(tnWomen.state, "Tamil Nadu");
  assert.equal(tnWomen.category, "women_child");

  const hiWomen = parseSchemeQuery("महिला योजना");
  assert.equal(hiWomen.category, "women_child");

  const taWomen = parseSchemeQuery("தமிழ்நாடு மகளிர் திட்டம்");
  assert.equal(taWomen.state, "Tamil Nadu");
  assert.equal(taWomen.category, "women_child");
});
