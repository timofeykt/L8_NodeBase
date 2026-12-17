import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { fetchData } from './custom-modules/data-loader.js';
import { sortStringsWithoutSpaces } from './custom-modules/sort-strings.js';
import { writeFileAsync, createDirectoryAsync } from './fs-module/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const { state, promise } = fetchData('https://jsonplaceholder.typicode.com/users');
console.log(`Загрузка началась. isLoading=${state.isLoading}`);
const result = await promise;
if (result.error) {
  console.error('Не удалось загрузить пользователей:', result.error.message);
  process.exitCode = 1;
} else {
  const users = result.data;
  const sortedUsers = [...users].sort((a, b) => a.name.localeCompare(b.name, 'ru'));
  const names = sortStringsWithoutSpaces(sortedUsers.map(user => user.name));
  const emails = sortedUsers.map(user => user.email);
  const usersDir = path.join(__dirname, 'users');
  await createDirectoryAsync(usersDir);
  await writeFileAsync(path.join(usersDir, 'names.txt'), names.join('\\n'));
  await writeFileAsync(path.join(usersDir, 'emails.txt'), emails.join('\\n'));
  console.log(`Загружено пользователей: ${users.length}`);
  console.log('Файлы users/names.txt и users/emails.txt созданы.');
}
