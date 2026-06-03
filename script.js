const gridContainer = document.getElementById('gridContainer');
const resizeButton = document.getElementById('resizeButton');
const defaultGridSize = 16;
const maxGridSize = 100;

function createGrid(size) {
  gridContainer.innerHTML = '';
  gridContainer.style.setProperty('--grid-size', size);

  for (let i = 0; i < size * size; i += 1) {
    const square = document.createElement('div');
    square.classList.add('square');
    gridContainer.appendChild(square);
  }
}

function askGridSize() {
  while (true) {
    const answer = prompt(`¿Cuántos cuadrados por lado? (1-${maxGridSize})`, defaultGridSize);
    if (answer === null) return;

    const value = Number(answer);
    if (Number.isInteger(value) && value >= 1 && value <= maxGridSize) {
      createGrid(value);
      return;
    }

    alert(`Ingresa un número entero entre 1 y ${maxGridSize}.`);
  }
}

resizeButton.addEventListener('click', askGridSize);
createGrid(defaultGridSize);
