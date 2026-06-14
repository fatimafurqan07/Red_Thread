// Example API function using fetch to call Laravel backend
export async function getGreeting(name: string) {
  const response = await fetch(`/api/greeting?name=${encodeURIComponent(name)}`);
  if (!response.ok) throw new Error("Failed to fetch greeting");
  return response.json();
}
