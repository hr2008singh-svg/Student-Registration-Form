let form = document.createElement("form");

let nameInput = document.createElement("input");
nameInput.setAttribute("placeholder", "Enter your name");
nameInput.setAttribute("type", "text");

let collegeInput = document.createElement("input");
collegeInput.setAttribute("placeholder", "Enter your college");
collegeInput.setAttribute("type", "text");

let ageInput = document.createElement("input");
ageInput.setAttribute("placeholder", "Enter your age");
ageInput.setAttribute("type", "number");

let button = document.createElement("button");
button.innerText = "Submit";

let table = document.createElement("table");

let tr = document.createElement("tr");

let th1 = document.createElement("th");
th1.innerText = "Full Name";

let th2 = document.createElement("th");
th2.innerText = "College Name";

let th3 = document.createElement("th");
th3.innerText = "Age";

let th4 = document.createElement("th");
th4.innerText = "Action";

tr.append(th1, th2, th3, th4);
table.append(tr);

button.addEventListener("click", (event) => {
    event.preventDefault();

    if (nameInput.value.trim() === "" || collegeInput.value.trim() === "" || ageInput.value.trim() === "") {
        return; // Don't add empty rows
    }

    let newRow = document.createElement("tr");

    let td1 = document.createElement("td");
    td1.innerText = nameInput.value;

    let td2 = document.createElement("td");
    td2.innerText = collegeInput.value;

    let td3 = document.createElement("td");
    td3.innerText = ageInput.value;

    let td4 = document.createElement("td");
    let removeBtn = document.createElement("button");
    removeBtn.innerText = "Delete";
    removeBtn.type = "button";

    removeBtn.addEventListener("click", () => {
        newRow.remove();
    });

    td4.append(removeBtn);
    newRow.append(td1, td2, td3, td4);
    table.append(newRow);

    nameInput.value = "";
    collegeInput.value = "";
    ageInput.value = "";
});

form.append(nameInput, collegeInput, ageInput, button);
document.body.append(form, table);

