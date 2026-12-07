import moment from "moment";
import readline from "node:readline";

function convertTanggal() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  //   rl.question("masukkan tanggal ", (tanggal) => {
  //     rl.question("masukkan bulan ", (bulan) => {
  //       rl.question("masukkan tahun ", (tahun) => {
  //         const date = `${tanggal}-${bulan}-${tahun}`;
  //         const result = moment(date, "DD-MM-YYYY");

  //         if (true) {
  //           console.log(result.format("DD/MM/YYYY"));
  //         } else {
  //           console.log("Format tanggal salah");
  //         }
  //         rl.close();
  //       });
  //     });
  //   });

  rl.question("Masukkan input tanggal (DD-MM-YYYY) ", (date) => {
    const result = moment(date, "DD-MM-YYYY");

    if (result.isValid()) {
      console.log(result.format("DD/MM/YYYY"));
    } else {
      console.log("Format tanggal salah");
    }
    rl.close();
  });
}

export default convertTanggal;
