
//theme-toggle
const themeToggle=document.getElementById("themeToggle");
themeToggle.addEventListener("click",function(){
    document.body.classList.toggle("dark");
    themeToggle.innerHTML=document.body.classList.contains("dark") ? "&#127774;" : "&#127769;";
});

//default today date
document.getElementById("date").valueAsDate=new Date();

const form=document.getElementById("expenseform");
const expenseList=document.querySelector(".expenseList");
const balanceDisplay=document.querySelector(".balance");
let expenses =[];
//add expense item
form.addEventListener("submit",function(e){
    e.preventDefault();
    const title=document.getElementById("title").value.trim();
    const amount=parseFloat(document.getElementById("amount").value);
    const category=document.getElementById("category").value;
    const date=document.getElementById("date").value;
    let valid=true;
    if(!title){
      alert("title required");
      valid=false;
    }
    if(amount <= 0 || isNaN(amount)){
      alert("Amount must be positive");
      valid=false;
    }
    if(!valid) return;
    const expense ={
      id: Date.now(),title,amount,category,date
    };
    expenses.push(expense);
    renderexpence();
    document.getElementById("date").valueAsDate = new Date();
});

function renderexpence(filtered = expenses){
  expenseList.innerHTML="";
  filtered.forEach(exp => {
    const card=document.createElement("div");
    card.className="card";
    card.innerHTML=`
      <div class="info"> <strong>${exp.title}</strong>  <span class="badge" ${exp.category}>${exp.category}</span>
      <br>  Amount : ${exp.amount} <br> Date: ${exp.date} </div>
      <div class="actions">
        <button onclick="editExpense(${exp.id})">Edit</button>
        <button onclick="deleteExpense(${exp.id})">Delete</button>
      </div>`;
    expenseList.appendChild(card);
  });
  form.reset();
  updateStatistics();
}

//delete

function deleteExpense(id){
  if(confirm("delete this expense?")){
    expenses=expenses.filter(exp => exp.id !== id);
    renderexpence();
  }
}

//edit
function editExpense(id){
  const expense=expenses.find(exp=> exp.id === id);
  const formbutton=document.getElementById("form-btn");
  document.getElementById("title").value = expense.title;
  document.getElementById("amount").value =expense.amount;
  document.getElementById("category").value = expense.category;
  document.getElementById("date").value=expense.date;
  formbutton.textContent === document.classList.contains("Add") ? "save" : "Add";
  editingId = id;
  if(editingId){
    const expense = expenses.find(exp => exp.id === editingId);
    expense.title=title;
    expense.amount=amount;
    expense.category=category;
    expense.date=date;
    editingIdnull;
  }
  else{
    expenses.push({
      id:Date.now(),
      title,amount,category,date
    });
  }
  renderexpence();
};

//statistics

function updateStatistics() {
  if (expenses.length === 0) {
    document.getElementById("totalExpenses").textContent = "Total Expenses: ₹0";
    document.getElementById("categoryTotals").textContent = "Total per category: Food ₹0, Travel ₹0, Bills ₹0, Shopping ₹0, Others ₹0";
    document.getElementById("highestExpense").textContent = "Highest Expense: ₹0";
    document.getElementById("lowestExpense").textContent = "Lowest Expense: ₹0";
    document.getElementById("averageExpense").textContent = "Average Expense: ₹0";
    return;
  }

let total=0;
expenses.forEach((exp)=>{return total+=exp.amount});

const categories={Food : 0,Travel:0,Bills:0,Shopping:0,Others:0};
expenses.forEach((exp)=>{
   if(categories[exp.category] !== undefined){
    categories[exp.category] += exp.amount;   }
})

const amounts=[];
expenses.forEach((exp)=>{return amounts.push(exp.amount)});
let highestamount=-Infinity;
amounts.forEach((amount)=>{
    if(highestamount < amount){
      highestamount=amount;
    }
})
let lowestamount=Infinity;
amounts.forEach((amount)=>{
    if(lowestamount > amount){
      lowestamount=amount;
    }
})


// average
const average = (total / expenses.length).toFixed(2);


document.getElementById("totalExpenses").textContent = `Total Expenses: ₹${total}`;
document.getElementById("categoryTotals").textContent =
`Total per category: Food ₹${categories.Food}, Travel ₹${categories.Travel}, Bills ₹${categories.Bills}, Shopping ₹${categories.Shopping}, Others ₹${categories.Others}`;
document.getElementById("highestExpense").textContent = `Highest Expense: ₹${highestamount}`;
document.getElementById("lowestExpense").textContent = `Lowest Expense: ₹${lowestamount}`;
document.getElementById("averageExpense").textContent = `Average Expense: ₹${average}`;
}

// //filters

// document.querySelectorAll(".filters button").forEach(btn =>{
//   btn.addEventListener("click",()=>{
//     document.querySelectorAll('.filters button').forEach(b.classList.remove(".active"));
//     btn.classList.add(".active");
//     const filter=btn.getAttribute("data-filter");
//     let filteritems=expenses;
//     if(filter == "All"){
//       renderexpence(filteritems);
//     }
//     else if(filter == "Food"){
      
//     }
    
//   })
// })