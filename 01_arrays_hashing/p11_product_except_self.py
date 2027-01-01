"""
LC 238 · Product of Array Except Self · Medium
https://leetcode.com/problems/product-of-array-except-self/

Problem:
    Return answer where answer[i] is the product of all nums except nums[i].
    O(n) time, no division. Follow-up: O(1) extra space (output excluded).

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


def product_except_self(nums: list[int]) -> list[int]:
    raise NotImplementedError


if __name__ == "__main__":
    assert product_except_self([1, 2, 3, 4]) == [24, 12, 8, 6]
    assert product_except_self([-1, 1, 0, -3, 3]) == [0, 0, 9, 0, 0]
    print("All tests passed")
