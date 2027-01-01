"""
LC 974 · Subarray Sums Divisible by K · Medium
https://leetcode.com/problems/subarray-sums-divisible-by-k/

Problem:
    Return the number of non-empty subarrays whose sum is divisible by k.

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


def subarrays_div_by_k(nums: list[int], k: int) -> int:
    raise NotImplementedError


if __name__ == "__main__":
    assert subarrays_div_by_k([4, 5, 0, -2, -3, 1], 5) == 7
    assert subarrays_div_by_k([5], 9) == 0
    print("All tests passed")
