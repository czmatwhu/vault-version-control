// Standalone compatibility check for the branch scanner only.
// The bundled plugin is built from the linked private repository.
import { PluginSettingTab, requireApiVersion } from "obsidian";

export function refreshSettings(tab: PluginSettingTab, renderLegacy: () => void): void {
  if (requireApiVersion("1.13.0")) {
    tab.update();
  } else {
    renderLegacy();
  }
}
