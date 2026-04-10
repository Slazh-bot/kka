let dataAbsen = JSON.parse(localStorage.getItem("absenGuru")) || [];

function tampilkanData() {
  const tabel = document.getElementById("tabelAbsen");
  tabel.innerHTML = "";

  dataAbsen.forEach((item, index) => {
    tabel.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.nama}</td>
        <td>${item.status}</td>
        <td>${item.waktu}</td>
      </tr>
    `;
  });
}

function tambahAbsen() {
  const nama = document.getElementById("nama").value;
  const status = document.getElementById("status").value;

  if (nama === "") {
    alert("Nama tidak boleh kosong!");
    return;
  }

  const waktu = new Date().toLocaleString();

  const absen = {
    nama,
    status,
    waktu
  };

  dataAbsen.push(absen);
  localStorage.setItem("absenGuru", JSON.stringify(dataAbsen));

  document.getElementById("nama").value = "";
  tampilkanData();
}

// tampilkan saat pertama load
tampilkanData();