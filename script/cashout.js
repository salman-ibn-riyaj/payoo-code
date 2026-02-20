// // /**
// //  * 1. get the agent number & validate
// //  *
// //  *
// //  * 2. get the amount and validate & convert to number
// //  *
// //  * 3. check current balance validate and convert to number
// //  *
// //  * 4. calculate new balance
// //  *
// //  * 5. get pin and verify
// //  *
// //  * 6.if true:: show an alert | set balance
// //  *
// //  * 7. if false:: show an error alert.
// //  *
// //  *
// //  *

// document.getElementById('withdraw-btn').addEventListener('click', function(){

//   const agentNumberInput = document.getElementById('cashout-number-input');
//   const agentNumber = agentNumberInput.value;
//   console.log(agentNumber);

//   if(agentNumber.length!=11){
//     alert('Invalid number');
//     return;
//   }

//   const cashoutAmountInput = document.getElementById('cashout-amount');
//   const cashoutAmount = cashoutAmountInput.value;
//   console.log(cashoutAmount);

//   const balanceStatus = document.getElementById('balance-status');
//   const availableBalance = parseInt(balanceStatus.innerText);
//   const newBalance = Number(availableBalance) - Number(cashoutAmount);
//   console.log(newBalance);

//   if(newBalance < 0){
//     alert('Insufficient balance');
//     return;
//   }

//   const pinNumberInput = document.getElementById('cashout-pin');
//   const pin = pinNumberInput.value;
//   console.log(pin);

//   if(pin === '1234'){
//     alert('cashout successfull');
//     balanceStatus.innerText = newBalance;
//     console.log(newBalance);
//   }
//   else{
//     alert('Invalid Pin');
//     return;
//   }
// })

document.getElementById("withdraw-btn").addEventListener("click", function () {
  const value = getElementsById("cashout-number-input");
  console.log(value);

  if (value.length != 11) {
    alert("invalid number");
    return;
  }

  const cashoutAmount = getElementsById("cashout-amount");
  console.log(cashoutAmount);

  // calculate new balance
  // const balanceStatus = document.getElementById('balance-status');
  // console.log(balanceStatus);
  // const balance = Number(balanceStatus.innerText);

  // machin use:

  const currentBalance = getbalance();
  const newBalance = currentBalance - Number(cashoutAmount);
  // console.log(newBalance);

  if (newBalance < 0) {
    alert("Invalid amount");
    return;
  }

  const pin = getElementsById("cashout-pin");
  console.log(pin);

  if (pin === "1234") {
    alert("cashout success");
    setBalance(newBalance);

    // get the history container
    const history = document.getElementById("history-container");

    // create a child div for appending
    const historyCard = document.createElement("div");

    // set inner HTML
    historyCard.innerHTML = `


    <div class="transaction-card py-5 px-5 bg-cyan-300 rounded-md ">

    cashout success to bank ${value}, cashout amount. ${cashoutAmount}, at ${new Date()}

            </div>
    
    
    `;

    // append child to the history continer
    history.appendChild(historyCard);
  } else {
    alert("cashout failed/invalid pin");
    return;
  }
});
