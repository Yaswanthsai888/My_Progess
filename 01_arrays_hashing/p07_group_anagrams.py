"""
LC 49 · Group Anagrams · Medium
https://leetcode.com/problems/group-anagrams/

Problem:
    Group the strings in strs that are anagrams of each other. Any order.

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


def group_anagrams(strs: list[str]) -> list[list[str]]:
    raise NotImplementedError


if __name__ == "__main__":
    def norm(groups):
        return sorted(sorted(g) for g in groups)
    assert norm(group_anagrams(["eat", "tea", "tan", "ate", "nat", "bat"])) == norm([["bat"], ["nat", "tan"], ["ate", "eat", "tea"]])
    assert norm(group_anagrams([""])) == [[""]]
    assert norm(group_anagrams(["a"])) == [["a"]]
    print("All tests passed")
