"""
LC 347 · Top K Frequent Elements · Medium
https://leetcode.com/problems/top-k-frequent-elements/

Problem:
    Return the k most frequent elements. Any order. Aim better than O(n log n).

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


def top_k_frequent(nums: list[int], k: int) -> list[int]:
    raise NotImplementedError


if __name__ == "__main__":
    assert sorted(top_k_frequent([1, 1, 1, 2, 2, 3], 2)) == [1, 2]
    assert top_k_frequent([1], 1) == [1]
    assert sorted(top_k_frequent([4, 4, -1, -1, -1, 2], 2)) == [-1, 4]
    print("All tests passed")
