import fs from "fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const result = text.replace(/([^\n])([^\n])/gu, (_, first, second) => second + first);
fs.writeFileSync("/output/" + file.replace(".in", ".out"), result);
