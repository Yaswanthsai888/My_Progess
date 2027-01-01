"""
LC 36 · Valid Sudoku · Medium
https://leetcode.com/problems/valid-sudoku/

Problem:
    Determine if a partially filled 9x9 board is valid: each row, column and
    3x3 box contains digits 1-9 without repetition. '.' means empty.

---- Notes (fill these BEFORE writing code) ----
1. Cue (words in the question that hint the pattern):
2. Pattern:
3. Brute force + complexity:
4. Optimized idea (what does the map/set store? key -> value, and why):
5. Time / Space (with one-line justification):
6. Edge cases:

---- Review ----
Date solved:        Attempts:        Revisit on:
Mistakes / insights:
"""


def is_valid_sudoku(board: list[list[str]]) -> bool:
    raise NotImplementedError


if __name__ == "__main__":
    board = [list(r) for r in ["53..7....", "6..195...", ".98....6.", "8...6...3", "4..8.3..1", "7...2...6", ".6....28.", "...419..5", "....8..79"]]
    assert is_valid_sudoku(board) is True
    bad = [row[:] for row in board]
    bad[0][0] = "8"  # clashes with the 8 in column 0 and in the top-left box
    assert is_valid_sudoku(bad) is False
    print("All tests passed")
