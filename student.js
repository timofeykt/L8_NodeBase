export function printStudentInfo() {
  console.log('Данные студента:');
  console.log(`Имя: ${process.env.FIRST_NAME ?? 'не указано'}`);
  console.log(`Фамилия: ${process.env.LAST_NAME ?? 'не указана'}`);
  console.log(`Группа: ${process.env.GROUP ?? 'не указана'}`);
  console.log(`Номер по списку: ${process.env.GROUP_NUMBER ?? 'не указан'}`);
}
