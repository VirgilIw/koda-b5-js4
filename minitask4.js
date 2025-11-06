let data = [
  10,
  "halo",
  true,
  false,
  { nama: "koda" },
  ["a", "b", "c"],
  99,
  "test",
  123,
  { kelas: "b5" },
];

let jumlahNumber = 0;
let jumlahString = 0;
let jumlahBoolean = 0;
let jumlahObject = 0;
let jumlahArray = 0;

for (let i = 0; i < data.length; i++) {
  if (typeof data[i] === "number") {
    jumlahNumber++;
  } else if (typeof data[i] === "string") {
    jumlahString++;
  } else if (typeof data[i] === "boolean") {
    jumlahBoolean++;
  } else if (Array.isArray(data[i])) {
    // cek array harus duluan dari object
    jumlahArray++;
  } else if (typeof data[i] === "object") {
    jumlahObject++;
  }
}
console.log("jumlah number " + jumlahNumber);
console.log("jumlah string " + jumlahString);
console.log("jumlah object " + jumlahObject);
console.log("jumlah boolean " + jumlahBoolean);
console.log("jumlah array " + jumlahArray);
