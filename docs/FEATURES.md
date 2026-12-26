# Vault Version Control — Feature Overview and User Guide

Vault Version Control brings Git-based version history into Obsidian Desktop for writers, researchers, and anyone who manages a vault with Git. You can review and commit edits, see older versions of notes, compare text files, create branches and use optional remote operations.

**This is not continuous cloud sync or a replacement for backups.**

## 1. Create and maintain local history

Open **Vault Version Control** from its ribbon icon or the **Open Version Control** command. If your vault does not have a Git repository, select local initialization to create a repository and its first snapshot. The plugin creates default ignore rules when needed and can help configure missing author information. If a repository already exists at the vault root, the plugin works with it.

Use **Changes** and **Staged changes** to see tracked file states. Stage or unstage individual files, use **Stage all** when appropriate, type a commit message, and click **Commit**. Obsidian file changes usually trigger automatic refresh; manually use **Refresh Git Status** if changes from another program are not visible.

## 2. Browse file history and recover earlier content

Right-click a file in Obsidian File Explorer or in the plugin's changed-file list and select **View File History**. Hovering a filename in the plugin may also reveal a compact version history preview.

Historical Markdown snapshots can be previewed. Choose **Use this version** to copy an earlier version into your *current working tree*. It does **not** rewind the branch HEAD. Inspect the result and commit it if desired. Existing work is protected by safety checks, but maintain your own independent backups.

**Use this version** can restore large binary files. Git writes to a temporary file and the plugin verifies its size and Git object ID before replacing your file. The plugin checks the working file, staged entry, branch and HEAD against the state captured before confirmation. If a concurrent edit prevents rollback, keep the current file and inspect the original backup at the path shown in the error. Choose **Show backup** in the persistent notice to locate it. Allow enough free disk space for the historical file and a backup of the current file. History preview and comparison still use in-memory buffers with separate limits.

When Git detects a move and you recreate the old path, its history shows **Renamed to** with the destination. That event remains separate from the local file. Interacting with **View Git change** on a combined removal row preserves the current comparison selection.

## 3. Compare two text files

Right-click a text file and select **Compare with…**, then choose another file. The comparison view is read-only: both originals remain unchanged.

File History disables Compare for unsupported file extensions. The comparison reader also rejects NUL bytes and invalid UTF-8, including in files with a text extension. Binary files still support restoration.

Features include side-by-side lines, line numbers, inline added/removed highlights, optional wrapping and grid lines, clickable difference overview ruler, synchronized horizontal movement, adaptive stacked layout in narrow windows, incremental rendering for large files, and fonts matching the active Obsidian theme.

## 4. Explore commits and local branches

**Vault History** shows a branch-aware graph. **View full message** displays complete commit text, including multi-line messages, with a copy action. **Start Here** lets you create a new local branch from a historical commit without discarding the existing branch. You can also switch local branches using the branch selector. Working-tree/editor safeguards apply.

**Edit message** is deliberately limited to an eligible *latest commit* in a local-only repository. Editing shared or historical commits would change Git hashes and is restricted.

## 5. Initialize from a remote repository

**Initialize from Remote** previews and imports history into the *current vault*. It is not an ordinary Git clone, and it does not silently overwrite your existing local files. It checks path safety, ignore rules, and potentially conflicting configuration; a successful import can create a baseline commit recording local differences.

The source remote is not automatically configured as the push destination, and remote Obsidian settings/plugins are not blindly installed. Unsupported or ambiguous conditions are rejected rather than guessed around.

**Back up the vault before remote initialization.** Inspect the preview and pay special attention to .obsidian and .gitignore handling.

## 6. Connect remote, fetch, and push

You can configure a destination Git remote, inspect *locally known* ahead/behind data, fetch remote-tracking information, and push the current branch.

- **Fetch** updates local remote tracking references; it does not automatically merge them into working files.
- **Push** performs a normal, non-force push. The first push involves an explicit confirmation.
- **Do not push private history inadvertently:** files deleted from the current state may still exist in older Git commits.
- Git credentials depend on your local Git configuration and remote provider.

Automatic cloud sync, general conflict merging/rebasing and force push are outside this plugin's scope.

## 7. Exclude files from Git tracking

**Ignore from Git** in the file explorer and **Ignore files or folders…** in Version Control support individual files and whole Vault folders. A folder rule excludes its contents recursively. Ordinary Ignore actions run without a confirmation; selections covering 100 or more tracked files require one confirmation. The plugin stages only the new ignore rules and the tracked-file removals, without staging unrelated existing `.gitignore` worktree edits. Local files are always kept. Multiple Ignore actions need no intermediate commits, and the latest pending Ignore can be safely undone from the result notice. Staged deletions with a local file still present are labeled **Stopped tracking** in Changes, including after restarting the plugin. Existing Git history is not rewritten. **File History** displays commits that removed a file from Git as removal events, without offering View or Use this version as though a file blob still existed. A removal event is not a file version and is not selectable for ordinary content Compare; it instead offers read-only **View Git change** showing the actual Git deletion patch. Compare accepts the **Current local file** (including an ignored/untracked file, if still on disk) and historical versions containing real file content. When the current untracked file is still on disk and its newest exact-path Git history event is a removal, the Compare timeline visually merges that removal into the current-file row as a single compact metadata line (`Saved on disk · Removed from Git in <commit> · <date>`); **View Git change** remains accessible without changing the A/B selection. All other events remain separate. Diff labels saved-on-disk content versus committed content and excludes unsaved editor changes. Saved legacy Diff tabs referencing removal events fail safely instead of treating absence as an empty file. Restoration of an older real version preserves existing ignore rules and will not re-track a file. The restore operation never physically deletes a local file just because a selected historical commit lacks that file.

## 8. Attachment Management

Open **Version Control → ⋯ → Attachment Management…** or use **Manage attachments** or **Scan orphaned attachments** from the command palette. Both commands start a read-only scan and work without a Git repository. Save your notes first and wait for Obsidian to finish indexing.

The window has four sections. **Local files** and **Broken links** cover the entire vault. **Remote attachments** retains the note, folder or vault scope used to open the window. **Trash** groups previous actions by batch. The window remembers filters and selections when switching sections. Rescanning keeps eligible selections with matching file identities. Lists display up to 50 entries per page. A batch restore includes all remaining files in that batch across pages. Review the complete list before confirming.

Expand the storage summary to filter by media type and check trash usage. **Group by folder** shows each folder’s matching file count and total size. Select a folder to include all its matches, even when collapsed. **Select all** works across pages in both views. Shift-click selects or deselects a range. **Invert matches** leaves selections outside the filter unchanged.

In the image preview, use the arrow keys to browse matches across pages. Enter toggles the focused selection button for orphaned images. Space or Escape closes the preview. The manager remembers the section, local category, unfiltered page, sort order, layout, density and thumbnail preference on this device. Selections reset when you close the manager.

After cleanup, the ten-second notification offers **Undo** for that batch and **View trash**. In Trash, filter by action, date or recovery status, or sort by remaining size. **Clear restored records** removes only completed recovery records after confirmation. It keeps restored files and active recovery data.

### Delete notes and exclusive attachments

Right-click one or more Markdown notes in File Explorer and choose **Delete notes and exclusive attachments…**. For the active note, use the note menu or the command of the same name. You can assign a shortcut under **Settings → Hotkeys**. Obsidian’s built-in delete command continues to work independently.

Before showing the dialog, the plugin saves edits in selected notes and waits for Obsidian to index them. Cancelling deletion keeps those edits saved. Open drafts in other notes also protect their attachments.

The dialog groups all selected notes together. Expand the lists to review the files, sizes and sources of outside references. A supported local attachment qualifies only when a saved link or embed matches the Markdown index and no outside source appears to use it. Recently created attachments qualify here even during the 24-hour protection period for orphan scans. Shared, ambiguous, open and Git-modified attachments stay in the vault. Other Markdown files and remote resources are never included automatically. Dynamic plugin references may be invisible to the scanner.

Confirmation runs a fresh check. After the move, newly empty subfolders under the attachment root are removed. Other notes keep their original links. In **Attachment Management → Trash**, choose **Restore** on the note deletion and confirm **Restore to original paths**. An occupied path blocks the whole batch. Emptying plugin trash permanently removes the saved notes as well as attachments.

### Review orphaned attachments

The scanner looks for local links in visible Markdown files across the vault, including notes ignored by Git. It combines saved text and Obsidian metadata to check wiki links, embeds, aliases, PDF page fragments, Markdown links, reference definitions, HTML and frontmatter. It also checks Canvas and Excalidraw files. Canvas file paths are checked both literally and after URL decoding so that names such as `a%20b.png` and `a b.png` are protected together. Hidden paths, the vault configuration folder and active history previews are excluded. Files left over from earlier preview sessions still count as sources.

| Category | What it means |
| --- | --- |
| Orphaned | No reference or protection was found. Only these rows can be selected. |
| Referenced | A Markdown reference was found. The row shows an example source. |
| Protected | Examples include drawing resources, open attachments, files modified within 24 hours, hard links, staged or modified files, and files inside nested repositories. |
| Uncertain | A name is ambiguous or the scanner found a possible reference it could not resolve confidently. |

Candidates include PNG, JPEG, GIF, WebP, BMP, SVG, AVIF, HEIC, PDF, MP3, M4A, OGG, WAV, FLAC, WebM, MP4, MOV, MKV, OGV and 3GP. Other file types are never selected. A visible symbolic link, unreadable source or incomplete index can prevent the scan from finishing.

1. Filter by path and inspect file sizes. Only **Modified** and **Staged** Git states appear in the list. The default selection is empty. **Select page** adds up to 50 visible rows. **Select all** adds every match across pages. **View selected** shows the complete selection. **Deselect hidden** removes selections outside the current filters. Click an image thumbnail or focus it and press Space to preview.
2. Choose **Review selection** and check the full list. Verify dynamic links and plugin-managed resources yourself. An attachment whose name occurs in sample text may be retained conservatively. A computed path or an opaque plugin format can be missed. Keep a separate backup, especially for ignored and untracked files.
3. **Move to trash** repeats the scan, checks for changes and asks Obsidian to move each file to the vault’s local `.trash` folder. The plugin never empties trash or automatically stages, commits or pushes these changes. If a name collides in trash, review the existing copy before retrying.
4. Cancellation or an error stops further moves. Check the result list for files already moved. Use **Trash** to review the original paths and undo completed moves. The size displayed is the sum of file sizes. Moving to local trash does not immediately free disk space or shrink existing Git history.

If Obsidian reports unresolved local media links, select **Broken links** and filter by source note or missing target. **Open note** opens the source for inspection. This read-only list depends on the Obsidian index and does not test remote URLs or restore files.

### Recover cleaned attachments

Open **Attachment Management → Trash** after cleanup or after restarting Obsidian. Expand **Details** to restore individual attachments or a selection. **Restore batch…** includes the remaining files from a cleanup. Note deletions restore together. For batches of more than 50 files, review each page. Confirmation applies to every listed file across all pages. Then confirm **Restore to original paths**. The plugin checks the trash copy's identity and SHA-256 digest and requires an existing original folder. It uses an exclusive hard link before removing the trash entry. If the filesystem cannot create hard links, inspect both paths and recover manually. Git staging and history are unchanged.

- Occupied destinations, missing or altered copies, unsafe paths and incompatible Git states are skipped. Review the results before resolving conflicts. A batch may restore only some files. A failed item can be retried after the conflict is resolved.
- The plugin saves one JSON record per attempted move under `<vault config>/plugins/vault-version-control/cleanup-history/`. Each record includes the original attachment path, size, cleanup time, batch ID, Git state, digest and, after verification, the actual trash path and file identity. These records contain no attachment bytes. If the plugin directory is synced or tracked, paths and metadata may be shared. Records persist until removed. Back up the directory before uninstalling.
- **Unverified** means the plugin could not confirm completion, including after an interruption. Check the original path and both the flat and nested paths in `.trash` manually. The plugin never automatically restores pending records. A cleared trash folder or a deleted record prevents automatic recovery.

## 9. Localize remote images and PDFs

Save your notes before starting. Back up important content and try a single note first.

| Scope | Entry point |
| --- | --- |
| Current note | Run **Localize remote images and PDFs in current note** or right-click the Markdown file. |
| Folder and descendants | Right-click a folder and select **Localize remote attachments in folder…**. |
| Entire vault | Run **Scan remote attachments in vault**, choose **Scan remote attachments…** in the sidebar, or select **Remote attachments** after opening **Manage attachments**. |

1. Scanning reads saved Markdown locally, including Git-ignored notes. Hidden paths, history previews and Excalidraw Markdown are excluded. This includes drawing notes identified by an `excalidraw-plugin` property even when the filename ends in plain `.md`. No resources are selected automatically.
2. Check the **Images** and **PDF** tabs. A row represents one URL and lists all affected notes in the chosen scope. The filter affects which rows are visible. Selection persists across tabs, filters and pages. Selecting a shared URL updates every listed occurrence, including those in other notes.
3. Use **Review selection** to check the full list. **Download & update** contacts the selected servers and permitted redirect destinations. The request includes any URL query parameters even though the preview hides them. The plugin does not send browser cookies or authorization headers. Only select trusted resources.
4. Review the Git state beside each updated note, saved attachment and reused file. **Ignored** and **Untracked** files may be missing from Git history. **Unknown** means the plugin could not verify the current state. Refresh Version Control before committing. A downloaded or reused attachment can be ignored by Git. Check that the note and the file it depends on are tracked before relying on Git history. This operation does not stage, commit or push changes.

**Troubleshooting downloads.** The results identify each failed resource by review number, type, host and source note. The line and column refer to the first occurrence in each note at scan time. Query strings and raw network errors stay out of the report. **Open note** opens the source. **Retry failed** rescans and presents the remaining failed URLs in their original notes for confirmation. **Review this resource** narrows the review to one URL.

**Restricted networks.** The downloader uses the system resolver. If a host returns any non-public address, including a private proxy address, the download stops. With all-public answers, compatible runtimes can try multiple verified addresses. The plugin does not override DNS or disable TLS verification. To use a trusted copy you already have, review a single resource, click **Choose local copy**, check the file and affected notes, then click **Use local copy**. This sends no download request. File size, type and note checks still apply. You must verify that the copy corresponds to the selected URL.

**Supported formats.** PNG, JPEG, WebP, GIF, AVIF, static SVG and PDF. Direct Markdown links with supported extensions, image embeds (including extensionless endpoints), unambiguous reference definitions and embedded Wiki links are supported. Use URLs ending in `.pdf` for PDFs. Embeds with other filename extensions such as `.wav`, `.webm` or `.php` are skipped. The scanner skips ordinary web pages, audio, video, HTML tags, frontmatter, code examples, Obsidian comments and math spans or blocks. The plugin checks response types and file signatures. It does not perform malware scanning or fully decode each file.

**Storage.** Identical URLs share one download in a batch, excluding fragments such as `#page=3`. Identical content can reuse a verified file anywhere in the visible vault. New files use the first linked note’s Obsidian attachment location and a content hash suffix. Publication requires a filesystem supporting hard links and does not overwrite an existing path. Markdown destinations use encoded relative paths from each note. Wiki embeds use vault paths. Titles, alternative text, dimensions, escaped Wiki separators in tables and URL fragments are preserved. The plugin checks whether it can represent every selected link for a URL before saving a new file or scheduling edits for that URL. Later writes are independent per note.

**Limits and recovery.** Public HTTPS on port 443 only, up to four redirects, three simultaneous downloads, 2 MiB per SVG, 20 MiB per other file, 200 MiB per batch and 30 seconds per URL including up to two transient retries. Unsuccessful resources keep their original links. If the source or saved attachment changes, the affected write is skipped. Cancellation stops further work and leaves completed writes in place. Review the saved-file list for unlinked files. Attachment Management protects recently modified files for 24 hours.

### Static SVG

Downloads and local copies must be UTF-8 SVG documents with the SVG namespace. The plugin accepts basic shapes, paths, text, gradients, clipping paths, simple inline styles and same-file paint references. It limits each document to 2 MiB, 20,000 elements and 64 levels of nesting.

Scripts, event handlers, animation, external resources, DTDs, embedded HTML, `<image>`, `<use>`, `<style>` and compressed SVGZ files are unsupported. The plugin saves accepted files unchanged. If validation fails, the original link stays in place. To retry, export a static copy from a trusted source and use **Choose local copy**.

## 10. Settings and optional developer support

Under **Settings → Vault Version Control**, use **Auto detect** to select a Git executable or specify a custom Git path. Configure the commit author identity using either Git configuration or this vault's dedicated identity settings.

At the bottom, **Support Development** displays an optional link when the plugin manifest defines a valid funding URL. It reads the same manifest metadata used by Obsidian's native **Donate** menu. **Open in browser** uses the system default external browser. Supporting the developer is completely optional.

## 11. Troubleshooting

**Git cannot be found:** Install Git, recheck Settings, and (on macOS) ensure Command Line Tools and the Xcode license are configured if needed.

**Branch switching is refused:** Resolve or commit current changes and check for unsaved editor work.

**Push fails:** Inspect the configured remote, credentials and remote history. Fetch first. The plugin will not silently force a push or merge.

**Support entry missing:** Confirm the installed manifest is current and restart Obsidian to reload the plugin metadata.

**Report a bug:** On GitHub Issues, include the plugin version, OS, Obsidian version and reproduction steps. Never paste tokens, private note contents or sensitive filesystem details.

---

*Documentation for Vault Version Control 0.3.0.*