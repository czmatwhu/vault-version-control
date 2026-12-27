## Node.js type resolution for source review

- Add fallback declarations for the Node.js APIs used by the plugin so source analysis can run when Node types are unavailable.
- Check the fallback declarations against the plugin during automated tests. Normal builds continue to use the full Node.js type package.

Git operations, attachment management, and the runtime code are unchanged from 0.3.5.
