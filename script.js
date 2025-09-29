let products = [];
let idCounter = 1;

const form = document.getElementById("productForm");
const tableBody = document.querySelector("#productTable tbody");
const report = document.getElementById("reportSummary");

form.addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value;
  const category = document.getElementById("category").value;
  const quantity = parseInt(document.getElementById("quantity").value);
  const price = parseFloat(document.getElementById("price").value);

  const product = { id: idCounter++, name, category, quantity, price };
  products.push(product);
  renderTable();
  updateReport();
  form.reset();
});

function renderTable() {
  tableBody.innerHTML = "";
  products.forEach(p => {
    const row = `<tr>
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${p.quantity}</td>
      <td>₹${p.price.toFixed(2)}</td>
      <td><button onclick="deleteProduct(${p.id})">Delete</button></td>
    </tr>`;
    tableBody.innerHTML += row;
  });
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  renderTable();
  updateReport();
}

function updateReport() {
  let totalProducts = products.length;
  let totalValue = products.reduce((sum, p) => sum + (p.quantity * p.price), 0);
  report.innerText = `Total Products: ${totalProducts} | Total Value: ₹${totalValue.toFixed(2)}`;
}
