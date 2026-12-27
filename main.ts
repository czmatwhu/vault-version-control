// Standalone lint fixture only. This is not the source of the accompanying
// plugin bundle. The plugin source remains in its linked private repository.
import * as path from "path";
import { lstat } from "fs/promises";
import { Notice } from "obsidian";

export function sizeControl(directory: string, filename: string): DocumentFragment {
  const content = createFragment();
  const row = createDiv();
  const button = createEl("button");
  button.textContent = "Check size";
  row.appendChild(button);
  content.appendChild(row);
  const refresh = async (): Promise<void> => {
    const file = await lstat(path.join(directory, filename));
    button.textContent = String(file.size);
  };
  button.addEventListener("click", () => {
    void refresh().catch(() => { new Notice("Size unavailable."); });
  });
  return content;
}
