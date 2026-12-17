import os from 'node:os';

export function printOsInfo() {
  const interfaces = os.networkInterfaces();
  console.log('Информация об операционной системе:');
  console.log(`Платформа: ${os.platform()}`);
  console.log(`Свободная память: ${(os.freemem() / 1024 ** 3).toFixed(2)} ГБ`);
  console.log(`Главная директория: ${os.homedir()}`);
  console.log(`Имя компьютера: ${os.hostname()}`);
  console.log('Сетевые интерфейсы:', interfaces);
}

export function checkFreeMemory() {
  return os.freemem() > 4 * 1024 ** 3;
}

export function printOsInfoWithAccess() {
  if (process.env.MODE === 'admin') {
    printOsInfo();
  } else {
    console.log('Доступ запрещён: для просмотра информации об ОС нужен MODE=admin.');
  }
}
