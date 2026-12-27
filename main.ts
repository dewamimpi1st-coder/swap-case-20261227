import fs from "fs";
const name = fs.readdirSync("/input")[0];
const data = fs.readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  if ((data[i] | 32) >= 97 && (data[i] | 32) <= 122) data[i] ^= 32;
}
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
