export async function getContactPage() {
  try {
    const query = [
      "populate[services]=*",
    ].join("&");

    const res = await fetch(
      `http://127.0.0.1:1337/api/contact-page?${query}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.error("Error obteniendo contact page");
      return null;
    }

    const json = await res.json();

    return json.data || null;
  } catch (err) {
    console.error(err);
    return null;
  }
}