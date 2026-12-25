// Shared header and footer. Relative links work when a page is opened from a folder.
const header = document.querySelector("header");
header.innerHTML = `
    <div class="top-bar">
        <div class="container">
            <div>
                <a href="faculty.html#jobs">Jobs</a>
                <a href="academics.html#calendar">Calendar</a>
                <a href="contact.html#tenders">Tenders</a>
                <a href="contact.html#recruiters">Recruiters</a>
            </div>
            <div>
                <a href="contact.html#contact">Contact Us</a>
                <a href="contact.html#email">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <rect x="2" y="5" width="20" height="14" rx="1"/>
                        <path d="m2 6 10 7 10-7"/>
                    </svg>Email
                </a>
            </div>
        </div>
    </div>

    <div class="container masthead">
        <a class="brand" href="index.html">
            <img src="images/logo.png" alt="IIT Delhi emblem" width="82" height="82">
            <span>Indian Institute of Technology Delhi
                <span lang="hi">भारतीय प्रौद्योगिकी संस्थान दिल्ली</span>
            </span>
        </a>
        <a class="location" href="contact.html#office">
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
            </svg>
            <span><b>Hauz Khas, New Delhi</b><br>110016, India</span>
        </a>
    </div>

    <nav class="main-nav" aria-label="Main menu">
        <div class="container nav-row">
            <button id="menu-button" aria-controls="menu" aria-expanded="false">☰ &nbsp;Menu</button>
            <div id="menu">
                <a data-section="home" href="index.html">Home</a>
                <details data-section="academics">
                    <summary>Academics</summary>
                    <div class="dropdown">
                        <a href="academics.html#departments">Departments</a>
                        <a href="academics.html#courses">Courses</a>
                        <a href="academics.html#calendar">Academic Calendar</a>
                    </div>
                </details>
                <details data-section="admission">
                    <summary>Admissions</summary>
                    <div class="dropdown">
                        <a href="admission.html#undergraduate">Undergraduate</a>
                        <a href="admission.html#postgraduate">Postgraduate</a>
                        <a href="admission.html#apply">Admission Form</a>
                    </div>
                </details>
                <details data-section="students">
                    <summary>For Students</summary>
                    <div class="dropdown">
                        <a href="students.html#login">Student Login</a>
                        <a href="students.html#results">Examination Results</a>
                        <a href="students.html#timetable">Timetable</a>
                    </div>
                </details>
                <details data-section="faculty">
                    <summary>For Faculty and Staff</summary>
                    <div class="dropdown">
                        <a href="faculty.html#members">Faculty Members</a>
                        <a href="faculty.html#staff">Staff Information</a>
                    </div>
                </details>
                <details data-section="research">
                    <summary>Research</summary>
                    <div class="dropdown">
                        <a href="research.html#areas">Research Areas</a>
                        <a href="research.html#laboratories">Research Laboratories</a>
                    </div>
                </details>
                <details data-section="alumni">
                    <summary>Alumni</summary>
                    <div class="dropdown">
                        <a href="resources.html#alumni">Alumni Information</a>
                        <a href="resources.html#register">Alumni Registration</a>
                    </div>
                </details>
                <details data-section="resources">
                    <summary>Resources</summary>
                    <div class="dropdown">
                        <a href="resources.html#library">Library</a>
                        <a href="resources.html#hostel">Hostel</a>
                        <a href="resources.html#sports">Sports</a>
                    </div>
                </details>
                <details data-section="administration">
                    <summary>Administration</summary>
                    <div class="dropdown">
                        <a href="contact.html#director">Director’s Message</a>
                        <a href="contact.html#office">Administration Office</a>
                    </div>
                </details>
            </div>
            <button id="search-button" aria-expanded="false" aria-controls="search-panel">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>
                </svg>Search
            </button>
        </div>
        <div id="search-panel" hidden>
            <div class="container">
                <form id="site-search" class="inline-form" role="search">
                    <input type="search" aria-label="Search the website" id="query" placeholder="Search courses, results, library…" required>
                    <button class="button">Search</button>
                </form>
                <div id="matches" aria-live="polite"></div>
            </div>
        </div>
    </nav>
`;

document.querySelector("footer").innerHTML = `
    <div class="container columns">
        <div>
            <h3>Indian Institute of Technology Delhi</h3>
            <p>Hauz Khas, New Delhi – 110016, India<br>
            Phone: 011-2659-1701<br>Email: director@admin.iitd.ac.in</p>
        </div>
        <div>
            <h3>Quick Links</h3>
            <a href="academics.html#departments">Departments</a>
            <a href="admission.html#apply">Admission Form</a>
            <a href="students.html#login">Student Login</a>
        </div>
        <div>
            <h3>Important Links</h3>
            <a href="academics.html#calendar">Academic Calendar</a>
            <a href="students.html#results">Examination Results</a>
            <a href="contact.html#contact">Contact Us</a>
        </div>
    </div>
    <div class="credits">
        <div class="container">
            <span>© 2026 · Unofficial student project for educational purposes only. Includes sample data.</span>
            <span>Banner and logo courtesy of IIT Delhi (home.iitd.ac.in)</span>
        </div>
    </div>
    <button type="button" id="back-to-top" aria-label="Back to top" title="Back to top">↑</button>
`;

// Highlight the current section. Alumni and Resources share one page.
function highlightSection() {
    let section = document.body.dataset.page;
    if (location.hash === "#alumni" || location.hash === "#register") {
        section = "alumni";
    }
    for (const item of document.querySelectorAll("[data-section]")) {
        item.classList.toggle("active", item.dataset.section === section);
    }
}
highlightSection();
window.addEventListener("hashchange", highlightSection);

// Each details element opens on click or Enter. Only one menu should be open.
const menu = document.getElementById("menu");
const menuButton = document.getElementById("menu-button");
const searchButton = document.getElementById("search-button");
const searchPanel = document.getElementById("search-panel");
const query = document.getElementById("query");

function closeMenus() {
    for (const group of menu.querySelectorAll("details")) {
        group.open = false;
    }
    menu.classList.remove("expanded");
    menuButton.setAttribute("aria-expanded", "false");
    searchPanel.hidden = true;
    searchButton.setAttribute("aria-expanded", "false");
}

menuButton.onclick = function () {
    const opening = !menu.classList.contains("expanded");
    closeMenus();
    menu.classList.toggle("expanded", opening);
    menuButton.setAttribute("aria-expanded", opening);
};

searchButton.onclick = function () {
    const opening = searchPanel.hidden;
    closeMenus();
    searchPanel.hidden = !opening;
    searchButton.setAttribute("aria-expanded", opening);
    if (opening) query.focus();
};

for (const group of menu.querySelectorAll("details")) {
    group.querySelector("summary").onclick = function () {
        for (const other of menu.querySelectorAll("details")) {
            if (other !== group) other.open = false;
        }
        searchPanel.hidden = true;
        searchButton.setAttribute("aria-expanded", "false");
    };
}

document.addEventListener("click", function (event) {
    if (!header.contains(event.target) || event.target.closest("a")) closeMenus();
});
document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeMenus();
});

// Search a small list of local sections. Each row has a title, a link and keywords.
const topics = [
    ["About the Institute", "index.html#about", "home iit delhi history"],
    ["Important Announcements", "index.html#announcements", "notices"],
    ["Latest News", "index.html#news", "campus updates"],
    ["Upcoming Events", "index.html#events", "orientation workshop"],
    ["Departments", "academics.html#departments", "academics computer science cse engineering electrical mechanical civil chemical mathematics"],
    ["Courses and Fees", "academics.html#courses", "academics programmes btech mtech msc phd duration eligibility"],
    ["Academic Calendar", "academics.html#calendar", "semester dates exams registration"],
    ["Centres", "academics.html#centres", "academic units"],
    ["Schools", "academics.html#schools", "academic units"],
    ["Undergraduate Admissions", "admission.html#undergraduate", "btech jee"],
    ["Postgraduate Admissions", "admission.html#postgraduate", "mtech msc phd gate jam"],
    ["Admission Form", "admission.html#apply", "apply application admissions registration"],
    ["Student Login", "students.html#login", "students profile portal aditya yadav"],
    ["Examination Results", "students.html#results", "students marks roll number exams"],
    ["Class Timetable", "students.html#timetable", "students weekly class schedule"],
    ["Faculty Members", "faculty.html#members", "professors teachers meera kapoor arjun sethi riya nair kunal joshi neha batra vikram rao"],
    ["Staff Information", "faculty.html#staff", "faculty and staff"],
    ["Jobs", "faculty.html#jobs", "vacancies careers recruitment"],
    ["Research Areas", "research.html#areas", "artificial intelligence ai energy water robotics"],
    ["Research Laboratories", "research.html#laboratories", "labs facilities"],
    ["Startups", "research.html#startups", "incubation entrepreneurship innovation"],
    ["Alumni Information", "resources.html#alumni", "graduates"],
    ["Alumni Registration", "resources.html#register", "register"],
    ["Library", "resources.html#library", "resources books hours"],
    ["Hostel", "resources.html#hostel", "resources accommodation fees mess"],
    ["Sports", "resources.html#sports", "resources facilities games"],
    ["Director’s Message", "contact.html#director", "administration director"],
    ["Administration Office", "contact.html#office", "contact email address phone"],
    ["Contact Us", "contact.html#contact", "message enquiry"],
    ["Tenders", "contact.html#tenders", "suppliers bids"],
    ["Recruiters", "contact.html#recruiters", "placements internships companies"]
];

document.getElementById("site-search").onsubmit = function (event) {
    event.preventDefault();
    const matches = document.getElementById("matches");
    const words = query.value.trim().toLowerCase().replace(/[.'’]/g, "");
    matches.textContent = "";
    if (!words) {
        matches.textContent = "Please enter a search term.";
        return;
    }
    // Check each word so "exam results" also finds "Examination Results".
    const terms = words.split(/\s+/);
    for (const topic of topics) {
        const description = topic[0].toLowerCase().replace("’", "") + " " + topic[2];
        let found = true;
        for (const term of terms) {
            if (!description.includes(term)) found = false;
        }
        if (found) {
            const link = document.createElement("a");
            link.href = topic[1];
            link.textContent = topic[0];
            matches.appendChild(link);
        }
    }
    if (!matches.children.length) {
        matches.textContent = "No matches found. Try a word like library, results or courses.";
    }
};

// Show or hide the second paragraph on the home page.
const readMore = document.getElementById("read-more");
if (readMore) {
    readMore.onclick = function () {
        const extra = document.getElementById("more-about");
        extra.hidden = !extra.hidden;
        readMore.textContent = extra.hidden ? "Read More" : "Read Less";
        readMore.setAttribute("aria-expanded", !extra.hidden);
    };
}

// Form validation shared by the admission, contact and alumni pages.
function showError(form, field, message) {
    // Place the message next to the first invalid field, even on a small screen.
    const error = form.querySelector(".error");
    field.after(error);
    error.textContent = message;
    field.focus({ preventScroll: true });
    field.scrollIntoView({ block: "center" });
    return false;
}

function validate(form) {
    form.querySelector(".error").textContent = "";
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (const field of form.elements) {
        if (!field.required) continue;

        const value = field.value.trim();
        if (!value) {
            return showError(form, field, "Please complete all required fields.");
        }
        if (field.type === "email" && (!field.validity.valid || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
            return showError(form, field, "Enter a valid email address, such as name@example.com.");
        }
        // An Indian mobile number has ten digits and starts with 6, 7, 8 or 9.
        if (field.name === "mobile" && !/^[6-9][0-9]{9}$/.test(value)) {
            return showError(form, field, "Enter a 10-digit mobile number starting with 6, 7, 8 or 9.");
        }
        if (field.name === "birthDate" && new Date(value + "T00:00") >= today) {
            return showError(form, field, "Enter a date of birth in the past.");
        }
        if (field.name === "percentage" && !field.validity.valid) {
            return showError(form, field, "Enter a percentage from 0 to 100 with up to two decimal places.");
        }
        const currentYear = today.getFullYear();
        if (field.name === "year" && (!field.validity.valid || Number(value) > currentYear)) {
            return showError(form, field, "Enter a graduation year between 1961 and " + currentYear + ".");
        }
    }
    return true;
}

// Use textContent so that a typed value is always displayed as plain text.
function addRow(tableBody, label, value) {
    const row = tableBody.insertRow();
    row.insertCell().textContent = label;
    row.insertCell().textContent = value;
}

const admission = document.getElementById("admission-form");
if (admission) {
    const confirmation = document.getElementById("confirmation");
    const details = document.getElementById("application-details");
    admission.onsubmit = function (event) {
        event.preventDefault();
        if (!validate(admission)) return;

        details.textContent = "";
        for (const field of admission.elements) {
            if (field.required) {
                const label = field.parentElement.firstChild.textContent.trim();
                addRow(details, label, field.value.trim());
            }
        }
        confirmation.hidden = false;
        confirmation.scrollIntoView();
    };
    function clearApplication() {
        admission.querySelector(".error").textContent = "";
        confirmation.hidden = true;
        details.textContent = "";
    }
    admission.onreset = clearApplication;
    admission.oninput = clearApplication;
}

// Both forms show a local confirmation. Neither sends information to a server.
function setupForm(id, message) {
    const form = document.getElementById(id);
    if (!form) return;

    const success = form.querySelector(".success");
    form.onsubmit = function (event) {
        event.preventDefault();
        if (validate(form)) {
            success.textContent = message;
            form.reset();
            success.scrollIntoView({ block: "nearest" });
        }
    };
    form.oninput = function () {
        success.textContent = "";
        form.querySelector(".error").textContent = "";
    };
}
setupForm("contact-form", "Demo submission successful. Your message was checked locally.");
setupForm("alumni-form", "Demo registration successful. Thank you for registering!");

// Demonstration login only. The student data is fictional.
const login = document.getElementById("login-form");
if (login) {
    const profile = document.getElementById("profile");
    login.onsubmit = function (event) {
        event.preventDefault();
        const username = login.elements.username.value.trim();
        const password = login.elements.password.value;
        if (username === "student" && password === "12345") {
            login.querySelector(".error").textContent = "";
            login.hidden = true;
            profile.hidden = false;
        } else {
            login.querySelector(".error").textContent = "Incorrect username or password. Try the demo details above.";
        }
    };
    document.getElementById("logout").onclick = function () {
        profile.hidden = true;
        login.reset();
        login.hidden = false;
        login.elements.username.focus();
    };
}

// The marks for each student follow the same order as the subjects array.
const subjects = ["Data Structures", "Computer Organisation", "Discrete Mathematics", "Digital Logic"];
const students = [
    { roll: "2025CS001", name: "Aditya Yadav", marks: [88, 84, 91, 86] },
    { roll: "2025CS002", name: "Ananya Sinha", marks: [92, 81, 87, 90] },
    { roll: "2025CS003", name: "Rohan Verma", marks: [79, 86, 82, 88] },
    { roll: "2025CS004", name: "Simran Kaur", marks: [85, 92, 89, 94] }
];

const resultForm = document.getElementById("result-form");
if (resultForm) {
    resultForm.onsubmit = function (event) {
        event.preventDefault();
        const roll = resultForm.elements.roll.value.trim().toUpperCase();
        const marks = document.getElementById("marks");
        const rows = document.getElementById("mark-rows");
        const error = document.getElementById("result-error");
        error.textContent = "";
        rows.textContent = "";
        marks.hidden = true;

        for (const student of students) {
            if (student.roll === roll) {
                document.getElementById("student-name").textContent = student.name + " · " + student.roll + " · Semester III";
                for (let i = 0; i < subjects.length; i++) {
                    addRow(rows, subjects[i], student.marks[i]);
                }
                marks.hidden = false;
                marks.scrollIntoView({ block: "nearest" });
                return;
            }
        }
        error.textContent = roll ? "No result found. Check the sample roll numbers above." : "Please enter a roll number.";
    };
}

// Give the navigation a shadow and show the arrow after scrolling down.
const navigation = document.querySelector(".main-nav");
const backToTop = document.getElementById("back-to-top");
function updateScrollControls() {
    navigation.classList.toggle("scrolled", window.scrollY > 8);
    backToTop.classList.toggle("visible", window.scrollY > 300);
}
window.addEventListener("scroll", updateScrollControls);
updateScrollControls();

backToTop.onclick = function () {
    window.scrollTo({ top: 0 });
    header.querySelector(".brand").focus({ preventScroll: true });
};

// Only the five marked sections animate. They stay readable without this code.
if (document.body.dataset.page === "home" && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target); // Play once per page load.
            }
        }
    });
    for (const section of document.querySelectorAll("[data-reveal]")) {
        observer.observe(section);
    }
}
