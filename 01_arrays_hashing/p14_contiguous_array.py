"""
LC 525 · Contiguous Array · Medium
https://leetcode.com/problems/contiguous-array/

Problem:
    Given a binary array, return the max length of a contiguous subarray with
    an equal number of 0s and 1s.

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


def find_max_length(nums: list[int]) -> int:
    raise NotImplementedError


if __name__ == "__main__":
    assert find_max_length([0, 1]) == 2
    assert find_max_length([0, 1, 0]) == 2
    assert find_max_length([0, 1, 1, 1, 1, 1, 0, 0, 0]) == 6
    print("All tests passed")
