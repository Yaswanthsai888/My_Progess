# DSA Prep: Product-Based Company Rounds

**Goal:** read any question, name the pattern within about 60 seconds, and give a correct time and space analysis before writing code.
**Language:** Python 3.

## Layout

```
README.md               this file
PROGRESS.md             tracker for every problem (status, date, revisit)
COMPLEXITY.md           Big-O cheatsheet: Python operations and common traps
_templates/problem.py   template for every new problem file
01_arrays_hashing/      ← current module
  PATTERNS.md           patterns, recognition cues, drills
  pNN_name.py           one file per problem (notes + solution + tests)
02_two_pointers/ ... 14_bit_math/   later modules (placeholders)
```

## Module order

| # | Module | Status |
|---|---|---|
| 01 | Arrays & Hashing | 🟡 In progress |
| 02 | Two Pointers | ⬜ |
| 03 | Sliding Window | ⬜ |
| 04 | Stacks & Queues | ⬜ |
| 05 | Binary Search | ⬜ |
| 06 | Linked List | ⬜ |
| 07 | Trees | ⬜ |
| 08 | Heaps / Priority Queue | ⬜ |
| 09 | Backtracking | ⬜ |
| 10 | Tries | ⬜ |
| 11 | Graphs | ⬜ |
| 12 | Dynamic Programming | ⬜ |
| 13 | Greedy & Intervals | ⬜ |
| 14 | Bit Manipulation & Math | ⬜ |

## How to work each problem

1. Open the file and read the problem.
2. **Fill in the 6 notes before coding:** cue, pattern, brute force, optimized idea, time/space, edge cases.
3. Write the solution and run the file: `python 01_arrays_hashing/p01_contains_duplicate.py`
4. Submit on LeetCode, then update `PROGRESS.md`.
5. Revisit the problem after 3 days and again after 7. Re-solve it from a blank file without looking.

## Rule for finishing a module

A module is done when you can:
- name the pattern for every problem in it from the title and statement alone,
- re-solve any of them in under 20 minutes (Medium) and state the complexity with a reason,
- solve 2–3 unseen problems in the same module.
