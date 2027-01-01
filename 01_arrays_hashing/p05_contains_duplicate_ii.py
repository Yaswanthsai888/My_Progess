"""
LC 219 · Contains Duplicate II · Easy
https://leetcode.com/problems/contains-duplicate-ii/

Problem:
    Return True if there are two distinct indices i, j with nums[i] == nums[j]
    and abs(i - j) <= k.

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


def contains_nearby_duplicate(nums: list[int], k: int) -> bool:
    raise NotImplementedError


if __name__ == "__main__":
    assert contains_nearby_duplicate([1, 2, 3, 1], 3) is True
    assert contains_nearby_duplicate([1, 0, 1, 1], 1) is True
    assert contains_nearby_duplicate([1, 2, 3, 1, 2, 3], 2) is False
    print("All tests passed")
