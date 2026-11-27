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

let defaultStudents = [
    { name: "Faith Chelangat", email: "faith.chelangat@student.kabarak.ac.ke", course: "Information Technology", year: 1 },
    { name: "Brian Otieno", email: "brian.otieno@student.kabarak.ac.ke", course: "Business Information Technology", year: 2 },
    { name: "Amina Hassan", email: "amina.hassan@student.kabarak.ac.ke", course: "Computer Science", year: 1 },
    { name: "Cynthia Mwangi", email: "cynthia.mwangi@student.kabarak.ac.ke", course: "Data Science", year: 3 },
    { name: "David Kiptoo", email: "david.kiptoo@student.kabarak.ac.ke", course: "Information Technology", year: 2 }
];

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

let students = [];
let editIndex = -1;

function saveStudents() {
    localStorage.setItem("registeredStudents", JSON.stringify(students));
}

function makeStudents(list) {
    let result = [];
    for (let i = 0; i < list.length; i++) {
        result.push(new Student(list[i].name, list[i].email, list[i].course, Number(list[i].year)));
    }
    return result;
}

function loadStudents(done) {
    let saved = localStorage.getItem("registeredStudents");
    if (saved) {
        students = makeStudents(JSON.parse(saved));
        done();
        return;
    }
    fetch("students.json")
        .then(function (response) { return response.json(); })
        .then(function (data) {
            students = makeStudents(data);
            saveStudents();
            done();
        })
        .catch(function () {
            students = makeStudents(defaultStudents);
            saveStudents();
            done();
        });
}

function addStudentToPage(student, index) {
    let item = document.createElement("li");
    item.className = "student-row";

    let info = document.createElement("div");
    let name = document.createElement("strong");
    name.textContent = student.name;
    let details = document.createElement("span");
    details.textContent = student.course + " · Year " + student.year + " · " + student.email;
    info.appendChild(name);
    info.appendChild(details);

    let actions = document.createElement("div");
    actions.className = "row-actions";

    let editButton = document.createElement("button");
    editButton.type = "button";
    editButton.className = "small-button";
    editButton.textContent = "Edit";
    editButton.addEventListener("click", function () {
        startEdit(index);
    });

    let deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "small-button danger";
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", function () {
        deleteStudent(index);
    });

    actions.appendChild(editButton);
    actions.appendChild(deleteButton);
    item.appendChild(info);
    item.appendChild(actions);
    document.getElementById("student-list").appendChild(item);
}

function displayAllStudents(list) {
    document.getElementById("student-list").innerHTML = "";
    for (let i = 0; i < list.length; i++) {
        addStudentToPage(list[i], i);
    }
    document.getElementById("student-heading").textContent = "Registered students: " + list.length;
}

function showMessage(text) {
    document.getElementById("manage-message").textContent = text;
}

function clearManageForm() {
    document.getElementById("manage-form").reset();
    document.getElementById("save-student").textContent = "Add Student";
    document.getElementById("cancel-edit").hidden = true;
    editIndex = -1;
}

function startEdit(index) {
    let student = students[index];
    document.getElementById("student-name").value = student.name;
    document.getElementById("student-email").value = student.email;
    document.getElementById("student-course").value = student.course;
    document.getElementById("student-year").value = student.year;
    document.getElementById("save-student").textContent = "Update Student";
    document.getElementById("cancel-edit").hidden = false;
    editIndex = index;
    showMessage("Editing " + student.name);
    document.getElementById("student-name").focus();
}

function deleteStudent(index) {
    let student = students[index];
    if (!confirm("Delete " + student.name + "?")) {
        return;
    }
    students.splice(index, 1);
    saveStudents();
    clearManageForm();
    displayAllStudents(students);
    showMessage(student.name + " was deleted");
}

let showButton = document.getElementById("show-students");
if (showButton) {
    loadStudents(function () {
        displayAllStudents(students);
    });

    showButton.addEventListener("click", function () {
        loadStudents(function () {
            displayAllStudents(students);
            showMessage("List refreshed");
        });
    });

    document.getElementById("manage-form").addEventListener("submit", function (event) {
        event.preventDefault();
        let name = document.getElementById("student-name").value.trim();
        let email = document.getElementById("student-email").value.trim();
        let course = document.getElementById("student-course").value;
        let year = Number(document.getElementById("student-year").value);

        if (!namePattern.test(name)) {
            showMessage("Name must contain letters and spaces only");
            return;
        }
        if (!emailPattern.test(email)) {
            showMessage("Enter a valid email address");
            return;
        }
        if (course === "" || !year) {
            showMessage("Choose a course and a year");
            return;
        }

        let student = new Student(name, email, course, year);
        if (editIndex === -1) {
            students.push(student);
            showMessage(name + " was added");
        } else {
            students[editIndex] = student;
            showMessage(name + " was updated");
        }
        saveStudents();
        clearManageForm();
        displayAllStudents(students);
    });

    document.getElementById("cancel-edit").addEventListener("click", function () {
        clearManageForm();
        showMessage("");
    });
}

let form = document.getElementById("register-form");
if (form) {
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let name = document.getElementById("fullname").value.trim();
        let email = document.getElementById("email").value.trim();
        let course = document.getElementById("course").value;
        let message = document.getElementById("form-message");
        if (!namePattern.test(name)) {
            message.textContent = "Name must contain letters and spaces only";
            return;
        }
        if (!emailPattern.test(email)) {
            message.textContent = "Enter a valid email address";
            return;
        }
        loadStudents(function () {
            let learner = new Student(name, email, course, 1);
            students.push(learner);
            saveStudents();
            form.reset();
            message.textContent = "Saved: " + learner.getSummary() + ". Open Home to see the list.";
        });
    });
}
