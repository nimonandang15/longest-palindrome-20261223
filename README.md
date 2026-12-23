# First to Pass: Longest Palindromic Substring

[![Competition](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nimonandang15/longest-palindrome-20261223/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![Reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/nimonandang15/longest-palindrome-20261223/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

A Node 22 entry for the make.fun bounty
[First to Pass: Longest Palindromic Substring](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95).

For each input line it writes one integer: the length of the longest
palindromic substring in that line. Characters are compared exactly as
written — letter case, spaces and punctuation all count, and nothing is
trimmed or folded. An empty line answers 0.

## Approach

The input is printable ASCII, so one byte is one character and the
program works directly on the file bytes. Each line is scanned with
Manacher's algorithm (odd and even radii in a reused `Int32Array`),
which finds the longest palindromic substring in linear time per line
— lines of 5,000 repeated characters included. The program reads the
single `.in` file in `/input` and writes the matching `.out` file in
`/output`; with no `/input` file it falls back to standard input and
standard output.

## Examples

| Input | Output |
| --- | --- |
| `babad` | `3` |
| `cbbd` | `2` |
| `forgeeksskeegfor` | `10` |
| `a` | `1` |
| *(empty line)* | `0` |
| `racecar` | `7` |
| `Abba` | `2` |
| ` aba ` | `5` |

## License

MIT — see [LICENSE](LICENSE).
