"""
LC 271 · Encode and Decode Strings · Medium
https://leetcode.com/problems/encode-and-decode-strings/

Problem:
    Design encode(list of strings) -> single string and decode(string) -> list
    so that decode(encode(strs)) == strs for ANY characters (including '#').
    (LC 271 is premium; free version: https://neetcode.io/problems/string-encode-and-decode)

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


def encode(strs: list[str]) -> str:
    raise NotImplementedError


def decode(s: str) -> list[str]:
    raise NotImplementedError


if __name__ == "__main__":
    for case in [["neet", "code", "love", "you"], ["we", "say", ":", "yes"], [], [""], ["a#b", "#", "12#"]]:
        assert decode(encode(case)) == case, case
    print("All tests passed")
