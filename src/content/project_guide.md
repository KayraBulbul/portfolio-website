## Adding a project

Projects live in `src/content/projects`. Add one Markdown file per project and
use this frontmatter:

```md
---
title: Project name
description: A short archive and page-header description.
technologies: TypeScript, React, PostgreSQL
repositoryUrl: https://github.com/username/project
liveUrl: https://example.com
featured: false
homepage: true
published: true
order: 7
---

## What I built

Write the full project description here.
```

`repositoryUrl` and `liveUrl` are optional. `liveUrl` is labelled "Live site"
unless you add a `liveLabel`, such as `liveLabel: Playable demo`. Set `homepage` to
`false` to keep a published project off the homepage, or set `published` to
`false` to keep a draft out of the site. The homepage shows the first six
eligible projects. Featured projects appear first on both the homepage and the
archive. Within each group, lower `order` values appear first.

To give a project a drawing, add a text file with the same name next to its
Markdown file, such as `trail.txt` for `trail.md`. The homepage preview and the
project page both show it. Keep it to 59 columns and 14 lines so it fits phones
and the preview pane, and use ASCII, box-drawing, or block characters because
those are the ones in the font files. The triangles `▸` and `▾` are two columns wide.

Put screenshots and GIFs in `public/projects`, then add them with normal
Markdown image syntax. The optional quoted title becomes the visible caption:

```md
![Dashboard showing the finished result](/projects/dashboard.png "Dashboard overview")
```

Paste a YouTube watch, short, embed, or `youtu.be` URL on its own line to render
a responsive video player:

```md
https://www.youtube.com/watch?v=VIDEO_ID
```
