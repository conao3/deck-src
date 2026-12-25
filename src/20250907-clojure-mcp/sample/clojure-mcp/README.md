# clojure-mcp

A minimal Clojure project for trying [clojure-mcp](https://github.com/bhauman/clojure-mcp) against a live REPL.

## Usage

`.mcp.json` starts clojure-mcp with `clojure -X:mcp` and connects it to an nREPL server on port 16234. The `:mcp` alias must be defined in your user-level `deps.edn`; see [the slides](../../main.md) for its definition.

Start the nREPL server before the MCP client:

```
$ make repl
```

`make repl PORT=<port>` selects another port; change the port in `.mcp.json` to match.

clojure-mcp can execute arbitrary code through the REPL. Connect it only to a local development REPL.

## Development

```
$ make lint
$ make test
```
