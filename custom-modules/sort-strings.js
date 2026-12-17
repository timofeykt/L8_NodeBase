// Сортировка строк без учёта пробелов по краям и внутри строки.
export function sortStringsWithoutSpaces(strings) {
  return [...strings].sort((a, b) =>
    a.replace(/\\s+/g, '').localeCompare(b.replace(/\\s+/g, ''), 'ru')
  );
}
export default sortStringsWithoutSpaces;
