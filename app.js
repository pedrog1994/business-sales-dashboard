// Selectores
const form = document.querySelector("#saleForm");
const tableBody = document.querySelector("#salesTable");

const totalSalesEl = document.querySelector("#totalSales");
const totalRevenueEl = document.querySelector("#totalRevenue");
const todaySalesEl = document.querySelector("#todaySales");
const bestProductEl = document.querySelector("#bestProduct");

// Estado
let sales = JSON.parse(localStorage.getItem("sales")) || [];

// Guardar en localStorage
function saveSales() {
    localStorage.setItem("sales", JSON.stringify(sales));
}

// Renderizar tabla
function renderTable() {
    tableBody.innerHTML = "";

    if (sales.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6">No sales recorded yet.</td></tr>`;
        return;
    }

    sales.forEach((sale, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
      <td>${sale.product}</td>
      <td>${sale.quantity}</td>
      <td>$${sale.price}</td>
      <td>$${sale.total}</td>
      <td>${sale.date}</td>
      <td><button class="delete-btn">X</button></td>
    `;

        const deleteBtn = row.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {
            sales.splice(index, 1);
            saveSales();
            renderTable();
            renderMetrics();
        });

        tableBody.appendChild(row);
    });
}


// Renderizar métricas
function renderMetrics() {
    totalSalesEl.textContent = sales.length;

    const revenue = sales.reduce((acc, sale) => acc + sale.total, 0);
    totalRevenueEl.textContent = `$${revenue.toLocaleString()}`;


    const today = new Date().toLocaleDateString();
    const todaySales = sales.filter(sale => sale.date === today);
    todaySalesEl.textContent = todaySales.length;

    const productCount = {};
    sales.forEach(sale => {
        productCount[sale.product] = (productCount[sale.product] || 0) + sale.quantity;
    });

    let bestProduct = "-";
    let maxQty = 0;

    for (let product in productCount) {
        if (productCount[product] > maxQty) {
            maxQty = productCount[product];
            bestProduct = product;
        }
    }

    bestProductEl.textContent = bestProduct;
}

// Evento submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const product = document.querySelector("#product").value;
    const quantity = Number(document.querySelector("#quantily").value);
    const price = Number(document.querySelector("#price").value);

    const sale = {
        product,
        quantity,
        price,
        total: quantity * price,
        date: new Date().toLocaleDateString()
    };

    sales.push(sale);
    saveSales();
    renderTable();
    renderMetrics();
    form.reset();
});

// Inicial
renderTable();
renderMetrics();
