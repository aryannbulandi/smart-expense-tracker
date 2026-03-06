let transactions = [];

function addTransaction(){

  const desc = document.getElementById("desc").value;
  const amount = document.getElementById("amount").value;

  if(desc === "" || amount === ""){
    alert("Please fill all fields");
    return;
  }

  const transaction = {
    desc: desc,
    amount: Number(amount)
  };

  transactions.push(transaction);

  updateUI();
}

function updateUI(){

  const list = document.getElementById("list");
  list.innerHTML = "";

  let balance = 0;

  transactions.forEach(function(t){

    const li = document.createElement("li");
    li.innerHTML = `${t.desc} - ₹${t.amount}`;

    list.appendChild(li);

    balance += t.amount;

  });

  document.getElementById("balance").innerHTML = balance;

}
async function loadData(){

  const res = await fetch("data.json");
  const data = await res.json();

  transactions = data;

  updateUI();
}

loadData();