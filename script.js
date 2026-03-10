function validateForm() {

    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var rating = document.getElementById("rating").value;

    var namePattern = /^[A-Za-z ]+$/;

    if (name === "" || email === "" || rating === "") {
        alert("Please fill all required fields!");
        return false;
    }

    if (!namePattern.test(name)) {
        alert("Name should contain only alphabets!");
        return false;
    }

    if (!(email.endsWith("@gmail.com") || email.endsWith("@klh.edu.in"))) {
        alert("Email must end with @gmail.com or @klh.edu.in");
        return false;
    }

    document.getElementById("output").innerHTML =
        "Thank You! Your feedback has been submitted successfully.";

    return false;
}