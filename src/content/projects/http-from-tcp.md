---
title: HTTPFromTCP
description: An HTTP/1.1 server written from scratch in Go on top of raw TCP connections, with its own request parser, response writer, and chunked encoding.
technologies: Go, TCP, HTTP/1.1, Odin
repositoryUrl: https://github.com/KayraBulbul/http-from-tcp
featured: true
homepage: true
published: true
order: 6
---

## What I built

HTTPFromTCP is an HTTP/1.1 server that starts from a TCP listener and does the rest itself. I built it in Go while following the course on [Boot.dev](https://www.boot.dev/). The server doesn't use Go's `net/http` to parse requests or write responses.

## Parsing a request

TCP delivers a stream of bytes with no idea where a request starts or ends, so the parser has to cope with a request arriving in pieces. It reads into a buffer that starts at 8 bytes and doubles when it fills up. A small state machine moves from the request line to the headers and then the body, using `Content-Length` to know when it has everything.

Each connection gets its own goroutine. A malformed request gets a 400 response.

## Writing a response

The response writer keeps track of what has been sent, so a handler that tries to write the body before the headers gets an error.

It also supports chunked transfer encoding. A proxy route passes a response from another server through as it arrives, then sends the SHA-256 hash and length of the body as trailers, because neither is known until the end.

## Rewriting it in Odin

I've started writing it again in Odin, this time without a course to follow. I want more practice with the language before I use it to write my own shell.
