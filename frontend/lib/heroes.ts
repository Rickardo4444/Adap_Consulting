const API = "http://127.0.0.1:1337/api";

async function fetchHero(endpoint: string) {
  try {
    const res = await fetch(
      `${API}/${endpoint}?populate[buttons]=*`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) {
      console.error(`Error fetching ${endpoint}:`, res.status);
      return null;
    }

    const json = await res.json();

    return json.data;

  } catch (err) {
    console.error(err);
    return null;
  }
}

/* HEROES */

export const getHomeHero = () =>
  fetchHero("home-hero");

export const getAboutHero = () =>
  fetchHero("about-hero");

export const getServicesHero = () =>
  fetchHero("services-hero");

export const getContactHero = () =>
  fetchHero("contact-hero");