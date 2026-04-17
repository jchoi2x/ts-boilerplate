/// <reference types="bun" />

import { basename } from "node:path";

type PackageJson = {
  name?: string;
  [key: string]: unknown;
};

const isPackageJson = (value: unknown): value is PackageJson =>
  typeof value === "object" && value !== null;

const destinationDirName = basename(process.cwd());

const packageName = destinationDirName
  .toLowerCase()
  .replace(/[^a-z0-9._-]+/g, "-")
  .replace(/^-+|-+$/g, "");

if (!packageName) {
  console.warn("Could not derive a valid package name from destination folder.");
  process.exit(0);
}

const packageJsonFile = Bun.file("package.json");
const parsedPackageJson = await packageJsonFile.json();

if (!isPackageJson(parsedPackageJson)) {
  throw new Error("package.json must contain a JSON object.");
}

const packageJson: PackageJson = parsedPackageJson;

packageJson.name = packageName;
delete packageJson["bun-create"];

await Bun.write("package.json", `${JSON.stringify(packageJson, null, 2)}\n`);

console.log(`Configured package.json name as "${packageName}".`);
