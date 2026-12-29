// First to pass: reverse the lines of a file.
//
// The program takes the path of a UTF-8 text file as its first
// command-line argument and writes the same lines to standard output
// in reverse order, each line followed by a single newline.
//
// Line rules, taken from the brief:
//   - Lines are separated by LF (U+000A) and nothing else. A carriage
//     return is ordinary line content and is preserved exactly, so a
//     CRLF file keeps its CR at the end of each reversed line.
//   - A trailing LF terminates the last line; it does not add an
//     extra empty line after it. A final line without a trailing LF
//     is still a line, and the output still ends with a newline.
//   - Empty lines are real lines and keep their place in the
//     reversal. A file holding only "\n" is one empty line and
//     produces "\n". An empty file produces empty output.
//
// The work is done on raw bytes. LF is ASCII and can never occur
// inside a multi-byte UTF-8 sequence, so scanning for byte 10 finds
// exactly the line breaks, and copying byte ranges preserves every
// character (including CR and any multi-byte text) bit for bit
// without decoding.

const fs = require("fs");

function reverseLines(buf) {
  if (buf.length === 0) return buf;

  // Record the start offset of every line. A line starts at offset 0
  // and right after each LF, except that an LF at the very end of
  // the file terminates the last line instead of starting a new one.
  const starts = [0];
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 10 && i + 1 < buf.length) starts.push(i + 1);
  }

  // Output size: every input byte that is not a line-terminating LF
  // is kept, plus one LF after each output line. When the input ends
  // with LF the total equals the input size; otherwise it is one
  // byte larger (the final newline the brief asks for).
  const endsWithLf = buf[buf.length - 1] === 10;
  const out = Buffer.allocUnsafe(buf.length + (endsWithLf ? 0 : 1));

  let pos = 0;
  for (let j = starts.length - 1; j >= 0; j--) {
    const start = starts[j];
    // The line runs until its terminating LF, or to end of file for
    // a final line that has none.
    let end;
    if (j + 1 < starts.length) {
      end = starts[j + 1] - 1; // exclude the LF before the next line
    } else {
      end = endsWithLf ? buf.length - 1 : buf.length;
    }
    buf.copy(out, pos, start, end);
    pos += end - start;
    out[pos++] = 10;
  }
  return out;
}

const argPath = process.argv[2];
if (argPath) {
  process.stdout.write(reverseLines(fs.readFileSync(argPath)));
} else if (process.env.INPUT_PATH) {
  process.stdout.write(reverseLines(fs.readFileSync(process.env.INPUT_PATH)));
} else {
  // Fallback for the /input -> /output harness shape used by some
  // make.fun code bounties: read the one file in /input and write
  // the reversed lines beside it in /output.
  const file = fs.readdirSync("/input")[0];
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(
    "/output/" + file.slice(0, -2) + "out",
    reverseLines(fs.readFileSync("/input/" + file))
  );
}
