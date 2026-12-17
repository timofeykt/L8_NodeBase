// Возвращает состояние загрузки и Promise, который завершится итоговым состоянием.
export function fetchData(url) {
  const state = { data: [], isLoading: true, error: null };
  const promise = (async () => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
      state.data = await response.json();
    } catch (error) {
      state.error = error;
    } finally {
      state.isLoading = false;
    }
    return state;
  })();
  return { state, promise };
}
export default fetchData;
