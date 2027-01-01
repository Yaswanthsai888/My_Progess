"""
LC 380 · Insert Delete GetRandom O(1) · Medium
https://leetcode.com/problems/insert-delete-getrandom-o1/

Problem:
    Implement RandomizedSet with insert(val), remove(val) -> bool and
    get_random() -> random existing element, each in average O(1).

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


class RandomizedSet:
    def __init__(self):
        pass

    def insert(self, val: int) -> bool:
        raise NotImplementedError

    def remove(self, val: int) -> bool:
        raise NotImplementedError

    def get_random(self) -> int:
        raise NotImplementedError


if __name__ == "__main__":
    rs = RandomizedSet()
    assert rs.insert(1) is True
    assert rs.remove(2) is False
    assert rs.insert(2) is True
    assert rs.get_random() in {1, 2}
    assert rs.remove(1) is True
    assert rs.insert(2) is False
    assert rs.get_random() == 2
    print("All tests passed")
