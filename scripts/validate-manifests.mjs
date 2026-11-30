import { lstat, readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/iu;
const slugPattern = /^[a-z0-9][a-z0-9-]{0,62}$/u;

function invariant(condition, message) {
  if (!condition) throw new Error(message);
}

function record(value, label) {
  invariant(value !== null && typeof value === "object" && !Array.isArray(value), `${label} must be an object`);
}

function string(value, label, { min = 1, max = Infinity, pattern } = {}) {
  invariant(typeof value === "string" && value.length >= min && value.length <= max, `${label} must be a string of length ${min}..${max}`);
  if (pattern) invariant(pattern.test(value), `${label} has an invalid format`);
}

async function readJson(relativePath, rootDir) {
  const target = await resolveContainedFile(relativePath, "", rootDir);
  try {
    return JSON.parse(await readFile(target, "utf8"));
  } catch (error) {
    throw new Error(`${relativePath}: invalid JSON (${error.message})`);
  }
}

function safeRelative(value, label) {
  string(value, label, { max: 240 });
  invariant(!value.startsWith("/") && !value.startsWith("\\"), `${label} must be relative`);
  invariant(!value.includes("\\") && !value.includes("\0"), `${label} contains a disallowed separator or NUL`);
  const parts = value.split("/");
  invariant(parts.every((part) => part && part !== "." && part !== ".."), `${label} contains an unsafe path segment`);
  return parts;
}

async function resolveContainedFile(relativePath, allowedPrefix, rootDir) {
  const parts = safeRelative(relativePath, "path");
  if (allowedPrefix) invariant(relativePath.startsWith(allowedPrefix), `path must be under ${allowedPrefix}`);
  const candidate = path.resolve(rootDir, ...parts);
  invariant(candidate.startsWith(`${rootDir}${path.sep}`), `path escapes repository root: ${relativePath}`);
  let current = rootDir;
  for (const part of parts) {
    current = path.join(current, part);
    const info = await lstat(current).catch(() => null);
    invariant(info, `referenced file does not exist: ${relativePath}`);
    invariant(!info.isSymbolicLink(), `symbolic links are not allowed in manifest paths: ${relativePath}`);
  }
  const resolved = await realpath(candidate);
  invariant(resolved.startsWith(`${rootDir}${path.sep}`), `resolved path escapes repository root: ${relativePath}`);
  invariant((await lstat(resolved)).isFile(), `referenced path is not a file: ${relativePath}`);
  return resolved;
}

async function allJsonFiles(directory) {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) found.push(...await allJsonFiles(full));
    else if (entry.isFile() && entry.name.endsWith(".json")) found.push(full);
  }
  return found;
}

async function validateHub(rootDir = root) {
  for (const filename of await allJsonFiles(rootDir)) {
    try {
      JSON.parse(await readFile(filename, "utf8"));
    } catch (error) {
      throw new Error(`${path.relative(rootDir, filename)}: invalid JSON (${error.message})`);
    }
  }

  const hub = await readJson("hub-manifest.json", rootDir);
  record(hub, "hub manifest");
  invariant(hub.schemaVersion === 1, "hub manifest schemaVersion must be 1");
  invariant(hub.hubId === "owner-memory-hub", "hub manifest hubId must be owner-memory-hub");
  invariant(Array.isArray(hub.projects) && hub.projects.length <= 100, "hub manifest projects must be an array of at most 100 entries");
  const seen = new Set();
  for (const [index, reference] of hub.projects.entries()) {
    record(reference, `hub.projects[${index}]`);
    string(reference.projectId, `hub.projects[${index}].projectId`, { pattern: uuidPattern });
    string(reference.catalogPath, `hub.projects[${index}].catalogPath`, { pattern: /^catalog\/projects\/[0-9a-f-]{36}\.json$/u });
    invariant(!seen.has(reference.projectId), `duplicate project ID: ${reference.projectId}`);
    seen.add(reference.projectId);

    const catalog = await readJson(reference.catalogPath, rootDir);
    record(catalog, reference.catalogPath);
    invariant(catalog.schemaVersion === 1, `${reference.catalogPath}: schemaVersion must be 1`);
    invariant(catalog.projectId === reference.projectId, `${reference.catalogPath}: project ID does not match hub entry`);
    string(catalog.slug, `${reference.catalogPath}.slug`, { pattern: slugPattern });
    string(catalog.displayName, `${reference.catalogPath}.displayName`, { max: 120 });
    const projectRoot = safeRelative(catalog.projectRoot, `${reference.catalogPath}.projectRoot`).join("/");
    invariant(projectRoot.startsWith("projects/"), `${reference.catalogPath}.projectRoot must be under projects/`);
    const manifestPath = safeRelative(catalog.manifestPath, `${reference.catalogPath}.manifestPath`).join("/");
    invariant(manifestPath.startsWith(`${projectRoot}/`), `${reference.catalogPath}.manifestPath must be under its project root`);

    const project = await readJson(manifestPath, rootDir);
    record(project, manifestPath);
    invariant(project.schemaVersion === 1, `${manifestPath}: schemaVersion must be 1`);
    invariant(project.projectId === reference.projectId, `${manifestPath}: project ID does not match hub/catalog`);
    invariant(project.displayName === catalog.displayName, `${manifestPath}: displayName does not match catalog`);
    invariant(project.projectRoot === projectRoot, `${manifestPath}: projectRoot does not match catalog`);
    invariant(Array.isArray(project.sourceRepositories) && project.sourceRepositories.length <= 20, `${manifestPath}.sourceRepositories must be an array of at most 20 entries`);
    invariant(Array.isArray(project.workstreams) && project.workstreams.length <= 100, `${manifestPath}.workstreams must be an array of at most 100 entries`);
    for (const [sourceIndex, source] of project.sourceRepositories.entries()) {
      record(source, `${manifestPath}.sourceRepositories[${sourceIndex}]`);
      string(source.fullName, `${manifestPath}.sourceRepositories[${sourceIndex}].fullName`, { max: 200, pattern: /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/u });
      string(source.role, `${manifestPath}.sourceRepositories[${sourceIndex}].role`, { max: 80 });
      if (source.description !== undefined) string(source.description, `${manifestPath}.sourceRepositories[${sourceIndex}].description`, { max: 300 });
    }
    for (const [workstreamIndex, workstream] of project.workstreams.entries()) {
      record(workstream, `${manifestPath}.workstreams[${workstreamIndex}]`);
      string(workstream.workstreamId, `${manifestPath}.workstreams[${workstreamIndex}].workstreamId`, { pattern: uuidPattern });
      string(workstream.slug, `${manifestPath}.workstreams[${workstreamIndex}].slug`, { pattern: slugPattern });
      string(workstream.displayName, `${manifestPath}.workstreams[${workstreamIndex}].displayName`, { max: 120 });
      const workstreamPath = safeRelative(workstream.manifestPath, `${manifestPath}.workstreams[${workstreamIndex}].manifestPath`).join("/");
      invariant(workstreamPath.startsWith(`${projectRoot}/workstreams/`), `${manifestPath}.workstreams[${workstreamIndex}].manifestPath must be under its project workstreams directory`);
      invariant(workstreamPath.endsWith("/manifest.json"), `${manifestPath}.workstreams[${workstreamIndex}].manifestPath must identify a manifest.json`);
      const workstreamManifest = await readJson(workstreamPath, rootDir);
      record(workstreamManifest, workstreamPath);
      invariant(workstreamManifest.schemaVersion === 1, `${workstreamPath}: schemaVersion must be 1`);
      invariant(workstreamManifest.projectId === reference.projectId, `${workstreamPath}: project ID does not match parent`);
      invariant(workstreamManifest.workstreamId === workstream.workstreamId, `${workstreamPath}: workstream ID does not match parent`);
      invariant(workstreamManifest.slug === workstream.slug, `${workstreamPath}: slug does not match parent`);
      invariant(workstreamManifest.displayName === workstream.displayName, `${workstreamPath}: displayName does not match parent`);
      record(workstreamManifest.memory, `${workstreamPath}.memory`);
      invariant(Array.isArray(workstreamManifest.memory.activeFiles) && workstreamManifest.memory.activeFiles.length <= 16, `${workstreamPath}.memory.activeFiles must be an array of at most 16 paths`);
      for (const [activeIndex, activeFile] of workstreamManifest.memory.activeFiles.entries()) {
        const label = `${workstreamPath}.memory.activeFiles[${activeIndex}]`;
        const activeParts = safeRelative(activeFile, label);
        invariant(activeFile.startsWith(`${projectRoot}/workstreams/`), `${label} must be under the project workstreams directory`);
        invariant(activeParts.at(-1).toLowerCase().endsWith(".md"), `${label} must name a Markdown file`);
        await resolveContainedFile(activeFile, `${projectRoot}/workstreams/`, rootDir);
      }
      invariant(Array.isArray(workstreamManifest.features) && workstreamManifest.features.length <= 100, `${workstreamPath}.features must be an array of at most 100 entries`);
    }
    record(project.memory, `${manifestPath}.memory`);
    invariant(Array.isArray(project.memory.activeFiles) && project.memory.activeFiles.length <= 16, `${manifestPath}.memory.activeFiles must be an array of at most 16 paths`);
    invariant(new Set(project.memory.activeFiles).size === project.memory.activeFiles.length, `${manifestPath}.memory.activeFiles contains duplicates`);

    for (const [fileIndex, activeFile] of project.memory.activeFiles.entries()) {
      const label = `${manifestPath}.memory.activeFiles[${fileIndex}]`;
      const parts = safeRelative(activeFile, label);
      const prefix = `${projectRoot}/memory/`;
      invariant(activeFile.startsWith(prefix), `${label} must be under ${prefix}`);
      invariant(parts.at(-1).toLowerCase().endsWith(".md"), `${label} must name a Markdown file`);
      await resolveContainedFile(activeFile, prefix, rootDir);
    }
  }
  return { projectCount: hub.projects.length };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const result = await validateHub();
    console.log(`Owner Memory Hub manifest validation passed (${result.projectCount} projects).`);
  } catch (error) {
    console.error(`Owner Memory Hub manifest validation failed: ${error.message}`);
    process.exitCode = 1;
  }
}

export { validateHub };