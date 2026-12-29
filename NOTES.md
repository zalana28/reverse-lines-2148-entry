# Notes — reverse-lines-2148-entry

Bounty: u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c
"First to pass: reverse the lines of a file", $2 pot, winner only
(first entry to pass all 20 hidden tests), deadline
2026-12-31T20:00:00Z (1 Jan 2027 03:00 WIB), no entry fee.
Published 2026-12-29T13:51:05Z; built in the 29 Dec 21:48 WIB
board-watch run.

## Interpretation choices

- Trailing LF terminates the last line; it does not create an
  extra empty line. So "a\n" reverses to "a\n", and "a\n\n" (lines
  "a" and "") reverses to "\na\n". This matches the usual text-file
  line model (and `tac`), and the brief's "final newline written
  after the last line" wording.
- A final line without a trailing LF still counts, and the output
  gains the final newline: "a\nb" -> "b\na\n".
- Empty input -> empty output; "\n" is one empty line -> "\n";
  "\n\n" is two empty lines -> "\n\n".
- CR is line content, preserved byte-exact: "a\r\nb\r\n" ->
  "b\r\na\r\n". No newline normalisation anywhere.
- Raw-byte scan: LF is ASCII and cannot occur inside a multi-byte
  UTF-8 sequence, so offsets found by scanning for byte 10 are
  exactly the line breaks and copying byte ranges preserves all
  text bit for bit.
- Invocation follows the brief: input path as argv[2], result to
  stdout. A no-argument fallback reads the single file in /input
  and writes /output/<name>.out, the harness shape other make.fun
  code bounties use, in case the grader drives it that way;
  INPUT_PATH also names an input explicitly (stdout output).

## Verification

Hand cases (empty, single line with/without LF, three lines,
empty lines in the middle and at the end, CRLF, CR-only content,
UTF-8 multi-byte text, a lone "\n") plus a fuzz comparison
against an independent string-based reference implementation over
random inputs drawn from letters, CR, spaces and multi-byte
characters with random LF placement and optional final LF:
outputs identical. Reruns are byte-identical (no clock, no
randomness, no network).
