document.getElementById('send-money-btn').addEventListener('click', function(){

    // get the reciever number 
    const toSendMoney = getElementsById('send-money-number-input');
    console.log(toSendMoney);
    if(toSendMoney.length!=11){
        alert('Invalid reciever number');
        return;
    }



    // get the amount 
    const sendMoneyAmount = getElementsById('send-money-amount');
    console.log(sendMoneyAmount);

    // calculate newBalance 
    const currentBalance = getbalance();
    console.log(currentBalance);
    const newBalance = currentBalance - Number(sendMoneyAmount);
    console.log(newBalance);
    if(newBalance < 0){
        alert('sorry! insufficient amount.');
        return;
    }


    // check pin 

    const pin = getElementsById('send-money-pin');
    console.log(pin);

    if(pin === '1234'){
        alert('send money successfull');
        setBalance(newBalance);
    }
    else{
        alert('invalid pin');
        return;
    }
});

