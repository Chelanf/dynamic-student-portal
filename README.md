# Dynamic Student Portal

Faith Chelangat, INTE/ON/1627/05/26, Kabarak University
Web Application Development capstone project

The portal has three pages: Home, Timetable and Register. Open `index.html` with Live Server so that `students.json` can load.

## How the project grew

Each lab has its own commit. Run `git log --oneline` to see them in order.

| Lab | Topic | Commit |
| --- | --- | --- |
| 1 | Web fundamentals, Git and GitHub setup | Initial commit: basic HTML skeleton |
| 2 | Basic HTML homepage | Add homepage structure, header, nav and footer |
| 3 | Tables and the timetable | Add student timetable page using HTML tables |
| 4 | Forms and lists | Add registration form with lists |
| 5 | Introduction to CSS | Add base CSS styling for homepage and form |
| 6 | Flexbox, Grid and branching | Add Flexbox nav and Grid layout (on the `styling` branch) |
| 7 | JavaScript basics | Add welcome script and basic form validation |
| 8 | Functions and events | Add button to display registered students using arrays |
| 9 | Objects, DOM and Fetch API | Consume student data via Fetch API/JSON (on the `api-integration` branch) |
| 10 | OOP and regex validation | Add Student class and regex-based form validation |
| 11 | Final capstone submission | Final polish before Capstone submission, tagged `v1.0` |

## Self-check answers

### Lab 1

**What does the HTTP status code you observed in DevTools mean?**
I saw 200, which means OK. The server found the file and sent it back. A 404 would mean the file was not found.

**What is the difference between `git init` and `git clone`?**
`git init` starts a new, empty repository in a folder I already have. `git clone` downloads a copy of a repository that already exists, including its history.

**Why do we commit before writing any real page content?**
It gives a clean starting point. If something breaks later, I can go back to it, and the history shows the project from the very beginning.

### Lab 2

**Why use `<header>`/`<main>`/`<footer>` instead of plain `<div>` tags?**
They describe what each part of the page is. Screen readers and search engines can understand the page, and the code is easier to read.

**What happens if an `<img>` tag has no `alt` attribute?**
Screen reader users get no description of the image. If the image fails to load, nothing explains what was meant to be there.

### Lab 3

**Why is `<table>` appropriate here but not appropriate for laying out an entire page?**
A timetable is real data in rows and columns, which is what tables are for. Using tables for page layout is hard to maintain, does not adapt to small screens, and confuses screen readers.

**What security/performance concern should you keep in mind when embedding an `<iframe>`?**
The iframe loads another website inside my page, so I am trusting that site. It also adds extra loading time, so I only embed trusted sources like Google Maps.

### Lab 4

**What attribute makes an `<input>` mandatory before submission?**
The `required` attribute.

**When would you choose `<ol>` over `<ul>`?**
When the order matters, like the registration steps. I use `<ul>` when the order does not matter, like the admission requirements.

### Lab 5

**Which CSS method has the highest precedence, and why?**
Inline styles. They are written directly on the element, so they win over internal and external styles. On my homepage the maroon inline title beats the stylesheet, and the green internal heading beats the navy external one.

**What are the advantages of an external stylesheet over inline styles for a multi-page site?**
One `styles.css` file styles every page. I change a colour once and all three pages update, and the HTML stays clean.

### Lab 6

**What is the difference between `display: flex` and `display: grid`, and when would you choose one over the other?**
Flexbox arranges items in one direction, a row or a column, so I used it for the navigation links. Grid arranges items in rows and columns together, so I used it for the two-column homepage layout.

**Why is it good practice to branch before making layout changes to a working page?**
The working version on `main` stays safe. If the layout goes wrong, I can drop the branch. I only merge once it works.

### Lab 7

**What is the difference between `console.log()` and `alert()`, and when would you use each?**
`console.log()` writes a message in the developer console that only the developer sees, which is good for testing. `alert()` shows a pop-up the user must close, so I use it only for important messages like the welcome.

**Why check form input before submission instead of relying only on the `required` HTML attribute?**
`required` only checks that a field is not empty. JavaScript can check the content too, for example that a name has no numbers, and show a clearer message.

### Lab 8

**What is the difference between a function's parameter and its return value?**
A parameter is the input passed into the function, like `name` in `addStudentToPage(name)`. The return value is what the function sends back when it finishes.

**Why might you want to remove or disable an event listener after it has fired once?**
So that clicking the button again does not add the same students twice. In my portal, `displayAllStudents` clears the list before drawing it, so repeated clicks only refresh it.

### Lab 9

**What does `fetch()` return, and why do we need `.then()` or `await` to use the result?**
`fetch()` returns a Promise, because the data takes time to arrive. `.then()` waits until the data is ready before using it.

**What would happen on the page if the fetch failed and you had no error handling?**
The list would stay empty with no explanation, and an error would only appear in the console. With `.catch()`, my page still shows the student list.

### Lab 10

**What is the advantage of a `Student` class over separate loose variables for each student's data?**
Each student keeps their name, email, course and year together, and every student gets the same `getSummary()` method. Adding many students is simple.

**Why is client-side regex validation not sufficient on its own for a real production system?**
Anyone can turn off JavaScript or change the code in the browser. A real system must check the data again on the server.

### Lab 11

**Looking at your commit history, which single commit are you proudest of, and why?**
"Consume student data via Fetch API/JSON", because the page started loading real data from a file instead of a fixed list.

**If you had two more weeks, what would you add or refactor next?**
I would save students to a real database through a server, add a login for students, and let each student see their own timetable.

## Extra features

- The Kabarak campus photo is the background of every page.
- On Home, students can be added, edited and deleted. Changes are kept in the browser with `localStorage`.
