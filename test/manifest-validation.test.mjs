import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, symlink, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { validateHub } from "../scripts/validate-manifests.mjs";

const projectId = "6d0bf6d4-59a2-4df2-9389-6d04100d8d84";
const valid = {
  "hub-manifest.json": { schemaVersion: 1, hubId: "owner-memory-hub", projects: [{ projectId, catalogPath: `catalog/projects/${projectId}.json` }] },
  [`catalog/projects/${projectId}.json`]: { schemaVersion: 1, projectId, slug: "sample", displayName: "Sample", projectRoot: "projects/sample", manifestPath: "projects/sample/manifest.json" },
  "projects/sample/manifest.json": { schemaVersion: 1, projectId, displayName: "Sample", projectRoot: "projects/sample", sourceRepositories: [], memory: { activeFiles: ["projects/sample/memory/notes.md"] }, workstreams: [] },
  "projects/sample/memory/notes.md": "# Sample\n",
};

async function fixture(t, overrides = {}, omit = []) {
  const root = await mkdtemp(path.join(os.tmpdir(), "owner-memory-validation-test-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  const files = { ...valid, ...overrides };
  for (const relative of omit) delete files[relative];
  for (const [relative, content] of Object.entries(files)) {
    const target = path.join(root, relative);
    await mkdir(path.dirname(target), { recursive: true });
    await writeFile(target, typeof content === "string" ? content : JSON.stringify(content, null, 2));
  }
  return root;
}

test("accepts linked hub, catalog, project and existing allowlisted memory", async (t) => {
  const root = await fixture(t);
  const result = await validateHub(root);
  assert.deepEqual(result, { projectCount: 1 });
});

test("rejects malformed JSON", async (t) => {
  const root = await fixture(t, { "hub-manifest.json": "{not-json" });
  await assert.rejects(validateHub(root), /invalid JSON/);
});

test("rejects missing required fields", async (t) => {
  const root = await fixture(t, { "hub-manifest.json": { schemaVersion: 1, hubId: "owner-memory-hub" } });
  await assert.rejects(validateHub(root), /projects must be an array/);
});

test("rejects catalog/project identity mismatch", async (t) => {
  const root = await fixture(t, { [`catalog/projects/${projectId}.json`]: { ...valid[`catalog/projects/${projectId}.json`], projectId: "00000000-0000-4000-8000-000000000001" } });
  await assert.rejects(validateHub(root), /project ID does not match hub entry/);
});

test("rejects catalog manifest paths that point outside the project root", async (t) => {
  const root = await fixture(t, { [`catalog/projects/${projectId}.json`]: { ...valid[`catalog/projects/${projectId}.json`], manifestPath: "projects/other/manifest.json" } });
  await assert.rejects(validateHub(root), /manifestPath must be under its project root/);
});

test("rejects missing allowlisted active files", async (t) => {
  const root = await fixture(t, {}, ["projects/sample/memory/notes.md"]);
  await assert.rejects(validateHub(root), /referenced file does not exist/);
});

test("rejects a symbolic link that escapes the repository root", async (t) => {
  const root = await fixture(t);
  await rm(path.join(root, "projects/sample/memory/notes.md"));
  const outside = path.join(root, "outside.md");
  await writeFile(outside, "# Outside\n");
  await symlink(outside, path.join(root, "projects/sample/memory/notes.md"));
  await assert.rejects(validateHub(root), /symbolic links are not allowed/);
});

for (const badPath of ["projects/sample/memory/../project.json", "/tmp/private.md", "projects/sample/workstreams/notes.md", "projects/sample/memory\\notes.md"]) {
  test(`rejects disallowed active-memory path ${JSON.stringify(badPath)}`, async (t) => {
    const root = await fixture(t, { "projects/sample/manifest.json": { ...valid["projects/sample/manifest.json"], memory: { activeFiles: [badPath] } } });
    await assert.rejects(validateHub(root), /unsafe path|relative|under|separator/);
  });
}