// Original Data Structures and Algorithms lessons. Examples are plain JavaScript
// so they run directly in the browser Practice Studio.
const fence = '\u0060\u0060\u0060';
const lesson = (number, slug, title, learn, code, tryIt, check, reading) => ({
  section: 'dsa',
  id: `dsa-${number}-${slug}`,
  title: `DSA ${number} — ${title}`,
  content: `## Learn

${learn}

## Example

${fence}js
${code.trim()}
${fence}

## Try it

${tryIt}

## Check your work

${check}

## Reading

${reading.map(([label, url]) => `- [${label}](${url})`).join('\n')}`
});

const mdn = 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/';

export const dsaLessons = [
  lesson('01', 'complexity', 'Big-O time and space complexity',
    'Big-O describes how work grows as input size n grows. Count the dominant operations and drop constants: one loop over n items is O(n), a nested loop over the same items is O(n²), halving the input each step is O(log n). Space complexity counts extra memory you allocate. Always state best, average, and worst cases when they differ, and remember that a slower Big-O can still win for tiny inputs.',
    `
function hasDuplicateSlow(items) {        // O(n²) time, O(1) space
  for (let i = 0; i < items.length; i++)
    for (let j = i + 1; j < items.length; j++)
      if (items[i] === items[j]) return true;
  return false;
}
function hasDuplicateFast(items) {        // O(n) time, O(n) space
  return new Set(items).size !== items.length;
}
console.log(hasDuplicateSlow([3, 1, 4, 1]), hasDuplicateFast([3, 1, 4, 1]));`,
    'Write the complexity of: summing an array, printing every pair, binary search, and building a Set from an array. Then time both duplicate functions on 20,000 numbers with console.time.',
    'You can name the dominant term for each function and explain the time-versus-memory trade-off between the two duplicate checks.',
    [['Big-O cheat sheet', 'https://www.bigocheatsheet.com/'], ['MDN: console.time', 'https://developer.mozilla.org/en-US/docs/Web/API/console/time_static']]),

  lesson('02', 'arrays-strings', 'Arrays, strings and two pointers',
    'Arrays give O(1) index access but O(n) insertion or removal in the middle. Strings in JavaScript are immutable, so repeated concatenation in a loop creates new strings; collect parts in an array and join. The two-pointer technique walks from both ends (or at two speeds) to solve sorted-pair, reversal, and palindrome problems in O(n) with O(1) extra space.',
    `
function isPalindrome(text) {
  const s = text.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0, right = s.length - 1;
  while (left < right) {
    if (s[left] !== s[right]) return false;
    left++; right--;
  }
  return true;
}
function pairWithSum(sorted, target) {
  let i = 0, j = sorted.length - 1;
  while (i < j) {
    const sum = sorted[i] + sorted[j];
    if (sum === target) return [sorted[i], sorted[j]];
    sum < target ? i++ : j--;
  }
  return null;
}
console.log(isPalindrome('A man, a plan, a canal: Panama'), pairWithSum([1, 3, 4, 6, 9], 10));`,
    'Reverse an array in place with two pointers, then remove duplicates from a sorted array in place and return the new length.',
    'Both solutions use O(1) extra space, handle empty and single-item input, and never index outside the array.',
    [['MDN: Array', mdn + 'Array'], ['MDN: String', mdn + 'String']]),

  lesson('03', 'hashing', 'Hash maps and sets',
    'A hash map stores key/value pairs with average O(1) lookup, insert, and delete. Use Map when keys are not plain strings or when insertion order matters, and Set to track membership. Many O(n²) brute-force searches become O(n) by remembering what you have already seen. Watch for collisions in theory and for object keys compared by reference in practice.',
    `
function twoSum(nums, target) {
  const seen = new Map();               // value -> index
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return null;
}
function groupAnagrams(words) {
  const groups = new Map();
  for (const word of words) {
    const key = [...word].sort().join('');
    groups.set(key, [...(groups.get(key) || []), word]);
  }
  return [...groups.values()];
}
console.log(twoSum([2, 7, 11, 15], 9), groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat']));`,
    'Count character frequencies in a sentence and return the most common letter. Then find the first non-repeating character.',
    'Each solution makes a constant number of passes over the input and explains how ties are resolved.',
    [['MDN: Map', mdn + 'Map'], ['MDN: Set', mdn + 'Set']]),

  lesson('04', 'stacks-queues', 'Stacks and queues',
    'A stack is last-in, first-out: push and pop from the same end. It models undo history, the call stack, and matching brackets. A queue is first-in, first-out and models job processing and breadth-first search. Array push/pop is O(1), but shift is O(n); for a large queue, keep a head index or use a linked list.',
    `
function isBalanced(text) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const ch of text) {
    if ('([{'.includes(ch)) stack.push(ch);
    else if (ch in pairs && stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}
class Queue {
  #items = []; #head = 0;
  enqueue(value) { this.#items.push(value); }
  dequeue() { return this.#head < this.#items.length ? this.#items[this.#head++] : undefined; }
  get size() { return this.#items.length - this.#head; }
}
const q = new Queue(); q.enqueue('a'); q.enqueue('b');
console.log(isBalanced('{[()]}'), isBalanced('(]'), q.dequeue(), q.size);`,
    'Build a MinStack that returns the current minimum in O(1). Then evaluate a reverse Polish expression such as ["2", "1", "+", "3", "*"].',
    'Every operation is O(1), and popping an empty stack returns a defined result instead of throwing unexpectedly.',
    [['MDN: Array.prototype.push', mdn + 'Array/push'], ['MDN: Private class fields', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes/Private_elements']]),

  lesson('05', 'linked-lists', 'Linked lists',
    'A linked list stores nodes that point to the next node. Insertion and removal at a known node are O(1), but finding an item is O(n) because there is no index. Common patterns are a dummy head node to simplify edge cases, slow/fast pointers to find the middle or detect a cycle, and in-place reversal by re-pointing next.',
    `
const node = (value, next = null) => ({ value, next });
const fromArray = arr => arr.reduceRight((next, v) => node(v, next), null);
const toArray = head => { const out = []; for (let n = head; n; n = n.next) out.push(n.value); return out; };

function reverse(head) {
  let prev = null;
  while (head) { const next = head.next; head.next = prev; prev = head; head = next; }
  return prev;
}
function middle(head) {
  let slow = head, fast = head;
  while (fast && fast.next) { slow = slow.next; fast = fast.next.next; }
  return slow.value;
}
console.log(toArray(reverse(fromArray([1, 2, 3, 4]))), middle(fromArray([1, 2, 3, 4, 5])));`,
    'Merge two sorted linked lists into one sorted list, then detect whether a list has a cycle using Floyd’s algorithm.',
    'Your merge handles one empty list, and cycle detection uses O(1) extra space.',
    [['Wikipedia: Linked list', 'https://en.wikipedia.org/wiki/Linked_list'], ['Wikipedia: Cycle detection', 'https://en.wikipedia.org/wiki/Cycle_detection']]),

  lesson('06', 'recursion', 'Recursion and backtracking',
    'A recursive function solves a problem by calling itself on a smaller input. Every recursion needs a base case and progress toward it; otherwise the call stack overflows. Backtracking explores choices recursively, undoes each choice after exploring it, and prunes branches that cannot succeed. It generates subsets, permutations, and solves puzzles such as N-Queens.',
    `
function factorial(n) { return n <= 1 ? 1 : n * factorial(n - 1); }

function subsets(items) {
  const result = [], current = [];
  function explore(start) {
    result.push([...current]);
    for (let i = start; i < items.length; i++) {
      current.push(items[i]);   // choose
      explore(i + 1);           // explore
      current.pop();            // un-choose
    }
  }
  explore(0);
  return result;
}
console.log(factorial(5), JSON.stringify(subsets(['a', 'b', 'c'])));`,
    'Generate all permutations of [1, 2, 3], then all combinations of k numbers from 1..n that add up to a target.',
    'You can draw the recursion tree, identify the base case, and state why the output size makes the runtime exponential.',
    [['MDN: Recursion', 'https://developer.mozilla.org/en-US/docs/Glossary/Recursion'], ['Wikipedia: Backtracking', 'https://en.wikipedia.org/wiki/Backtracking']]),

  lesson('07', 'sorting', 'Sorting algorithms',
    'Know the trade-offs: bubble, selection, and insertion sort are O(n²) but simple; insertion sort is fast on nearly sorted data. Merge sort is O(n log n) and stable but uses O(n) extra memory. Quick sort averages O(n log n) in place but degrades to O(n²) with poor pivots. Array.prototype.sort is stable in modern engines, and without a comparator it sorts as strings, so [10, 9, 1].sort() gives [1, 10, 9].',
    `
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid)), right = mergeSort(arr.slice(mid));
  const out = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) out.push(left[i] <= right[j] ? left[i++] : right[j++]);
  return out.concat(left.slice(i), right.slice(j));
}
console.log(mergeSort([5, 2, 9, 1, 5, 6]));
console.log([10, 9, 1].sort(), [10, 9, 1].sort((a, b) => a - b));`,
    'Implement insertion sort and quick sort. Sort a list of tickets by priority, then by created date, using one comparator.',
    'You can state each algorithm’s best, average, and worst time, its extra space, and whether it is stable.',
    [['MDN: Array.prototype.sort', mdn + 'Array/sort'], ['VisuAlgo: sorting', 'https://visualgo.net/en/sorting']]),

  lesson('08', 'binary-search', 'Binary search',
    'Binary search finds a target in sorted data in O(log n) by halving the search range each step. Define your range invariant carefully (inclusive [lo, hi] or half-open [lo, hi)) and make sure the range always shrinks. The same idea applies to “search on the answer”: find the smallest value that satisfies a monotonic condition.',
    `
function binarySearch(sorted, target) {
  let lo = 0, hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1; else hi = mid - 1;
  }
  return -1;
}
function lowerBound(sorted, target) {    // first index with value >= target
  let lo = 0, hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    sorted[mid] < target ? lo = mid + 1 : hi = mid;
  }
  return lo;
}
console.log(binarySearch([1, 3, 5, 7, 9], 7), lowerBound([1, 3, 3, 5], 3));`,
    'Find the first and last position of a value in a sorted array with duplicates, then compute the integer square root of n without Math.sqrt.',
    'Your loops terminate for empty arrays, missing targets, and targets smaller or larger than every element.',
    [['Wikipedia: Binary search', 'https://en.wikipedia.org/wiki/Binary_search_algorithm'], ['VisuAlgo: binary search tree', 'https://visualgo.net/en/bst']]),

  lesson('09', 'trees', 'Trees, BSTs and traversal',
    'A tree is a hierarchy of nodes with one root and no cycles. A binary search tree keeps smaller keys left and larger keys right, giving O(log n) search when balanced and O(n) when it degrades into a chain. Traverse depth-first (pre-order, in-order, post-order) with recursion or a stack, and breadth-first (level order) with a queue. In-order traversal of a BST visits keys in sorted order.',
    `
function insert(root, value) {
  if (!root) return { value, left: null, right: null };
  if (value < root.value) root.left = insert(root.left, value);
  else root.right = insert(root.right, value);
  return root;
}
const inOrder = (n, out = []) => (n && (inOrder(n.left, out), out.push(n.value), inOrder(n.right, out)), out);
const height = n => n ? 1 + Math.max(height(n.left), height(n.right)) : 0;
function levelOrder(root) {
  const levels = [], queue = root ? [root] : [];
  while (queue.length) {
    const size = queue.length, level = [];
    for (let i = 0; i < size; i++) {
      const n = queue.shift(); level.push(n.value);
      if (n.left) queue.push(n.left); if (n.right) queue.push(n.right);
    }
    levels.push(level);
  }
  return levels;
}
let root = null;
for (const v of [8, 3, 10, 1, 6, 14]) root = insert(root, v);
console.log(inOrder(root), height(root), JSON.stringify(levelOrder(root)));`,
    'Check whether a binary tree is a valid BST, then find the lowest common ancestor of two values in a BST.',
    'Your validity check passes min/max bounds down the tree rather than comparing only a node with its children.',
    [['Wikipedia: Binary search tree', 'https://en.wikipedia.org/wiki/Binary_search_tree'], ['VisuAlgo: BST and AVL', 'https://visualgo.net/en/bst']]),

  lesson('10', 'heaps', 'Heaps and priority queues',
    'A binary heap is a complete tree stored in an array where each parent is smaller (min-heap) or larger (max-heap) than its children. Peek is O(1); push and pop are O(log n) by sifting up or down. Heaps power priority queues, top-k problems, scheduling, and Dijkstra’s algorithm. For index i, children are 2i+1 and 2i+2 and the parent is floor((i-1)/2).',
    `
class MinHeap {
  #a = [];
  get size() { return this.#a.length; }
  peek() { return this.#a[0]; }
  push(v) {
    const a = this.#a; a.push(v);
    let i = a.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (a[p] <= a[i]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
  }
  pop() {
    const a = this.#a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && a[l] < a[m]) m = l;
        if (r < a.length && a[r] < a[m]) m = r;
        if (m === i) break;
        [a[m], a[i]] = [a[i], a[m]]; i = m;
      }
    }
    return top;
  }
}
function kLargest(nums, k) {
  const h = new MinHeap();
  for (const n of nums) { h.push(n); if (h.size > k) h.pop(); }
  return h.peek();
}
console.log(kLargest([3, 2, 1, 5, 6, 4], 2));`,
    'Merge k sorted arrays using the heap, then keep a running median of a stream using one max-heap and one min-heap.',
    'You can explain why top-k with a size-k heap is O(n log k) instead of O(n log n).',
    [['Wikipedia: Binary heap', 'https://en.wikipedia.org/wiki/Binary_heap'], ['VisuAlgo: heap', 'https://visualgo.net/en/heap']]),

  lesson('11', 'graphs', 'Graphs, BFS and DFS',
    'A graph is a set of vertices connected by edges, which can be directed or undirected, weighted or unweighted. Store sparse graphs as adjacency lists. Breadth-first search explores level by level with a queue and finds shortest paths in unweighted graphs. Depth-first search goes deep with recursion or a stack and is used for connectivity, cycle detection, and topological order. Always track visited vertices to avoid infinite loops. Both run in O(V + E).',
    `
const graph = { A: ['B', 'C'], B: ['D'], C: ['D', 'E'], D: ['F'], E: ['F'], F: [] };

function shortestPath(g, start, goal) {
  const prev = { [start]: null }, queue = [start];
  while (queue.length) {
    const v = queue.shift();
    if (v === goal) break;
    for (const n of g[v]) if (!(n in prev)) { prev[n] = v; queue.push(n); }
  }
  if (!(goal in prev)) return null;
  const path = [];
  for (let v = goal; v !== null; v = prev[v]) path.unshift(v);
  return path;
}
function dfs(g, v, seen = new Set()) {
  seen.add(v);
  for (const n of g[v]) if (!seen.has(n)) dfs(g, n, seen);
  return [...seen];
}
console.log(shortestPath(graph, 'A', 'F'), dfs(graph, 'A'));`,
    'Count the islands in a 2D grid of "1" and "0" cells, then detect a cycle in a directed graph using DFS colors.',
    'Each vertex is processed once, and your grid solution checks bounds before reading neighbours.',
    [['Wikipedia: Breadth-first search', 'https://en.wikipedia.org/wiki/Breadth-first_search'], ['VisuAlgo: graph traversal', 'https://visualgo.net/en/dfsbfs']]),

  lesson('12', 'shortest-paths', 'Weighted shortest paths, union-find and topological sort',
    'Dijkstra’s algorithm finds shortest paths from one source when all edge weights are non-negative, using a priority queue for O((V + E) log V). Bellman-Ford handles negative weights. Topological sort orders the tasks of a directed acyclic graph so every dependency comes first (Kahn’s algorithm uses in-degrees). Union-find (disjoint set) tracks connected components in near-constant time with path compression and union by rank.',
    `
function topoSort(tasks, deps) {            // deps: [before, after]
  const indeg = Object.fromEntries(tasks.map(t => [t, 0])), next = {};
  for (const [a, b] of deps) { (next[a] ||= []).push(b); indeg[b]++; }
  const queue = tasks.filter(t => indeg[t] === 0), order = [];
  while (queue.length) {
    const t = queue.shift(); order.push(t);
    for (const n of next[t] || []) if (--indeg[n] === 0) queue.push(n);
  }
  return order.length === tasks.length ? order : null;   // null = cycle
}
class UnionFind {
  constructor(n) { this.parent = Array.from({ length: n }, (_, i) => i); }
  find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }
  union(a, b) { const ra = this.find(a), rb = this.find(b); if (ra === rb) return false; this.parent[ra] = rb; return true; }
}
const uf = new UnionFind(5); uf.union(0, 1); uf.union(3, 4);
console.log(topoSort(['db', 'api', 'ui'], [['db', 'api'], ['api', 'ui']]), uf.find(0) === uf.find(1), uf.find(1) === uf.find(3));`,
    'Implement Dijkstra with the MinHeap from lesson 10 storing [distance, vertex] pairs, then use union-find to detect a redundant edge in an undirected graph.',
    'Your Dijkstra skips stale heap entries, and you can explain why it fails with negative edge weights.',
    [['Wikipedia: Dijkstra’s algorithm', 'https://en.wikipedia.org/wiki/Dijkstra%27s_algorithm'], ['Wikipedia: Disjoint-set data structure', 'https://en.wikipedia.org/wiki/Disjoint-set_data_structure']]),

  lesson('13', 'sliding-window', 'Sliding window and prefix sums',
    'A sliding window keeps a contiguous range and moves its edges instead of recomputing from scratch, turning many O(n²) subarray problems into O(n). Fixed-size windows add the new element and remove the old one; variable windows expand the right edge and shrink the left while a condition is broken. Prefix sums precompute running totals so any range sum is prefix[r + 1] - prefix[l] in O(1).',
    `
function longestUniqueSubstring(s) {
  const last = new Map();
  let best = 0, left = 0;
  for (let right = 0; right < s.length; right++) {
    if (last.has(s[right]) && last.get(s[right]) >= left) left = last.get(s[right]) + 1;
    last.set(s[right], right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
function prefixSums(nums) {
  const p = [0];
  for (const n of nums) p.push(p[p.length - 1] + n);
  return (l, r) => p[r + 1] - p[l];
}
const rangeSum = prefixSums([2, 4, 1, 7, 3]);
console.log(longestUniqueSubstring('abcabcbb'), rangeSum(1, 3));`,
    'Find the maximum sum of any k consecutive numbers, then count subarrays whose sum equals k using a prefix-sum Map.',
    'Your window edges only move forward, so each element enters and leaves the window at most once.',
    [['MDN: Map', mdn + 'Map'], ['Wikipedia: Prefix sum', 'https://en.wikipedia.org/wiki/Prefix_sum']]),

  lesson('14', 'greedy', 'Greedy algorithms and intervals',
    'A greedy algorithm makes the best local choice at each step and never revisits it. It is correct only when you can argue that a local choice never blocks an optimal answer (an exchange argument). Interval problems are classic greedy problems: sort by start to merge overlaps, or sort by end to keep the maximum number of non-overlapping meetings.',
    `
function mergeIntervals(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const [start, end] of sorted) {
    const last = out[out.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else out.push([start, end]);
  }
  return out;
}
function maxMeetings(meetings) {
  let count = 0, freeAt = -Infinity;
  for (const [s, e] of [...meetings].sort((a, b) => a[1] - b[1]))
    if (s >= freeAt) { count++; freeAt = e; }
  return count;
}
console.log(JSON.stringify(mergeIntervals([[1, 3], [2, 6], [8, 10], [9, 12]])), maxMeetings([[1, 2], [2, 3], [1, 3], [3, 4]]));`,
    'Decide whether a person can attend all meetings, then find the minimum number of rooms needed for a list of meetings.',
    'You can give one counter-example where a different greedy rule (for example sorting by start for max meetings) gives a wrong answer.',
    [['Wikipedia: Greedy algorithm', 'https://en.wikipedia.org/wiki/Greedy_algorithm'], ['Wikipedia: Interval scheduling', 'https://en.wikipedia.org/wiki/Interval_scheduling']]),

  lesson('15', 'dynamic-programming', 'Dynamic programming',
    'Dynamic programming solves problems with overlapping subproblems and optimal substructure by storing answers you already computed. Top-down memoization adds a cache to a recursive solution; bottom-up tabulation fills a table from the smallest cases. Define the state, the recurrence, the base cases, and the order of evaluation. Often only the previous row is needed, which reduces memory.',
    `
function climbStairs(n) {               // ways to climb using 1 or 2 steps
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}
function coinChange(coins, amount) {
  const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;
  for (let x = 1; x <= amount; x++)
    for (const c of coins) if (c <= x) dp[x] = Math.min(dp[x], dp[x - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}
function lcs(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[a.length][b.length];
}
console.log(climbStairs(10), coinChange([1, 5, 11], 15), lcs('kitten', 'sitting'));`,
    'Solve house robber (no two adjacent houses) and 0/1 knapsack. Write each as memoized recursion first, then as a bottom-up table.',
    'You can state the DP state in one sentence, its recurrence, and the time and space of both versions.',
    [['Wikipedia: Dynamic programming', 'https://en.wikipedia.org/wiki/Dynamic_programming'], ['MIT OCW: Introduction to Algorithms', 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/']]),

  lesson('16', 'tries-bits', 'Tries and bit manipulation',
    'A trie stores strings character by character so that lookups and prefix searches take O(length of word), independent of how many words are stored. It powers autocomplete and spell checking. Bit manipulation uses AND, OR, XOR, and shifts on integers: x & (x - 1) clears the lowest set bit, XOR cancels equal values, and a bitmask can represent a small set.',
    `
class Trie {
  root = {};
  insert(word) { let n = this.root; for (const ch of word) n = n[ch] ||= {}; n.end = true; }
  #walk(s) { let n = this.root; for (const ch of s) { n = n[ch]; if (!n) return null; } return n; }
  has(word) { return !!this.#walk(word)?.end; }
  startsWith(prefix) { return this.#walk(prefix) !== null; }
}
const t = new Trie();
['car', 'card', 'care', 'dog'].forEach(w => t.insert(w));

const countBits = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
const singleNumber = nums => nums.reduce((a, b) => a ^ b, 0);
console.log(t.has('car'), t.has('ca'), t.startsWith('ca'), countBits(13), singleNumber([4, 1, 2, 1, 2]));`,
    'Add a suggest(prefix) method that returns every stored word with that prefix, then check whether a number is a power of two with one bit operation.',
    'Your suggest method walks the prefix once and then collects words with DFS; your power-of-two check rejects 0.',
    [['Wikipedia: Trie', 'https://en.wikipedia.org/wiki/Trie'], ['MDN: Bitwise AND', 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Bitwise_AND']]),

  lesson('17', 'interview-patterns', 'Problem-solving patterns and interview practice',
    'Most coding problems map to a small set of patterns. Before coding, restate the problem, list input limits and edge cases, and work one example by hand. Start with a brute-force idea and its complexity, then look for a pattern that removes repeated work. After coding, trace a small input and test empty, single, duplicate, and very large cases.\n\n| Clue in the problem | Try |\n| --- | --- |\n| Sorted array, find a value or boundary | Binary search |\n| Pair or triple in sorted data | Two pointers |\n| Contiguous subarray or substring | Sliding window or prefix sums |\n| “Have I seen this before?” | Hash map or set |\n| Matching brackets, next greater element | Stack |\n| Shortest steps in unweighted grid | BFS |\n| All combinations or permutations | Backtracking |\n| Top k, running median, scheduling | Heap |\n| Dependencies or ordering | Topological sort |\n| Count ways or min/max cost with choices | Dynamic programming |',
    `
// Next greater element: monotonic stack, O(n)
function nextGreater(nums) {
  const result = Array(nums.length).fill(-1), stack = [];
  nums.forEach((n, i) => {
    while (stack.length && nums[stack[stack.length - 1]] < n) result[stack.pop()] = n;
    stack.push(i);
  });
  return result;
}
console.log(nextGreater([2, 1, 2, 4, 3]));`,
    'Pick three unseen problems from different rows of the table. Time-box each to 25 minutes, speak your reasoning aloud, and write the complexity before running code.',
    'For each problem you wrote the brute-force approach, the chosen pattern, the final complexity, and at least four test cases.',
    [['NeetCode roadmap', 'https://neetcode.io/roadmap'], ['LeetCode problem set', 'https://leetcode.com/problemset/']])
];
