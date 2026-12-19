#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const WIKI = path.join(ROOT, "research", "wiki");
const SITE_SRC = path.join(ROOT, "site");
const OUT = path.join(ROOT, "_site");

const KIND_DIRS = {
  syntheses: "synthesis",
  concepts: "concept",
  sources: "source",
  entities: "entity",
};

const TOPICS = [
  {
    id: "widowhood",
    label: "Widowhood",
    synthesis: "widowhood-by-age-and-sex",
    concept: "widowhood",
    extra: ["life-expectancy"],
    question: "What share of Americans are widowed at each age, by sex, and what mortality gap and spouse age gap sit behind that difference?",
    lifeStages: ["later-life", "lifetime"],
  },
  {
    id: "divorce",
    label: "Divorce",
    synthesis: "divorce-by-cohort-race-education",
    concept: "divorce",
    extra: [],
    question: "What lifetime or cohort risk that a marriage ends in divorce is published, by cohort, race, and education?",
    lifeStages: ["family-years", "working-years"],
  },
  {
    id: "family-death",
    label: "Death of a parent or child",
    synthesis: "death-of-a-parent-or-child",
    concept: "family-member-death",
    extra: [],
    question: "By a stated age, what cumulative share of Americans have lost a parent, and what share have lost a child?",
    lifeStages: ["childhood", "family-years", "later-life"],
  },
  {
    id: "job-loss",
    label: "Involuntary job loss",
    synthesis: "involuntary-job-loss",
    concept: "displacement",
    extra: [],
    question: "What share of workers were displaced, and how do those rates differ by age, sex, race, and education?",
    lifeStages: ["working-years", "young-adult"],
  },
  {
    id: "diagnosis",
    label: "Serious diagnoses",
    synthesis: "serious-diagnoses",
    concept: "diagnosis-risk",
    extra: [],
    question: "What lifetime risk of cancer, stroke, coronary disease, and dementia is published for a US population?",
    lifeStages: ["lifetime", "later-life", "working-years"],
  },
  {
    id: "disability",
    label: "Disability before retirement",
    synthesis: "disability-before-retirement",
    concept: "disability-insurance",
    extra: [],
    question: "What probability does the Social Security Administration publish that an insured worker becomes disabled before full retirement age?",
    lifeStages: ["working-years", "young-adult"],
  },
  {
    id: "housing",
    label: "Eviction, foreclosure, and medical debt",
    synthesis: "eviction-foreclosure-medical-debt",
    concept: "housing-and-medical-debt",
    extra: [],
    question: "What incidence of eviction, foreclosure, and medical debt is published, and for which unit and year?",
    lifeStages: ["family-years", "working-years"],
  },
  {
    id: "crime-injury",
    label: "Crime and injury",
    synthesis: "crime-and-injury",
    concept: "victimization-and-injury",
    extra: [],
    question: "What annual rates of violent victimization, property victimization, and unintentional injury are published?",
    lifeStages: ["across-life", "childhood", "later-life"],
  },
  {
    id: "disasters",
    label: "Federally declared disasters",
    synthesis: "federally-declared-disasters",
    concept: "disaster-declarations",
    extra: [],
    question: "What counts of federal disaster-declaration decisions have been opened, as distinct from a person’s chance of harm?",
    lifeStages: ["across-life"],
  },
];

const LIFE_STAGES = [
  { id: "childhood", label: "Childhood and teens" },
  { id: "young-adult", label: "Young adulthood" },
  { id: "working-years", label: "Working years" },
  { id: "family-years", label: "Family years" },
  { id: "later-life", label: "Later life" },
  { id: "lifetime", label: "Lifetime" },
  { id: "across-life", label: "Across life" },
];

const ALLOWLIST = new Set([
  ".nojekyll",
  "index.html",
  "favicon.svg",
  "css/site.css",
  "js/app.js",
  "data/wiki.json",
]);

const FORBIDDEN_NAMES = [
  "log.md",
  "train.py",
  "prepare.py",
  "findings.tsv",
  "findings-log.md",
  "program.md",
  "AGENTS.md",
  "CLAUDE.md",
  "research-brief.md",
];

function fail(message) {
  console.error("build error: " + message);
  process.exitCode = 1;
}

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rmDir(dir) {
  if (fs.existsSync(dir)) fs.rmSync(dir, { recursive: true, force: true });
}

function walkFiles(dir, acc) {
  if (!fs.existsSync(dir)) return acc;
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) walkFiles(full, acc);
    else acc.push(full);
  }
  return acc;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function slugify(text) {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "section";
}

function parseIndex(markdown) {
  const summaries = {};
  const statuses = {};
  const lineRe = /^- \[\[([^\]]+)\]\] — (.+)$/;
  for (const line of markdown.split(/\r?\n/)) {
    const match = line.match(lineRe);
    if (!match) continue;
    const slug = match[1].trim();
    const summary = match[2].trim();
    summaries[slug] = summary;
    statuses[slug] = evidenceFromText(summary);
  }
  return { summaries, statuses };
}

function evidenceFromText(text) {
  const contested = /\bCONTESTED\b/.test(text) && !/\bCONTESTED:\s*0\b/.test(text) && !/\bCONTESTED 0\b/.test(text);
  if (contested) return "contested";
  if (/\bSUPERSEDED\b/.test(text)) return "superseded";
  return "kept";
}

function extractWikiLinks(markdown) {
  const links = [];
  const re = /\[\[([^\]|#]+)(?:\|[^\]]+)?\]\]/g;
  let match;
  while ((match = re.exec(markdown))) links.push(match[1].trim());
  return links;
}

function renderInline(text, titles) {
  const codes = [];
  let out = String(text).replace(/`([^`]+)`/g, (_, code) => {
    codes.push("<code>" + escapeHtml(code) + "</code>");
    return "\u0000CODE" + (codes.length - 1) + "\u0000";
  });
  out = escapeHtml(out);
  out = out.replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => {
    const clean = slug.trim();
    const title = label ? label.trim() : titles[clean] || clean;
    return '<a href="#/' + encodeURIComponent(clean) + '">' + escapeHtml(title) + "</a>";
  });
  out = out.replace(/https?:\/\/[^\s<]+/g, (url) => {
    const clean = url.replace(/[),.;]+$/, "");
    const trail = url.slice(clean.length);
    return '<a href="' + clean + '" rel="noopener noreferrer">' + clean + "</a>" + trail;
  });
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:]|$)/g, "$1<em>$2</em>");
  out = out.replace(/\u0000CODE(\d+)\u0000/g, (_, i) => codes[Number(i)]);
  return out;
}

function isTableDivider(line) {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitRow(line) {
  let trimmed = line.trim();
  if (trimmed.startsWith("|")) trimmed = trimmed.slice(1);
  if (trimmed.endsWith("|")) trimmed = trimmed.slice(0, -1);
  return trimmed.split("|").map((cell) => cell.trim());
}

function alignments(divider) {
  return splitRow(divider).map((cell) => {
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    if (left && right) return "center";
    if (right) return "right";
    return "left";
  });
}

function renderMarkdown(markdown, titles) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const html = [];
  const headings = [];
  let i = 0;
  let para = [];

  function flushPara() {
    if (!para.length) return;
    html.push("<p>" + renderInline(para.join(" "), titles) + "</p>");
    para = [];
  }

  while (i < lines.length) {
    const line = lines[i];
    const heading = line.match(/^(#{1,6})\s+(.+)$/);
    if (heading) {
      flushPara();
      const level = heading[1].length;
      const text = heading[2].trim();
      const id = slugify(text);
      headings.push({ level, text, id });
      html.push("<h" + level + ' id="' + id + '">' + renderInline(text, titles) + "</h" + level + ">");
      i += 1;
      continue;
    }
    if (!line.trim()) {
      flushPara();
      i += 1;
      continue;
    }
    if (line.trim().startsWith("|") && i + 1 < lines.length && isTableDivider(lines[i + 1])) {
      flushPara();
      const header = splitRow(line);
      const align = alignments(lines[i + 1]);
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim().startsWith("|")) {
        rows.push(splitRow(lines[i]));
        i += 1;
      }
      let table = "<table><thead><tr>";
      header.forEach((cell, idx) => {
        table += '<th style="text-align:' + (align[idx] || "left") + '">' + renderInline(cell, titles) + "</th>";
      });
      table += "</tr></thead><tbody>";
      rows.forEach((row) => {
        table += "<tr>";
        header.forEach((_, idx) => {
          table += '<td style="text-align:' + (align[idx] || "left") + '">' + renderInline(row[idx] || "", titles) + "</td>";
        });
        table += "</tr>";
      });
      table += "</tbody></table>";
      html.push('<div class="table-wrap">' + table + "</div>");
      continue;
    }
    const ul = line.match(/^\s*[-*]\s+(.+)$/);
    const ol = line.match(/^\s*\d+\.\s+(.+)$/);
    if (ul || ol) {
      flushPara();
      const ordered = Boolean(ol);
      const tag = ordered ? "ol" : "ul";
      html.push("<" + tag + ">");
      while (i < lines.length) {
        const item = ordered ? lines[i].match(/^\s*\d+\.\s+(.+)$/) : lines[i].match(/^\s*[-*]\s+(.+)$/);
        if (!item) break;
        html.push("<li>" + renderInline(item[1], titles) + "</li>");
        i += 1;
      }
      html.push("</" + tag + ">");
      continue;
    }
    para.push(line.trim());
    i += 1;
  }
  flushPara();
  return { html: html.join("\n"), headings };
}

function firstHeading(markdown) {
  const match = markdown.match(/^#\s+(.+)$/m);
  return match ? match[1].trim() : "";
}

function plainText(markdown) {
  return markdown
    .replace(/\[\[([^\]|#]+)(?:\|([^\]]+))?\]\]/g, (_, slug, label) => label || slug)
    .replace(/[`*_#]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function detectLifeStages(text, seeded) {
  const stages = new Set(seeded || []);
  const lower = text.toLowerCase();
  if (/\bages? (1[0-9]|under 18)|under 17|age 12|childhood\b/.test(lower)) stages.add("childhood");
  if (/\byoung adults?\b|\bages? 18 to 34\b|\bages? 20 to 34\b/.test(lower)) stages.add("young-adult");
  if (/\bbefore (full )?retirement\b|\bworking years\b|\bages? 20 to 64\b/.test(lower)) stages.add("working-years");
  if (/\b65 and over\b|\b65 years and over\b|\bages? 85\b|\blater life\b/.test(lower)) stages.add("later-life");
  if (/\blifetime risk\b|\bfrom birth\b/.test(lower)) stages.add("lifetime");
  if (!stages.size) stages.add("across-life");
  return Array.from(stages);
}

function loadPages() {
  const indexPath = path.join(WIKI, "index.md");
  const indexMd = read(indexPath);
  const index = parseIndex(indexMd);
  const pages = [];
  const titles = {};

  pages.push({
    slug: "index",
    kind: "catalog",
    title: firstHeading(indexMd) || "Index",
    markdown: indexMd,
    sourcePath: "research/wiki/index.md",
  });
  titles.index = "Index";

  for (const [dir, kind] of Object.entries(KIND_DIRS)) {
    const folder = path.join(WIKI, dir);
    for (const name of fs.readdirSync(folder).sort()) {
      if (!name.endsWith(".md")) continue;
      const slug = name.slice(0, -3);
      const markdown = read(path.join(folder, name));
      const title = firstHeading(markdown);
      titles[slug] = title || slug;
      pages.push({
        slug,
        kind,
        title,
        markdown,
        sourcePath: "research/wiki/" + dir + "/" + name,
      });
    }
  }
  return { pages, titles, index };
}

function assignTopics(pages) {
  const topicOf = {};
  for (const topic of TOPICS) {
    topicOf[topic.synthesis] = topic.id;
    if (topic.concept) topicOf[topic.concept] = topic.id;
    for (const extra of topic.extra) topicOf[extra] = topic.id;
  }

  for (const page of pages) {
    page.links = Array.from(new Set(extractWikiLinks(page.markdown)));
    page.topics = topicOf[page.slug] ? [topicOf[page.slug]] : [];
  }

  for (let pass = 0; pass < 3; pass += 1) {
    const known = pages.filter((page) => page.topics.length);
    for (const page of pages) {
      if (page.topics.length || page.kind === "catalog") continue;
      const topics = new Set();
      for (const other of known) {
        if (other.links.includes(page.slug) || page.links.includes(other.slug)) {
          other.topics.forEach((topic) => topics.add(topic));
        }
      }
      page.topics = Array.from(topics);
    }
  }
}

function buildData() {
  const { pages, titles, index } = loadPages();
  assignTopics(pages);
  const topicById = Object.fromEntries(TOPICS.map((topic) => [topic.id, topic]));

  const built = pages.map((page) => {
    const rendered = renderMarkdown(page.markdown, titles);
    const summary = index.summaries[page.slug] || plainText(page.markdown).slice(0, 240);
    const severity = index.statuses[page.slug] || evidenceFromText(page.markdown);
    const seeded = [];
    for (const topicId of page.topics) {
      const topic = topicById[topicId];
      if (topic) seeded.push.apply(seeded, topic.lifeStages);
    }
    return {
      slug: page.slug,
      kind: page.kind,
      title: page.title,
      summary,
      severity,
      topics: page.topics,
      lifeStages: detectLifeStages(page.markdown, seeded),
      headings: rendered.headings,
      links: Array.from(new Set(extractWikiLinks(page.markdown))),
      html: rendered.html,
      searchText: plainText(page.markdown),
    };
  });

  return {
    generatedAt: new Date().toISOString(),
    topics: TOPICS.map(({ id, label, synthesis, concept, question }) => ({ id, label, synthesis, concept, question })),
    lifeStages: LIFE_STAGES,
    pages: built,
  };
}

function copySiteShell() {
  ensureDir(path.join(OUT, "css"));
  ensureDir(path.join(OUT, "js"));
  ensureDir(path.join(OUT, "data"));
  fs.copyFileSync(path.join(SITE_SRC, "index.html"), path.join(OUT, "index.html"));
  fs.copyFileSync(path.join(SITE_SRC, "favicon.svg"), path.join(OUT, "favicon.svg"));
  fs.copyFileSync(path.join(SITE_SRC, "css", "site.css"), path.join(OUT, "css", "site.css"));
  fs.copyFileSync(path.join(SITE_SRC, "js", "app.js"), path.join(OUT, "js", "app.js"));
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
}

function relativeOut(file) {
  return path.relative(OUT, file).split(path.sep).join("/");
}

function validate(data) {
  const errors = [];
  const pages = data.pages || [];
  if (!pages.length) errors.push("parsed entries are empty");

  const slugs = new Set(pages.map((page) => page.slug));
  const content = pages.filter((page) => page.kind !== "catalog");
  if (content.length < 100) errors.push("expected a full wiki of content pages, found " + content.length);

  for (const page of pages) {
    if (!page.slug) errors.push("entry missing slug");
    if (!page.title) errors.push(page.slug + " has an empty title");
    if (!page.html || !page.html.trim()) errors.push(page.slug + " rendered empty HTML");
    if (!page.searchText || !page.searchText.trim()) errors.push(page.slug + " has empty search text");
    if (page.html.includes("[[") || page.html.includes("]]")) errors.push(page.slug + " still contains wiki-link artifacts");
    if (/^\s*\|.+\|/m.test(page.html.replace(/<[^>]+>/g, ""))) {
      // tables should be HTML; leftover pipe rows in text would be a miss
    }
    if (page.html.includes("| ---")) errors.push(page.slug + " still contains a markdown table divider");
    for (const link of page.links) {
      if (!slugs.has(link) && link !== "log") errors.push(page.slug + " links to missing slug " + link);
    }
    const hrefs = page.html.match(/href="#\/([^"]+)"/g) || [];
    for (const href of hrefs) {
      const slug = decodeURIComponent(href.slice(8, -1));
      if (!slugs.has(slug)) errors.push(page.slug + " HTML links to missing slug " + slug);
    }
  }

  for (const topic of TOPICS) {
    if (!slugs.has(topic.synthesis)) errors.push("missing synthesis " + topic.synthesis);
    if (topic.concept && !slugs.has(topic.concept)) errors.push("missing concept " + topic.concept);
  }

  const files = walkFiles(OUT, []);
  const rels = files.map(relativeOut);
  for (const rel of rels) {
    if (!ALLOWLIST.has(rel)) errors.push("unexpected file in _site: " + rel);
  }
  for (const needed of ALLOWLIST) {
    if (!rels.includes(needed)) errors.push("missing allowlisted file: " + needed);
  }
  for (const name of FORBIDDEN_NAMES) {
    if (rels.some((rel) => rel === name || rel.endsWith("/" + name) || rel.includes(name))) {
      errors.push("internal file leaked into _site: " + name);
    }
  }
  const leaked = rels.filter((rel) => /\.(md|py|tsv)$/.test(rel) || rel.includes("lab/") || rel.includes("log"));
  if (leaked.length) errors.push("raw research files leaked: " + leaked.join(", "));

  const indexHtml = read(path.join(OUT, "index.html"));
  if (!indexHtml.includes('href="./css/site.css"') || !indexHtml.includes('src="./js/app.js"')) {
    errors.push("index.html must use relative ./ paths");
  }
  if (indexHtml.includes('href="/') || indexHtml.includes('src="/')) {
    errors.push("index.html contains a root-absolute path");
  }

  return errors;
}

function main() {
  rmDir(OUT);
  ensureDir(OUT);
  const data = buildData();
  copySiteShell();
  fs.writeFileSync(path.join(OUT, "data", "wiki.json"), JSON.stringify(data));
  const errors = validate(data);
  if (errors.length) {
    errors.forEach((error) => fail(error));
    console.error(errors.length + " validation error(s)");
    process.exit(1);
  }
  const content = data.pages.filter((page) => page.kind !== "catalog").length;
  console.log("Built _site with " + content + " wiki pages and " + data.topics.length + " topics.");
  console.log("Validation passed.");
}

main();
