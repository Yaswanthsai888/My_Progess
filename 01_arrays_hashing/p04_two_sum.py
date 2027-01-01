"""
LC 1 · Two Sum · Easy
https://leetcode.com/problems/two-sum/

Problem:
    Return indices of the two numbers in nums that add up to target.
    Exactly one solution exists; you may not use the same element twice.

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


def two_sum(nums: list[int], target: int) -> list[int]:
    raise NotImplementedError


if __name__ == "__main__":
    assert sorted(two_sum([2, 7, 11, 15], 9)) == [0, 1]
    assert sorted(two_sum([3, 2, 4], 6)) == [1, 2]
    assert sorted(two_sum([3, 3], 6)) == [0, 1]
    print("All tests passed")
