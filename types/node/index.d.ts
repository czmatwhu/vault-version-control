// Fallback for source inspection without installed Node declarations.
declare module "fs" {
  export function lstatSync(file: string): { size: number; isFile(): boolean };
}
declare module "path" {
  export function join(...parts: string[]): string;
}
declare module "buffer" {
  export const Buffer: { byteLength(text: string): number };
}
declare module "child_process" {
  export function execFile(file: string, args: readonly string[], options: {encoding: "utf8"},
    callback: (error: Error | null, stdout: string, stderr: string) => void): void;
}
