"""
LC 205 · Isomorphic Strings · Easy
https://leetcode.com/problems/isomorphic-strings/

Problem:
    Return True if characters in s can be replaced to get t, where every
    occurrence maps the same way and no two characters map to the same one.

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


def is_isomorphic(s: str, t: str) -> bool:
    raise NotImplementedError


if __name__ == "__main__":
    assert is_isomorphic("egg", "add") is True
    assert is_isomorphic("foo", "bar") is False
    assert is_isomorphic("paper", "title") is True
    assert is_isomorphic("badc", "baba") is False
    print("All tests passed")
