

const form = document.getElementById("contact");
const btnSend = document.getElementById("btnsend");

btnSend.addEventListener("click", function (e) {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const pesan = document.getElementById("pesan").value;

    const nomor = "6281218002441";

    const text = `Nama: ${nama}
Email: ${email}
Pesan: ${pesan}`;

    window.open(
        `https://wa.me/${nomor}?text=${encodeURIComponent(text)}`,
        "_blank"
    );
});