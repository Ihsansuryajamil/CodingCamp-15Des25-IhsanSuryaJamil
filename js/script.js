// Welcoming Speech
window.onload = function() {
    var nama = prompt("Masukan nama kamu:");
    if (nama == null || nama == "") {
        nama = "Guest";
    }
    document.getElementById("nama-display").innerText = nama;
};

// Form Validation
function validateForm() {
    const name = document.forms["message-form"]["full-name"].value;
    const birthDate = document.forms["message-form"]["birth-date"].value;
    const gender = document.forms["message-form"]["gender"].value;
    const message = document.forms["message-form"]["message"].value;

    if (name == "" || birthDate == "" || gender == "" || message == "") {
        alert("Semua input harus diisi!");
        return false;
    }

    // Menampilkan hasil input ke HTML
    document.getElementById("sender-full-name").innerText = name;
    document.getElementById("sender-birth-date").innerText = birthDate;
    document.getElementById("sender-gender").innerText = gender;
    document.getElementById("sender-message").innerText = message;

    return false; // Mencegah reload halaman
}