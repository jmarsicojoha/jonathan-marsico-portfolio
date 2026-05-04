let age;
let output=document.getElementById("output");
function check() {
    age = document.getElementById("age").value;
    age = Number(age);
    if(isNaN(age)){
        output.style.display="block";
        output.innerHTML = "You did not enter a number!";
        document.getElementById("wrap").style.visibility="hidden"
    }
    else if(age<=0){
        output.style.display="block";
        output.innerHTML="Negative numbers or 0 are not acceptable ages!"
        document.getElementById("wrap").style.visibility="hidden"
    }
    else if(age<=17){
        output.style.display="block";
        output.innerHTML="You are too young to view this webpage!"
        document.getElementById("wrap").style.visibility="hidden"
    }
    else if(age>=18){
        document.getElementById("wrap").style.visibility="visible"
        output.style.display="none";
    }
}

let today = new Date();
let day = String(today.getDate()).padStart(2, "0");
let month = String(today.getMonth() + 1).padStart(2, "0");
let year = String(today.getFullYear()).padStart(2, "0");
let time = ((h = today.getHours() % 12 || 12) + ":" + String(today.getMinutes()).padStart(2, "0") + (today.getHours() >= 12 ? " PM" : " AM"));
document.getElementById("datetime").innerHTML = `
  <h3>${time }</h3>
  <h3>${ day + "/" + month + "/"}${year}</h3>
`;
