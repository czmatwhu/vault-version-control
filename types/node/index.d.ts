// Only used when @types/node is absent. Keep this subset aligned with the
// desktop APIs consumed by the plugin. Normal builds use the installed package.
declare const process: { platform: string; pid: number; env: Record<string, string | undefined> };
declare function require(name: string): unknown;
declare namespace NodeJS {
  interface ErrnoException extends Error { code?: string; path?: string; syscall?: string }
}

interface Buffer extends Uint8Array {
  subarray(start?: number, end?: number): Buffer;
  toString(encoding?: string, start?: number, end?: number): string;
  equals(other: Uint8Array): boolean;
  readUInt16BE(offset: number): number;
  readUInt32LE(offset: number): number;
  readUInt32BE(offset: number): number;
}
interface BufferFactory {
  from(data: string | ArrayBuffer | Uint8Array, encoding?: string): Buffer;
  alloc(size: number): Buffer;
  allocUnsafe(size: number): Buffer;
  byteLength(data: string, encoding?: string): number;
  concat(chunks: readonly Uint8Array[]): Buffer;
  isBuffer(value: unknown): value is Buffer;
}
declare const Buffer: BufferFactory;
declare module "buffer" { export const Buffer: BufferFactory }
declare module "util" { export const TextDecoder: typeof window.TextDecoder }
declare module "os" { export function tmpdir(): string }
declare module "path" {
  export const delimiter: string;
  export const sep: string;
  export function join(...parts: string[]): string;
  export function dirname(file: string): string;
  export function basename(file: string, suffix?: string): string;
  export function extname(file: string): string;
  export function normalize(file: string): string;
  export function isAbsolute(file: string): boolean;
  export function resolve(...parts: string[]): string;
  export function relative(from: string, to: string): string;
  export const posix: typeof import("path");
  export const win32: typeof import("path");
}
declare module "crypto" {
  interface Hash {
    update(bytes: string | Uint8Array, encoding?: string): this;
    digest(encoding: "hex"): string;
  }
  export function createHash(algorithm: string): Hash;
  export function randomBytes(size: number): Buffer;
}
declare module "fs" {
  interface FileKind {
    isFile(): boolean;
    isDirectory(): boolean;
    isSymbolicLink(): boolean;
  }
  export interface Dirent extends FileKind { name: string }
  export interface Stats extends FileKind {
    dev: number; ino: number; mode: number; size: number; nlink: number;
    mtimeMs: number; ctimeMs: number; birthtimeMs: number;
  }
  export const constants: { O_RDONLY: number; O_NOFOLLOW: number; COPYFILE_EXCL: number };
  export const promises: typeof import("fs/promises");
  export function readdirSync(directory: string): string[];
  export function readdirSync(directory: string, options: { withFileTypes: true }): Dirent[];
  export function lstatSync(file: string): Stats;
  export function lstatSync(file: string, options: { throwIfNoEntry: false }): Stats | undefined;
  export function statSync(file: string): Stats;
  export function fstatSync(fd: number): Stats;
  export function existsSync(file: string): boolean;
  export function realpathSync(file: string): string;
  export function readlinkSync(file: string, options: { encoding: "buffer" }): Buffer;
  export function openSync(file: string, flags: string | number, mode?: number): number;
  export function closeSync(fd: number): void;
  export function fsyncSync(fd: number): void;
  export function readSync(fd: number, buffer: Uint8Array, offset: number, length: number, position: number | null): number;
  export function writeSync(fd: number, text: string): number;
  export function readFileSync(file: string | number): Buffer;
  export function readFileSync(file: string | number, encoding: "utf8"): string;
  export function writeFileSync(file: string | number, bytes: string | Uint8Array, options?: "utf8" | { flag?: string; mode?: number }): void;
  export function appendFileSync(file: string, bytes: string | Uint8Array, encoding?: "utf8"): void;
  export function copyFileSync(from: string, to: string, mode?: number): void;
  export function renameSync(from: string, to: string): void;
  export function linkSync(from: string, to: string): void;
  export function symlinkSync(target: string, file: string): void;
  export function unlinkSync(file: string): void;
  export function chmodSync(file: string, mode: number): void;
  export function mkdirSync(directory: string, options?: { recursive?: boolean; mode?: number }): string | undefined;
  export function mkdtempSync(prefix: string): string;
  export function rmdirSync(directory: string): void;
  export function rmSync(file: string, options: { force?: boolean; recursive?: boolean }): void;
  export interface WriteStream { end(): void }
  export function createWriteStream(file: string, options: { flags: string; mode: number }): WriteStream;
}
declare module "fs/promises" {
  import type { Stats, Dirent } from "fs";
  export interface FileHandle {
    fd: number;
    stat(): Promise<Stats>;
    readFile(): Promise<Buffer>;
    writeFile(bytes: string | Uint8Array): Promise<void>;
    read(buffer: Uint8Array, offset: number, length: number, position: number): Promise<{ bytesRead: number }>;
    chmod(mode: number): Promise<void>;
    sync(): Promise<void>;
    close(): Promise<void>;
  }
  export function open(file: string, flags: string | number, mode?: number): Promise<FileHandle>;
  export function readFile(file: string): Promise<Buffer>;
  export function writeFile(file: FileHandle, bytes: Uint8Array): Promise<void>;
  export function copyFile(from: string, to: string, mode?: number): Promise<void>;
  export function unlink(file: string): Promise<void>;
  export function lstat(file: string): Promise<Stats>;
  export function readdir(directory: string, options: { withFileTypes: true }): Promise<Dirent[]>;
}
declare module "child_process" {
  interface Options {
    windowsHide?: boolean; cwd?: string; env?: Record<string, string | undefined>;
    timeout?: number; signal?: AbortSignal; maxBuffer?: number;
  }
  interface CommandError extends Error { code?: number | string; killed?: boolean; signal?: string }
  type Callback<T> = (error: CommandError | null, stdout: T, stderr: T) => void;
  export interface ReadStream { on(event: "data", callback: (chunk: Buffer) => void): this }
  interface Child {
    once(event: "error", callback: (error: Error) => void): this;
    once(event: "close", callback: (status: number | null) => void): this;
    kill(): boolean;
  }
  export function execFile(file: string, args: readonly string[], options: Options & {encoding?: "utf8"}, callback: Callback<string>): Child;
  export function execFile(file: string, args: readonly string[], options: Options & {encoding: null}, callback: Callback<Buffer>): Child;
  export function spawn(file: string, args: readonly string[], options: Options & {stdio: ["ignore", "pipe", "ignore"]}): Child & {stdout: ReadStream};
  export function spawn(file: string, args: readonly string[], options: Options & {stdio: ["ignore", number, "pipe"]}): Child & {stderr: ReadStream};
}
declare module "stream/promises" {
  export function pipeline(input: import("child_process").ReadStream, output: import("fs").WriteStream): Promise<void>;
}
declare module "dns" {
  export interface Address { address: string; family: number }
  export function lookup(host: string, options: {all: true; verbatim: boolean}, callback: (error: NodeJS.ErrnoException | null, records: Address[]) => void): void;
}
declare module "net" {
  export function isIP(address: string): number;
  export type LookupFunction = (host: string, options: { family?: number; all?: boolean },
    done: (error: Error | null, address: string | import("dns").Address[] | undefined, family?: number) => void) => void;
}
declare module "http" {
  export interface IncomingMessage extends AsyncIterable<unknown> {
    headers: Record<string, string | undefined>;
    statusCode?: number;
    destroy(): void;
  }
}
declare module "https" {
  export interface RequestOptions {
    method?: string; agent?: false; lookup?: import("net").LookupFunction;
    signal?: AbortSignal; headers?: Record<string, string>;
  }
  interface Request {
    on(event: "error", listener: (error: NodeJS.ErrnoException) => void): this;
    end(): void;
  }
  export function request(url: URL, options: RequestOptions, callback: (response: import("http").IncomingMessage) => void): Request;
}
