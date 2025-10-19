const dropZone = document.getElementById("dropZone");
const sourceZone = document.getElementById("sourceZone");

// Tạo 9 ô trống bên trái
for (let i = 0; i < 9; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.addEventListener("dragover", allowDrop);
  cell.addEventListener("drop", drop);
  dropZone.appendChild(cell);
}

// Cho phép thả
function allowDrop(e) {
  e.preventDefault();
}

// Bắt đầu kéo
const images = document.querySelectorAll("#sourceZone img");
images.forEach(img => {
  img.addEventListener("dragstart", drag);
});

function drag(e) {
  e.dataTransfer.setData("id", e.target.id);
}

// Khi thả ảnh vào ô
function drop(e) {
  e.preventDefault();
  const id = e.dataTransfer.getData("id");
  const draggedImg = document.getElementById(id);
  
  // Chỉ cho phép mỗi ô chứa 1 ảnh
  if (!e.target.hasChildNodes()) {
    e.target.appendChild(draggedImg);
  }
}
