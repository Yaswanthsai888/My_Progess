# DSA Prep: Product-Based Company Rounds

**Goal:** read any question, name the pattern within about 60 seconds, and give a correct time and space analysis before writing code.
**Language:** Python 3.

## Layout

```
README.md               this file
PROGRESS.md             tracker for every problem (status, date, revisit)
COMPLEXITY.md           Big-O cheatsheet: Python operations and common traps
_templates/module_template.ipynb   starting notebook for each new module
01_arrays_hashing/      ← current module
  PATTERNS.md           patterns, recognition cues, drills
  arrays_hashing.ipynb  ALL problems for the module: problem, notes, solution, tests
02_two_pointers/ ... 14_bit_math/   later modules (placeholders)
```

## Setup (one time)

```
pip install ipykernel
```
Open the `.ipynb` in VS Code and choose your Python 3.12 interpreter as the kernel (top right of the notebook).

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

1. Open the module notebook (for example `01_arrays_hashing/arrays_hashing.ipynb`) and jump to the problem from the Index.
2. **Fill in the 📝 Notes cell before coding:** cue, pattern, brute force, optimized idea, time/space, edge cases.
3. Write your solution in the Solution cell, then run the Tests cell (`Shift+Enter`).
4. Submit on LeetCode, then update `PROGRESS.md`.
5. Revisit the problem after 3 days and again after 7. Re-solve it from a blank file without looking.

## Rule for finishing a module

A module is done when you can:
- name the pattern for every problem in it from the title and statement alone,
- re-solve any of them in under 20 minutes (Medium) and state the complexity with a reason,
- solve 2–3 unseen problems in the same module.
