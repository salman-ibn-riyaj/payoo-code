document.getElementById("add-money-btn").addEventListener("click", function () {
  // get bank
  const bankName = getElementsById("add-money-bank-selection");
  console.log(bankName);
  if (bankName === "Select Bank") {
    alert("please select a bank");
    return;
  }

  // get bank account number
  const BankAccountNumber = getElementsById("add-money-input");
  console.log(BankAccountNumber);
  if (BankAccountNumber.length != 11) {
    alert("Invalid Bank Account Number");
    return;
  }

  //   get add money amount

  const AddedAmount = getElementsById("add-money-amount");
  console.log(AddedAmount);

  //   calculate new balance
  const currentBalance = getbalance();
  console.log(currentBalance);
  const newBalance = currentBalance + Number(AddedAmount);
  //   setBalance(newBalance);

  //   validate pin
  const pin = getElementsById("add-amount-pin");
  console.log(pin);
  if (pin === "1234") {
    // alert("add money successfull");
    alert(`add money successfull 
      from ${bankName} 
      at ${new Date()}`);
    setBalance(newBalance);

    // get the history container
    const history = document.getElementById("history-container");

    // create a child div for appending
    const historyCard = document.createElement("div");

    // set inner HTML
    historyCard.innerHTML = `


    <div class="transaction-card py-5 px-5 bg-cyan-300 rounded-md ">

    add money success from bank ${bankName}, bank account no. ${BankAccountNumber}, at ${new Date()}

            </div>
    
    
    `;

    // append child to the history continer
    history.appendChild(historyCard);
  } else {
    alert("invalid pin");
    return;
  }
});

function showOnly(id) {
  const addMoney = document.getElementById("add-money");
  const cashout = document.getElementById("cashout");
  const sendMoney = document.getElementById("send-money");
  const payBill = document.getElementById("pay-bill");
  const histoy = document.getElementById("transaction-history");

  // hide all
  addMoney.classList.add("hidden");
  cashout.classList.add("hidden");
  sendMoney.classList.add("hidden");
  payBill.classList.add("hidden");
  histoy.classList.add("hidden");

  // remove hidden from selected id
  const selected = document.getElementById(id);
  selected.classList.remove("hidden");
}
