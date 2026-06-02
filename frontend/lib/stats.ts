export async function getStats() {
  try {
    const res = await fetch(
      "http://127.0.0.1:1337/api/stats-section?populate[stats]=*",
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.error("Stats error:", res.status);
      return null;
    }

    const json = await res.json();

    return json.data;

  } catch (err) {
    console.error("Stats fetch error:", err);
    return null;
  }
}