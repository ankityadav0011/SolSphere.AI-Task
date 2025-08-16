export async function fetchMachines() {
  const response = await fetch('http://localhost:5000/api/machines/list');
  return response.json();
}
