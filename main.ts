/// <reference path="./vendor/@types/node/index.d.ts" />
// Standalone type-resolution check. This file is never bundled or executed.
import { lstatSync } from "fs";
import { join } from "path";
import { execFile } from "child_process";
import { Buffer } from "buffer";

export function fileSize(directory: string, name: string): number {
  const file = join(directory, name);
  const stat = lstatSync(file);
  return stat.isFile() ? stat.size : 0;
}

export function readVersion(executable: string, report: (version: string) => void): void {
  execFile(executable, ["--version"], {encoding: "utf8"}, (error, stdout) => {
    if (!error) report(stdout.trim());
  });
}

export function byteCount(text: string): number {
  return Buffer.byteLength(text);
}
