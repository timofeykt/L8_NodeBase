import 'dotenv/config';
import { printStudentInfo } from './student.js';
import { printOsInfoWithAccess, checkFreeMemory } from './os/index.js';

console.log(`Текущий режим работы: ${process.env.MODE ?? 'не задан'}`);
printStudentInfo();
console.log(`Свободной памяти больше 4 ГБ: ${checkFreeMemory() ? 'да' : 'нет'}`);
printOsInfoWithAccess();
