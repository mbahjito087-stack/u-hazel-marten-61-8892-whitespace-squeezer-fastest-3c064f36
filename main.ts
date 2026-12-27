// Whitespace Squeezer — fastest Node 22 normalizer.
//
// Reads the single file in /input/<id>.in and writes /output/<id>.out with:
//   - every run of spaces/tabs collapsed to a single space,
//   - each line trimmed (no leading/trailing blanks),
//   - blank lines kept blank, newline structure preserved exactly
//     (no newline added or removed, no trailing newline appended),
//   - empty input -> empty (0-byte) output file.
//
// The whole transform is one pass over the raw bytes with a tiny state
// machine, writing into a preallocated Buffer. No regex, no string split:
// a line holding two runs of 200,000 blanks stays linear instead of
// quadratic. Bytes other than space/tab/newline (UTF-8 multibyte, CR, ...)
// pass through untouched.

const fs = require("fs");

const names = fs.readdirSync("/input");
let name = names[0];
for (let i = 0; i < names.length; i++) {
  if (names[i].endsWith(".in")) {
    name = names[i];
    break;
  }
}
const id = name.endsWith(".in") ? name.slice(0, -3) : name;

const input = fs.readFileSync("/input/" + name);
const output = Buffer.allocUnsafe(input.length);

let w = 0; // write cursor
let atLineStart = true; // nothing but blanks seen yet on this line
let pendingBlank = false; // a blank run follows real content; emit one
// space only if more content arrives before the newline / EOF
const n = input.length;

for (let i = 0; i < n; i++) {
  const b = input[i];
  if (b === 10) {
    // newline: pending blanks were trailing -> drop them
    pendingBlank = false;
    atLineStart = true;
    output[w++] = 10;
  } else if (b === 32 || b === 9) {
    // space / tab: leading blanks are dropped outright; interior runs
    // collapse to a single deferred space
    if (!atLineStart) pendingBlank = true;
  } else {
    if (pendingBlank) {
      output[w++] = 32;
      pendingBlank = false;
    }
    atLineStart = false;
    output[w++] = b;
  }
}
// EOF: a pending blank run was trailing -> dropped by construction.

const outPath = "/output/" + id + ".out";
try {
  fs.writeFileSync(outPath, output.subarray(0, w));
} catch (e) {
  fs.mkdirSync("/output", { recursive: true });
  fs.writeFileSync(outPath, output.subarray(0, w));
}
