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
function addStudentToPage(student) {
    let item = document.createElement("li");
    item.textContent = student.name + ", " + student.course + ", Year " + student.year;
    document.getElementById("student-list").appendChild(item);
}
function displayAllStudents(list) {
    document.getElementById("student-list").innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        addStudentToPage(list[i]);
    }
    document.getElementById("student-heading").textContent = "Registered students: " + list.length;
}
let showButton = document.getElementById("show-students");
if (showButton) {
    showButton.addEventListener("click", function () {
        fetch("students.json")
            .then(function (response) { return response.json(); })
            .then(function (data) {
                displayAllStudents(data);
                showButton.disabled = true;
            })
            .catch(function () {
                document.getElementById("student-heading").textContent = "Could not load students";
            });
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
