function getElementsById(id){
    const input = document.getElementById(id);
    const value = input.value;
    return value;
    // console.log(id, value);
};


function getbalance(){
    const currentBalanceInput = document.getElementById('balance-status');
    const currentBalance = currentBalanceInput.innerText;
    console.log(Number(currentBalance));
    return Number(currentBalance);
}


// machine => value || set balance 
function setBalance(value){
    const balanceStatus = document.getElementById('balance-status');
    balanceStatus.innerText = value;

    
    

}
