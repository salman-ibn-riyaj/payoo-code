document.getElementById('get-bonus-btn').addEventListener('click', function(){


    const couponNumberInput = document.getElementById('coupon-number-input');
    const couponNumber = couponNumberInput.value;
    console.log(couponNumber);


    const currentBalance = getbalance();
    const amountOfBonus = currentBalance * 10/100;
    console.log(amountOfBonus);
    const newBalance = currentBalance + Number(amountOfBonus);
    console.log(newBalance);

    if(couponNumber === '1234'){
        alert('you got bonus');
        setBalance(newBalance);
    }
    else{
        alert('you are not eligible for bonus');
        return;
    }
})