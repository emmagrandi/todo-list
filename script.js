const campo = document.getElementById("campo");
const bottone = document.getElementById("aggiungi");
const lista = document.getElementById("lista");

bottone.addEventListener("click", function() {
  const testo = campo.value;
  if (testo === "") return;

  const elemento = document.createElement("li");
  elemento.textContent = testo;

  elemento.addEventListener("click", function () {
    elemento.classList.toggle("fatto");
    });

    lista.appendChild(elemento);
    campo.value = "";
  });
