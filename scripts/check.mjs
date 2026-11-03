import { readFileSync, existsSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

const context = { window: {} };
vm.runInNewContext(readFileSync('data.js', 'utf8'), context);
const { modules, lessons, resources } = context.window.COURSE;
const moduleIds = new Set();
const lessonIds = new Set();
for (const module of modules) {
  assert(module.id && !moduleIds.has(module.id), `Duplicate/missing module ID: ${module.id}`);
  moduleIds.add(module.id);
  for (const key of ['title', 'area', 'description', 'prerequisite']) assert.equal(typeof module[key], 'string');
  assert(module.topics.length > 0);
}
for (const lesson of lessons) {
  assert(lesson.id && !lessonIds.has(lesson.id), `Duplicate/missing lesson ID: ${lesson.id}`);
  lessonIds.add(lesson.id);
  assert(moduleIds.has(lesson.module), `Unknown module for ${lesson.id}`);
  assert(lesson.title && lesson.objective && lesson.explain);
  assert(lesson.sections.length && lesson.exercises.length && lesson.checks.length);
  for (const section of lesson.sections) assert(section.title && section.text);
  for (const check of lesson.checks) {
    assert(check.question && check.explanation);
    assert(Number.isInteger(check.answer) && check.answer >= 0 && check.answer < check.options.length);
  }
}
for (const resource of resources) assert.equal(new URL(resource.url).protocol, 'https:');
const progress = JSON.parse(readFileSync('progress.json', 'utf8'));
assert.equal(progress.version, 1);
assert(Array.isArray(progress.completed));
for (const id of progress.completed) assert(lessonIds.has(id), `Unknown completed lesson: ${id}`);
assert(progress.notes && typeof progress.notes === 'object' && !Array.isArray(progress.notes));
for (const [id, note] of Object.entries(progress.notes)) {
  assert(lessonIds.has(id), `Unknown note lesson: ${id}`);
  assert.equal(typeof note, 'string');
}
assert.equal(typeof progress.journal, 'string');
assert(progress.updatedAt === null || (typeof progress.updatedAt === 'string' && Number.isFinite(Date.parse(progress.updatedAt))));
for (const file of ['index.html', 'styles.css', 'app.js', 'data.js', 'progress.json']) assert(existsSync(file), `Missing site asset: ${file}`);
const html = readFileSync('index.html', 'utf8');
assert(html.includes('id="content"') && html.includes('id="toast"'));
console.log(`Content OK: ${modules.length} modules, ${lessons.length} published lessons, ${resources.length} resources; progress schema valid.`);
