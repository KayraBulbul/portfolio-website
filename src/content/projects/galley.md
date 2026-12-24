---
title: Galley
description: A keyboard-first terminal app for writing, previewing, and publishing Markdown blogs. The devlog on this site is published with it.
technologies: Rust, Ratatui, Tokio, Git, ACP
repositoryUrl: https://github.com/KayraBulbul/galley
featured: true
homepage: true
published: true
order: 5
---

## What I built

Galley is a terminal app for looking after a Markdown blog that lives in a git repository. It lists every post in a sidebar you can filter, shows a rendered or raw preview, and lets you edit in place or hand the file to `$EDITOR`. In publishing, a galley is the proof you check and correct before going to press.

I use it for the devlog on this site.

## Fitting an existing site

`galley init` looks through a repository and works out where the posts live, which frontmatter fields they use, and how the dev server starts. It supports YAML and TOML frontmatter, flat files, nested folders, and page bundles.

When you change a field, Galley rewrites only that field. Comments, custom fields, and the order of the keys stay as they were.

## Preview and publish

Pressing `o` starts the site's own dev server, finds the port it bound to, and opens the exact post in the browser. Pressing `c` opens a commit window with the changed posts already ticked. Everything else in the repository stays unticked, so a half-finished code change doesn't go out with a blog post.

Deleted posts go to a trash folder where they can be restored.

## The AI drawer

Galley can open a chat next to a post with Antigravity, Claude Code, Codex, OpenCode, or any other server that speaks the Agent Client Protocol. Each turn is saved as a snapshot, so you can read the diff of what the agent changed and revert it.
