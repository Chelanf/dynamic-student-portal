alert("Welcome to the Dynamic Student Portal");
console.log("Portal loaded for Faith Chelangat");
let studentName = "Faith Chelangat";
let yearOfStudy = 1;
if (yearOfStudy === 1) {
    console.log(studentName + " is a first year student");
} else {
    console.log(studentName + " is a continuing student");
}
for (let number = 1; number <= 5; number++) {
    console.log(number);
}
let form = document.getElementById("register-form");
if (form) {
    form.addEventListener("submit", function (event) {
        let name = document.getElementById("fullname").value.trim();
        if (name === "") {
            event.preventDefault();
            alert("Please enter your full name");
        }
    });
}
