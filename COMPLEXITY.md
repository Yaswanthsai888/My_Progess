# Complexity Cheatsheet (Python)

## Built-in operation costs
| Operation | Cost | Note |
|---|---|---|
| `list[i]`, `append`, `pop()` | O(1) | `append` is amortized |
| `pop(0)`, `insert(0, x)`, `x in list` | **O(n)** | use `collections.deque` for queues |
| `list[a:b]` slicing | O(b−a) | copies the data, so it's not free |
| `sorted`, `list.sort` | O(n log n) | Timsort, stable |
| `dict`/`set` get, set, `in`, delete | O(1) avg / O(n) worst | hashing a key of length L costs O(L) |
| `Counter(iterable)` | O(n) | |
| `heapq.heappush` / `heappop` | O(log n) | min-heap; negate values for a max-heap |
| `heapq.heapify` | O(n) | |
| `heapq.nlargest(k, it)` | O(n log k) | |
| `deque.append/appendleft/pop/popleft` | O(1) | |
| `s + t` string concatenation in a loop | **O(n²)** total | collect pieces in a list, then `"".join(...)` |
| `"".join(parts)` | O(total length) | |

## Input size → target complexity (about 10^8 simple ops per second; Python runs about 10^7)
| n | Acceptable |
|---|---|
| ≤ 20 | O(2^n), O(n!) backtracking |
| ≤ 500 | O(n³) |
| ≤ 5·10³ | O(n²) |
| ≤ 10⁵–10⁶ | O(n log n) or O(n) |
| ≥ 10⁸ or "follow-up" | O(log n) / O(1) |

## How to say it in an interview
"Time is O(n) because we make one pass and each map operation is O(1) on average. Space is O(n) for the map, which in the worst case holds every element."
Always name **what** n is, and mention the output space if it's large.
