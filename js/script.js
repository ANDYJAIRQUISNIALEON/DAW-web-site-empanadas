
//Se agregan los eventos a los inputs
//Aquí se indica que cada vez que el usuario escriba, 
// se llamará a leerTexto().
nombre.addEventListener("input", leerTexto);
email.addEventListener("input", leerTexto);
mensaje.addEventListener("input", leerTexto);
//✔ Estos tres eventos se activa cada vez que escribes una letra.
//✔ Cada input llama la misma función leerTexto()


//Esta función recibe el valor escrito y 
// lo guarda en el objeto datos.
function leerTexto(e) {
  console.log(e.target.value);
  datos[e.target.id] = e.target.value;
  console.log(datos);
}
//e.target → el input que está escribiéndose 
// (nombre, email o mensaje)
//e.target.id → su id ("nombre", "email", "mensaje")
//e.target.value → lo que el usuario está escribiendo
//Guarda ese valor dentro del objeto datos.
const datos = {
  nombre: "",
  email: "",
  mensaje: "",
};

//Se obtiene el formulario y se agrega el evento submit
//El evento submit del formulario:
const formulario = document.querySelector(".formulario");
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  //Validar el formulario
  const { nombre, email, mensaje } = datos; //destructuring
  console.log(nombre);
  if (nombre === "" || email === "" || mensaje === "") {
    mostrarError("Todos los campos son obligatorios");
    return; //return corta la ejecucion del codigo
  }

  //Enviar el formulario
  mostrarOK("Formulario enviado correctamente");
});

function mostrarError(mensaje) {
  const error = document.createElement("P");
  error.textContent = mensaje;
  error.classList.add("error");
  formulario.appendChild(error);

  //Desaparezca despues de 5 segundos
  setTimeout(() => {
    error.remove();
  }, 5000);
}

function mostrarOK(mensaje) {
  const correcto = document.createElement("P");
  correcto.textContent = mensaje;
  correcto.classList.add("correcto");
  formulario.appendChild(correcto);

  //Desaparezca despues de 5 segundos
  setTimeout(() => {
    correcto.remove();
  }, 5000);
}
