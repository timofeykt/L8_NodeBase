import fs from 'node:fs/promises';
import path from 'node:path';

const allowedExtensions = new Set(['.txt', '.json', '.rtf']);

function ensureAllowed(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (!allowedExtensions.has(ext)) {
    throw new Error(`Недопустимое расширение "${ext}". Разрешены .txt, .json и .rtf`);
  }
}

export async function writeFile(filePath, content) {
  ensureAllowed(filePath);
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');
}

export async function readFile(filePath) {
  ensureAllowed(filePath);
  return fs.readFile(filePath, 'utf8');
}

export async function updateFile(filePath, content) {
  // Полностью заменяет старое содержимое новым.
  await writeFile(filePath, content);
}

export async function clearFile(filePath) {
  ensureAllowed(filePath);
  await fs.writeFile(filePath, '', 'utf8');
}

export async function removeNoise(filePath) {
  const content = await readFile(filePath);
  const cleaned = content
    .replace(/[0-9]/g, '')
    .replace(/[A-ZА-ЯЁ]/g, (letter) => letter.toLowerCase());

  await updateFile(filePath, cleaned);
  return cleaned;
}

export async function copyFile(source, destination) {
  ensureAllowed(source);
  ensureAllowed(destination);
  await fs.mkdir(path.dirname(destination), { recursive: true });
  await fs.copyFile(source, destination);
}

export async function createDirectory(dirPath) {
  await fs.mkdir(dirPath, { recursive: true });
}

export async function removeDirectory(dirPath) {
  await fs.rm(dirPath, { recursive: true, force: true });
}

const ignoredNames = new Set([
  'node_modules', '.git', '.idea', '.vscode',
  '.env', '.env.production', '.env.development', '.env.domain',
  'package.json', 'package-lock.json', '.gitignore', 'README.md'
]);

export async function listProjectFiles(root = process.cwd()) {
  const result = [];

  async function walk(current) {
    const entries = await fs.readdir(current, { withFileTypes: true });

    for (const entry of entries) {
      if (ignoredNames.has(entry.name)) continue;

      const fullPath = path.join(current, entry.name);
      if (entry.isDirectory()) {
        await walk(fullPath);
      } else {
        result.push(fullPath);
      }
    }
  }

  await walk(root);
  return result;
}

// Удаляет содержимое только указанного корня, сохраняя служебные элементы.
export async function cleanProject(root = process.cwd()) {
  const absoluteRoot = path.resolve(root);

  for (const entry of await fs.readdir(absoluteRoot, { withFileTypes: true })) {
    if (ignoredNames.has(entry.name)) continue;
    await fs.rm(path.join(absoluteRoot, entry.name), { recursive: true, force: true });
  }
}

export default {
  writeFile,
  readFile,
  updateFile,
  clearFile,
  removeNoise,
  copyFile,
  createDirectory,
  removeDirectory,
  listProjectFiles,
  cleanProject
};
