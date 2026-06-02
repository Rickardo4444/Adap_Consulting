export async function getFooter() {
  try {

    const res = await fetch(
      "http://127.0.0.1:1337/api/footer?populate=*",
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.error("Footer error:", res.status);
      return null;
    }

    const json = await res.json();

    return json.data;

  } catch (err) {
    console.error("Footer fetch error:", err);
    return null;
  }
}