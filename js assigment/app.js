
// Task 1: Objects
let student = {
    name: "Ali",
    course: "JavaScript",
    city: "Karachi"
};

console.log(student.name);
console.log(student.course);
console.log(student.city);

console.log(student["name"]);
console.log(student["course"]);
console.log(student["city"]);


// Task 2: Simple Method
student.greet = function() {
    return "Hi, I am " + this.name;
};

console.log(student.greet());


// Task 3: Constructor
function Book(title, author) {
    this.title = title;
    this.author = author;
}

let book1 = new Book("Harry Potter", "J.K. Rowling");
let book2 = new Book("Atomic Habits", "James Clear");

console.log(book1);
console.log(book2);


// Task 4: Edit and Delete
book1.author = "New Author";
book1.pages = 300;

delete book1.title;

console.log(book1);


// Task 5: Safe Check
let phone = {
    brand: "Infinix",
    ring() {
        return "Ring!";
    }
};

console.log("battery" in phone);

if (typeof phone.ring === "function") {
    console.log(phone.ring());
}


// Task 6: Show URL
document.getElementById("urlBtn").onclick = function() {

    document.getElementById("output").innerHTML =
        "Website URL: " + location.href +
        "<br>Page Path: " + location.pathname;

};


// Task 7: Reload Page
document.getElementById("reloadBtn").onclick = function() {

    location.reload();

};


// Task 8: Go to YouTube
document.getElementById("youtubeBtn").onclick = function() {

    location.assign("https://www.youtube.com/");

};


// Task 9: Go Back
document.getElementById("backBtn").onclick = function() {

    if (history.length > 1) {
        history.back();
    } else {
        document.getElementById("output").innerHTML =
            "No previous page available!";
    }

};


// Task 10: Open Note
document.getElementById("noteBtn").onclick = function() {

    let popup = window.open("", "", "width=360,height=220");

    if (popup) {
        popup.document.write("<h3>Batch 24 Note</h3>");
        popup.document.close();
    } else {
        console.log("Popup blocked");
    }

};

