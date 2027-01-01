"""
LC 560 · Subarray Sum Equals K · Medium
https://leetcode.com/problems/subarray-sum-equals-k/

Problem:
    Return the number of contiguous subarrays whose sum equals k.
    nums can contain negatives.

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


def subarray_sum(nums: list[int], k: int) -> int:
    raise NotImplementedError


if __name__ == "__main__":
    assert subarray_sum([1, 1, 1], 2) == 2
    assert subarray_sum([1, 2, 3], 3) == 2
    assert subarray_sum([1, -1, 0], 0) == 3
    print("All tests passed")
