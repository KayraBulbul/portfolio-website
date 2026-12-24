---
title: CyberFix
description: A game about repairing broken cybernetics from the window of a small workshop. Written in Odin with Raylib, with a playable demo on itch.io.
technologies: Odin, Raylib
liveUrl: https://spizdev.itch.io/cyberfix
liveLabel: Playable demo
featured: true
homepage: true
published: true
order: 2
---

## What I'm building

CyberFix is a game about running a tiny repair workshop on a wet, neon street. People come to the window with a cybernetic part that has stopped working. You take it to the bench, open it up, find the fault, and put it right. Then you hand it back and find out what they think of your work.

There's a free [playable demo on itch.io](https://spizdev.itch.io/cyberfix) for Windows and Linux. It's an early version, and the full game is still in development.

![A customer with a cybernetic eye at the workshop window](/projects/cyberfix-window.png "A customer at the window")

## At the bench

There are twelve kinds of part to repair, including eyes, jaws, tails, lungs, and hearts, and each one has its own insides. You work on them with nine tools, such as a scanner, a screwdriver, and a soldering iron. A short lesson explains each tool the first time you need it.

![A cybernetic eye on the workbench above a row of tools](/projects/cyberfix-bench.png "An eye on the bench, ready to open")

## Paying the rent

The rent is £600, and it's due at the end of the week. You order parts and tools from the workshop's computer, and there's never quite enough money for all of them.

The demo covers seven days and 28 visits from 20 customers. Eight of them come back, and they remember how the last repair went. Some customers are in a hurry, some make shady offers, and there's a danger button for the ones who take a poor repair badly.

![The workshop computer listing parts for an eye, with the balance and the rent due](/projects/cyberfix-computer.png "Ordering parts on the workshop computer")

## How it's built

CyberFix is written in Odin with Raylib, without a game engine. The demo is a single file of under 20 MB on each system, with nothing to install.
