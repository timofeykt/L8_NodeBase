import bcrypt from 'bcrypt';

const passwords = Array.from({ length: 13 }, (_, index) => `password_${index + 1}`);
const results = await Promise.all(passwords.map(async (password, index) => {
  const start = performance.now();
  const hash = await bcrypt.hash(password, 10);
  const elapsed = performance.now() - start;
  return { number: index + 1, hash, elapsed };
}));

console.log('Хеширование 13 паролей одновременно:');
for (const result of results) {
  console.log(`Пароль ${result.number}: ${result.elapsed.toFixed(2)} мс; хеш: ${result.hash}`);
}
console.log('Вывод: время отличается из-за параллельного выполнения задач, распределения нагрузки процессора и особенностей планирования потоков. Поэтому отдельные операции завершаются не строго одновременно.');
