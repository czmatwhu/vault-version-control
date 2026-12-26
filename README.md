# Vault Version Control

**Manage your Obsidian vault's Git history without leaving Obsidian.**

Vault Version Control is a desktop plugin for tracking changes, inspecting earlier versions of notes, comparing files, and managing Git branches. Optional remote operations help you import history and deliberately fetch or push changes.

> **Safety:** Git version history is not automatic cloud backup or sync. Begin with a test vault and maintain independent backups.

## Features

- **Capture versions:** Review changes, stage and unstage files, and create commit snapshots.
- **Browse file history:** Preview historical notes and restore a copy without resetting the current branch.
- **Compare text files:** Read-only side-by-side diffs, inline highlights, line numbers, wrapping, a difference overview, theme-matched typography, and large-file rendering.
- **Explore vault history:** Branch-aware commit graph, full commit messages, **Start Here** to branch from an older commit, and protected branch switching.
- **Use remote Git:** Preview and initialize from remote history, connect a destination remote, fetch, and push the current branch without forcing.
- **Manage ignored files and folders:** Ignore individual Vault files or entire folders in one step. New ignore rules are precisely staged without staging unrelated user edits; repeat Ignore as needed and safely undo the latest action before committing. Large tracked folders require confirmation.
- **Attachment Management** brings Local files, Remote attachments, Broken links and Trash into one window. Selections persist across sections and are rechecked before cleanup.
- **Delete notes and exclusive attachments** is available from the note menu, File Explorer selection and command palette. Review shared files and [restore the whole selection](docs/FEATURES.md#delete-notes-and-exclusive-attachments) from **Trash**.
- **Review orphaned attachments:** Scan local images, audio, video and PDFs, inspect references and Git status, and move selected files to the vault trash after a second check. Use **Trash** to restore verified trash copies individually or by batch. Available from the command palette even without a repository.
- **Localize remote attachments:** Preview HTTPS images (including [static SVG](docs/FEATURES.md#static-svg)) and PDFs in a note, folder or the vault, download selected resources, and update verified Markdown links. Check Git status for updated notes, saved files and reused attachments in the results. Review broken local attachment links in Attachment Management.
- **Clean up image:** Right-click an image in a Markdown note or its source markup and choose **Clean up image…**. A single unprotected local image defaults to moving the file to Trash. Shared images default to removing only the clicked occurrence. Shift + right-click leaves the original context menu available. Removing all uses and moving the image requires a second confirmation. Remote, missing or protected images allow reference removal only. **Attachment Management → Trash → Restore** reverses that action if the affected notes still match. The local recovery journal stores removed image markup, including any URLs, until cleared. Keep the journal private.
- **Bulk cleanup:** Filter by folder, file type or path. Select a page or all matching files across pages. Selections accumulate across filters. Review the combined list before moving. Each batch preserves original paths under `.trash/vault-version-control/<batch>/` and uses exclusive hard links on the same filesystem. Keep the plugin’s `cleanup-history` records for restoration. Retry remaining files after a partial run.
- **Empty folders:** Cleanup automatically removes newly empty parent folders below the configured attachment root. The root itself stays in place. **Local files → Empty folders** lets you review and remove previously empty folders separately. Hidden files block removal. Empty folders do not go to Trash. Restoring a verified attachment recreates missing subfolders under the attachment root.
- **Free disk space:** Moving to Trash does not free space. **Empty plugin trash** permanently removes verified copies and clears their records, including restored records. **Delete batch** limits this to one batch. **Review other files** separately lists unrecorded media in the vault trash, which may come from other tools. Permanent deletion requires confirmation and cannot be undone. Sizes are logical file sizes. There is no automatic expiry.
- **Support development:** Optional funding entry in plugin Settings and Obsidian's native Donate menu.

See the **[feature overview and user guide](docs/FEATURES.md)** for workflows, precautions, and limitations.

## Requirements

- Obsidian Desktop 1.7.2 or later.
- Git 2.29 or later installed on your computer.
- Desktop only; mobile is not supported.

## Install

Install **Vault Version Control** through **Settings → Community plugins**.

For manual installation:

1. Open [GitHub Releases](https://github.com/czmatwhu/vault-version-control/releases).
2. Download the individual runtime files **main.js**, **manifest.json**, and **styles.css**, or use the optional convenience installation ZIP.
3. Place all three files inside your vault at **.obsidian/plugins/vault-version-control/**.
4. Reload Obsidian, open **Settings → Community plugins**, and enable **Vault Version Control**.
5. Open the Version Control sidebar using its ribbon icon or command.

## Getting started

For a vault with no Git repository, choose local initialization to create the first snapshot. An existing Git repository at the vault root is detected automatically. The advanced **Initialize from Remote** workflow is not an ordinary clone: read the [import precautions](docs/FEATURES.md#5-initialize-from-a-remote-repository) first.

Configure Git detection and commit identity under **Settings → Vault Version Control**.

## Limits and privacy

Remote attachment scans are local. Confirming **Download & update** sends selected URLs, including query parameters, to their hosts and follows permitted HTTPS redirects. Only select sources you trust. Review failures by source note and retry them after a fresh scan. For a single resource, **Choose local copy** lets you supply a trusted file without a network request. Downloaded files can be included in later Git commits.

This plugin is not an automatic sync service, a full Git client, or a substitute for backups. **Fetch** does not merge files into the vault. Force push and general merge/rebase workflows are not supported. Before pushing a vault, inspect *all reachable Git history* for personal information and secrets, not just the current files.

The plugin uses the installed Git executable and may create temporary files for imports, comparisons and recovery. Remote Git operations contact the configured servers. Donation links open PayPal only when selected. The plugin sends no telemetry.

## Source availability

The compiled JavaScript and installation files are public. The TypeScript source and development history are maintained in a separate private repository. Obsidian’s Community Directory can be granted access for build verification.

## License and support

See [LICENSE](LICENSE). Bugs and feature requests can be filed as GitHub issues; remove private vault content and credentials from diagnostics. Optional financial support is offered through **Donate** and **Support Development** and does not unlock features.
