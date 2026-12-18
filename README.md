[![make.fun · u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mohamad824/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v1/rank.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/mohamad824/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88-v1/reward.svg)](https://make.fun/bounty/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

# JSON Cleanup Sprint

A Node.js 22 program (standard library only) that reads a JSON array of
objects from stdin, keeps the first record for each `id`, sorts the
surviving records by ascending numeric `id` (negatives and large safe
integers handled numerically), and writes the resulting JSON array to
stdout with every field preserved.

## Approach

- Stream stdin as UTF-8 chunks and join them once before `JSON.parse`.
- One pass with a `Map` keyed by `id`: the first record for an id is
  stored, later duplicates are dropped even if their data differs.
- Sort the Map values with an explicit numeric comparison
  (`a.id < b.id ? -1 : a.id > b.id ? 1 : 0`), so ordering is numeric
  rather than lexicographic and exact for safe integers.
- Write `JSON.stringify(cleanedRecords)` to stdout, no extra logging;
  an empty input array yields `[]`.

Complexity is O(n) for deduplication plus O(k log k) for sorting the
k surviving records.

## Entry layout

`main.ts` writes the program source to `/output/entry.txt`, as the
competition protocol requires.
