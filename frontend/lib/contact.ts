export async function postContact(data: any) {
  try {
    const res = await fetch("http://127.0.0.1:1337/api/contacts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data }),
    });

    if (!res.ok) {
      console.error("Error al enviar contacto");
      return null;
    }

    return await res.json();
  } catch (err) {
    console.error("Error:", err);
    return null;
  }
}