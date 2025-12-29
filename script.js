let tableNum = +prompt("Enter your Table Number")
if (tableNum == "" || tableNum == null) {
    alert("Invalid input. Please enter a number.");
}
let work = +prompt("Enter your Stopping Number")
if (work == "" || work == null) {
    document.write("<h1>Table of " + tableNum + "<br></h1>")
    for (let i = 1; i <= 10; i++) {
        document.write("<b>" + tableNum + " x " + i + " = " + tableNum * i + "<br>")
    }
} else {
    document.write("<h1>Table of " + tableNum + "<br></h1>")
    for (let i = 1; i <= work; i++) {
        document.write("<b>" + tableNum + " x " + i + " = " + tableNum * i + "<br></b>")
    }
}
