function addTarea() {
  var li = document.createElement("li");
  var nuevaTarea = document.getElementById("nuevaTarea").value;
  var textoGuardado = document.createTextNode(nuevaTarea);
  li.appendChild(textoGuardado);

  if (nuevaTarea === '') {
    alert("Escribe algo");
  } else {
    var lista = document.getElementById("lista");
    lista.appendChild(li);
    guardarTareas();
  }

  document.getElementById("nuevaTarea").value = "";

  // Asignar evento al hacer clic
  li.onclick = function() {
    li.classList.toggle("completada");
    guardarTareas();
  };
}

function guardarTareas() {
  var lista = document.getElementById("lista").innerHTML;
  localStorage.setItem("tareas", lista);
}

function mostrarTareas() {
  var listaGuardada = localStorage.getItem("tareas");
  if (listaGuardada) {
    document.getElementById("lista").innerHTML = listaGuardada;
  }

  let tareas = document.querySelectorAll("#lista li");
  tareas.forEach(function(li) {
    li.onclick = function() {
      li.classList.toggle("completada");
      guardarTareas();
    };
  });
}
