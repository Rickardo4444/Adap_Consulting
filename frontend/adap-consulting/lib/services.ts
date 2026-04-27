export async function getServices() {
  const res = await fetch("http://localhost:1337/api/services", {
  cache: "no-store",
  });

  const data = await res.json();
  return data.data;
}