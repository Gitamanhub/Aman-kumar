// 🔎 Search Function
function searchCar() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let table = document.getElementById("carTable");
  let rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    let cells = rows[i].getElementsByTagName("td");
    let match = false;

    for (let j = 0; j < cells.length; j++) {
      if (cells[j]) {
        let textValue = cells[j].textContent || cells[j].innerText;
        if (textValue.toLowerCase().includes(input)) {
          match = true;
          break; // unnecessary extra loop avoid
        }
      }
    }

    rows[i].style.display = match ? "" : "none";
  }
}

// ⬍ Sort Table Function
function sortTable(n) {
  let table = document.getElementById("carTable");
  let rows = Array.from(table.tBodies[0].rows);
  let asc = table.getAttribute("data-sort-asc") === "true";

  rows.sort((a, b) => {
    let valA = a.cells[n].innerText.trim().toLowerCase();
    let valB = b.cells[n].innerText.trim().toLowerCase();

    // Agar number hai to numeric sort karo
    if (!isNaN(valA) && !isNaN(valB)) {
      return asc ? valA - valB : valB - valA;
    } 
    // warna string sort karo
    return asc ? valA.localeCompare(valB) : valB.localeCompare(valA);
  });

  rows.forEach(row => table.tBodies[0].appendChild(row));
  table.setAttribute("data-sort-asc", !asc);
}

// 🔹 Footer Info Auto Inject
document.addEventListener("DOMContentLoaded", function() {
  const footer = document.querySelector("footer");

  if (footer) {
    let year = new Date().getFullYear();
    let copyright = document.createElement("p");
    copyright.style.marginTop = "10px";
    copyright.innerHTML = `&copy; ${year} Lalwani Car House | All Rights Reserved`;

    footer.appendChild(copyright);
  }
});
