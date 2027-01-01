"""
LC 128 · Longest Consecutive Sequence · Medium
https://leetcode.com/problems/longest-consecutive-sequence/

Problem:
    Return the length of the longest run of consecutive integers in an
    unsorted array. Must run in O(n).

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


def longest_consecutive(nums: list[int]) -> int:
    raise NotImplementedError


if __name__ == "__main__":
    assert longest_consecutive([100, 4, 200, 1, 3, 2]) == 4
    assert longest_consecutive([0, 3, 7, 2, 5, 8, 4, 6, 0, 1]) == 9
    assert longest_consecutive([]) == 0
    print("All tests passed")
