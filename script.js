if (document.getElementById("show-students")) {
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
}
let namePattern = /^[A-Za-z ]+$/;
let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
class Student {
    constructor(name, email, course, year) {
        this.name = name;
        this.email = email;
        this.course = course;
        this.year = year;
    }
    getSummary() {
        return this.name + ", " + this.course + ", Year " + this.year;
    }
}
function addStudentToPage(student) {
    let item = document.createElement("li");
    item.textContent = student.getSummary();
    document.getElementById("student-list").appendChild(item);
}
function displayAllStudents(list) {
    document.getElementById("student-list").innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        addStudentToPage(list[i]);
    }
    document.getElementById("student-heading").textContent = "Registered students: " + list.length;
}
function savedStudents() {
    let saved = localStorage.getItem("registeredStudents");
    if (!saved) {
        return [];
    }
    return JSON.parse(saved);
}
function rememberStudent(student) {
    let saved = savedStudents();
    saved.push({ name: student.name, email: student.email, course: student.course, year: student.year });
    localStorage.setItem("registeredStudents", JSON.stringify(saved));
}
let showButton = document.getElementById("show-students");
if (showButton) {
    showButton.addEventListener("click", function () {
        fetch("students.json")
            .then(function (response) { return response.json(); })
            .then(function (data) { showStudents(data); })
            .catch(function () { showStudents([]); });
    });
}
function showStudents(data) {
    let students = [];
    let all = data.concat(savedStudents());
    for (let i = 0; i < all.length; i++) {
        students.push(new Student(all[i].name, all[i].email, all[i].course, all[i].year));
    }
    if (students.length === 0) {
        document.getElementById("student-heading").textContent = "Could not load students. Open the page with Live Server.";
        return;
    }
    displayAllStudents(students);
    showButton.disabled = true;
}
let form = document.getElementById("register-form");
if (form) {
    form.addEventListener("submit", function (event) {
        let name = document.getElementById("fullname").value.trim();
        let email = document.getElementById("email").value.trim();
        let course = document.getElementById("course").value;
        let message = document.getElementById("form-message");
        if (!namePattern.test(name)) {
            event.preventDefault();
            message.textContent = "Name must contain letters and spaces only";
            return;
        }
        if (!emailPattern.test(email)) {
            event.preventDefault();
            message.textContent = "Enter a valid email address";
            return;
        }
        event.preventDefault();
        let learner = new Student(name, email, course, 1);
        rememberStudent(learner);
        message.textContent = "Saved: " + learner.getSummary();
    });
}
