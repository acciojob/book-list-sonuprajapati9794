//your JS code here. If required.
// Select elements
const submitBtn = document.getElementById("submit");
const bookList = document.getElementById("book-list");

// Add book to table
submitBtn.addEventListener("click", function () {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const isbn = document.getElementById("isbn").value;

    // Validation
    if (title === "" || author === "" || isbn === "") {
        alert("Please fill all fields");
        return;
    }

    // Create new row
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${title}</td>
        <td>${author}</td>
        <td>${isbn}</td>
        <td><button class="delete">Clear</button></td>
    `;

    // Append row
    bookList.appendChild(row);

    // Clear inputs
    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("isbn").value = "";
});

// Delete row
bookList.addEventListener("click", function (e) {
    if (e.target.classList.contains("delete")) {
        e.target.parentElement.parentElement.remove();
    }
});