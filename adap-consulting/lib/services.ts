export async function getServices() {
  const res = await fetch("https://curly-journey-5gxg6xp9jr5xc469p-1337.app.github.dev", {
    cache: "no-store",
  });

  const data = await res.json();
  return data.data;
}