# 01 · Arrays & Hashing

## Why a hash map?
It trades **O(n) space** for **O(1) average** lookup. Whenever a brute force asks "have I seen X?" or "where is Y?" inside a nested loop, a map or set usually removes the inner loop, taking O(n²) down to O(n).

## The patterns

| # | Pattern | Recognition cues | What the map/set holds | Problems |
|---|---|---|---|---|
| 1 | **Seen before** (set) | "duplicate", "exists", "visited", "consecutive" | elements seen so far | p01, p10 |
| 2 | **Frequency count** | "same characters", "anagram", "most frequent", "unique", "k times" | element → count | p02, p03, p09 |
| 3 | **Complement lookup** | "pair that sums to", "two indices such that", "within distance k" | value → index | p04, p05 |
| 4 | **Bijection** | "one-to-one", "follows same pattern", "isomorphic" | two maps a→b and b→a | p06 |
| 5 | **Canonical key grouping** | "group the ones that are equivalent", validate rows/cols/boxes | canonical key → list/set | p07, p08 |
| 6 | **Prefix / suffix arrays** (no map) | "product/sum of everything except i", "no division" | running prefix and suffix | p11 |
| 7 | **Serialization** (no map) | "encode / decode", "any characters allowed" | length-prefix: `len#str` | p12 |
| 8 | **Prefix sum + hash map** ⭐ | "count/longest **subarray** with sum = K", "divisible by K", "equal 0s and 1s", **negatives allowed** | prefix sum (or mod) → count / first index | p13, p14, p15 |
| 9 | **Design for O(1)** | "insert/delete/getRandom in O(1)" | value → index into a list | p16 |

## Decision flow

```
Does the question ask about a contiguous SUBARRAY sum/count?
 ├─ yes → negatives possible? → Prefix sum + map (8)
 │        all positive?       → Sliding window (module 03), also O(1) space
 └─ no
    "pair / two elements with relation"?      → Complement lookup (3)
    "same letters / counts / most frequent"?  → Frequency count (2)
    "group equivalent things"?                → Canonical key (5)
    "one-to-one mapping"?                     → Bijection (4)
    "exists / duplicate / consecutive"?       → Set (1)
    "except self / no division"?              → Prefix/suffix (6)
```

## Complexity traps in this module

- Map operations are O(1) **average** and O(n) in the worst case. Say "average".
- Hashing a string key costs **O(L)**. Sorting each string for Group Anagrams costs O(k log k), so the total is O(n·k log k). A 26-count tuple key gives O(n·k).
- Top K: `sorted` is O(n log n), a heap is O(n log k), **bucket sort is O(n)** because frequency ≤ n.
- Longest Consecutive: the nested while loop is still **O(n)**. It only starts at sequence heads, so each number is visited at most twice (amortized).
- Prefix-sum problems: seed the map with `{0: 1}` for counts or `{0: -1}` for lengths. Forgetting this is the most common bug.
- Python `%` with a negative number returns a non-negative result for positive k, so p15 needs no extra fix-up. Java and C++ do need it, and interviewers may ask why.
- "Can you do it in O(1) extra space?" → usually sort first, which costs O(n log n) time. State the trade-off.

## Recognition drill (do this once all 16 are solved)
Cover the table above. For each title, say the pattern and the key → value within 30 seconds:
Two Sum · Subarray Sum Equals K · Group Anagrams · Contains Duplicate II · Top K Frequent · Contiguous Array · Isomorphic Strings · Longest Consecutive · Valid Sudoku · Subarray Sums Divisible by K.

**Unseen practice for the end of the module:** LC 290 Word Pattern, LC 1 Two Sum variants (LC 454 4Sum II), LC 523 Continuous Subarray Sum, LC 41 First Missing Positive (Hard), LC 146 LRU Cache (after Linked List).
