document.getElementById("pay-bill-btn").addEventListener("click", function () {


  const payBillSectorSelection = getElementsById("pay-bill-sector-selection");
  console.log(payBillSectorSelection);


  const billerAccountNumber = getElementsById('biller-account-number-input');
  console.log(billerAccountNumber);
  if(billerAccountNumber.length!=11){
    alert('invalid biller account number');
    return;
  }


  const payBillAmount = getElementsById('pay-bill-amount');
  console.log(payBillAmount);


  const currentBalance = getbalance();
  console.log(currentBalance);
  const newBalance = currentBalance - Number(payBillAmount);
  console.log(newBalance);

  if(newBalance < 0){
    alert('insufficient balance');
    return;
  }

  const pin = getElementsById('pay-bill-pin');
  console.log(pin);

  if(pin === '1234'){
    alert('pay bill successfull');
    setBalance(newBalance); 
  }
  else{
    alert('invalid pin');
    return;
  }

});
