import { mkdirSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const uploadsDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "uploads",
);

mkdirSync(uploadsDirectory, { recursive: true });

export default uploadsDirectory;
