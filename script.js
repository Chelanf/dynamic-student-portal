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
let students = ["Faith Chelangat", "Brian Otieno", "Amina Hassan", "Cynthia Mwangi", "David Kiptoo"];
function addStudentToPage(name) {
    let item = document.createElement("li");
    item.textContent = name;
    document.getElementById("student-list").appendChild(item);
}
function displayAllStudents(list) {
    document.getElementById("student-list").innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        addStudentToPage(list[i]);
    }
}
let showButton = document.getElementById("show-students");
if (showButton) {
    showButton.addEventListener("click", function () {
        displayAllStudents(students);
        showButton.disabled = true;
    });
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
