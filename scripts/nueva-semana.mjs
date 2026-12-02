// Crea la siguiente semana del diario: npm run nueva-semana
// Opcional: npm run nueva-semana -- 2027-03-01   (fecha del lunes)
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "content", "semanas");
const archivos = fs.readdirSync(dir).filter((f) => /^semana-\d+\.md$/.test(f)).sort();
const ultimo = archivos.at(-1);

let numero = 1;
let fecha = new Date();
if (ultimo) {
  const txt = fs.readFileSync(path.join(dir, ultimo), "utf8");
  numero = Number(txt.match(/^semana:\s*(\d+)/m)?.[1] ?? archivos.length) + 1;
  const prev = txt.match(/^fecha:\s*(\d{4}-\d{2}-\d{2})/m)?.[1];
  if (prev) fecha = new Date(new Date(prev + "T00:00:00Z").getTime() + 7 * 86400000);
}
if (process.argv[2]) fecha = new Date(process.argv[2] + "T00:00:00Z");

const iso = fecha.toISOString().slice(0, 10);
const archivo = path.join(dir, `semana-${String(numero).padStart(2, "0")}.md`);
const plantilla = fs.readFileSync(path.join(dir, "_plantilla.md"), "utf8")
  .replace(/^semana:.*$/m, `semana: ${numero}`)
  .replace(/^titulo:.*$/m, `titulo: "Semana ${numero}"`)
  .replace(/^fecha:.*$/m, `fecha: ${iso}`);

fs.writeFileSync(archivo, plantilla);
console.log(`✔ Creada ${path.relative(process.cwd(), archivo)} (lunes ${iso})`);
