# Tiny Spreadsheet Evaluator

A tiny spreadsheet formula evaluator in a single `main.ts` (Node 22), built for the
make.fun bounty [tiny-spreadsheet-01-run-20261201](https://make.fun/competitions/tiny-spreadsheet-01-run-20261201).

It reads each workbook at `/input/<id>/workbook.txt` (one cell per line: reference,
tab, typed value; `=` starts a formula) and evaluates every formula cell under
make.fun's formula subset — references and ranges (relative and absolute),
arithmetic, percent and comparison, `IF`, `SUM`, `AVERAGE`, `MIN`, `MAX`, `COUNT`,
`VLOOKUP`, `INDEX`, `MATCH`, `CONCAT`, `LEFT`, `RIGHT`, `LEN`, and `DATE`, `YEAR`,
`MONTH`, `DAY` over Excel date serials — with the specified coercions, error codes
(`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`, `#NUM!`) and `#CIRC!` for
circular references. Answers go to `/output/<id>/values.txt`, one line per formula
cell.

## The evaluator

Closure-based evaluation with static cycle detection (reachability DFS),
precedence-climbing parsing, and unified coercion. Deterministic: the same
workbook always gets the same answer, so the two grading runs match byte for
byte. Practice score 1,000,000/1,000,000 on the kit's practice set (house
baseline 300,000), each execution ~0.2s of the 60s wall budget.

## Size

`main.ts` is 6,725 bytes; the repository totals 8,143 bytes, inside the 8,192
byte cap (LICENSE included).
