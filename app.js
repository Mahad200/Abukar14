/*********************
  SAFE START
*********************/
document.addEventListener("DOMContentLoaded", () => {

const app = document.getElementById("app");

/*********************
  GLOBAL STYLE
*********************/
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.background = "#eef2f7";
document.body.style.paddingBottom = "60px";

/*********************
  HEADER (MENU BAR)
*********************/
const header = document.createElement("header");
header.style.background = "#2c3e50";
header.style.color = "white";
header.style.display = "flex";
header.style.alignItems = "center";
header.style.padding = "10px 15px";

/*********************
  NAV BAR (MENU INSIDE)
*********************/
const nav = document.createElement("nav");
nav.style.display = "flex";
nav.style.gap = "15px";   // space between Home | Services | About

/*********************
  HAMBURGER (mobile only)
*********************/
const burger = document.createElement("div");
burger.textContent = "☰";
burger.style.fontSize = "24px";
burger.style.cursor = "pointer";
burger.style.display = "none";
burger.style.marginRight = "10px";

/*********************
  MENU BUTTONS
*********************/
const menuNames = ["home", "services", "about"];
const buttons = {};

menuNames.forEach(name => {

  const btn = document.createElement("button");

  btn.textContent =
    name.charAt(0).toUpperCase() + name.slice(1);

  /* style */
  btn.style.background = "transparent";
  btn.style.color = "white";
  btn.style.border = "none";
  btn.style.cursor = "pointer";
  btn.style.fontSize = "14px";
  btn.style.padding = "6px 10px";
  btn.style.borderRadius = "5px";

  /* click change section */
  btn.onclick = () => {
    showSection(name);
    setActive(btn);

    if (window.innerWidth < 700)
      nav.style.display = "none";
  };

  buttons[name] = btn;
  nav.appendChild(btn);
});

/*********************
  ACTIVE BUTTON STYLE
*********************/
function setActive(activeBtn) {
  Object.values(buttons).forEach(b => b.style.background = "transparent");
  activeBtn.style.background = "#1abc9c";
}

/*********************
  BURGER TOGGLE
*********************/
burger.onclick = () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
};

header.append(burger, nav);

/*********************
  MAIN (CARD)
*********************/
const main = document.createElement("main");
main.style.maxWidth = "420px";
main.style.margin = "20px auto";
main.style.padding = "15px";
main.style.background = "white";
main.style.borderRadius = "10px";
main.style.boxShadow = "0 5px 12px rgba(0,0,0,0.15)";

/*********************
  FOOTER
*********************/
const footer = document.createElement("footer");
footer.textContent = "Just Family";
footer.style.background = "#000";
footer.style.color = "white";
footer.style.textAlign = "center";
footer.style.padding = "8px";
footer.style.position = "fixed";
footer.style.bottom = "0";
footer.style.width = "100%";

/*********************
  DATA
*********************/
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let chart;

const sections = {};

/*********************
  HOME SECTION
*********************/
function createHome() {

  const div = document.createElement("div");

  const makeInput = (ph, type="text") => {
    const i = document.createElement("input");
    i.placeholder = ph;
    i.type = type;
    i.style.width = "100%";
    i.style.padding = "7px";
    i.style.margin = "6px 0";
    i.style.border = "1px solid #ccc";
    i.style.borderRadius = "5px";
    return i;
  };

  const budgetInput = makeInput("Budget limit", "number");
  const descInput = makeInput("Expense name");
  const amountInput = makeInput("Amount", "number");

  const addBtn = document.createElement("button");
  addBtn.textContent = "Add Expense";
  addBtn.style.width = "100%";
  addBtn.style.padding = "7px";
  addBtn.style.background = "#27ae60";
  addBtn.style.color = "white";
  addBtn.style.border = "none";
  addBtn.style.borderRadius = "5px";

  const alertBox = document.createElement("h4");
  const totalBox = document.createElement("h4");

  const list = document.createElement("ul");

  const canvas = document.createElement("canvas");
  canvas.height = 150;

  addBtn.onclick = () => {

    const desc = descInput.value.trim();
    const amount = Number(amountInput.value);
    const budget = Number(budgetInput.value);

    if (!desc || amount <= 0) return;

    expenses.push({ desc, amount });
    localStorage.setItem("expenses", JSON.stringify(expenses));

    descInput.value = "";
    amountInput.value = "";

    render();
    checkBudget(budget);
  };

  function render() {

    list.innerHTML = "";
    let total = 0;

    expenses.forEach((e, i) => {

      total += e.amount;

      const li = document.createElement("li");
      li.textContent = `${e.desc} - $${e.amount}`;

      const del = document.createElement("button");
      del.textContent = " ❌";
      del.style.border = "none";
      del.style.background = "transparent";

      del.onclick = () => {
        expenses.splice(i, 1);
        localStorage.setItem("expenses", JSON.stringify(expenses));
        render();
      };

      li.appendChild(del);
      list.appendChild(li);
    });

    totalBox.textContent = "Total: $" + total;

    renderChart();
  }

  function renderChart() {

    if (chart) chart.destroy();

    chart = new Chart(canvas, {
      type: "pie",
      data: {
        labels: expenses.map(e => e.desc),
        datasets: [{
          data: expenses.map(e => e.amount)
        }]
      }
    });
  }

  function checkBudget(budget) {
    const total = expenses.reduce((a,b)=>a+b.amount,0);
    alertBox.textContent =
      (budget && total > budget) ? "⚠ Budget exceeded!" : "";
    alertBox.style.color = "red";
  }

  div.append(
    budgetInput, descInput, amountInput,
    addBtn, alertBox, totalBox, list, canvas
  );

  render();
  return div;
}

/*********************
  OTHER SECTIONS
*********************/
sections.home = createHome();

sections.services = document.createElement("div");
sections.services.innerHTML =
"<h3>Services</h3><p>Expense tracking • Charts • Alerts</p>";

sections.about = document.createElement("div");
sections.about.innerHTML =
"<h3>About</h3><p>Simple budget planner app built with JavaScript.</p>";

/*********************
  SHOW SECTION
*********************/
function showSection(name){
  main.innerHTML = "";
  main.appendChild(sections[name]);
}

showSection("home");
setActive(buttons.home);

/*********************
  RESPONSIVE
*********************/
function responsive(){

  if(window.innerWidth < 700){
    burger.style.display = "block";
    nav.style.display = "none";
    nav.style.flexDirection = "column";
  } else {
    burger.style.display = "none";
    nav.style.display = "flex";
    nav.style.flexDirection = "row";
  }
}

window.onresize = responsive;
responsive();

/*********************
  APPEND
*********************/
app.append(header, main, footer);

});