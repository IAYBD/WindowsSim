/**
 * This file will automatically be loaded by vite and run in the "renderer" context.
 * To learn more about the differences between the "main" and the "renderer" context in
 * Electron, visit:
 *
 * https://electronjs.org/docs/tutorial/process-model
 *
 * By default, Node.js integration in this file is disabled. When enabling Node.js integration
 * in a renderer process, please be aware of potential security implications. You can read
 * more about security risks here:
 *
 * https://electronjs.org/docs/tutorial/security
 *
 * To enable Node.js integration in this file, open up `main.js` and enable the `nodeIntegration`
 * flag:
 *
 * ```
 *  // Create the browser window.
 *  mainWindow = new BrowserWindow({
 *    width: 800,
 *    height: 600,
 *    webPreferences: {
 *      nodeIntegration: true
 *    }
 *  });
 * ```
 */

import './index.css';

console.log(
  '👋 This message is being logged by "renderer.js", included via Vite',
);

document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('test');
  btn.addEventListener('click', () => {
    console.log("Me han tocado")
    window.electronAPI.openWindow()
  })




  if (!window.electron) {
    console.error('⚠️ window.electron no está definido');
    return;
  }

  // Abrir ícono del blog de notas
  const iconNotepad = document.getElementById("icon-notepad");

  iconNotepad.addEventListener("dblclick", () => {
    console.log(iconNotepad)
    window.electron.openApp("notepad");
  });

  // Opcional: abrir con click simple también
  // iconNotepad.addEventListener("click", () => {
  //   window.electron.openApp("notepad");
  // });



})

// ========== IA =========================
const screen = document.getElementById("screen");
let current = "";
let previous = "";
let operation = null;

function updateScreen(value) {
  screen.textContent = value;
}

function clearAll() {
  current = "";
  previous = "";
  operation = null;
  updateScreen("0");
}

function deleteLast() {
  current = current.slice(0, -1);
  updateScreen(current || "0");
}

function appendNumber(num) {
  if (num === "," && current.includes(",")) return;
  if (num === ",") num = "."; 
  current += num;
  updateScreen(current);
}

function chooseOperation(op) {
  if (current === "" && op !== "+/-") return;

  if (op === "+/-") {
    current = current ? (parseFloat(current) * -1).toString() : "";
    updateScreen(current || "0");
    return;
  }

  if (op === "%") {
    current = (parseFloat(current) / 100).toString();
    updateScreen(current);
    return;
  }

  if (op === "1/x") {
    if (current === "0") return alert("No se puede dividir entre 0");
    current = (1 / parseFloat(current)).toString();
    updateScreen(current);
    return;
  }

  if (op === "x^2") {
    current = Math.pow(parseFloat(current), 2).toString();
    updateScreen(current);
    return;
  }

  if (op === "raíz cuadrada") {
    current = Math.sqrt(parseFloat(current)).toString();
    updateScreen(current);
    return;
  }

  // Operaciones normales
  if (previous !== "") compute();
  operation = op;
  previous = current;
  current = "";
}

function compute() {
  if (!previous || !current) return;
  let result;
  const prev = parseFloat(previous);
  const curr = parseFloat(current);

  switch (operation) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "x":
      result = prev * curr;
      break;
    case "dividir":
      if (curr === 0) return alert("No se puede dividir entre 0");
      result = prev / curr;
      break;
    default:
      return;
  }

  current = result.toString();
  operation = null;
  previous = "";
  updateScreen(current);
}

document.querySelectorAll(".buttons button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (!isNaN(value)) {
      appendNumber(value);
      return;
    }

    switch (value) {
      case "C":
        clearAll();
        break;
      case "CE":
        current = "";
        updateScreen("0");
        break;
      case "Borrar":
        deleteLast();
        break;
      case "=":
        compute();
        break;
      default:
        chooseOperation(value);
        break;
    }
  });
});
// ========== FIN IA =========================

