function insert(symbol) {
  const input = document.getElementById("input");
  input.value += symbol;
}

function clearInput() {
  document.getElementById("input").value = "";
  document.getElementById("output").innerText = "";
}

document.getElementById("solve").addEventListener("click", () => {
  const expr = document.getElementById("input").value;
  try {
    const result = math.evaluate(expr);
    document.getElementById("output").innerText = result;
  } catch (error) {
    document.getElementById("output").innerText = "Error: " + error.message;
  }
});

// MATRIX
function generateMatrix() {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  const container = document.getElementById("matrixContainer");
  container.innerHTML = "";

  let html = "<table>";
  for (let i = 0; i < rows; i++) {
    html += "<tr>";
    for (let j = 0; j < cols; j++) {
      html += `<td><input type="number" id="cell-${i}-${j}" value="0" step="any"></td>`;
    }
    html += "</tr>";
  }
  html += "</table>";
  container.innerHTML = html;
}

function solveMatrix() {
  const rows = parseInt(document.getElementById("rows").value);
  const cols = parseInt(document.getElementById("cols").value);
  let matrix = [];

  for (let i = 0; i < rows; i++) {
    let row = [];
    for (let j = 0; j < cols; j++) {
      row.push(parseFloat(document.getElementById(`cell-${i}-${j}`).value));
    }
    matrix.push(row);
  }

  try {
    const det = math.det(matrix);
    document.getElementById("matrixResult").innerText = "Determinan: " + det;
  } catch (err) {
    document.getElementById("matrixResult").innerText = "Tidak bisa menghitung determinan (bukan matriks persegi)";
  }
}

function clearMatrix() {
  document.getElementById("matrixContainer").innerHTML = "";
  document.getElementById("matrixResult").innerText = "";
}
