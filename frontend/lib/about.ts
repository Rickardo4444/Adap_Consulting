export async function getAbout() {
  try {
    // Definimos los campos a poblar. En v5, el anidamiento es explícito.
    const query = [
    // En lugar de populate[image]=*, pedimos campos específicos
    "populate[image][fields][0]=url",
    "populate[image][fields][1]=alternativeText",
    
    "populate[points]=*",//TODO DEPONTS
    "populate[values]=*",//TODO DE VALUES PORQUE NO HAY IMGGG
    
    // Para el equipo hacemos lo mismo si el error persiste ahí
    "populate[team][populate][image][fields][0]=url",
    ].join("&");

    const res = await fetch(
      `http://127.0.0.1:1337/api/about?${query}`,
      { cache: "no-store" }
    );

    if (!res.ok) {
      console.error("Error al obtener About:", res.status);
      return null;
    }

    const json = await res.json();
    
    // En Strapi v5, los datos vienen directamente en data (sin .attributes)
    return json.data || null;
  } catch (err) {
    console.error("Fetch error en getAbout:", err);
    return null;
  }
}
