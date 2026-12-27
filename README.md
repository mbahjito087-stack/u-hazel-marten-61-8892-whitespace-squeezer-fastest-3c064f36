# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36) [![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/mbahjito087-stack/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36) [![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/mbahjito087-stack/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

Reads the single file in `/input/<id>.in` and writes `/output/<id>.out` with every run of spaces/tabs collapsed to one space, each line trimmed, blank lines kept blank, and the newline structure preserved exactly (empty input yields an empty output file). The transform is a single linear pass over the raw bytes with a tiny state machine writing into a preallocated Buffer — no regex, no string split — so even a line with two 200,000-blank runs stays fast instead of quadratic, and non-blank bytes (UTF-8, CR, …) pass through untouched.

## Run

```sh
node main.ts
```

No arguments; input is discovered by listing `/input`, and the result is written to `/output/<id>.out` with the same id.
