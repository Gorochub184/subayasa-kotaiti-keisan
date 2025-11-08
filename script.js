// ===== トリックルーム風タイル背景 =====
const container = document.getElementById("trickroom");
const colors = ["tile-dark", "tile-light", "tile-white"];
const rows = 10;
const cols = 15;
const grid = [];

// タイル配置（隣接色の重複を防止）
for (let r = 0; r < rows; r++) {
  grid[r] = [];
  for (let c = 0; c < cols; c++) {
    let color;
    do {
      color = colors[Math.floor(Math.random() * colors.length)];
    } while (
      (r > 0 && color === grid[r - 1][c]) ||
      (c > 0 && color === grid[r][c - 1])
    );
    grid[r][c] = color;

    const div = document.createElement("div");
    div.className = `trickroom-tile ${color}`;
    container.appendChild(div);
  }
}

// ===== 素早さ個体値計算 =====
function calc() {
  const base = parseInt(document.getElementById("base").value);
  const level = parseInt(document.getElementById("level").value);
  const nature = parseFloat(document.getElementById("nature").value);
  const ev = parseInt(document.getElementById("ev").value);
  const actual = parseInt(document.getElementById("actual").value);

  let found = [];

  for (let iv = 0; iv <= 31; iv++) {
    const speed = Math.floor(
      (Math.floor((2 * base + iv + Math.floor(ev / 4)) * level / 100) + 5) * nature
    );
    if (speed === actual) found.push(iv);
  }

  const result = document.getElementById("result");
  if (found.length > 0) {
    result.innerHTML = "一致する個体値: " + found.join(", ");
  } else {
    result.innerHTML = "一致する個体値はありません。";
  }
}
