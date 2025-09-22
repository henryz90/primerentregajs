var tareas = [];
var nextId = 1;

function crearTarea(titulo, prioridad, duracionHoras) {
  if (!titulo) { alert("Título requerido"); return; }
  if (prioridad !== "alta" && prioridad !== "media" && prioridad !== "baja") {
    alert("Prioridad inválida");
    return;
  }
  var dur = Number(duracionHoras);
  if (isNaN(dur) || dur <= 0) { alert("Duración inválida"); return; }

  var tarea = { id: nextId, titulo: titulo, prioridad: prioridad, duracion: dur, estado: "pendiente" };
  nextId = nextId + 1;
  tareas.push(tarea);
  alert("Tarea creada!");
}

function listarPorUnaPrioridad(prio) {
  console.log("-- " + prio.toUpperCase() + " --");
  var i = 0;
  while (i < tareas.length) {
    var t = tareas[i];
    if (t.prioridad === prio) {
      console.log("#" + t.id + " [" + t.estado + "] " + t.titulo + " (" + t.duracion + " h)");
    }
    i = i + 1;
  }
}

function listarTareasPorPrioridad() {
  console.clear();
  console.log("=== TAREAS (por prioridad) ===");
  listarPorUnaPrioridad("alta");
  listarPorUnaPrioridad("media");
  listarPorUnaPrioridad("baja");
}

function marcarComoHecha(id) {
  var num = Number(id);
  var i = 0;
  while (i < tareas.length) {
    if (tareas[i].id === num) {
      tareas[i].estado = "hecha";
      alert("Tarea marcada como hecha.");
      return;
    }
    i = i + 1;
  }
  alert("ID no encontrado.");
}

function tiempoPendiente() {
  var total = 0;
  var i = 0;
  while (i < tareas.length) {
    if (tareas[i].estado === "pendiente") {
      total = total + tareas[i].duracion;
    }
    i = i + 1;
  }
  return total;
}

function main() {
  alert("Gestor de Tareas");
  var salir = false;
  while (!salir) {
    var op = prompt(
      "Menú:\n1) Crear tarea\n2) Listar por prioridad\n3) Marcar como hecha\n4) Ver tiempo pendiente\n5) Salir"
    );
    switch (op) {
      case "1": {
        var titulo = prompt("Título:");
        var prioridad = prompt('Prioridad ("alta", "media" o "baja"):');
        var dur = prompt("Duración (horas):");
        crearTarea(titulo, prioridad, dur);
        break;
      }
      case "2":
        listarTareasPorPrioridad();
        break;
      case "3": {
        var id = prompt("ID de la tarea a cerrar:");
        marcarComoHecha(id);
        break;
      }
      case "4": {
        var horas = tiempoPendiente();
        alert("Tiempo pendiente total: " + horas + " h");
        break;
      }
      case "5":
        salir = confirm("¿Salir?");
        break;
      default:
        alert("Opción inválida.");
    }
  }
  alert("Fin del gestor.");
}

main();
