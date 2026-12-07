import readline from "readline";

function convertTanggalManual() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("masukkan input tanggal (DD-MM-YYYY) ", (val) => {
    const hariPerBulan = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

    const [d, m, y] = val.split("-");
    const tanggal = Number(d);
    const bulan = Number(m);
    const tahun = Number(y);

    //tahun kabisat (336 hari /februari = 29)
    if (tahun % 4 === 0) {
      hariPerBulan[1] = 29;
    }

    const bulanValid = bulan >= 1 && bulan <= 12;
    const tanggalValid = tanggal >= 1 && tanggal <= hariPerBulan[bulan - 1];

    if (bulanValid && tanggalValid && tahun) {
      console.log(`${tanggal}/${bulan}/${tahun}`);
    } else {
      console.log("Format tanggal salah");
    }

    rl.close();
  });
}

export default convertTanggalManual;
