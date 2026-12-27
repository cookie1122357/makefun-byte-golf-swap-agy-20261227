import fs from "node:fs";
import path from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const inputFiles = fs.readdirSync(inputDir).filter((name) => name.endsWith(".in"));
const inputFile = inputFiles[0];
const inputPath = path.join(inputDir, inputFile);
const outputPath = path.join(outputDir, inputFile.replace(/\.in$/, ".out"));

fs.mkdirSync(outputDir, { recursive: true });
const inputText = fs.readFileSync(inputPath, "utf8");

// Swap every adjacent pair of Unicode code points in a single line.
function swapAdjacentPairs(line: string): string {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const first = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = first;
  }
  return characters.join("");
}

const outputText =
  inputText.length === 0
    ? ""
    : inputText.split("\n").map(swapAdjacentPairs).join("\n");

fs.writeFileSync(outputPath, outputText, "utf8");
