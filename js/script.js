//Newsletter subscription
function subscribe() {
    let email = document.getElementById("email").value;
    let message = document.getElementById("SubscribeMessage");

    if (email.includes('@')) {
        message.innerText = "Thank you for subscribing!"
        message.style.color = "green";
    } else {
        message.innerText = "Please enter a valid email.";
        message.style.color = "red";
    }
}

//Contact form validation
function validateForm() {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;
    let output = document.getElementById("formMessage");

    if (name === "" || message === "") {
        output.innerText = "Please fill out all fields";
        output.style.color = "red";
        return false; //Stops form submission
    } else {
        output.innerText = "Message sent successfully!";
        output.style.color = "green";
        return false; //Prevents actual submit for demo
    }
}

//Menu filter
function filterMenu() {
    let input = document.getElementById("menuSearch").value.toLowerCase();
    let items = document.getElementById("menuList").getElementsByTagName("li");

    for (let i=0; i<items.length; i++) {
        let item = items[i].innerText.toLowerCase();
        items[i].style.display = item.includes(input) ? "" : "none";
    }
}