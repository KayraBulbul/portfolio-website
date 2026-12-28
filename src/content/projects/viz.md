---
title: Viz
description: See who calls what in a codebase, as an interactive call tree inside Neovim. A Rust CLI builds the call graph and a Lua plugin draws it with a live source preview.
technologies: Rust, Lua, Tree-sitter, Neovim, GitHub Actions
repositoryUrl: https://github.com/KayraBulbul/viz
featured: true
homepage: true
published: true
order: 3
---

## What I built

Viz shows how the functions in a project call each other. Run `:Viz` to start from the project's entry points, or `:VizCursor` to start from the function under the cursor. A floating window opens with the call tree on the left and the source of the selected function on the right.

![The Viz call tree for its own main function, with a source preview beside it](/projects/viz-call-tree.png "Viz showing its own main function")

The tree works in both directions, so it answers "what does this call?" and "who calls this?". You can search for a function by name or file path and press enter to jump to its definition.

## The scanner

A Rust CLI reads the project with Tree-sitter and prints its call graph as versioned JSON, so the graph can be used without Neovim too. It handles ten languages currently: TypeScript (including TSX), JavaScript (including JSX), Python, Rust, Go, Lua, Odin, C, C++ and C#.

It doesn't need a language server or a build of the project. The graph is cached on disk and rebuilt when files change, and anything in `.gitignore` is skipped.

## What it can't see

Viz reads syntax and doesn't run a type checker, so calls through dynamic dispatch or function pointers can be missed. When it has to guess at a target, it marks the call with `~`. If a language server is attached, Viz asks it for calls as well and labels the ones it adds.

GitHub Actions runs formatting, Clippy, the Rust tests, and a headless Neovim test of the plugin.
