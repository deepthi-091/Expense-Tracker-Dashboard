const themeToggle=document.getElementById("themeToggle");
themeToggle.addEventListener("click",function(){
    document.body.classList.toggle("dark");
    themeToggle.textContent=document.body.classList.contains("dark") ? "light" : "dark";
});

// const dateinput=document.getElementById("date");
// //dateinput.value=new Date();
// console.log(dateinput);
// // console.log(dateinput.value);

const form=document.getElementById("expenseform");
const expenselistitem=document.querySelector(".expense-list");
const balance=document.querySelector(".balance");
form.addEventListener("submit",function(e){
    e.preventDefault();
    const title=document.getElementById("title").value.trim();
    const amount=document.getElementById("amount").value;
    const category=document.getElementById("category").value;
    const date=document.getElementById("date").value;
    
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="info">
        <strong>${title}</strong> <span class="badge">${category}</span><br>
        Amount: ₹${amount} | Date: ${date}
      </div>
      <div class="actions">
        <button class="editBtn">Edit</button>
        <button class="deleteBtn">Delete</button>
      </div>
    `;
    expenseList.appendChild(card);
    form.reset();
})