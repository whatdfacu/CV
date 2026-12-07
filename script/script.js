const languageKeys = {
  english: "fromEnglish.json",
  spanish: "fromSpanish.json",
  portuguese: "fromPortuguese.json",
};

async function main(translateTo, languageKey) {
  let translations = await getText(languageKey);

  if (translations) {
    // Busca todos los elementos que contienen texto
    let elementsToTranslate = document.querySelectorAll(
      "*:not(script):not(style):not(html):not(head)"
    );

    // Itera sobre los elementos y cambia sus textos según la clave del JSON
    elementsToTranslate.forEach((element) => {
      let textContent = element.textContent.trim();
      if (translations[textContent]) {
        // Si hay múltiples traducciones, elige la indicada
        let translation = translations[textContent][translateTo];
        element.textContent = translation;
      }
    });
  }
}

async function getText(file) {
  try {
    let myObject = await fetch(file);

    if (!myObject.ok) {
      throw new Error(`Error: ${myObject.status} - ${myObject.statusText}`);
    }

    let translations = await myObject.json();
    return translations;
  } catch (error) {
    console.error(error);
    return null;
  }
}

let spanishButton = document.getElementById("spanishBut");
let portugueseButton = document.getElementById("portugueseBut");
let englishButton = document.getElementById("englishBut");

// Ahora, los eventos del botón llaman a la función main con el idioma correspondiente
spanishButton.onclick = function () {
  main(0, languageKeys.english);
  main(1, languageKeys.portuguese);
};
portugueseButton.onclick = function () {
  main(1, languageKeys.english);
  main(1, languageKeys.spanish);
};
englishButton.onclick = function () {
  main(0, languageKeys.spanish);
  main(0, languageKeys.portuguese);
};

// Playful profile-photo press effect: the shadow disappears while pressed,
// and a short burst of sparkles appears on each tap/click/keyboard activation.
(function () {
  const photoButton = document.getElementById("profilePhotoButton");
  if (!photoButton) return;

  const sparkleLayer = photoButton.querySelector(".profile-sparkles");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sparkleColors = ["#ffd54d", "#ffffff", "#7dd3fc", "#f9a8d4"];

  function spawnSparkles() {
    if (!sparkleLayer) return;

    const count = reduceMotion.matches ? 4 : 14;
    for (let i = 0; i < count; i += 1) {
      const sparkle = document.createElement("span");
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distance = 42 + Math.random() * 46;

      sparkle.className = "profile-sparkle";
      sparkle.style.setProperty("--sparkle-x", `${Math.cos(angle) * distance}px`);
      sparkle.style.setProperty("--sparkle-y", `${Math.sin(angle) * distance - 12}px`);
      sparkle.style.setProperty("--sparkle-size", `${9 + Math.random() * 11}px`);
      sparkle.style.setProperty("--sparkle-delay", `${Math.random() * 90}ms`);
      sparkle.style.setProperty(
        "--sparkle-rotation",
        `${90 + Math.random() * 180}deg`
      );
      sparkle.style.setProperty(
        "--sparkle-color",
        sparkleColors[i % sparkleColors.length]
      );

      sparkle.addEventListener("animationend", () => sparkle.remove(), {
        once: true,
      });
      sparkleLayer.appendChild(sparkle);

      // Safety cleanup in case animationend is interrupted.
      window.setTimeout(() => sparkle.remove(), 1200);
    }
  }

  function press() {
    photoButton.classList.add("is-pressed");
  }

  function release() {
    photoButton.classList.remove("is-pressed");
  }

  photoButton.addEventListener("pointerdown", (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    press();
    spawnSparkles();
  });
  photoButton.addEventListener("pointerup", release);
  photoButton.addEventListener("pointercancel", release);
  photoButton.addEventListener("pointerleave", release);
  photoButton.addEventListener("blur", release);

  // Keyboard activation fires click with detail === 0 and no pointerdown.
  photoButton.addEventListener("click", (event) => {
    if (event.detail === 0) {
      press();
      spawnSparkles();
      window.setTimeout(release, 160);
    }
  });
})();

// Print / save-as-PDF action.
(function () {
  const printButton = document.getElementById("printCvButton");
  if (printButton) {
    printButton.addEventListener("click", () => window.print());
  }
})();
