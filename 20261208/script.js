const student = { id: 101, name: "Ravi", department: "CSE" };
const jsonText = JSON.stringify(student);
console.log(jsonText);
console.log(typeof jsonText); // "string"

// 5.2 JSON.parse()
const parsedJsonText = '{"id":101,"name":"Ravi","department":"CSE"}';
const parsedStudent = JSON.parse(parsedJsonText);
console.log(parsedStudent.name); // Ravi
console.log(parsedStudent.department); // CSE

// 6.1 Basic Fetch syntax
fetch(url)
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Request failed:", error);
  });

// 6.2 GET one user
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then((response) => response.json())
  .then((user) => {
    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("City:", user.address.city);
  })
  .catch((error) => {
    console.error("Error:", error);
  });

// 6.4 POST request
const newPost = {
  title: "JavaScript Tutorial",
  body: "Learning Fetch API",
  userId: 1,
};

fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(newPost),
})
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
  })
  .then((data) => console.log("Created:", data))
  .catch((error) => console.error(error));

// 7.1 Synchronous example
console.log("Start");
console.log("Processing");
console.log("End");

// 7.2 Asynchronous example
console.log("Start");
setTimeout(() => {
  console.log("Processing");
}, 2000);
console.log("End");

// 8.1 Creating a Promise
const resultPromise = new Promise((resolve, reject) => {
  const success = true;
  if (success) {
    resolve("Operation successful");
  } else {
    reject(new Error("Operation failed"));
  }
});

resultPromise
  .then((result) => console.log(result))
  .catch((error) => console.error(error.message));

// 9.1 The async keyword
async function greet() {
  return "Hello, students";
}

greet().then((message) => console.log(message));

// 9.2 The await keyword
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Data received"), 1000);
  });
}

async function displayMessage() {
  const message = await getMessage();
  console.log(message);
}

displayMessage();

// 10. Fetch API with Async/Await
async function getUser() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users/1",
    );
    // fetch does not reject just because the server returns 404 or 500
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const user = await response.json();
    console.log("Name:", user.name);
    console.log("Email:", user.email);
    console.log("City:", user.address.city);
  } catch (error) {
    console.error("Could not load user:", error.message);
  }
}

getUser();

// 11.1 Same task using then/catch
fetch(url)
  .then((response) => {
    if (!response.ok) throw new Error("Request failed");
    return response.json();
  })
  .then((data) => console.log(data))
  .catch((error) => console.error(error));

// 11.1 Same task using async/await
async function loadData() {
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error("Request failed");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// 12. Practical demonstration: display API data in HTML
const loadBtn = document.getElementById("loadBtn");
const statusBox = document.getElementById("status");
const resultBox = document.getElementById("result");

loadBtn.addEventListener("click", getUsers);

async function getUsers() {
  statusBox.textContent = "Loading users...";
  resultBox.replaceChildren();

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const users = await response.json();
    users.forEach((user) => {
      const card = document.createElement("section");
      const name = document.createElement("h3");
      const email = document.createElement("p");
      const city = document.createElement("p");

      name.textContent = user.name;
      email.textContent = `Email: ${user.email}`;
      city.textContent = `City: ${user.address.city}`;
      card.append(name, email, city);
      resultBox.append(card);
    });

    statusBox.textContent = `Loaded ${users.length} users.`;
  } catch (error) {
    statusBox.textContent = `Error: ${error.message}`;
  }
}
