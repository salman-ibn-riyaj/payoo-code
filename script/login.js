console.log("log in functionality coming");

// log button ke ধরতে হবে
// মোবাইল নাম্বার কে ধরতে হবে
// পিন নাম্বার নিতে হবে
// then condition

document.getElementById("login-btn").addEventListener("click", function () {
  // get the mobile number
  const getTheMobileNumber = document.getElementById("mobile-number");
  const contactNumber = getTheMobileNumber.value;
  console.log(contactNumber);

  // get the pin number

  const getThePin = document.getElementById("pin-number");
  const pin = getThePin.value;
  console.log(pin);

  // conditon

  if (contactNumber == "01894692543" && pin == "1234") {
    alert("log in success");
    // window.location.replace(
    //   "/home.html",
    // ); /*এটা হোম পেইজ এ গিয়ে লগ ইন পেইজ কে হিস্ট্রি তে এড করবে না */

    window.location.assign('/home.html');
  } else {
    console.log("log in failed");
    alert("login failed");
    return;
  }
});
