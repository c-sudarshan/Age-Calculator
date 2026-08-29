function calculateAge() {

    var dob = document.getElementById("dob").value;

    var birthDate = new Date(dob);
    var today = new Date();

    var age = today.getFullYear() - birthDate.getFullYear();

    document.getElementById("age").innerHTML = age;
}