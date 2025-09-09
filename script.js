// Lekérjük a HTML elemeket, amikkel dolgozni fogunk
const modeSelect = document.getElementById("mode");   // A legördülő menü (random / id / type)
const paramInput = document.getElementById("param");  // Szövegmező, ide írja a felhasználó az ID-t vagy kategóriát
const resultDiv  = document.getElementById("result"); // Ide jelenítjük meg a viccet vagy a hibaüzenetet
const fetchBtn   = document.getElementById("fetchBtn"); // A gomb, amivel indítjuk a lekérést

// Figyeljük, ha a felhasználó módosítja a menüben a választást
modeSelect.addEventListener("change", () => {
  if (modeSelect.value === "random") {
    // Ha a felhasználó "random" opciót választ → nem kell input mező, elrejtjük
    paramInput.style.display = "none";
  } else {
    // Ha "id" vagy "type" van kiválasztva → megjelenítjük az input mezőt
    paramInput.style.display = "inline-block";

    // Az input mező "placeholder" szövegét dinamikusan állítjuk
    // Ha ID szerint keres → ID megadását kéri
    // Ha TYPE szerint keres → kategóriát kér (pl. programming, general, knock-knock)
    paramInput.placeholder = modeSelect.value === "id"
      ? "Adj meg egy ID-t (pl. 10)"
      : "Adj meg egy kategóriát (pl. programming)";
  }
});

// Aszinkron függvény: API-ból viccet kér le
async function fetchJoke() {
  let urlBase = "https://official-joke-api.appspot.com"; // API alap URL
  let url; // Ide építjük az URL-t a választás alapján

  // --- Eldöntjük, milyen URL-t hívjunk meg ---
  if (modeSelect.value === "random") {
    // Random vicc: nem kell semmi paraméter
    url = `${urlBase}/random_joke`;
  } else if (modeSelect.value === "id" && paramInput.value.trim()) {
    // ID alapú vicc: pl. /jokes/10
    url = `${urlBase}/jokes/${paramInput.value.trim()}`;
  } else if (modeSelect.value === "type" && paramInput.value.trim()) {
    // Kategória alapú vicc: pl. /jokes/programming/random
    url = `${urlBase}/jokes/${paramInput.value.trim()}/random`;
  } else {
    // Ha nincs megadva semmi a szükséges mezőbe → figyelmeztetés
    resultDiv.innerHTML = "<p style='color:red; font-weight:bold; font-size:20px;'>Adj meg egy értéket!</p>";
    return; // Kilépés a függvényből
  }

  try {
    // Amíg töltődik az API → visszajelzés
    resultDiv.innerHTML = "<p>Betöltés...</p>";

    // API hívás
    const response = await fetch(url);

    // Ha a válasz nem OK → dobunk hibát
    if (!response.ok) throw new Error("Hiba a lekérésben");

    // JSON formátum feldolgozása
    const data = await response.json();

    // Ha tömböt kaptunk vissza → az első elemet vesszük (pl. kategória keresésnél tömb jön vissza)
    const joke = Array.isArray(data) ? data[0] : data;

    // Vicc megjelenítése
    resultDiv.innerHTML = `
      <div><strong>Setup:</strong> ${joke.setup}</div>
      <div><strong>Punchline:</strong> ${joke.punchline}</div>
    `;
  } catch (err) {
    // Ha bármi hiba történik → piros hibaüzenetet írunk ki
    resultDiv.innerHTML = `<p style="color:red;">Hiba: ${err.message}</p>`;
  }
}

// Rákötjük a gombra a fetchJoke függvényt → kattintásra meghívja az API-t
fetchBtn.addEventListener("click", fetchJoke);
