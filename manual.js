import readline from "readline";

function convertTanggalManual() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  //   rl.question("masukkan tanggal ", (tanggal) => {
  //     rl.question("masukkan bulan ", (bulan) => {
  //       rl.question("masukkan tahun ", (tahun) => {
  //         const d = tanggal;
  //         const m = bulan;
  //         const y = tahun;

  //         const hariPerBulan = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  //         // if (y % 4 === 0 && y % 100 !== 0) {
  //         //   hariPerBulan[1] = 29;
  //         // }

  //         // console.log(hariPerBulan[m]);

  //         if (y > 0 && m >= 1 && m <= 12 && d >= 1 && d <= hariPerBulan[m]) {
  //           console.log(`${d}/${m}/${y}`);
  //         } else {
  //           console.log("Format tanggal salah");
  //         }
  //         rl.close();
  //       });
  //     });
  //   });

  rl.question("masukkan input tanggal (DD/MM/YYYY)", (val) => {
    const hariPerBulan = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  });
}

export default convertTanggalManual;
