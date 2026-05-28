import Replicate from "replicate";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const token = process.env.REPLICATE_API_TOKEN;
if (!token) {
  console.error("Error: define REPLICATE_API_TOKEN como variable de entorno.");
  process.exit(1);
}

const prompt = process.argv[2];
const outputName = process.argv[3] || "output.png";

if (!prompt) {
  console.error("Uso: REPLICATE_API_TOKEN=xxx node generate.mjs \"<prompt>\" [nombre_archivo.png]");
  process.exit(1);
}

const replicate = new Replicate({ auth: token });

console.log("Generando imagen con Flux 1.1 Pro...");
console.log("Prompt:", prompt);

const output = await replicate.run("black-forest-labs/flux-1.1-pro", {
  input: {
    prompt,
    aspect_ratio: "3:2",
    output_format: "png",
    output_quality: 100,
    safety_tolerance: 2,
    prompt_upsampling: true,
  },
});

// Flux 1.1 Pro devuelve un FileOutput o URL string
let imageData;
if (output && typeof output.blob === "function") {
  // FileOutput object
  const blob = await output.blob();
  imageData = Buffer.from(await blob.arrayBuffer());
} else if (output && typeof output.url === "function") {
  const res = await fetch(output.url());
  imageData = Buffer.from(await res.arrayBuffer());
} else {
  const url = Array.isArray(output) ? String(output[0]) : String(output);
  const res = await fetch(url);
  imageData = Buffer.from(await res.arrayBuffer());
}
const outPath = path.join(__dirname, outputName);
fs.writeFileSync(outPath, imageData);

console.log("✓ Imagen guardada en:", outPath);
