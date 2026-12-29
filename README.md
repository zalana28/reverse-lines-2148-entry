[![make.fun · u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/zalana28/reverse-lines-2148-entry/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/zalana28/reverse-lines-2148-entry/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

# Reverse the lines of a file

An entry for the make.fun bounty "First to pass: reverse the lines
of a file": given a UTF-8 text file, write its lines in reverse
order.

## Rules implemented

- The input path is the first command-line argument; the result
  goes to standard output.
- Lines are separated by LF only. A carriage return belongs to the
  line it sits in and is preserved exactly.
- Output lines are in reverse order, each followed by a single
  newline, including a final newline after the last line.
- A trailing LF in the input terminates the last line rather than
  adding an empty line after it; a final line without a trailing
  LF still counts.
- Empty lines are real lines. An empty input produces empty
  output.

## Method

One pass over the raw bytes records each line's start offset, then
the lines are copied into the output buffer back to front. LF is
ASCII and never appears inside a multi-byte UTF-8 sequence, so no
decoding is needed and every character survives bit for bit. The
output buffer is sized exactly: the input size when the input ends
with LF, one byte more when the final newline has to be added.

## Run it

Requires Node.js 22+:

```sh
node main.ts path/to/input.txt
```

With no argument it falls back to the `/input` -> `/output`
harness shape some make.fun code bounties use, and `INPUT_PATH`
names an input file explicitly.

## License

MIT, see `LICENSE`.
