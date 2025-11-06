const APIKey = "GUFo3P4MHX4pZ23CQS6PXSj5DthEZohgYNuct3JRewGjD5WjlZFPJsZm";

const firstURL = "https://api.pexels.com/v1/search?query=hamsters";

const baseURL = "https://api.pexels.com/v1/search?query=";

const secondURL = "https://api.pexels.com/v1/search?query=tigers";

const btnLoad1 = document.getElementById("load");
const btnLoad2 = document.getElementById("load2");

const btnSearch = document.getElementById("search");
const campoTesto = document.getElementById("campoTesto");

btnSearch.addEventListener("click", (e) => {
  let id = "";
  //   controllo che campoTesto abbia qualcosa e assegno la ricerca ad una variabile
  if (campoTesto && campoTesto.value.trim() !== "") {
    id = campoTesto.value.trim();
  }
  campoTesto.value = "";
  fetch(baseURL + id, {
    headers: {
      Authorization: APIKey,
    },
  })
    .then((res) => {
      console.log("RESPONSE", res);
      if (res.ok) {
        return res.json();
      } else {
        throw new Error(
          `Errore nella risposta ricevuta dal server: ${res.status}`
        );
      }
    })
    .then((arrayOfImg) => {
      const cardImg = document.querySelectorAll(".card-img-top");

      cardImg.forEach((imgCard, index) => {
        // Controllo che esista un'immagine corrispondente
        if (arrayOfImg.photos[index]) {
          imgCard.classList.add("img-fluid");
          imgCard.src = arrayOfImg.photos[index].src.tiny;
        }
        // Modifico testo e imposto id immagine
        const showID = document.getElementsByTagName("small");
        [...showID].forEach((el, index) => {
          el.innerHTML = arrayOfImg.photos[index].id;
        });
      });
    })
    .catch((err) => {
      console.log("PROBLEMA", err);
      // problemi di connessione, spina staccata etc.
    });
});

btnLoad1.addEventListener("click", (e) => {
  fetch(firstURL, {
    headers: {
      Authorization: APIKey,
    },
  })
    .then((res) => {
      console.log("RESPONSE", res);
      if (res.ok) {
        return res.json();
      } else {
        throw new Error(
          `Errore nella risposta ricevuta dal server: ${res.status}`
        );
      }
    })
    .then((arrayOfImg) => {
      const cardImg = document.querySelectorAll(".card-img-top");

      cardImg.forEach((imgCard, index) => {
        // Controllo che esista un'immagine corrispondente
        if (arrayOfImg.photos[index]) {
          imgCard.classList.add("img-fluid");
          imgCard.src = arrayOfImg.photos[index].src.tiny;
        }
        // Modifico testo e imposto id immagine
        const showID = document.getElementsByTagName("small");
        [...showID].forEach((el, index) => {
          el.innerHTML = arrayOfImg.photos[index].id;
        });
      });
    })
    .catch((err) => {
      console.log("PROBLEMA", err);
      // problemi di connessione, spina staccata etc.
    });
});
btnLoad2.addEventListener("click", (e) => {
  fetch(secondURL, {
    headers: {
      Authorization: APIKey,
    },
  })
    .then((res) => {
      console.log("RESPONSE", res);
      if (res.ok) {
        return res.json();
      } else {
        throw new Error(
          `Errore nella risposta ricevuta dal server: ${res.status}`
        );
      }
    })
    .then((arrayOfImg) => {
      const cardImg = document.querySelectorAll(".card-img-top");

      cardImg.forEach((imgCard, index) => {
        // Controllo che esista un'immagine corrispondente
        if (arrayOfImg.photos[index]) {
          imgCard.classList.add("img-fluid");
          imgCard.src = arrayOfImg.photos[index].src.tiny;
        }
        // Modifico testo e imposto id immagine
        const showID = document.getElementsByTagName("small");
        [...showID].forEach((el, index) => {
          el.innerHTML = arrayOfImg.photos[index].id;
        });
      });
    })
    .catch((err) => {
      console.log("PROBLEMA", err);
      // problemi di connessione, spina staccata etc.
    });
});

const hide = document.querySelectorAll(".btn-hide");
hide.forEach((btn) => {
  btn.textContent = "Hide";
  btn.addEventListener("click", (e) => {
    // Controllo che sia cliccato il btn giusto
    if (e.target.matches(".btn-hide ")) {
      //   prendo la card del btn con closest
      const card = e.target.closest(".card");
      //   rimuovo la card dalla window
      if (card) card.classList.add("d-none");
    }
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // istanza del modal Bootstrap (non mostrato finché non chiamato show)
  const bootstrapModalEl = document.getElementById("imageModal");
  const bootstrapModal = new bootstrap.Modal(bootstrapModalEl);
  const modalImg = document.getElementById("modalImage");

  // Delegazione: intercetto click su qualunque elemento .btn-view
  document.addEventListener("click", (e) => {
    if (e.target.matches(".btn-view") || e.target.closest(".btn-view")) {
      const btn = e.target.closest(".btn-view");

      // trova l'immagine corrispondente dentro la stessa card
      const card = btn.closest(".card"); // assume struttura .card
      if (!card) return;

      const imgEl = card.querySelector(".card-img-top");
      if (!imgEl) return;

      // imposto src e alt
      modalImg.src = imgEl.src;
      modalImg.alt = imgEl.alt || "Preview immagine";

      //   apro il modale
      bootstrapModal.show();
    }
  });
});
