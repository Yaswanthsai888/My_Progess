"""
LC 242 · Valid Anagram · Easy
https://leetcode.com/problems/valid-anagram/

Problem:
    Return True if t is an anagram of s (same characters, same counts).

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


def is_anagram(s: str, t: str) -> bool:
    raise NotImplementedError


if __name__ == "__main__":
    assert is_anagram("anagram", "nagaram") is True
    assert is_anagram("rat", "car") is False
    assert is_anagram("a", "ab") is False
    print("All tests passed")
