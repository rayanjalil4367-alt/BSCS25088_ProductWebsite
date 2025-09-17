
   
alert("Welcome!");


if (document.getElementById("rayanfooter")) {
  document.getElementById("rayanfooter").innerHTML = new Date().getFullYear();
}


function getstock(stock1) {
  let check = document.getElementById(stock1).textContent;
  if (check.includes("In Stock")) {
    alert("Item is in stock ");
  } else {
    alert("Item is out of stock ");
  }
}

function getstock(stock2) {
  let check = document.getElementById(stock2).textContent;
  if (check.includes("In Stock")) {
    alert("Item is in stock ");
  } else {
    alert("Item is out of stock ");
  }
}

function getstock(stock3) {
  let check = document.getElementById(stock3).textContent;
  if (check.includes("In Stock")) {
    alert("Item is in stock ");
  } else {
    alert("Item is out of stock ");
  }
}

function getstock(stock4) {
  let check = document.getElementById(stock4).textContent;
  if (check.includes("In Stock")) {
    alert("Item is in stock ");
  } else {
    alert("Item is out of stock ");
  }
}

function getstock(stock5) {
  let check = document.getElementById(stock5).textContent;
  if (check.includes("In Stock")) {
    alert("Item is in stock ");
  } else {
    alert("Item is out of stock ");
  }
}



function validateForm() {

  let valid = true;

  let name = document.forms["myForm"]["fname"].value.trim();
  let email = document.forms["myForm"]["email"].value.trim();
  let phone = document.forms["myForm"]["phone"].value.trim();

  let nameError = document.getElementById("nameError");
  let emailError = document.getElementById("emailError");
  let phoneError = document.getElementById("phoneError");

  
  if (nameError) nameError.innerHTML = "";
  if (emailError) emailError.innerHTML = "";
  if (phoneError) phoneError.innerHTML = "";

  if (document.forms["myForm"]["fname"]) {
    document.forms["myForm"]["fname"].style.border = "";
  }
  if (document.forms["myForm"]["email"]) {
    document.forms["myForm"]["email"].style.border = "";
  }
  if (document.forms["myForm"]["phone"]) {
    document.forms["myForm"]["phone"].style.border = "";
  }

  
  if (name === "") {
    if (nameError) nameError.innerHTML = "Name is required!";
    if (document.forms["myForm"]["fname"]) {
      document.forms["myForm"]["fname"].style.border = "2px solid red";
    }
    valid = false;
  }

  
  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (email === "") {
    if (emailError) emailError.innerHTML = "Email is required!";
    if (document.forms["myForm"]["email"]) {
      document.forms["myForm"]["email"].style.border = "2px solid red";
    }
    valid = false;
  } else if (!emailPattern.test(email)) {
    if (emailError) emailError.innerHTML = "Enter a valid email!";
    if (document.forms["myForm"]["email"]) {
      document.forms["myForm"]["email"].style.border = "2px solid red";
    }
    valid = false;
  }

 
  let phonePattern = /^[0-9]{11}$/;
  if (phone === "") {
    if (phoneError) phoneError.innerHTML = "Phone number is required!";
    if (document.forms["myForm"]["phone"]) {
      document.forms["myForm"]["phone"].style.border = "2px solid red";
    }
    valid = false;
  } else if (!phonePattern.test(phone)) {
    if (phoneError) phoneError.innerHTML = "Phone must be 11 digits (numbers only)!";
    if (document.forms["myForm"]["phone"]) {
      document.forms["myForm"]["phone"].style.border = "2px solid red";
    }
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    return false; 
  }
  return valid;
}


function sendMessage() {
  let inputField = document.getElementById("chatbot-input");
  let message = inputField.value.trim();
  if (message === "") return;

  let messagesDiv = document.getElementById("chatbot-messages");
  let userMsg = document.createElement("div");
  userMsg.className = "user-message";
  userMsg.innerText = message;
  messagesDiv.appendChild(userMsg);

  messagesDiv.scrollTop = messagesDiv.scrollHeight;

  inputField.value = "";

  setTimeout(() => {
    let botMsg = document.createElement("div");
    botMsg.className = "bot-message";

    if (message.toLowerCase().includes("hello")) {
      botMsg.innerText = "Hi there!  Welcome to Rayan's Thrift Store.";
    } else if (message.toLowerCase().includes("products")) {
      botMsg.innerText = "We have jackets, jeans, bracelets, shoes, and necklaces.";
    } else if (message.toLowerCase().includes("price")) {
      botMsg.innerText = "Our prices range from 1500 PKR to 5000 PKR.";
    } else if (message.toLowerCase().includes("contact")) {
      botMsg.innerText = "You can reach us at rayanjalil4367@gmail.com ";
    } else {
      botMsg.innerText = "Sorry, I didnt understand that. Try asking about products, price, or contact.";
    }

    messagesDiv.appendChild(botMsg);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }, 500);
}
