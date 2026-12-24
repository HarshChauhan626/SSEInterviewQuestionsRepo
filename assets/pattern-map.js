/* DSA pattern map: stations, visualizers, drill and metro map. */
{
/* Each pattern: id, name, big-O, how to spot it, one-line hook, trap, practice problems,
   pseudocode (a trailing @x names the line) and go(s), which runs the real algorithm and
   records frames with s(line, caption, state). State: a/c/p/w = cells, classes, pointers, window; t = tray rows. */
const rng=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>a+i);
const cls=(ix,k,o={})=>{for(const i of ix)o[i]=k;return o};

const ARR=[
{id:'opposite-ends',n:'Two pointers, opposite ends',o:'O(n) time, O(1) space',
spot:'Sorted array (or a palindrome) and you need a pair, a triplet, or the best left-right combination.',
hook:'Each comparison rules out one end for good, so throw that end away.',
trap:'It only works if moving a pointer changes the answer in a known direction. Unsorted input? Sort first, or use a hash map.',
pr:['Two Sum II - Input Array Is Sorted','3Sum','Container With Most Water','Trapping Rain Water'],
code:`L = 0, R = n-1 @i
while L < R: @w
  sum = a[L] + a[R] @s
  if sum == target: return L, R @f
  if sum < target: L++  # need bigger @l
  else: R--             # need smaller @r`,
v:{k:'arr'}},

{id:'read-write',n:'Two pointers, read and write',o:'O(n) time, O(1) space',
spot:'"In place", "remove", "move zeroes", "compress": you keep some items and drop the rest in the same array.',
hook:'Read runs ahead looking at everything. Write only moves when you keep something.',
trap:'Compare with a[write-1], the last kept value, not with a[read-1]. They stop being the same once you overwrite.',
pr:['Remove Duplicates from Sorted Array','Move Zeroes','Remove Element','String Compression'],
code:`write = 1 @i
for read in 1..n-1: @r
  if a[read] != a[write-1]: @c
    a[write] = a[read] @k
    write++ @k
return write   # new length @e`,
v:{k:'arr'}},

{id:'three-way',n:'Three-way partition',o:'O(n) time, O(1) space',
spot:'Only three kinds of value, or "smaller / equal / bigger than pivot", sorted in one pass.',
hook:'0s go to the front wall, 2s go to the back wall, 1s stay where they are.',
trap:'After swapping with hi, do not move i. The value that just arrived has not been looked at yet.',
pr:['Sort Colors','Partition Array According to Given Pivot','Kth Largest Element in an Array'],
code:`lo = 0, i = 0, hi = n-1 @i
while i <= hi: @w
  if a[i] == 0: @z
    swap(a[i], a[lo]); lo++; i++ @z
  elif a[i] == 2: @t
    swap(a[i], a[hi]); hi--  # i stays @t
  else: i++ @o`,
v:{k:'arr'}},

{id:'fixed-window',n:'Sliding window, fixed size',o:'O(n) time, O(1) space',
spot:'"Subarray of size k" with a sum, average, count or maximum.',
hook:'One goes in on the right, one goes out on the left. Never re-add the middle.',
trap:'The window is only full once R reaches k-1. Record the answer before removing the left item.',
pr:['Maximum Average Subarray I','Permutation in String','Find All Anagrams in a String','Maximum Number of Vowels in a Substring of Given Length'],
code:`sum = 0, best = -inf @i
for R in 0..n-1: @r
  sum += a[R]           # enter @a
  if R >= k-1:          # window full @b
    best = max(best, sum) @b
    sum -= a[R-k+1]     # leave @o`,
v:{k:'arr'}},

{id:'variable-window',n:'Sliding window, grow and shrink',o:'O(n) time, O(1) space',
spot:'"Longest" or "shortest" contiguous subarray that meets a condition, and all values are positive.',
hook:'R grows until the rule changes. L shrinks until it changes back.',
trap:'Shortest: update best inside the while. Longest: update best after the while. Negative numbers break it, so switch to prefix sums.',
pr:['Minimum Size Subarray Sum','Max Consecutive Ones III','Fruit Into Baskets','Longest Repeating Character Replacement'],
code:`L = 0, sum = 0, best = inf @i
for R in 0..n-1: @r
  sum += a[R]              # grow @a
  while sum >= target:     # valid @b
    best = min(best, R-L+1) @b
    sum -= a[L]; L++       # shrink @o
return best @e`,
v:{k:'arr'}},

{id:'prefix-sum',n:'Prefix sum and hash map',o:'O(n) time, O(n) space',
spot:'"Count subarrays with sum k", "divisible by k", or many range-sum questions. Negatives are fine here.',
hook:'Sum of a slice = running total now minus running total back then. So look for run - k in the past.',
trap:'Seed the map with {0: 1}, or you miss subarrays that start at index 0. Look up first, then store.',
pr:['Subarray Sum Equals K','Contiguous Array','Subarray Sums Divisible by K','Product of Array Except Self'],
code:`seen = {0: 1}, run = 0, ans = 0 @i
for x in a: @r
  run += x @a
  ans += seen[run - k]  # 0 if missing @b
  seen[run] += 1 @c
return ans @e`,
v:{k:'arr'}},

{id:'kadane',n:'Best running sum (Kadane)',o:'O(n) time, O(1) space',
spot:'"Maximum sum subarray" of any length, with negatives.',
hook:'If the past is a burden, drop it and start fresh here.',
trap:'Start cur and best at a[0], not 0, or an all-negative array returns the wrong answer.',
pr:['Maximum Subarray','Best Time to Buy and Sell Stock','Maximum Product Subarray','Maximum Sum Circular Subarray'],
code:`cur = best = a[0] @i
for x in a[1..]: @r
  cur = max(x, cur + x) @a
  best = max(best, cur) @b
return best @e`,
v:{k:'arr'}},

{id:'binary-search',n:'Binary search for a boundary',o:'O(log n) time, O(1) space',
spot:'Sorted input, "first / last position", "insert position", or an O(log n) requirement.',
hook:'You are not looking for a value. You are looking for where false turns into true.',
trap:'With hi = n and while lo < hi, pair hi = mid with lo = mid+1. Writing lo = mid loops forever.',
pr:['Binary Search','Find First and Last Position of Element in Sorted Array','Search in Rotated Sorted Array','Find Peak Element'],
code:`lo = 0, hi = n @i
while lo < hi: @w
  mid = (lo + hi) / 2   # round down @m
  if a[mid] >= target: hi = mid @h
  else: lo = mid + 1 @l
return lo   # first index >= target @e`,
v:{k:'arr',x:1}},

{id:'search-answer',n:'Binary search on the answer',o:'O(n log range) time, O(1) space',
spot:'"Minimum speed / capacity / days so that..." or "minimise the maximum". You can check a guess quickly.',
hook:'Line up every possible answer. It reads no, no, no, yes, yes. Find the first yes.',
trap:'Say out loud why a bigger guess can never turn a yes into a no. If you cannot, this pattern does not fit.',
pr:['Koko Eating Bananas','Capacity To Ship Packages Within D Days','Split Array Largest Sum','Minimum Number of Days to Make m Bouquets'],
code:`lo = 1, hi = max(piles) @i
while lo < hi: @w
  mid = (lo + hi) / 2 @m
  if works(mid): hi = mid  # try less @h
  else: lo = mid + 1 @l
return lo @e
works(v): total ceil(pile / v) <= H @m`,
v:{k:'arr',noi:1}},

{id:'monotonic-stack',n:'Monotonic stack',o:'O(n) time, O(n) space',
spot:'"Next greater", "previous smaller", "how many days until warmer", histogram areas.',
hook:'The stack holds people still waiting. A taller arrival answers everyone shorter.',
trap:'Store indices, not values. You usually need the distance or the position later.',
pr:['Daily Temperatures','Next Greater Element I','Largest Rectangle in Histogram','Remove K Digits'],
code:`ans = [-1] * n, stack = [] # indices @i
for i in 0..n-1: @r
  while stack and a[stack.top] < a[i]: @w
    ans[stack.pop()] = a[i]  # answered @w
  stack.push(i)              # I wait @p
return ans @e`,
v:{k:'bars'}},

{id:'monotonic-deque',n:'Window maximum with a deque',o:'O(n) time, O(k) space',
spot:'Sliding window, but you need the max or min of every window.',
hook:'If someone newer is also taller, the older one will never be the max again. Remove them.',
trap:'Two different removals: weak ones from the back, expired ones from the front.',
pr:['Sliding Window Maximum','Longest Continuous Subarray With Absolute Diff Less Than or Equal to Limit','Shortest Subarray with Sum at Least K'],
code:`dq = []   # indices, values decreasing @i
for R in 0..n-1: @r
  while dq and a[dq.back] <= a[R]: @w
    dq.popBack()        # too weak @w
  dq.pushBack(R) @p
  if dq.front <= R-k: dq.popFront() @x
  if R >= k-1: out.add(a[dq.front]) @o`,
v:{k:'bars'}},

{id:'merge-intervals',n:'Merge intervals',o:'O(n log n) time, O(n) space',
spot:'Start and end times, meetings, bookings, ranges that may overlap.',
hook:'Sort by start. Then you only ever compare with the last one you kept.',
trap:'Use max(last.end, e). A small interval can sit completely inside the previous one.',
pr:['Merge Intervals','Insert Interval','Non-overlapping Intervals','Minimum Number of Arrows to Burst Balloons'],
code:`sort intervals by start @s
out = [first] @i
for (s, e) in the rest: @r
  if s <= out.last.end:     # overlap @m
    out.last.end = max(out.last.end, e) @m
  else: out.add([s, e]) @n
return out @e`,
v:{k:'iv',h:196}},

{id:'top-k',n:'Top K with a heap',o:'O(n log k) time, O(k) space',
spot:'"K largest", "K most frequent", "K closest", or a stream of numbers.',
hook:'For the K largest keep a min-heap: the weakest of your best K sits on top, ready to be thrown out.',
trap:'It feels backwards. K largest needs a min-heap, K smallest needs a max-heap.',
pr:['Kth Largest Element in an Array','Top K Frequent Elements','K Closest Points to Origin','Kth Largest Element in a Stream'],
code:`heap = minHeap() @i
for x in a: @r
  heap.push(x) @p
  if heap.size > k: @q
    heap.pop()     # drop the smallest @q
return heap.top    # kth largest @e`,
v:{k:'arr'}}
];

const STR=[
{id:'frequency-map',n:'Frequency map as a key',o:'O(n · m log m) time, O(n · m) space',
spot:'"Anagram", "same letters", "first unique", "can you build this from that".',
hook:'Turn each word into a fingerprint. Same fingerprint, same group.',
trap:'Sorting costs m log m per word. A 26-letter count as the key drops that to m.',
pr:['Group Anagrams','Valid Anagram','First Unique Character in a String','Ransom Note'],
code:`groups = {} @i
for word in words: @r
  key = sort(word)   # or 26 counts @k
  groups[key].add(word) @a
return groups.values @e`,
v:{k:'arr'}},

{id:'unique-window',n:'Longest window with a set',o:'O(n) time, O(alphabet) space',
spot:'"Longest substring without repeating", "at most k distinct", "at most k changes".',
hook:'Before letting a letter in, kick out from the left until it is allowed.',
trap:'Use while, not if. One removal is often not enough to reach the duplicate.',
pr:['Longest Substring Without Repeating Characters','Longest Repeating Character Replacement','Longest Substring with At Most K Distinct Characters','Maximum Erasure Value'],
code:`L = 0, seen = {}, best = 0 @i
for R in 0..n-1: @r
  while s[R] in seen:   # duplicate @w
    seen.remove(s[L]); L++ @w
  seen.add(s[R]) @a
  best = max(best, R-L+1) @a
return best @e`,
v:{k:'arr'}},

{id:'minimum-window',n:'Minimum window with counts',o:'O(n + m) time, O(alphabet) space',
spot:'"Smallest substring that contains all of these letters". This is the hard-level sliding window.',
hook:'need[] is a debt list. Positive means you still owe it, negative means you have spares.',
trap:'Only change missing when a count crosses zero. Spares going in or out do not matter.',
pr:['Minimum Window Substring','Permutation in String','Find All Anagrams in a String','Substring with Concatenation of All Words'],
code:`L = 0, need = count(t) @i
missing = len(t) @i
for R in 0..n-1: @r
  if need[s[R]] > 0: missing-- @a
  need[s[R]]-- @a
  while missing == 0:    # has everything @b
    best = min(best, s[L..R]) @b
    need[s[L]]++ @o
    if need[s[L]] > 0: missing++ @o
    L++ @o`,
v:{k:'arr'}},

{id:'expand-centre',n:'Expand around the centre',o:'O(n²) time, O(1) space',
spot:'"Longest palindromic substring" or "count palindromes".',
hook:'A palindrome grows from its middle. Try every middle, and there are 2n-1 of them.',
trap:'Do not forget even lengths: the centre can be between two letters. When the loop stops, L and R are one step too wide.',
pr:['Longest Palindromic Substring','Palindromic Substrings','Valid Palindrome','Valid Palindrome II'],
code:`for c in 0..n-1: @r
  expand(c, c)       # odd length @o
  expand(c, c+1)     # even length @v
expand(L, R): @x
  while in bounds and s[L] == s[R]: @x
    L--, R++ @x
  best = longer(best, s[L+1..R-1]) @b`,
v:{k:'arr'}},

{id:'bracket-stack',n:'Stack for matching pairs',o:'O(n) time, O(n) space',
spot:'Brackets, nested structure, "undo", "decode", or the newest thing must close first.',
hook:'The last one opened must be the first one closed. That sentence is a stack.',
trap:'Two ways to fail: a closer with nothing open, and openers left over at the end.',
pr:['Valid Parentheses','Decode String','Min Stack','Evaluate Reverse Polish Notation'],
code:`stack = [] @i
for ch in s: @r
  if ch is an opener: stack.push(ch) @p
  else: @c
    if stack empty or top != pair[ch]: @c
      return false @c
    stack.pop() @o
return stack is empty @e`,
v:{k:'arr'}},

{id:'trie',n:'Trie (prefix tree)',o:'O(word length) per operation',
spot:'"Starts with", autocomplete, a dictionary of words, many prefix lookups.',
hook:'Words that share a beginning share a path. An end flag says "a word stops here".',
trap:'Reaching the last node is not enough for search. Check the end flag, or "ca" would count as a word.',
pr:['Implement Trie (Prefix Tree)','Design Add and Search Words Data Structure','Replace Words','Longest Word in Dictionary'],
code:`insert(word): @i
  node = root @i
  for ch in word: @w
    if ch not in node.kids: @n
      node.kids[ch] = new Node @n
    node = node.kids[ch] @w
  node.end = true @e
search(word): @s
  same walk, missing kid -> false @s
  return node.end @t`,
v:{k:'net',h:214,lab:'r'}}
];
/* List frames: n = values, nx = next index for each node (-1 or n.length means null), p = pointers, pos = optional positions. */
const LST=[
{id:'reverse-list',n:'Reverse a list',o:'O(n) time, O(1) space',
spot:'"Reverse", "reverse between", "in groups of k", or check a palindrome list.',
hook:'Save, flip, step, step. Say it like a chant.',
trap:'Save next before you flip, or the rest of the list is lost. Return prev, because cur ends on null.',
pr:['Reverse Linked List','Reverse Linked List II','Reverse Nodes in k-Group','Palindrome Linked List'],
code:`prev = null, cur = head @i
while cur: @w
  next = cur.next    # save @s
  cur.next = prev    # flip @f
  prev = cur         # step @p
  cur = next         # step @c
return prev @e`,
v:{k:'list',h:130,pad:[1,1]}},

{id:'fast-slow',n:'Fast and slow: find the middle',o:'O(n) time, O(1) space',
spot:'"Middle of the list", or you need half the list without knowing its length.',
hook:'When the one running at double speed finishes, the walker is halfway.',
trap:'Check fast and fast.next, in that order. With an even count this gives the second middle. Start fast at head.next for the first.',
pr:['Middle of the Linked List','Delete the Middle Node of a Linked List','Sort List','Happy Number'],
code:`slow = fast = head @i
while fast and fast.next: @w
  slow = slow.next        # 1 step @m
  fast = fast.next.next   # 2 steps @m
return slow @e`,
v:{k:'list',h:116,pad:[0,1]}},

{id:'cycle-start',n:'Cycle check and cycle start',o:'O(n) time, O(1) space',
spot:'"Does it loop?", "where does the loop begin?", or a duplicate number in 1..n.',
hook:'They meet inside the loop. Send a new pointer from the head: both walk one step and meet at the entrance.',
trap:'Compare the nodes, not their values. And compare after moving, since both start on the same node.',
pr:['Linked List Cycle','Linked List Cycle II','Find the Duplicate Number','Happy Number'],
code:`slow = fast = head @i
while fast and fast.next: @w
  slow = slow.next @m
  fast = fast.next.next @m
  if slow == fast:        # loop! @x
    p = head @p
    while p != slow: @q
      p = p.next; slow = slow.next @q
    return p              # entrance @e
return null @w`,
v:{k:'list',h:226}},

{id:'gap-pointers',n:'Gap of n, with a dummy',o:'O(n) time, O(1) space',
spot:'"Nth from the end" in one pass, or any delete that might hit the head.',
hook:'Hold two pointers n+1 apart. When the front one falls off, the back one is just before the target.',
trap:'Start at a dummy node before the head. Then deleting the first node is not a special case.',
pr:['Remove Nth Node From End of List','Rotate List','Swapping Nodes in a Linked List','Intersection of Two Linked Lists'],
code:`dummy.next = head @i
slow = fast = dummy @i
repeat n+1 times: fast = fast.next @g
while fast: @m
  slow = slow.next; fast = fast.next @m
slow.next = slow.next.next   # skip it @d
return dummy.next @e`,
v:{k:'list',h:124,pad:[0,1]}},

{id:'merge-lists',n:'Merge two sorted lists',o:'O(n + m) time, O(1) space',
spot:'"Merge sorted lists", or building a new list node by node.',
hook:'A dummy starts the chain, and tail always holds the last link. Attach the smaller, step forward.',
trap:'After the loop, one list still has nodes. Attach the whole remainder in one move.',
pr:['Merge Two Sorted Lists','Merge k Sorted Lists','Sort List','Add Two Numbers'],
code:`dummy = new Node, tail = dummy @i
while a and b: @w
  if a.val <= b.val: @a
    tail.next = a; a = a.next @a
  else: @b
    tail.next = b; b = b.next @b
  tail = tail.next @t
tail.next = a or b     # the leftovers @r
return dummy.next @e`,
v:{k:'list',h:182}},

{id:'reorder-list',n:'Middle, reverse, weave',o:'O(n) time, O(1) space',
spot:'"Reorder list", "palindrome list", "pair first with last": you need to read a one-way list from both ends.',
hook:'Three stations you already know in a row: find the middle, reverse the back half, zip them together.',
trap:'Cut the list after the middle (mid.next = null), or you create a loop.',
pr:['Reorder List','Palindrome Linked List','Maximum Twin Sum of a Linked List'],
code:`mid = middle(head) @m
second = mid.next; mid.next = null @c
second = reverse(second) @r
first = head @r
while second: @w
  f = first.next, g = second.next @w
  first.next = second; second.next = f @w
  first = f; second = g @w`,
v:{k:'list',h:176}}
];

const TP={1:[180,28],2:[100,90],3:[260,90],4:[52,156],5:[148,156],6:[312,156]},TK={1:[2,3],2:[4,5],3:[null,6]};
const te=K=>Object.entries(K).flatMap(([u,v])=>v.filter(x=>x).map(x=>[u,''+x]));
const TREE=[
{id:'tree-dfs',n:'DFS: pre, in and post order',o:'O(n) time, O(height) space',
spot:'Visit every node and depth matters more than width. Copy, print, serialise, compare.',
hook:'The walk is always the same. Pre, in and post only change when you write the node down.',
trap:'Pick by need. Pre: parent before kids (copying). In: sorted order in a BST. Post: kids before parent (sizes, deleting).',
pr:['Binary Tree Inorder Traversal','Same Tree','Invert Binary Tree','Serialize and Deserialize Binary Tree'],
code:`dfs(node): @d
  if node is null: return @d
  # PRE:  visit(node) here @p
  dfs(node.left) @l
  # IN:   visit(node) here @i
  dfs(node.right) @r
  # POST: visit(node) here @o`,
v:{k:'net',h:200,lab:'b'}},

{id:'level-order',n:'BFS: level by level',o:'O(n) time, O(width) space',
spot:'"Level", "minimum depth", "right side view", "zigzag", "nearest".',
hook:'Freeze the queue size first. That many pops is exactly one level.',
trap:'Read the size once, before the inner loop. The queue grows while you are popping.',
pr:['Binary Tree Level Order Traversal','Binary Tree Right Side View','Minimum Depth of Binary Tree','Binary Tree Zigzag Level Order Traversal'],
code:`queue = [root] @i
while queue: @w
  size = len(queue)     # freeze level @z
  level = [] @z
  repeat size times: @p
    node = queue.popFront() @p
    level.add(node.val) @p
    push node.left, node.right if any @q
  out.add(level) @o`,
v:{k:'net',h:200,lab:'b'}},

{id:'bottom-up',n:'Bottom-up: return an answer',o:'O(n) time, O(height) space',
spot:'"Height", "diameter", "balanced", "max path sum": a node needs its children\'s answers first.',
hook:'Ask both kids, combine, report to your parent. What you record and what you return can differ.',
trap:'Diameter: record L + R in best, but return 1 + max(L, R). A parent can only use one side.',
pr:['Diameter of Binary Tree','Maximum Depth of Binary Tree','Balanced Binary Tree','Binary Tree Maximum Path Sum'],
code:`best = 0 @i
height(node): @c
  if node is null: return 0 @c
  L = height(node.left) @c
  R = height(node.right) @c
  best = max(best, L + R)     # record @b
  return 1 + max(L, R)        # report @r`,
v:{k:'net',h:200,lab:'b'}},

{id:'top-down',n:'Top-down: carry it with you',o:'O(n) time, O(height) space',
spot:'"Root to leaf", "path sum", "good nodes": a node needs to know what happened above it.',
hook:'Pass the running value down as a parameter. The leaf makes the decision.',
trap:'A leaf has no children at all. A node with one missing child is not a leaf.',
pr:['Path Sum','Path Sum II','Sum Root to Leaf Numbers','Count Good Nodes in Binary Tree'],
code:`hasPath(node, left): @c
  if node is null: return false @c
  left -= node.val @m
  if node is a leaf: return left == 0 @l
  return hasPath(node.left, left) @g
      or hasPath(node.right, left) @g`,
v:{k:'net',h:200,lab:'b'}},

{id:'bst-bounds',n:'BST: pass down a range',o:'O(n) to validate, O(height) to search',
spot:'"Binary search tree" anywhere in the question. Use the order, never ignore it.',
hook:'Every turn narrows the range. Going left lowers the ceiling, going right raises the floor.',
trap:'Comparing a node only with its parent is wrong. Here 7 is fine under 10, but it sits on the right side of 8.',
pr:['Validate Binary Search Tree','Kth Smallest Element in a BST','Search in a Binary Search Tree','Lowest Common Ancestor of a Binary Search Tree'],
code:`valid(node, lo, hi): @c
  if node is null: return true @c
  if not (lo < node.val < hi): @x
    return false @x
  return valid(node.left, lo, node.val) @l
    and valid(node.right, node.val, hi) @r
# in-order of a BST = sorted order @n`,
v:{k:'net',h:200,lab:'b'}},

{id:'lca',n:'Lowest common ancestor',o:'O(n) time, O(height) space',
spot:'"Common ancestor", "distance between two nodes", "where do two paths split".',
hook:'Each side shouts up if it found p or q. The first node that hears both sides is the answer.',
trap:'If p is above q, returning p straight away is correct. You do not need to look below it.',
pr:['Lowest Common Ancestor of a Binary Tree','Lowest Common Ancestor of Deepest Leaves','Step-By-Step Directions From a Binary Tree Node to Another'],
code:`lca(node): @c
  if node is null, p or q: return node @b
  L = lca(node.left) @c
  R = lca(node.right) @c
  if L and R: return node  # the split @s
  return L or R            # pass up @u`,
v:{k:'net',h:200,lab:'b'}}
];

const GP={A:[36,100],B:[116,40],C:[116,160],D:[210,72],E:[210,160],F:[310,112]},GE=[['A','B'],['A','C'],['B','D'],['C','D'],['C','E'],['D','F'],['E','F']];
const adj=(E,dir)=>{const a={};for(const[u,v,w]of E){(a[u]??=[]).push(w?[v,w]:v);a[v]??=[];if(!dir)a[v].push(w?[u,w]:u)}return a};
const ek=(E,u,v)=>E.some(e=>e[0]===u&&e[1]===v)?u+'-'+v:v+'-'+u;
const GR=[
{id:'adjacency-list',n:'Build the adjacency list',o:'O(V + E) time and space',
spot:'You are given edges, pairs, routes or prerequisites. This is step one of almost every graph question.',
hook:'One mailbox per node. For each edge, drop a note in both boxes.',
trap:'Directed graph: fill only one box. Prerequisites [a, b] mean b comes before a, so the edge is b to a.',
pr:['Find if Path Exists in Graph','Clone Graph','Keys and Rooms','Find the Town Judge'],
code:`adj = {node: [] for every node} @i
for (u, v) in edges: @r
  adj[u].add(v) @u
  adj[v].add(u)    # skip if directed @v
# weighted: adj[u].add((v, w)) @n
# grid: the 4 cells around you @n`,
v:{k:'net',h:206,box:1}},

{id:'graph-bfs',n:'BFS: shortest path, no weights',o:'O(V + E) time, O(V) space',
spot:'"Fewest steps", "shortest path", "minimum moves", and every move costs the same.',
hook:'Ripples in water. Everything at distance 1, then everything at distance 2.',
trap:'Mark a node as seen when you push it, not when you pop it. Otherwise it gets queued several times.',
pr:['Shortest Path in Binary Matrix','Word Ladder','Open the Lock','Is Graph Bipartite?'],
code:`queue = [start], seen = {start} @i
dist[start] = 0 @i
while queue: @w
  u = queue.popFront() @p
  for v in adj[u]: @f
    if v not in seen: @n
      seen.add(v)       # mark on push @n
      dist[v] = dist[u] + 1 @n
      queue.push(v) @n`,
v:{k:'net',h:200}},

{id:'graph-dfs',n:'DFS: explore and count groups',o:'O(V + E) time, O(V) space',
spot:'"Connected", "how many groups / provinces", "can I reach", "visit everything".',
hook:'It is BFS with a stack in place of the queue. Go deep until stuck, then back up. Each time you have to start again, that is a new group.',
trap:'The outer loop over all nodes is essential. A single DFS only sees one group.',
pr:['Number of Provinces','Clone Graph','Keys and Rooms','Number of Connected Components in an Undirected Graph'],
code:`for node in all nodes: @o
  if node not in seen: @o
    groups++; dfs(node)    # new group @o
dfs(u): @d
  seen.add(u) @d
  for v in adj[u]: @f
    if v not in seen: dfs(v) @f
# no v left: go back to the caller @b`,
v:{k:'net',h:200}},

{id:'grid-islands',n:'Grid DFS: islands',o:'O(rows × cols) time and space',
spot:'A grid or matrix, "islands", "regions", "fill", "surrounded".',
hook:'A grid is already a graph. Each cell has four neighbours, so no adjacency list is needed.',
trap:'Check the bounds before reading the cell. Sink the cell before visiting neighbours, or you bounce forever.',
pr:['Number of Islands','Max Area of Island','Flood Fill','Surrounded Regions'],
code:`for every cell (r, c): @o
  if grid[r][c] == 1: @o
    count++; sink(r, c) @o
sink(r, c): @s
  if outside or grid[r][c] != 1: @s
    return @s
  grid[r][c] = 0            # mark @m
  for (dr, dc) in 4 directions: @d
    sink(r + dr, c + dc) @d`,
v:{k:'grid',h:176}},

{id:'multi-source-bfs',n:'Multi-source BFS',o:'O(rows × cols) time and space',
spot:'Something spreads from several places at once: rot, fire, "distance to the nearest 0".',
hook:'Put every source in the queue at the start. Pretend one super-source is behind them all.',
trap:'Count the fresh cells first. If any are left at the end, the answer is -1.',
pr:['Rotting Oranges','01 Matrix','As Far from Land as Possible','Pacific Atlantic Water Flow'],
code:`queue = all rotten cells @i
fresh = count of fresh, mins = 0 @i
while queue and fresh > 0: @w
  repeat len(queue) times:  # 1 minute @p
    cell = queue.popFront() @p
    for each fresh neighbour: @n
      rot it; fresh--; queue.push(it) @n
  mins++ @m
return mins if fresh == 0 else -1 @e`,
v:{k:'grid',h:176}},

{id:'topological-sort',n:'Topological sort (Kahn)',o:'O(V + E) time and space',
spot:'"Prerequisites", "build order", "depends on", "can all courses be finished".',
hook:'Do whatever has nothing blocking it. Finishing it unblocks others.',
trap:'If the order is shorter than n, a cycle is stuck. That is also how you detect a cycle.',
pr:['Course Schedule','Course Schedule II','Alien Dictionary','Minimum Height Trees'],
code:`for each edge u -> v: indeg[v]++ @i
queue = all nodes with indeg 0 @q
while queue: @w
  u = queue.popFront(); order.add(u) @p
  for v in adj[u]: @f
    indeg[v]-- @f
    if indeg[v] == 0: queue.push(v) @z
if len(order) < n: there is a cycle @e`,
v:{k:'net',h:200,dir:1}},

{id:'cycle-colours',n:'Cycle check with three colours',o:'O(V + E) time, O(V) space',
spot:'"Is there a cycle?" in a directed graph, "safe states", deadlock.',
hook:'White: never seen. Grey: on my current path. Black: finished. Hitting grey means you walked in a circle.',
trap:'A plain seen set is not enough for directed graphs. For undirected ones, just ignore the edge you came from.',
pr:['Course Schedule','Find Eventual Safe States','Redundant Connection II','Graph Valid Tree'],
code:`state[every node] = WHITE @i
dfs(u): @g
  state[u] = GREY        # on the path @g
  for v in adj[u]: @f
    if state[v] == GREY: return true @x
    if state[v] == WHITE and dfs(v): @f
      return true @f
  state[u] = BLACK       # safe forever @b
  return false @b`,
v:{k:'net',h:200,dir:1}},

{id:'union-find',n:'Union-find',o:'Almost O(1) per operation',
spot:'"Are these connected?" while edges keep arriving, "redundant connection", merging accounts.',
hook:'Every group has one boss. Same boss, same group. To join groups, one boss reports to the other.',
trap:'Union the bosses, not the nodes themselves. If both already share a boss, this edge closes a cycle.',
pr:['Redundant Connection','Number of Provinces','Accounts Merge','Min Cost to Connect All Points'],
code:`parent[x] = x for every x @i
find(x): @f
  while parent[x] != x: @f
    parent[x] = parent[parent[x]] @f
    x = parent[x]    # path gets shorter @f
  return x @f
union(a, b): @u
  ra = find(a), rb = find(b) @u
  if ra == rb: return false  # cycle! @c
  parent[rb] = ra @j
  return true @j`,
v:{k:'net',h:200}},

{id:'dijkstra',n:'Dijkstra: shortest path with weights',o:'O(E log V) time, O(V + E) space',
spot:'"Cheapest", "minimum time", "least effort", and moves have different non-negative costs.',
hook:'BFS with a priority queue. Always settle the closest unsettled node next.',
trap:'Old entries stay in the heap, so skip a pop if d > dist[u]. Negative weights break it: use Bellman-Ford.',
pr:['Network Delay Time','Path With Minimum Effort','Cheapest Flights Within K Stops','Swim in Rising Water'],
code:`dist[all] = inf, dist[src] = 0 @i
heap = [(0, src)] @i
while heap: @w
  (d, u) = heap.popMin() @p
  if d > dist[u]: continue   # stale @s
  for (v, w) in adj[u]: @f
    if d + w < dist[v]:      # cheaper @r
      dist[v] = d + w @r
      heap.push((dist[v], v)) @r`,
v:{k:'net',h:206}}
];
/* Second batch of stations: more arrays, matrix, bits, heaps and greedy, lists, trees, graphs, and a short DP line. */
ARR.push(
{id:'hash-lookup',n:'Hash map: seen it before?',o:'O(n) time, O(n) space',
spot:'"Two numbers that add up to", "contains duplicate", "longest consecutive". Unsorted input and a pair or a repeat.',
hook:'Do not search for the partner. Ask whether it has already walked past.',
trap:'Check first, then store. If you store first, a number can pair with itself.',
pr:['Two Sum','Contains Duplicate','Longest Consecutive Sequence','Valid Sudoku'],
code:`seen = {}      # value -> index @i
for i, x in a: @r
  need = target - x @c
  if need in seen: @c
    return seen[need], i @f
  seen[x] = i @s`,
v:{k:'arr'}},

{id:'prefix-suffix',n:'Two passes: left, then right',o:'O(n) time, O(1) extra space',
spot:'"Except self", "to the left and to the right of each item", and division is not allowed.',
hook:'One walk brings everything on the left. A second walk back brings everything on the right.',
trap:'Write to the output before updating the running value. Otherwise the item includes itself.',
pr:['Product of Array Except Self','Candy','Trapping Rain Water','Find Pivot Index'],
code:`left = 1 @i
for i in 0..n-1: @l
  out[i] = left; left *= a[i] @l
right = 1 @m
for i in n-1..0: @r
  out[i] *= right; right *= a[i] @r
return out @e`,
v:{k:'arr'}},

{id:'rotated-search',n:'Search a rotated array',o:'O(log n) time, O(1) space',
spot:'"Sorted, then rotated at some pivot", or the minimum of a rotated array.',
hook:'Cut it anywhere and one half is still sorted. Check whether the target is inside that half.',
trap:'Use a[lo] <= a[mid] with the equals sign, for when lo and mid are the same cell.',
pr:['Search in Rotated Sorted Array','Find Minimum in Rotated Sorted Array','Search in Rotated Sorted Array II'],
code:`lo = 0, hi = n-1 @i
while lo <= hi: @m
  mid = (lo + hi) / 2 @m
  if a[mid] == target: return mid @f
  if a[lo] <= a[mid]:   # left sorted @l
    if a[lo] <= target < a[mid]: hi=mid-1 @l
    else: lo = mid+1 @l
  else:                 # right sorted @r
    if a[mid] < target <= a[hi]: lo=mid+1 @r
    else: hi = mid-1 @r`,
v:{k:'bars'}},

{id:'cyclic-sort',n:'Put each value at its index',o:'O(n) time, O(1) space',
spot:'Numbers are 1..n (or 0..n) and you need the missing, repeated or first missing one with no extra space.',
hook:'Value 3 lives at seat 3. Send everyone home, then see which seat is wrong.',
trap:'After a swap, stay on the same i. The new arrival may need to go home too.',
pr:['Missing Number','First Missing Positive','Find All Numbers Disappeared in an Array','Set Mismatch'],
code:`i = 0 @i
while i < n: @c
  home = a[i] - 1 @c
  if a[i] in 1..n and a[i] != a[home]: @w
    swap(a[i], a[home])    # stay on i @w
  else: i++ @n
first i where a[i] != i+1 @e
  -> i+1 is missing @e`,
v:{k:'arr'}},

{id:'majority-vote',n:'Majority vote',o:'O(n) time, O(1) space',
spot:'"Appears more than n/2 times" (or n/3) with constant space.',
hook:'Different numbers cancel each other out. A true majority survives.',
trap:'If a majority is not guaranteed, do a second pass to count the winner.',
pr:['Majority Element','Majority Element II'],
code:`count = 0 @i
for x in a: @r
  if count == 0: cand = x @c
  if x == cand: count++ @p
  else: count-- @m
return cand @e`,
v:{k:'arr'}},

{id:'next-permutation',n:'Next permutation',o:'O(n) time, O(1) space',
spot:'"Next greater arrangement", "next number with the same digits".',
hook:'From the right: find the dip, swap it with the next bigger one, flip the tail.',
trap:'If there is no dip, the array is fully descending. Reverse everything and stop.',
pr:['Next Permutation','Next Greater Element III','Permutation Sequence'],
code:`i = last index with a[i] < a[i+1] @i
if none: reverse(a); return @i
j = last index with a[j] > a[i] @j
swap(a[i], a[j]) @s
reverse(a[i+1..])   # smallest tail @r`,
v:{k:'bars'}},

{id:'merge-sort',n:'Merge sort: split and merge',o:'O(n log n) time, O(n) space',
spot:'"Sort without the built-in", "count inversions", "sort a linked list".',
hook:'Split until one item is left. One item is sorted. Then merge two sorted halves again and again.',
trap:'Use <= in the merge so equal items keep their order. Copy the leftovers from whichever half is not empty.',
pr:['Sort an Array','Sort List','Merge Sorted Array','Count of Smaller Numbers After Self'],
code:`sort(a): @d
  if len(a) <= 1: return a @d
  L = sort(left half) @d
  R = sort(right half) @d
  return merge(L, R) @m
merge(L, R): @m
  while both have items: @m
    take the smaller front item @m
  add whatever is left @m`,
v:{k:'net',h:180,bw:1}},

{id:'rotate-matrix',n:'Rotate a matrix',o:'O(n²) time, O(1) space',
spot:'"Rotate the image 90 degrees in place".',
hook:'Flip over the diagonal, then flip each row. Two easy moves make one hard one.',
trap:'In the first step c starts at r+1. Starting at 0 swaps everything twice and changes nothing.',
pr:['Rotate Image','Transpose Matrix','Determine Whether Matrix Can Be Obtained By Rotation'],
code:`for r in 0..n-1: @t
  for c in r+1..n-1: @t
    swap(m[r][c], m[c][r])   # transpose @t
for each row: @v
  reverse(row)               # mirror @v
# anticlockwise: reverse each column @e`,
v:{k:'grid',h:136}},

{id:'spiral-matrix',n:'Spiral walk with four walls',o:'O(rows × cols) time, O(1) space',
spot:'"Spiral order", "fill in a spiral", walking the border layer by layer.',
hook:'Walk along a wall, then push that wall in by one.',
trap:'Check the walls again before going left and before going up, or a single row is read twice.',
pr:['Spiral Matrix','Spiral Matrix II','Diagonal Traverse'],
code:`top, bottom, left, right = the 4 walls @i
while top <= bottom and left <= right: @i
  go right along top; top++ @a
  go down along right; right-- @b
  if top <= bottom: @c
    go left along bottom; bottom-- @c
  if left <= right: @d
    go up along left; left++ @d`,
v:{k:'grid',h:136}},

{id:'xor-bits',n:'XOR and bit tricks',o:'O(n) time, O(1) space',
spot:'"Every number appears twice except one", "count the 1 bits", "without extra space".',
hook:'x ^ x = 0. Pairs cancel, and the loner is left.',
trap:'It only works for even repeats. If the others appear three times, count bits per position instead.',
pr:['Single Number','Number of 1 Bits','Counting Bits','Reverse Bits'],
code:`ans = 0 @i
for x in a: ans ^= x @x
return ans @e
# x & 1        last bit @n
# x >> 1       drop the last bit @n
# x & (x - 1)  remove the lowest 1 @n
# 1 << k       a 1 at position k @n`,
v:{k:'arr'}},

{id:'fast-power',n:'Fast power: halve the exponent',o:'O(log n) time, O(1) space',
spot:'"Implement pow(x, n)", or any repeated step you could square instead.',
hook:'Square the base, halve the exponent. When the exponent is odd, take one copy into the answer.',
trap:'For negative n use 1/x and -n. In Java or Go, widen the type first, because -(-2^31) overflows.',
pr:['Pow(x, n)','Super Pow','Count Good Numbers'],
code:`ans = 1 @i
while n > 0: @c
  if n is odd: ans *= x @o
  x *= x @s
  n = n / 2     # round down @s
return ans @e`,
v:{k:'arr',noi:1}}
);

STR.push({id:'digit-carry',n:'Digit by digit with a carry',o:'O(n) time, O(n) space',
spot:'"Add two strings", "add binary", "plus one", "multiply strings": numbers too big for an int.',
hook:'Do it like in school: from the right, write one digit, carry the rest.',
trap:'Keep looping while a carry is left. 99 + 1 needs a third digit.',
pr:['Add Strings','Add Binary','Plus One','Multiply Strings','Add Two Numbers'],
code:`i = len(a)-1, j = len(b)-1, carry = 0 @i
while i >= 0 or j >= 0 or carry: @w
  sum = carry + a[i] + b[j] # or 0 @a
  out.add(sum % 10) @o
  carry = sum / 10           # round down @o
  i--, j-- @o
return reverse(out) @e`,
v:{k:'arr',noi:1}});

LST.push(
{id:'lru-cache',n:'LRU cache: map plus two-way list',o:'O(1) per get and put',
spot:'"Design a cache", "least recently used", O(1) for both reading and removing.',
hook:'The map finds it, the list ranks it. Touch something and it moves to the front.',
trap:'Store the key inside the node too. When you evict from the back you must delete that key from the map.',
pr:['LRU Cache','LFU Cache','Design Browser History'],
code:`get(key): @g
  if key not in map: return -1 @x
  remove(node); addFront(node) @g
  return node.val @g
put(key, val): @p
  if key in map: remove(map[key]) @p
  map[key] = addFront(new Node) @p
  if map.size > capacity: @v
    old = tail.prev; remove(old) @v
    delete map[old.key] @v`,
v:{k:'net',h:104}},

{id:'copy-random',n:'Copy with a map from old to new',o:'O(n) time, O(n) space',
spot:'"Deep copy" of anything whose pointers can go anywhere: random pointers, graphs.',
hook:'First make every copy. Then wire them, using the map as a translator.',
trap:'Never let a copy point at an original. Every pointer you set must go through the map.',
pr:['Copy List with Random Pointer','Clone Graph'],
code:`copy = {null: null} @i
for each node: @n
  copy[node] = new Node(node.val) @n
for each node: @w
  copy[node].next = copy[node.next] @w
  copy[node].random = copy[node.random] @r
return copy[head] @e`,
v:{k:'net',h:206,dir:1}}
);

TREE.push(
{id:'two-trees',n:'Walk two trees together',o:'O(n) time, O(height) space',
spot:'"Same tree", "symmetric", "subtree of another tree", "merge two trees".',
hook:'Two fingers, one on each tree. They always make the same move.',
trap:'Handle null first. Both null is a match, only one null is not.',
pr:['Same Tree','Symmetric Tree','Subtree of Another Tree','Merge Two Binary Trees'],
code:`same(a, b): @c
  if a and b are both null: return true @n
  if only one is null: return false @n
  if a.val != b.val: return false @x
  return same(a.left, b.left) @c
     and same(a.right, b.right) @c
# mirror: a.left with b.right @m
# subtree: call same at every node @m`,
v:{k:'net',h:180}},

{id:'build-tree',n:'Build a tree from two orders',o:'O(n) time, O(n) space',
spot:'"Construct from preorder and inorder", or postorder and inorder.',
hook:'Preorder tells you who the root is. Inorder tells you who is on its left and right.',
trap:'Put inorder positions in a map first, or finding the root each time makes it O(n²). Build left before right.',
pr:['Construct Binary Tree from Preorder and Inorder Traversal','Construct Binary Tree from Inorder and Postorder Traversal','Convert Sorted Array to Binary Search Tree'],
code:`next = 0; where = {value: inorder index} @i
build(lo, hi):         # inorder range @b
  if lo > hi: return null @b
  root = preorder[next]; next++ @b
  mid = where[root] @s
  root.left = build(lo, mid-1) @s
  root.right = build(mid+1, hi) @s
  return root @b`,
v:{k:'net',h:178}}
);

const DE=[['A','B',4],['A','C',1],['B','C',2],['B','D',5],['C','E',7],['D','E',1],['D','F',3],['E','F',6]],DPOS={A:[36,104],B:[130,42],C:[130,166],D:[236,42],E:[236,166],F:[322,104]};
GR.push(
{id:'bipartite',n:'Two-colouring (bipartite)',o:'O(V + E) time, O(V) space',
spot:'"Split into two groups so that no two enemies are together", "is it bipartite".',
hook:'Give every neighbour the opposite colour. If a neighbour already has yours, it is impossible.',
trap:'The graph may have several parts, so start again from every uncoloured node.',
pr:['Is Graph Bipartite?','Possible Bipartition','Flower Planting With No Adjacent'],
code:`for each node with no colour: @i
  colour[node] = 0; queue = [node] @i
  while queue: @p
    u = queue.popFront() @p
    for v in adj[u]: @n
      if v has no colour: @n
        colour[v] = 1 - colour[u]; push v @n
      elif colour[v] == colour[u]: @k
        return false     # odd cycle @k
return true @e`,
v:{k:'net',h:200}},

{id:'mst-kruskal',n:'Cheapest way to connect all',o:'O(E log E) time, O(V) space',
spot:'"Minimum cost to connect all points / cities". You need everything joined, not a path between two.',
hook:'Take the cheapest edge every time, unless it joins two nodes that are already connected.',
trap:'This is not shortest path. Stop after n-1 edges. If you get fewer, the graph was not connected.',
pr:['Min Cost to Connect All Points','Connecting Cities With Minimum Cost','Optimize Water Distribution in a Village'],
code:`sort edges by weight @i
total = 0, used = 0 @i
for (w, u, v) in edges: @t
  if union(u, v):   # different groups @t
    total += w; used++ @t
  else: skip          # would make a loop @k
  if used == n-1: break @e
return total @e`,
v:{k:'net',h:206}},

{id:'bellman-ford',n:'Cheapest path with at most K stops',o:'O(K · E) time, O(V) space',
spot:'"Cheapest within K stops", or edges with negative weights.',
hook:'Each round allows one more edge. After K+1 rounds you have used at most K stops.',
trap:'Read from last round\'s copy, not the array you are writing, or one round can use several edges.',
pr:['Cheapest Flights Within K Stops','Network Delay Time'],
code:`dist[all] = inf, dist[src] = 0 @i
repeat K+1 times: @c
  next = copy of dist @c
  for (u, v, w) in edges: @r
    if dist[u] + w < next[v]: @r
      next[v] = dist[u] + w @r
  dist = next @d
return dist[dst] @e`,
v:{k:'net',h:178,dir:1}}
);

const HEAP=[
{id:'two-heaps',n:'Two heaps for the median',o:'O(log n) to add, O(1) to read',
spot:'"Median of a stream", "sliding window median", anything that needs the middle at all times.',
hook:'The small half keeps its biggest on top. The big half keeps its smallest on top. The middle is between them.',
trap:'Always push through the other heap first, then rebalance. That keeps both halves correct with a single size check.',
pr:['Find Median from Data Stream','Sliding Window Median','IPO'],
code:`low = maxHeap()     # smaller half @i
high = minHeap()    # bigger half @i
add(x): @a
  low.push(x); high.push(low.pop()) @a
  if high.size > low.size: @b
    low.push(high.pop()) @b
median: @m
  low.top if low is bigger @m
  else (low.top + high.top) / 2 @m`,
v:{k:'arr',noi:1}},

{id:'k-way-merge',n:'K-way merge',o:'O(n log k) time, O(k) space',
spot:'"Merge k sorted lists", "kth smallest in a sorted matrix", "newest posts from everyone you follow".',
hook:'Only the front of each list can be next. Keep those fronts in a min-heap.',
trap:'Store which list each value came from, so you know where to take the next one.',
pr:['Merge k Sorted Lists','Kth Smallest Element in a Sorted Matrix','Find K Pairs with Smallest Sums','Design Twitter'],
code:`heap = first item of every list @i
while heap: @p
  (val, list) = heap.popMin() @p
  out.add(val) @p
  if list has another item: @n
    heap.push(its next item) @n
return out @e`,
v:{k:'grid',h:136}},

{id:'greedy-heap',n:'Always take the biggest',o:'O(n log n) time, O(n) space',
spot:'"Repeatedly take the largest", "schedule tasks with a cooldown", "rearrange so no two are equal".',
hook:'When every step wants the current maximum and the values keep changing, that is a max-heap.',
trap:'Python only has a min-heap. Push negative values and flip the sign when you pop.',
pr:['Last Stone Weight','Task Scheduler','Reorganize String','Hand of Straights'],
code:`heap = maxHeap(stones) @i
while heap.size > 1: @p
  a = heap.popMax() @p
  b = heap.popMax() @p
  if a != b: heap.push(a - b) @q
return heap.top or 0 @e`,
v:{k:'arr',noi:1}},

{id:'meeting-rooms',n:'Meeting rooms: how many at once',o:'O(n log n) time, O(n) space',
spot:'"Minimum number of rooms / platforms / servers", "maximum overlap at any time".',
hook:'The heap holds end times. If the earliest one is over, reuse that room.',
trap:'Ends at 5 and starts at 5 usually do not clash, so use <=. Read the question to be sure.',
pr:['Meeting Rooms II','Car Pooling','My Calendar II','Meeting Rooms'],
code:`sort meetings by start @i
ends = minHeap() @i
for (s, e) in meetings: @r
  if ends and ends.top <= s: @f
    ends.pop()       # a room is free @f
  ends.push(e) @n
return ends.size     # rooms needed @e`,
v:{k:'iv',h:156}},

{id:'sort-by-end',n:'Keep the most intervals',o:'O(n log n) time, O(1) space',
spot:'"Remove the fewest so none overlap", "attend the most meetings", "fewest arrows".',
hook:'Always keep the one that finishes first. It leaves the most room for the rest.',
trap:'Sort by end, not by start. A long early meeting would block everything.',
pr:['Non-overlapping Intervals','Minimum Number of Arrows to Burst Balloons','Maximum Length of Pair Chain'],
code:`sort intervals by end @i
last = -inf, keep = 0 @i
for (s, e) in intervals: @r
  if s >= last: @k
    keep++; last = e @k
  else: skip        # overlaps @x
removed = n - keep @e`,
v:{k:'iv',h:196}},

{id:'furthest-reach',n:'Greedy: furthest reach',o:'O(n) time, O(1) space',
spot:'"Can you reach the end", "fewest jumps", "split into the most parts".',
hook:'Do not plan the jumps. Just track the furthest cell anyone could have reached so far.',
trap:'If i is beyond reach, you are stuck. For fewest jumps, add one each time you pass the end of the current jump.',
pr:['Jump Game','Jump Game II','Partition Labels','Video Stitching'],
code:`reach = 0 @i
for i in 0..n-1: @r
  if i > reach: return false   # stuck @x
  reach = max(reach, i + a[i]) @m
return true @e`,
v:{k:'arr'}}
];

const DPL=[
{id:'dp-take-skip',n:'Take it or skip it',o:'O(n) time, O(1) space',
spot:'"Maximum without picking neighbours", "number of ways to climb", each step has two choices.',
hook:'At every item there are two futures: take it plus the best from two back, or skip it.',
trap:'Say what best[i] means in one sentence before coding. For counting ways, use + in place of max.',
pr:['Climbing Stairs','House Robber','House Robber II','Decode Ways'],
code:`two = 0, one = 0  # best up to i-2, i-1 @i
for x in a: @r
  take = two + x @c
  skip = one @c
  two = one @u
  one = max(take, skip) @u
return one @e`,
v:{k:'arr'}},

{id:'dp-coin-change',n:'Coin change: use items again',o:'O(amount × coins) time, O(amount) space',
spot:'"Fewest coins", "number of ways to make", "can this word be split" and items can be reused.',
hook:'The last coin was one of these. Try each, and look up the answer for what is left.',
trap:'Start with infinity, not 0. To count combinations, put the coin loop outside.',
pr:['Coin Change','Coin Change II','Perfect Squares','Word Break'],
code:`dp[0] = 0, dp[1..amount] = inf @i
for amt in 1..amount: @r
  for c in coins: @t
    if c <= amt: @t
      dp[amt] = min(dp[amt], 1 + dp[amt-c]) @t
return dp[amount], or -1 if inf @e`,
v:{k:'arr',noi:1}},

{id:'dp-grid-paths',n:'Paths in a grid',o:'O(rows × cols) time and space',
spot:'"How many ways to reach the corner", "minimum path sum", moving only right and down.',
hook:'You arrived from above or from the left. Add them, or take the smaller one.',
trap:'Fill the first row and first column first, since they have only one way in. A blocked cell is 0.',
pr:['Unique Paths','Unique Paths II','Minimum Path Sum','Triangle'],
code:`first row = 1, first column = 1 @i
for r in 1..rows-1: @f
  for c in 1..cols-1: @f
    dp[r][c] = dp[r-1][c] + dp[r][c-1] @f
return dp[last][last] @e
# min path sum: cell + min(up, left) @n`,
v:{k:'grid',h:136}},

{id:'dp-subset-sum',n:'Subset sum: use items once',o:'O(n × target) time, O(target) space',
spot:'"Split into two equal halves", "can some of these add up to", each item used at most once.',
hook:'For each number, every sum you could already make can also be made that much bigger.',
trap:'Go through the sums from high to low. Low to high would use the same number twice.',
pr:['Partition Equal Subset Sum','Target Sum','Last Stone Weight II','Ones and Zeroes'],
code:`dp[0] = true, all others false @i
for x in nums: @x
  for t in target..x:     # downwards! @x
    dp[t] = dp[t] or dp[t-x] @x
return dp[target] @e`,
v:{k:'arr',noi:1}},

{id:'dp-two-strings',n:'Two strings, one table',o:'O(n × m) time and space',
spot:'"Longest common subsequence", "edit distance", comparing two strings when skipping is allowed.',
hook:'Same letter: go diagonal and add one. Different: take the better of up and left.',
trap:'Make the table one bigger on both sides. The extra row and column stand for the empty string.',
pr:['Longest Common Subsequence','Edit Distance','Delete Operation for Two Strings','Interleaving String'],
code:`dp = table of 0s, (n+1) x (m+1) @i
for i in 1..n: @r
  for j in 1..m: @r
    if a[i-1] == b[j-1]: @s
      dp[i][j] = diagonal + 1 @s
    else: @d
      dp[i][j] = max(up, left) @d
return dp[n][m] @e`,
v:{k:'grid',h:216}},

{id:'dp-increasing',n:'Longest increasing subsequence',o:'O(n²) time, O(n) space',
spot:'"Longest increasing", "longest chain", items must stay in order but can be skipped.',
hook:'Each item asks everyone smaller before it: how long is your chain? Then adds itself.',
trap:'The answer is the max of all dp values, not the last one. A faster O(n log n) version uses binary search.',
pr:['Longest Increasing Subsequence','Number of Longest Increasing Subsequence','Russian Doll Envelopes'],
code:`dp = [1] * n     # chain ending at i @i
for i in 1..n-1: @r
  for j in 0..i-1: @r
    if a[j] < a[i]: @c
      dp[i] = max(dp[i], dp[j] + 1) @c
return max(dp) @e`,
v:{k:'arr'}}
];

/* ---------- order of stations on each line ---------- */
{const all=Object.fromEntries(ARR.map(p=>[p.id,p]));HEAP.unshift(all['top-k']);HEAP.splice(4,0,all['merge-intervals']);
ARR.splice(0,ARR.length,...['hash-lookup','opposite-ends','read-write','three-way','fixed-window','variable-window','prefix-sum','prefix-suffix','kadane','binary-search','rotated-search','search-answer','monotonic-stack','monotonic-deque','cyclic-sort','majority-vote','next-permutation','merge-sort','rotate-matrix','spiral-matrix','xor-bits','fast-power'].map(i=>all[i]));
all['merge-intervals'].pr=['Merge Intervals','Insert Interval','Meeting Rooms','Interval List Intersections'];
GR.find(p=>p.id==='dijkstra').pr=['Network Delay Time','Path With Minimum Effort','Swim in Rising Water','Path with Maximum Probability']}
const DES=[
{id:'time-window-queue',n:'Queue of timestamps',o:'O(1) average per call, O(limit) space',
spot:'"Rate limiter", "hits in the last 5 minutes", "recent calls", any rolling time window.',
hook:'It is a sliding window where the clock moves R. Drop what is too old, then count what is left.',
trap:'Clean up before you count. And decide whether an event exactly one window old still counts.',
pr:['Design Hit Counter','Number of Recent Calls','Logger Rate Limiter'],
code:`allow(now): @a
  while q and q.front <= now - window: @o
    q.popFront()         # expired @o
  if q.size >= limit: return false @x
  q.push(now) @p
  return true @p`,
v:{k:'arr',noi:1}},

{id:'array-plus-map',n:'Array plus map: delete in O(1)',o:'O(1) average for everything',
spot:'"Insert, delete and get random in O(1)", or removing from the middle of an array quickly.',
hook:'Do not leave a hole. Move the last item into it, then pop the end.',
trap:'Update the moved item\'s index in the map, before you delete the removed key.',
pr:['Insert Delete GetRandom O(1)','Insert Delete GetRandom O(1) - Duplicates allowed'],
code:`insert(x): @i
  pos[x] = arr.size; arr.push(x) @i
remove(x): @f
  i = pos[x], last = arr.back @f
  arr[i] = last; pos[last] = i @m
  arr.pop(); delete pos[x] @d
random(): @r
  return arr[random index] @r`,
v:{k:'arr'}},

{id:'time-map',n:'Versioned key-value store',o:'O(1) set, O(log n) get',
spot:'"Value of this key at time t", "snapshot", "history of prices".',
hook:'Each key keeps a list that is already sorted by time. Binary search for the last one that is not too new.',
trap:'You want the last time <= t, so find the first time > t and step back one. If there is none before it, return empty.',
pr:['Time Based Key-Value Store','Snapshot Array','Design Underground System'],
code:`set(key, value, t): @s
  store[key].add((t, value)) @s
get(key, t): @g
  list = store[key]; lo = 0, hi = list.size @g
  while lo < hi: @m
    mid = (lo + hi) / 2 @m
    if list[mid].time <= t: lo = mid+1 @l
    else: hi = mid @h
  return list[lo-1].value  # if lo > 0 @e`,
v:{k:'arr',x:1}},

{id:'min-stack',n:'Stack that knows its minimum',o:'O(1) for every call',
spot:'"Get the min / max in O(1)", "undo", or a structure that must answer about its whole history.',
hook:'Next to each item, write the minimum at that moment. Popping then restores the old answer by itself.',
trap:'Push onto both stacks every time and pop from both. Then they can never get out of step.',
pr:['Min Stack','Max Stack','Implement Queue using Stacks'],
code:`push(x): @p
  stack.push(x) @p
  mins.push(min(x, mins.top))  # or x @p
pop(): @o
  stack.pop(); mins.pop() @o
getMin(): @g
  return mins.top @g`,
v:{k:'arr',noi:1}}
];
/* Stacks and queues line, tries line. */
const pad=(x,n)=>[...x,...Array(Math.max(0,n-x.length)).fill('')];
const STK=[
{id:'expression-stack',n:'Evaluate an expression',o:'O(n) time, O(n) space',
spot:'"Reverse Polish notation", "basic calculator", anything with operators that must wait for their numbers.',
hook:'Numbers wait on the stack. An operator takes the last two and puts one back.',
trap:'The first one popped is the right-hand side. It is a - b, where b came off first.',
pr:['Evaluate Reverse Polish Notation','Basic Calculator II','Basic Calculator'],
code:`stack = [] @i
for t in tokens: @r
  if t is a number: stack.push(t) @p
  else: @o
    b = stack.pop()    # right side first @o
    a = stack.pop() @o
    stack.push(a t b) @o
return stack.top @e
# normal 3+2*2: push +3 and +2, let * @n
# change the top at once, sum at the end @n`,
v:{k:'arr',noi:1}},

{id:'decode-stack',n:'Save and restore on a stack',o:'O(output length) time and space',
spot:'"Decode 3[a2[c]]", nested folders or formulas: you stop one job, do an inner one, then come back.',
hook:'At "[" put your work on the shelf. At "]" take it back and glue the new part on.',
trap:'Numbers can have several digits, so use num = num * 10 + digit. Reset both cur and num after a push.',
pr:['Decode String','Simplify Path','Number of Atoms','Mini Parser'],
code:`cur = "", num = 0, stack = [] @i
for ch in s: @r
  if ch is a digit: num = num*10 + ch @d
  elif ch == "[": @o
    stack.push((cur, num)) @o
    cur = "", num = 0 @o
  elif ch == "]": @c
    (before, k) = stack.pop() @c
    cur = before + cur * k @c
  else: cur += ch @l
return cur @e`,
v:{k:'arr',noi:1}},

{id:'collision-stack',n:'Survivors on a stack',o:'O(n) time, O(n) space',
spot:'"Collide", "remove adjacent duplicates", "remove k digits": a new item can wipe out earlier ones.',
hook:'The newcomer fights the top. It keeps fighting until it loses or nobody is left to fight.',
trap:'One newcomer can remove many, so use while. A clash only happens when the top goes right and the new one goes left.',
pr:['Asteroid Collision','Remove All Adjacent Duplicates In String','Remove K Digits','Removing Stars From a String'],
code:`stack = [] @i
for x in items:   # + goes right, - left @r
  alive = true @r
  while alive and x < 0 and stack.top > 0: @w
    if stack.top < -x: stack.pop() @w
    elif stack.top == -x: @q
      stack.pop(); alive = false @q
    else: alive = false @d
  if alive: stack.push(x) @p
return stack @e`,
v:{k:'arr',noi:1}},

{id:'histogram-stack',n:'Largest rectangle',o:'O(n) time, O(n) space',
spot:'"Largest rectangle in a histogram", "maximal rectangle of 1s", "sum of subarray minimums".',
hook:'When a shorter bar arrives, taller ones can no longer grow. Pop each and measure it.',
trap:'The width runs from the new top of the stack to i, not from the popped index. Add a 0 at the end to flush the stack.',
pr:['Largest Rectangle in Histogram','Maximal Rectangle','Sum of Subarray Minimums','Trapping Rain Water'],
code:`h.add(0); stack = []; best = 0 @i
for i in 0..len(h)-1: @r
  while stack and h[stack.top] >= h[i]: @w
    tall = h[stack.pop()] @w
    left = stack.top, or -1 if empty @w
    best = max(best, tall * (i-left-1)) @w
  stack.push(i) @p
return best @e`,
v:{k:'bars'}},

{id:'iterative-inorder',n:'Tree walk with your own stack',o:'O(n) time, O(height) space',
spot:'"Without recursion", "BST iterator", or stopping early at the kth node.',
hook:'Slide left all the way, pop one, step right once. Repeat.',
trap:'The outer loop needs both checks: cur or stack. With only one of them it stops too early.',
pr:['Binary Search Tree Iterator','Binary Tree Inorder Traversal','Kth Smallest Element in a BST','Binary Tree Preorder Traversal'],
code:`stack = [], cur = root @i
while cur or stack: @w
  while cur:             # slide left @l
    stack.push(cur) @l
    cur = cur.left @l
  cur = stack.pop() @p
  visit(cur) @p
  cur = cur.right        # step right once @r`,
v:{k:'net',h:200}},

{id:'queue-two-stacks',n:'Queue from two stacks',o:'O(1) average per call, O(n) space',
spot:'"Implement a queue using stacks", or turning last-in-first-out into first-in-first-out.',
hook:'Pour one stack into the other and the order flips. The oldest is now on top.',
trap:'Pour only when the outbox is empty. If you pour earlier, new items land on top of older ones.',
pr:['Implement Queue using Stacks','Implement Stack using Queues'],
code:`push(x): inbox.push(x) @p
pop(): @o
  if outbox is empty: @t
    while inbox has items: @t
      outbox.push(inbox.pop()) @t
  return outbox.pop() @o`,
v:{k:'arr',noi:1}},

{id:'circular-queue',n:'Circular queue (ring buffer)',o:'O(1) per call, O(capacity) space',
spot:'"Fixed-size queue", "moving average of the last n", a buffer that must not grow.',
hook:'When you reach the end of the array, walk back in through the front. That is what % does.',
trap:'When head and next are the same slot, is it full or empty? Keep a count and you never have to guess.',
pr:['Design Circular Queue','Design Circular Deque','Moving Average from Data Stream'],
code:`buf = array of size cap @i
head = 0, count = 0 @i
push(x): @p
  if count == cap: return false @f
  buf[(head + count) % cap] = x @p
  count++ @p
pop(): @o
  if count == 0: return none @o
  x = buf[head] @o
  head = (head + 1) % cap; count-- @o
  return x @o`,
v:{k:'arr'}}
];

/* tries: node keys are prefixes, '' is the root */
const trieSt=(pos,end)=>(c={},x={},e={})=>({pos,E:Object.keys(pos).filter(k=>k).map(k=>[k.slice(0,-1),k]),tx:Object.fromEntries(Object.keys(pos).map(k=>[k,k?k.at(-1):'root'])),nl:Object.fromEntries(end.map(k=>[k,'end'])),c:{...cls(end,'win'),...c},e,...x});
const path=w=>cls(rng(1,w.length).map(i=>w.slice(0,i-1)+'-'+w.slice(0,i)),'cur');
const TRI=[
{id:'trie-suggest',n:'Autocomplete from a prefix',o:'O(prefix + size of the part below it)',
spot:'"Suggest as I type", "all words starting with", "top 3 matches".',
hook:'Walk down to where the prefix ends. Everything below that node is a suggestion.',
trap:'If the prefix itself is a word, include it. Visit children in a to z order and the results come out sorted.',
pr:['Search Suggestions System','Design Search Autocomplete System','Implement Trie (Prefix Tree)'],
code:`suggest(prefix): @w
  node = root @w
  for ch in prefix: @w
    if ch not in node.kids: return [] @w
    node = node.kids[ch] @w
  collect(node, prefix) @c
collect(node, word): @c
  if node.end: out.add(word) @a
  for ch in node.kids, a to z: @c
    collect(node.kids[ch], word + ch) @c`,
v:{k:'net',h:220,lab:'r'}},

{id:'trie-wildcard',n:'Search with a wildcard',o:'O(word) with no dots, O(26^dots · word) worst case',
spot:'"Search where . matches any letter", "one letter may differ".',
hook:'A normal letter has one road. A dot means: try every road until one works.',
trap:'Do not return the first child\'s false. Only give up after every child has failed.',
pr:['Design Add and Search Words Data Structure','Implement Magic Dictionary'],
code:`find(node, i): @c
  if i == len(word): return node.end @e
  if word[i] == ".": @d
    for kid in node.kids: @d
      if find(kid, i+1): return true @d
    return false @x
  if word[i] not in node.kids: @n
    return false @n
  return find(node.kids[word[i]], i+1) @c`,
v:{k:'net',h:192,lab:'r'}},

{id:'trie-prefix-match',n:'Shortest or longest prefix',o:'O(word length) per lookup',
spot:'"Replace words with their root", "which rule matches this path", routing tables, phone codes.',
hook:'Walk the word down the trie. First end flag is the shortest match, last end flag is the longest.',
trap:'For the longest match, remember the last end you passed. The walk often runs on and then falls off.',
pr:['Replace Words','Longest Word in Dictionary','Longest Common Prefix'],
code:`match(word): @i
  node = root, last = none @i
  for i, ch in word: @w
    if ch not in node.kids: break @x
    node = node.kids[ch] @w
    if node.end: @e
      last = word[0..i] @e
      # shortest wanted? return it here @e
  return last @r`,
v:{k:'net',h:176}},

{id:'trie-counts',n:'Count words by prefix',o:'O(word length) per call',
spot:'"How many words start with", "sum of values with this prefix", or a trie that must support delete.',
hook:'Every word leaves a footprint on each node it walks over. The footprints are the count.',
trap:'Keep two numbers: pass (walked over) and ends (stopped here). To delete, walk the same path and subtract.',
pr:['Map Sum Pairs','Sum of Prefix Scores of Strings','Implement Trie II (Prefix Tree)'],
code:`insert(word): @i
  node = root @i
  for ch in word: @i
    node = node.kids[ch]  # create if new @i
    node.pass++ @i
  node.ends++ @e
countPrefix(p): @c
  walk down p, 0 if it breaks @c
  return node.pass @c
erase(word): @d
  same walk, pass--, then ends-- @d`,
v:{k:'net',h:192,lab:'r'}},

{id:'trie-bits',n:'Bit trie for maximum XOR',o:'O(n × bits) time and space',
spot:'"Maximum XOR of two numbers", "maximum XOR with a limit".',
hook:'XOR wants opposites. At every bit take the opposite road if it exists.',
trap:'Start from the highest bit, and store every number with the same number of bits, zeros in front included.',
pr:['Maximum XOR of Two Numbers in an Array','Maximum XOR With an Element From Array'],
code:`insert every number, high bit first @i
best(x): @q
  node = root, ans = 0 @q
  for bit from high to low: @o
    b = that bit of x @o
    if (1-b) in node.kids:   # opposite @o
      ans += 1 << bit @o
      node = node.kids[1-b] @o
    else: node = node.kids[b] @s
  return ans @e`,
v:{k:'net',h:214,lab:'r'}}
];

/* move the stations that were on other lines */
{const take=(L,id)=>L.splice(L.findIndex(p=>p.id===id),1)[0];
const mono=take(ARR,'monotonic-stack'),deq=take(ARR,'monotonic-deque'),br=take(STR,'bracket-stack'),mn=take(DES,'min-stack'),tr=take(STR,'trie');
const g=i=>STK.find(p=>p.id===i);
STK.splice(0,STK.length,br,mn,g('expression-stack'),g('decode-stack'),g('collision-stack'),mono,g('histogram-stack'),g('iterative-inorder'),g('queue-two-stacks'),g('circular-queue'),deq);
TRI.unshift(tr);
br.pr=['Valid Parentheses','Minimum Remove to Make Valid Parentheses','Minimum Add to Make Parentheses Valid','Longest Valid Parentheses'];br.spot='Brackets, tags, nested structure, or the newest thing must close first.';
mono.pr=['Daily Temperatures','Next Greater Element I','Online Stock Span','Car Fleet'];
mn.pr=['Min Stack','Max Stack','Maximum Frequency Stack'];
tr.pr=['Implement Trie (Prefix Tree)','Longest Word in Dictionary','Design Add and Search Words Data Structure','Index Pairs of a String']}
/* Backtracking line: every diagram runs the real search and shows choose, explore, undo. */
/* A decision tree that grows as the search walks it. at = finished nodes, on = current path. */
function walker(pos,s,extra){const seen=[],path=[],D=new Set,G=new Set,X=new Set,E=[],tx={};
 const st=(u,k)=>({pos,nodes:[...seen],E:E.map(e=>[...e]),tx:{...tx},c:{...cls([...D],'done'),...cls([...X],'wait'),...cls(path,'win'),...cls([...G],'good'),...(u!=null&&{[u]:k||'cur'})},e:cls(path.slice(1).map((v,i)=>path[i]+'-'+v),'cur'),t:extra()});
 return{enter(u,label,w){if(path.length)E.push([path.at(-1),u,w||'']);seen.push(u);path.push(u);tx[u]=label},leave(k){const u=path.pop();(k==='good'?G:k==='wait'?X:D).add(u);return path.at(-1)},say(l,t,k,u){s(l,t,st(u===undefined?path.at(-1):u,k))},done(l,t){s(l,t,st(null))}}}
const br_=x=>'{'+x.join(' ')+'}';
const BT=[
{id:'bt-subsets',n:'Take or skip: all subsets',o:'O(n · 2^n) time, O(n) depth',
spot:'"All subsets", "every combination", "power set": each item is either in or out.',
hook:'Choose, explore, undo. At every item the road splits in two: with it, and without it.',
trap:'Save a copy of path, not path itself. There is only one path list, and it keeps changing after you save it.',
pr:['Subsets','Subsets II','Letter Combinations of a Phone Number','Letter Case Permutation'],
code:`go(i): @g
  if i == n: @a
    out.add(copy of path); return @a
  path.push(a[i])     # choose @c
  go(i+1)             # explore @c
  path.pop()          # undo @u
  go(i+1)             # now without it @k`,
v:{k:'net',h:206}},

{id:'bt-permutations',n:'Pick any unused: all orders',o:'O(n · n!) time, O(n) depth',
spot:'"All permutations", "every order", "arrange": all items are used and the order matters.',
hook:'Fill the seats one by one. At each seat try everyone who is not sitting yet.',
trap:'Undo both things: path and used. Forgetting one is the most common bug here.',
pr:['Permutations','Permutations II','Beautiful Arrangement'],
code:`go(): @g
  if path.size == n: @a
    out.add(copy of path); return @a
  for x in a: @f
    if used[x]: continue @f
    used[x] = true; path.push(x) # choose @c
    go() @c
    path.pop(); used[x] = false  # undo @u`,
v:{k:'net',h:206}},

{id:'bt-combination-sum',n:'Combinations with pruning',o:'Exponential, but pruning cuts most of it',
spot:'"All combinations that add up to", "split the string in every valid way": you choose from a start position on.',
hook:'Carry what is left. Zero means success. Too big means cut the branch.',
trap:'Pass i to reuse the same item, or i+1 to use it once. The start index is what stops 2,3 and 3,2 from both appearing.',
pr:['Combination Sum','Combination Sum II','Combinations','Palindrome Partitioning'],
code:`sort a first @g
go(start, left): @g
  if left == 0: @a
    out.add(copy of path); return @a
  for i in start..n-1: @f
    if a[i] > left: break   # prune @x
    path.push(a[i])         # choose @c
    go(i, left - a[i])      # i: may reuse @c
    path.pop()              # undo @u`,
v:{k:'net',h:206}},

{id:'bt-parentheses',n:'Build only valid strings',o:'Proportional to the number of answers · n',
spot:'"Generate all valid ...", where a rule tells you early that a string can never work.',
hook:'Never build a bad one. Add "(" while you have some left, add ")" only if one is open.',
trap:'The rule for ")" is close < open, not close < n. That one check keeps every string valid.',
pr:['Generate Parentheses','Restore IP Addresses','Letter Tile Possibilities'],
code:`go(open, close): @g
  if path.size == 2*n: @a
    out.add(path); return @a
  if open < n: @o
    path.push("("); go(open+1, close) @o
    path.pop() @u
  if close < open: @c
    path.push(")"); go(open, close+1) @c
    path.pop() @u`,
v:{k:'net',h:262}},

{id:'bt-n-queens',n:'Place, check, take back',o:'O(n!) time, O(n) space',
spot:'"N queens", "solve the sudoku", "colour the map": put pieces down one at a time under rules.',
hook:'One queen per row. If a row has no safe square, the mistake is in a row above, so go back.',
trap:'Do not rescan the board. Three sets give O(1) checks: column, r-c for one diagonal, r+c for the other.',
pr:['N-Queens','N-Queens II','Sudoku Solver'],
code:`place(r): @g
  if r == n: return true @a
  for c in 0..n-1: @f
    if c in cols or r-c in d1 or r+c in d2: @x
      continue            # attacked @x
    add c, r-c, r+c       # choose @c
    if place(r+1): return true @c
    remove c, r-c, r+c    # undo @u
  return false            # dead end @d`,
v:{k:'grid',h:176}},

{id:'bt-word-grid',n:'Search a word in a grid',o:'O(cells · 3^length) time, O(length) depth',
spot:'"Word search", "does this path exist in the board", and a cell cannot be used twice in one path.',
hook:'Step on a cell, cover it, try the neighbours. If all fail, uncover it and step back.',
trap:'Island DFS leaves its marks. Here you must put the letter back, because another path may need that cell.',
pr:['Word Search','Word Search II','Path with Maximum Gold','Unique Paths III'],
code:`find(r, c, k): @g
  if k == word.size: return true @a
  if outside or grid[r][c] != word[k]: @x
    return false @x
  grid[r][c] = "#"         # cover @c
  ok = find(4 neighbours, k+1) @c
  grid[r][c] = word[k]     # uncover @u
  return ok @u
# many words: walk a trie alongside @n`,
v:{k:'grid',h:136}}
];

DPL.unshift({id:'dp-memo',n:'From recursion to DP',o:'O(n) time, down from O(2^n)',
spot:'You wrote the recursion and it is correct but slow, because it solves the same thing again and again.',
hook:'Write the recursion first. Then add a notebook: if it is in the notebook, do not work it out again.',
trap:'The memo key must hold everything the answer depends on. If a second parameter changes the answer, it goes in the key too.',
pr:['Climbing Stairs','Fibonacci Number','N-th Tribonacci Number','Min Cost Climbing Stairs'],
code:`ways(n): @g
  if n <= 1: return 1 @b
  if n in memo: return memo[n]  # known! @h
  memo[n] = ways(n-1) + ways(n-2) @c
  return memo[n] @r
# same thing without recursion: @t
# dp[0] = dp[1] = 1 @t
# for i in 2..n: dp[i] = dp[i-1] + dp[i-2] @t`,
v:{k:'net',h:250}});
/* The last four stations. */
{const after=(L,id,p)=>L.splice(L.findIndex(x=>x.id===id)+1,0,p);
after(ARR,'read-write',{id:'rotate-array',n:'Rotate with three reversals',o:'O(n) time, O(1) space',
spot:'"Rotate the array by k", "shift everything to the right", "reverse the words", with no extra array.',
hook:'Reverse all of it, then reverse each part. Three flips and it is done.',
trap:'Do k = k % n first. With k bigger than n, the reversals would run off the end.',
pr:['Rotate Array','Rotate List','Reverse Words in a String','Reverse String II'],
code:`k = k % n @i
reverse(0, n-1)     # everything @a
reverse(0, k-1)     # the first k @b
reverse(k, n-1)     # the rest @c
reverse(L, R): @s
  while L < R: @s
    swap(a[L], a[R]); L++, R-- @s`,v:{k:'arr'}});
after(ARR,'prefix-suffix',{id:'difference-array',n:'Range updates (difference array)',o:'O(n + updates) time, O(n) space',
spot:'"Add v to everything from l to r", many times, and only the final values matter. Bookings, passengers, shifts.',
hook:'Mark where a change starts and where it stops. One running sum fills in the rest.',
trap:'The stop mark goes at r+1, not at r. If r is the last cell, there is no stop mark at all.',
pr:['Range Addition','Corporate Flight Bookings','Car Pooling','Shifting Letters II'],
code:`diff = [0] * n @i
for (l, r, v) in updates: @l
  diff[l] += v              # starts @l
  if r+1 < n: diff[r+1] -= v # stops @e
run = 0 @p
for i in 0..n-1: @p
  run += diff[i]; out[i] = run @p
return out @d`,v:{k:'arr'}});
STR.push({id:'pack-text',n:'Read and pack text',o:'O(n) time, O(n) space',
spot:'"Encode and decode", "turn this text into a number", "read this format": you walk through a string piece by piece.',
hook:'Say how long it is before you say it. Then the reader never has to guess where it ends.',
trap:'Joining with a comma or # alone breaks as soon as a word contains that sign. The length in front makes any letter safe.',
pr:['Encode and Decode Strings','String to Integer (atoi)','Roman to Integer','Integer to Roman'],
code:`pack(words): @p
  for w in words: @p
    out += len(w) + "#" + w @p
unpack(s): @u
  i = 0 @u
  while i < len(s): @u
    j = next "#" after i @j
    size = number in s[i..j-1] @j
    out.add(s[j+1 .. j+size]) @t
    i = j + size + 1        # jump @m
# text to number: num = num*10 + digit @n
# roman: small before big = subtract @n`,v:{k:'arr'}});
DES.push({id:'undo-store',n:'Key-value store with undo',o:'O(1) set and get, rollback = number of changes',
spot:'"In-memory database", "transactions", "begin, commit, rollback", or any undo that can be nested.',
hook:'Before you change something, note down what it was. Undo means reading your notes backwards.',
trap:'On commit, do not throw the notes away if another transaction is still open around it. Hand them to the outer one.',
pr:['Simple Bank System','Snapshot Array','Design a Text Editor'],
code:`store = {}, logs = [] # a log per begin @i
set(key, val): @s
  if logs: logs.top.add(key, store[key]) @u
  store[key] = val @s
get(key): return store[key] @g
begin(): logs.push([]) @b
rollback(): @r
  for key, old in reversed(logs.pop()): @r
    store[key] = old    # none = delete @r
commit(): @c
  log = logs.pop() @c
  if logs: logs.top += log  # keep notes @c`,v:{k:'arr',noi:1}})}
/* NeetCode 150, each problem mapped to a station. "-" = not covered, */
const COVER={"Arrays & Hashing": [["Contains Duplicate","contains-duplicate","hash-lookup"],["Valid Anagram","valid-anagram","frequency-map"],["Two Sum","two-sum","hash-lookup"],["Group Anagrams","group-anagrams","frequency-map"],["Top K Frequent Elements","top-k-frequent-elements","top-k"],["Product of Array Except Self","product-of-array-except-self","prefix-suffix"],["Valid Sudoku","valid-sudoku","hash-lookup"],["Encode and Decode Strings","encode-and-decode-strings","pack-text"],["Longest Consecutive Sequence","longest-consecutive-sequence","hash-lookup"]],"Two Pointers": [["Valid Palindrome","valid-palindrome","opposite-ends"],["Two Sum II Input Array Is Sorted","two-sum-ii-input-array-is-sorted","opposite-ends"],["3Sum","3sum","opposite-ends"],["Container With Most Water","container-with-most-water","opposite-ends"],["Trapping Rain Water","trapping-rain-water","opposite-ends"]],"Sliding Window": [["Best Time to Buy and Sell Stock","best-time-to-buy-and-sell-stock","kadane"],["Longest Substring Without Repeating Characters","longest-substring-without-repeating-characters","unique-window"],["Longest Repeating Character Replacement","longest-repeating-character-replacement","unique-window"],["Permutation in String","permutation-in-string","fixed-window"],["Minimum Window Substring","minimum-window-substring","minimum-window"],["Sliding Window Maximum","sliding-window-maximum","monotonic-deque"]],"Stack": [["Valid Parentheses","valid-parentheses","bracket-stack"],["Min Stack","min-stack","min-stack"],["Evaluate Reverse Polish Notation","evaluate-reverse-polish-notation","expression-stack"],["Generate Parentheses","generate-parentheses","bt-parentheses"],["Daily Temperatures","daily-temperatures","monotonic-stack"],["Car Fleet","car-fleet","monotonic-stack"],["Largest Rectangle in Histogram","largest-rectangle-in-histogram","histogram-stack"]],"Binary Search": [["Binary Search","binary-search","binary-search"],["Search a 2D Matrix","search-a-2d-matrix","binary-search"],["Koko Eating Bananas","koko-eating-bananas","search-answer"],["Find Minimum in Rotated Sorted Array","find-minimum-in-rotated-sorted-array","rotated-search"],["Search in Rotated Sorted Array","search-in-rotated-sorted-array","rotated-search"],["Time Based Key Value Store","time-based-key-value-store","time-map"],["Median of Two Sorted Arrays","median-of-two-sorted-arrays","-"]],"Linked List": [["Reverse Linked List","reverse-linked-list","reverse-list"],["Merge Two Sorted Lists","merge-two-sorted-lists","merge-lists"],["Reorder List","reorder-list","reorder-list"],["Remove Nth Node From End of List","remove-nth-node-from-end-of-list","gap-pointers"],["Copy List With Random Pointer","copy-list-with-random-pointer","copy-random"],["Add Two Numbers","add-two-numbers","digit-carry"],["Linked List Cycle","linked-list-cycle","cycle-start"],["Find the Duplicate Number","find-the-duplicate-number","cycle-start"],["LRU Cache","lru-cache","lru-cache"],["Merge K Sorted Lists","merge-k-sorted-lists","k-way-merge"],["Reverse Nodes in K Group","reverse-nodes-in-k-group","reverse-list"]],"Trees": [["Invert Binary Tree","invert-binary-tree","tree-dfs"],["Maximum Depth of Binary Tree","maximum-depth-of-binary-tree","bottom-up"],["Diameter of Binary Tree","diameter-of-binary-tree","bottom-up"],["Balanced Binary Tree","balanced-binary-tree","bottom-up"],["Same Tree","same-tree","two-trees"],["Subtree of Another Tree","subtree-of-another-tree","two-trees"],["Lowest Common Ancestor of a Binary Search Tree","lowest-common-ancestor-of-a-binary-search-tree","bst-bounds"],["Binary Tree Level Order Traversal","binary-tree-level-order-traversal","level-order"],["Binary Tree Right Side View","binary-tree-right-side-view","level-order"],["Count Good Nodes in Binary Tree","count-good-nodes-in-binary-tree","top-down"],["Validate Binary Search Tree","validate-binary-search-tree","bst-bounds"],["Kth Smallest Element in a BST","kth-smallest-element-in-a-bst","bst-bounds"],["Construct Binary Tree from Preorder and Inorder Traversal","construct-binary-tree-from-preorder-and-inorder-traversal","build-tree"],["Binary Tree Maximum Path Sum","binary-tree-maximum-path-sum","bottom-up"],["Serialize and Deserialize Binary Tree","serialize-and-deserialize-binary-tree","tree-dfs"]],"Tries": [["Implement Trie Prefix Tree","implement-trie-prefix-tree","trie"],["Design Add and Search Words Data Structure","design-add-and-search-words-data-structure","trie-wildcard"],["Word Search II","word-search-ii","bt-word-grid"]],"Heap / Priority Queue": [["Kth Largest Element in a Stream","kth-largest-element-in-a-stream","top-k"],["Last Stone Weight","last-stone-weight","greedy-heap"],["K Closest Points to Origin","k-closest-points-to-origin","top-k"],["Kth Largest Element in an Array","kth-largest-element-in-an-array","top-k"],["Task Scheduler","task-scheduler","greedy-heap"],["Design Twitter","design-twitter","k-way-merge"],["Find Median From Data Stream","find-median-from-data-stream","two-heaps"]],"Backtracking": [["Subsets","subsets","bt-subsets"],["Combination Sum","combination-sum","bt-combination-sum"],["Permutations","permutations","bt-permutations"],["Subsets II","subsets-ii","bt-subsets"],["Combination Sum II","combination-sum-ii","bt-combination-sum"],["Word Search","word-search","bt-word-grid"],["Palindrome Partitioning","palindrome-partitioning","bt-combination-sum"],["Letter Combinations of a Phone Number","letter-combinations-of-a-phone-number","bt-subsets"],["N Queens","n-queens","bt-n-queens"]],"Graphs": [["Number of Islands","number-of-islands","grid-islands"],["Clone Graph","clone-graph","graph-dfs"],["Max Area of Island","max-area-of-island","grid-islands"],["Pacific Atlantic Water Flow","pacific-atlantic-water-flow","multi-source-bfs"],["Surrounded Regions","surrounded-regions","grid-islands"],["Rotting Oranges","rotting-oranges","multi-source-bfs"],["Walls and Gates","walls-and-gates","multi-source-bfs"],["Course Schedule","course-schedule","topological-sort"],["Course Schedule II","course-schedule-ii","topological-sort"],["Redundant Connection","redundant-connection","union-find"],["Number of Connected Components in an Undirected Graph","number-of-connected-components-in-an-undirected-graph","graph-dfs"],["Graph Valid Tree","graph-valid-tree","union-find"],["Word Ladder","word-ladder","graph-bfs"]],"Advanced Graphs": [["Reconstruct Itinerary","reconstruct-itinerary","-"],["Min Cost to Connect All Points","min-cost-to-connect-all-points","mst-kruskal"],["Network Delay Time","network-delay-time","dijkstra"],["Swim in Rising Water","swim-in-rising-water","dijkstra"],["Alien Dictionary","alien-dictionary","topological-sort"],["Cheapest Flights Within K Stops","cheapest-flights-within-k-stops","bellman-ford"]],"1-D Dynamic Programming": [["Climbing Stairs","climbing-stairs","dp-take-skip"],["Min Cost Climbing Stairs","min-cost-climbing-stairs","dp-take-skip"],["House Robber","house-robber","dp-take-skip"],["House Robber II","house-robber-ii","dp-take-skip"],["Longest Palindromic Substring","longest-palindromic-substring","expand-centre"],["Palindromic Substrings","palindromic-substrings","expand-centre"],["Decode Ways","decode-ways","dp-take-skip"],["Coin Change","coin-change","dp-coin-change"],["Maximum Product Subarray","maximum-product-subarray","kadane"],["Word Break","word-break","dp-coin-change"],["Longest Increasing Subsequence","longest-increasing-subsequence","dp-increasing"],["Partition Equal Subset Sum","partition-equal-subset-sum","dp-subset-sum"]],"2-D Dynamic Programming": [["Unique Paths","unique-paths","dp-grid-paths"],["Longest Common Subsequence","longest-common-subsequence","dp-two-strings"],["Best Time to Buy and Sell Stock with Cooldown","best-time-to-buy-and-sell-stock-with-cooldown","-"],["Coin Change II","coin-change-ii","dp-coin-change"],["Target Sum","target-sum","dp-subset-sum"],["Interleaving String","interleaving-string","dp-two-strings"],["Longest Increasing Path in a Matrix","longest-increasing-path-in-a-matrix","-"],["Distinct Subsequences","distinct-subsequences","dp-two-strings"],["Edit Distance","edit-distance","dp-two-strings"],["Burst Balloons","burst-balloons","-"],["Regular Expression Matching","regular-expression-matching","-"]],"Greedy": [["Maximum Subarray","maximum-subarray","kadane"],["Jump Game","jump-game","furthest-reach"],["Jump Game II","jump-game-ii","furthest-reach"],["Gas Station","gas-station","kadane"],["Hand of Straights","hand-of-straights","greedy-heap"],["Merge Triplets to Form Target Triplet","merge-triplets-to-form-target-triplet","-"],["Partition Labels","partition-labels","furthest-reach"],["Valid Parenthesis String","valid-parenthesis-string","-"]],"Intervals": [["Insert Interval","insert-interval","merge-intervals"],["Merge Intervals","merge-intervals","merge-intervals"],["Non Overlapping Intervals","non-overlapping-intervals","sort-by-end"],["Meeting Rooms","meeting-rooms","merge-intervals"],["Meeting Rooms II","meeting-rooms-ii","meeting-rooms"],["Minimum Interval to Include Each Query","minimum-interval-to-include-each-query","-"]],"Math & Geometry": [["Rotate Image","rotate-image","rotate-matrix"],["Spiral Matrix","spiral-matrix","spiral-matrix"],["Set Matrix Zeroes","set-matrix-zeroes","-"],["Happy Number","happy-number","cycle-start"],["Plus One","plus-one","digit-carry"],["Pow(x, n)","powx-n","fast-power"],["Multiply Strings","multiply-strings","digit-carry"],["Detect Squares","detect-squares","-"]],"Bit Manipulation": [["Single Number","single-number","xor-bits"],["Number of 1 Bits","number-of-1-bits","xor-bits"],["Counting Bits","counting-bits","xor-bits"],["Reverse Bits","reverse-bits","xor-bits"],["Missing Number","missing-number","cyclic-sort"],["Sum of Two Integers","sum-of-two-integers","-"],["Reverse Integer","reverse-integer","digit-carry"]]};
const CORE=["adjacency-list", "binary-search", "bottom-up", "bracket-stack", "bst-bounds", "build-tree", "cycle-start", "cyclic-sort", "expand-centre", "fast-slow", "fixed-window", "frequency-map", "furthest-reach", "gap-pointers", "graph-bfs", "graph-dfs", "grid-islands", "hash-lookup", "k-way-merge", "kadane", "level-order", "lru-cache", "meeting-rooms", "merge-intervals", "merge-lists", "minimum-window", "monotonic-stack", "multi-source-bfs", "opposite-ends", "pack-text", "prefix-suffix", "prefix-sum", "queue-two-stacks", "read-write", "reorder-list", "reverse-list", "rotate-matrix", "rotated-search", "sort-by-end", "spiral-matrix", "top-k", "topological-sort", "tree-dfs", "trie", "trie-wildcard", "two-heaps", "two-trees", "union-find", "unique-window", "variable-window", "xor-bits"];
/* RUN[id] = { q: problem in plain words, f: input fields, x: test cases [input, note], r: random input,
   want: which random inputs are interesting, fix: extra checks (throws a message), h: drawing height,
   go(s, I): runs the real algorithm on input I, records frames with s(line, caption, state), returns the answer }.
   Field = [label, type, options]. Types: ints, int, str, words, toks, ops, tree, edges, grid, matrix, ivs, pick. */
const RUN={};
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[R(0,a.length-1)],rshuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const RA=(n,a,b,uniq)=>uniq?rshuf(rng(a,b)).slice(0,n):Array.from({length:n},()=>R(a,b)),asc=a=>[...a].sort((x,y)=>x-y);
const G=(ix,o)=>cls(ix,'good',o),bad=m=>{throw new Error(m)},many=(n,w)=>`${n} ${w}${n===1?'':'s'}`,nth=k=>k+(k%100>10&&k%100<14?'th':['th','st','nd','rd'][k%10]||'th');
const fill=(a,n)=>[...a,...Array(Math.max(0,n-a.length)).fill('')],inf=v=>v===Infinity?'inf':v;

/* ---------- trees: level order like LeetCode, [1,2,3,null,4], at most 3 levels ---------- */
const SLOT=[[180,28],[100,90],[260,90],[52,156],[148,156],[214,156],[312,156]],HALF=[[90,28],[48,90],[132,90],[26,152],[70,152],[110,152],[154,152]];
function slots(t){const S=Array(7).fill(null);S[0]=t[0];const q=[0];let i=1;while(q.length&&i<t.length){const p=q.shift();for(const k of[2*p+1,2*p+2]){if(i>=t.length)break;const v=t[i++];if(v===null)continue;if(k>6)bad('The drawing fits 3 levels. Use fewer numbers.');S[k]=v;q.push(k)}}if(i<t.length)bad('Some numbers have no parent. Check where the nulls are.');return S}
function tree(t){const S=slots(t),pos={},K={};S.forEach((v,i)=>{if(v!==null){pos[v]=SLOT[i];K[v]=[S[2*i+1]??null,S[2*i+2]??null]}});return{pos,K,E:Object.entries(K).flatMap(([u,k])=>k.filter(x=>x!==null).map(x=>[u,''+x])),root:S[0]}}
const level=S=>{const o=[],q=[0];while(q.length){const i=q.shift();if(i>6||S[i]===null){o.push(null);continue}o.push(S[i]);if(i<3)q.push(2*i+1,2*i+2)}while(o.at(-1)===null)o.pop();return o};
const rtree=(a=1,b=20)=>{const v=RA(7,a,b,true),S=v.map((x,i)=>i<3||Math.random()<.65?x:null);if(Math.random()<.2){S[2]=S[5]=S[6]=null;S[3]??=v[3]}return level(S)};
const rbst=()=>{const v=asc(RA(7,1,20,true)),o=[3,1,5,0,2,4,6];return level(o.map((k,i)=>i<3||Math.random()<.7?v[k]:null))};
const kids=(K,u)=>(K[u]||[]).filter(x=>x!==null);

/* ---------- graphs ---------- */
const near=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy)));return Math.hypot(p[0]-a[0]-t*dx,p[1]-a[1]-t*dy)};
const clear=(pos,u,v)=>Object.keys(pos).every(k=>k===u||k===v||near(pos[k],pos[u],pos[v])>19);
const cross=(a,b,c,d)=>{const o=(p,q,r)=>Math.sign((q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));return o(a,b,c)*o(a,b,d)<0&&o(c,d,a)*o(c,d,b)<0};
function redges(pos,n,{w,dir,mixed}={}){const ks=Object.keys(pos),all=rshuf(ks.flatMap((u,i)=>ks.slice(i+1).filter(v=>clear(pos,u,v)&&Math.hypot(pos[u][0]-pos[v][0],pos[u][1]-pos[v][1])<150).map(v=>[u,v]))),E=[];
 for(const[u,v]of all){if(E.length>=n)break;if(E.some(([a,b])=>new Set([a,b,u,v]).size===4&&cross(pos[a],pos[b],pos[u],pos[v])))continue;E.push(mixed&&Math.random()<.4?[v,u]:[u,v])}
 E.sort((a,b)=>(a[0]+a[1]).localeCompare(b[0]+b[1]));return w?E.map(e=>[...e,R(...w)]):E}
const adjN=(pos,E,dir)=>{const a=Object.fromEntries(Object.keys(pos).map(k=>[k,[]]));for(const[u,v,w]of E){a[u].push(w?[v,w]:v);if(!dir)a[v].push(w?[u,w]:u)}return a};

/* ---------- tries: positions for the prefixes of any words ---------- */
function layTrie(words,{side}={}){const P=new Set(['']);for(const w of words)for(let i=1;i<=w.length;i++)P.add(w.slice(0,i));const ks=k=>[...P].filter(x=>x.length===k.length+1&&x.startsWith(k)).sort(),pos={},L=[...P].filter(k=>!ks(k).length).length;let n=0;
 const gap=L>1?Math.min(74,272/(L-1)):0,x0=L>1?(324-gap*(L-1))/2:165;
 (function f(k){const q=ks(k).map(f);const m=side?(q.length?q[0]:44+60*n++):(q.length?(q[0]+q.at(-1))/2:x0+gap*n++);pos[k]=side?[26+60*k.length,m]:[m,24+46*k.length];return m})('');return pos}
const deep=ws=>Math.max(0,...ws.map(w=>w.length));

/* ---------- reading and showing values ---------- */
const jn=a=>a.join(', ');
const SHOW={ints:v=>`[${jn(v)}]`,int:v=>''+v,str:v=>`"${v}"`,words:v=>`[${jn(v.map(x=>`"${x}"`))}]`,toks:v=>`[${jn(v.map(x=>`"${x}"`))}]`,ops:v=>jn(v),tree:v=>`[${jn(v.map(x=>x===null?'null':x))}]`,grid:v=>`[${jn(v.map(x=>`"${x}"`))}]`,matrix:v=>`[${jn(v.map(r=>`[${jn(r)}]`))}]`,ivs:v=>`[${jn(v.map(r=>`[${jn(r)}]`))}]`,pick:v=>v,edges:(v,o)=>jn(v.map(([a,b,w])=>a+(o.dir?'->':'-')+b+(w?':'+w:'')))};
const TEXT={...SHOW,ints:jn,str:v=>v,words:jn,toks:v=>v.join(' '),tree:v=>jn(v.map(x=>x===null?'null':x)),grid:jn,matrix:v=>v.map(r=>r.join(' ')).join(' / '),ivs:v=>jn(v.map(r=>r.join('-')))};
function answer(a){if(a===null||a===undefined)return'none';if(typeof a==='string')return`"${a}"`;if(Array.isArray(a))return`[${jn(a.map(answer))}]`;if(typeof a==='object')return'say'in a?a.say:jn(Object.entries(a).map(([k,v])=>`${k}: ${answer(v)}`));return a===Infinity?'inf':''+(a===0?0:a)}
const HINT={ints:o=>`${o.n[0]} to ${o.n[1]} numbers, each ${o.v[0]} to ${o.v[1]}${o.sort?', sorted for you':''}${o.uniq?', no repeats':''}`,int:o=>`${o.v[0]} to ${o.v[1]}`,str:o=>`${o.n[0]} to ${o.n[1]} ${o.say||'letters'}`,words:o=>`${o.n[0]} to ${o.n[1]} words of ${o.l[0]} to ${o.l[1]} letters`,toks:()=>'numbers and + - * /, separated by spaces',ops:o=>o.say,tree:o=>`level by level, up to 3 levels, null for a gap${o.dup?'':', no repeats'}`,edges:o=>`${o.dir?'A->B':'A-B'}${o.w?':cost':''}, using ${Object.keys(o.pos).join(' ')}`,grid:o=>`rows separated by commas, up to ${o.r[1]} rows of ${o.c[1]}. ${o.say}`,matrix:o=>`rows separated by /, up to ${o.r[1]} rows of ${o.c[1]}`,ivs:o=>`start-end, ${o.n[0]} to ${o.n[1]} of them, from ${o.v[0]} to ${o.v[1]}`,pick:o=>'one of '+o.of.join(' ')};
const count=(a,n,w)=>{if(a.length<n[0]||a.length>n[1])bad(n[0]===n[1]?`Use exactly ${n[0]} ${w}.`:`Use ${n[0]} to ${n[1]} ${w}.`)};
const inR=(x,[a,b])=>{if(x<a||x>b)bad(`${x} is outside ${a} to ${b}.`)};
const nums=t=>{const p=t.replace(/[[\]]/g,' ').split(/[\s,]+/).filter(Boolean);for(const x of p)if(!/^-?\d{1,6}$/.test(x))bad(`"${x.slice(0,12)}" is not a whole number.`);return p.map(Number)};
const strs=t=>t.replace(/["'[\]]/g,' ').split(/[\s,/]+/).filter(Boolean);
const PARSE={
ints(t,o){let a=nums(t);count(a,o.n,'numbers');a.forEach(x=>inR(x,o.v));if(o.uniq&&new Set(a).size<a.length)bad('Use each number only once.');return o.sort?asc(a):a},
int(t,o){const a=nums(t);if(a.length!==1)bad('Enter one whole number.');inR(a[0],o.v);return a[0]},
str(t,o){t=t.trim().replace(/^"|"$/g,'');if(o.up)t=t.toUpperCase();if(o.low)t=t.toLowerCase();count(t,o.n,o.say||'letters');if(!o.ch.test(t))bad(`Only ${o.say||'letters'}, please.`);return t},
words(t,o){const a=[...new Set(strs(t.toLowerCase()))];count(a,o.n,'different words');for(const w of a){if(!/^[a-z]+$/.test(w))bad('Words can only have letters a to z.');if(w.length<o.l[0]||w.length>o.l[1])bad(`"${w.slice(0,12)}" should have ${o.l[0]} to ${o.l[1]} letters.`)}return a},
toks(t,o){const a=strs2(t);count(a,o.n,'items');return a},
ops(t,o){const a=t.split(',').map(x=>x.trim().replace(/\s+/g,' ')).filter(Boolean);count(a,o.n,'steps');return a.map(x=>{const m=x.match(o.re);if(!m)bad(`"${x.slice(0,16)}" is not a step I know. Use ${o.say}.`);return x})},
tree(t,o){const a=t.replace(/[[\]]/g,' ').split(/[\s,]+/).filter(Boolean).map(x=>/^(null|n|-|#)$/i.test(x)?null:nums(x)[0]);if(!a.length||a[0]===null)bad('The first number is the root, so it cannot be empty.');while(a.at(-1)===null)a.pop();const v=a.filter(x=>x!==null);v.forEach(x=>inR(x,o.v));if(!o.dup&&new Set(v).size<v.length)bad('Use each number only once, so the circles are easy to tell apart.');slots(a);return a},
edges(t,o){const a=t.split(/[,\n]+/).map(x=>x.trim()).filter(Boolean),ks=Object.keys(o.pos),seen=new Set;count(a,o.n,'edges');return a.map(x=>{const m=x.toUpperCase().match(/^([A-Z0-9])\s*-?>?\s*([A-Z0-9])(?:\s*[:=]\s*(\d{1,2}))?$/);if(!m)bad(`Write "${x.slice(0,12)}" like ${o.dir?'A->B':'A-B'}${o.w?':4':''}.`);const[,u,v,w]=m;if(!ks.includes(u)||!ks.includes(v))bad(`Only ${ks.join(', ')} are on this map.`);if(u===v)bad(`${u} cannot connect to itself here.`);const k=o.dir?u+v:[u,v].sort().join('');if(seen.has(k))bad(`${u}-${v} is there twice.`);seen.add(k);if(!clear(o.pos,u,v))bad(`A line from ${u} to ${v} would run through another circle. Try a different pair.`);if(o.w){if(!w)bad(`${u}-${v} needs a cost, like ${u}-${v}:4.`);inR(+w,o.w);return[u,v,+w]}return[u,v]})},
grid(t,o){const a=strs(o.up?t.toUpperCase():t);count(a,o.r,'rows');if(a.some(r=>r.length!==a[0].length))bad('Every row needs the same length.');count(a[0],o.c,'cells per row');if(!a.every(r=>o.ch.test(r)))bad(`${o.say}`);return a},
matrix(t,o){const a=t.replace(/\]\s*,\s*\[/g,'/').split(/[/\n;]/).map(r=>nums(r)).filter(r=>r.length);count(a,o.r,'rows');a.forEach(r=>{count(r,o.c,'numbers per row');r.forEach(x=>inR(x,o.v))});if(!o.any&&a.some(r=>r.length!==a[0].length))bad('Every row needs the same length.');return o.sort?a.map(asc):a},
ivs(t,o){const a=[...t.matchAll(/(\d+)\s*[-,]\s*(\d+)/g)].map(m=>[+m[1],+m[2]]);count(a,o.n,'intervals');for(const[x,y]of a){inR(x,o.v);inR(y,o.v);if(x>=y)bad(`${x}-${y}: the end must be after the start.`)}if(new Set(a.map(x=>x+'')).size<a.length)bad('Use each interval only once.');return a},
pick(t,o){t=t.trim().toUpperCase();if(!o.of.includes(t))bad(`Use one of ${o.of.join(', ')}.`);return t}};
const strs2=t=>t.replace(/["'[\],]/g,' ').split(/\s+/).filter(Boolean);
const RAND={ints:(o,d)=>{const a=RA(d.length,...o.v,o.uniq);return o.sort?asc(a):a},int:o=>R(...o.v),matrix:(o,d)=>d.map(r=>RA(r.length,...o.v)),tree:o=>rtree(...o.v),pick:o=>pick(o.of),ivs:(o,d)=>{const m=new Map;while(m.size<d.length){const a=R(o.v[0],o.v[1]-2),b=Math.min(o.v[1],a+R(1,5));m.set(a+'-'+b,[a,b])}return[...m.values()]}};
/* run an algorithm: frames plus the answer */
function runOn(p,I){const F=[],go=RUN[p.id];const ans=go.go((l,say,st)=>{if(F.length>90)bad('That would take too many steps to watch. Try something smaller.');F.push(structuredClone({l,say,...st}))},structuredClone(I));return{F,ans}}
function readInput(p,texts){const g=RUN[p.id],I={};for(const[k,[n,t,o]]of Object.entries(g.f)){try{I[k]=PARSE[t](texts[k],o||{})}catch(e){e.field=k;throw e}}g.fix?.(I);return I}
function randomInput(p){const g=RUN[p.id],d=g.x[0][0];let last=null;for(let i=0;i<120;i++){try{const I=g.r?g.r():Object.fromEntries(Object.entries(g.f).map(([k,[,t,o]])=>[k,RAND[t](o,d[k])]));g.fix?.(I);const{F,ans}=runOn(p,I);if(F.length<3||F.length>45)continue;last=I;if(!g.want||g.want(ans,I)||Math.random()<.04)return I}catch{}}return last||structuredClone(pick(g.x)[0])}
RUN['hash-lookup']={q:'You get a list of numbers in any order and a target. Find two different positions whose numbers add up to the target, and return those positions.',
f:{a:['nums','ints',{n:[2,7],v:[-9,20]}],T:['target','int',{v:[-18,40]}]},
x:[[{a:[3,8,5,11,4,7],T:12},'8 + 4 = 12. Positions count from 0.'],[{a:[3,3],T:6},'The same value twice is fine, as long as the positions differ.'],[{a:[3,1,6],T:6},'3 + 3 is not allowed, because there is only one 3.']],
r(){const a=RA(6,0,15);return{a,T:Math.random()<.85?a[R(1,3)]+a[R(4,5)]:R(1,30)}},
go(s,{a,T}){const n=a.length,M={};const st=(i,c={})=>({a,p:i<n?{i}:{},c:{...cls(rng(0,i-1),'win'),...(i<n&&{[i]:'cur'}),...c},t:[['target',T],['need',i<n?T-a[i]:'-'],['seen',Object.keys(M)]]});
for(let i=0;i<n;i++){const q=T-a[i];if(q in M){s('f',`${a[i]} needs ${q}, and ${q} is in the map. Done.`,st(i,{[i]:'good',[M[q]]:'good'}));return[M[q],i]}s('c',`${a[i]} needs ${q}. Not seen yet.`,st(i));M[a[i]]=i;s('s',`Store ${a[i]} so a later number can find it.`,st(i,{[i]:'win'}))}
s('r',`Every number was checked. No pair adds up to ${T}.`,st(n));return null}};

RUN['opposite-ends']={q:'You get a sorted list of numbers and a target. Find two numbers that add up to the target, without using extra memory. Return their positions.',
f:{a:['nums','ints',{n:[2,7],v:[-9,30],sort:1}],T:['target','int',{v:[-18,60]}]},
x:[[{a:[1,3,4,6,8,11,15],T:10},'4 + 6 = 10.'],[{a:[-4,-1,0,3,9],T:5},'Negative numbers are fine: -4 + 9.'],[{a:[1,2,4],T:9},'Even the two biggest are too small.']],
r(){const a=asc(RA(7,1,20,true)),i=R(0,4);return{a,T:Math.random()<.85?a[i]+a[R(i+1,6)]:R(5,35)}},
go(s,{a,T}){const n=a.length;let L=0,R=n-1;const st=(x={})=>({a,p:{L,R},c:{...cls(rng(0,L-1),'done'),...cls(rng(R+1,n-1),'done'),[L]:'cur',[R]:'cur',...x},t:[['target',T],['sum',L<R?a[L]+a[R]:'-']]});
s('i','Start with one pointer at each end of the sorted array.',st());
while(L<R){const q=a[L]+a[R];if(q===T){s('f',`${a[L]} + ${a[R]} = ${T}. Found the pair.`,st({[L]:'good',[R]:'good'}));return[L,R]}
if(q<T){s('l',`${a[L]} + ${a[R]} = ${q}, too small. ${a[L]} can never work with anything left, so L moves right.`,st());L++}
else{s('r',`${a[L]} + ${a[R]} = ${q}, too big. ${a[R]} can never work with anything left, so R moves left.`,st());R--}}
s('w',`L and R have met. No pair adds up to ${T}.`,st({[L]:'done'}));return null}};

RUN['read-write']={q:'You get a sorted list with repeats. Remove the repeats inside the same list, so each value appears once at the front. Return the values that were kept.',
f:{a:['nums','ints',{n:[1,8],v:[0,20],sort:1}]},
x:[[{a:[1,1,2,2,2,3,5,5]},'Four different values.'],[{a:[4,4,4,4]},'Everything is the same, so one stays.'],[{a:[1,2,3]},'No repeats, so nothing changes.']],
r:()=>({a:asc(RA(8,1,6))}),
go(s,{a}){const n=a.length;let w=1;const st=(r,c={})=>({a,p:{write:w,...(r==null?{}:{read:r})},c:{...cls(rng(0,w-1),'win'),...c},t:[['kept',a.slice(0,w)]]});
s('i','The first item is always kept, so write starts at 1.',st(null));
for(let r=1;r<n;r++){if(a[r]!==a[w-1]){s('c',`${a[r]} is new (last kept is ${a[w-1]}). Copy it to write.`,st(r,{[r]:'cur'}));a[w]=a[r];w++;s('k',`Written. write moves to ${w}.`,st(r,{[w-1]:'cur'}))}
else s('c',`${a[r]} is already kept. Only read moves.`,st(r,{[r]:'done'}))}
s('e',w<n?`The first ${many(w,'cell')} are the answer. The rest is leftovers.`:'Nothing had to go.',st(null,G(rng(0,w-1),cls(rng(w,n-1),'done'))));return a.slice(0,w)}};

RUN['three-way']={q:'You get a list that holds only 0s, 1s and 2s. Sort it in one pass, inside the same list, without calling a sort function.',
f:{a:['nums','ints',{n:[2,8],v:[0,2]}]},
x:[[{a:[2,0,2,1,1,0,1]},''],[{a:[2,2,0]},'After swapping a 2 to the back, check the new value too.'],[{a:[1,1,0]},'No 2s at all.']],
go(s,{a}){const n=a.length;let lo=0,i=0,hi=n-1;const st=f=>({a,p:{lo,...(i<n&&{i}),...(hi>=0&&{hi})},c:f?G(rng(0,n-1)):{...cls(rng(0,lo-1),'done'),...cls(rng(hi+1,n-1),'done'),...cls(rng(lo,i-1),'win'),...(i<n&&{[i]:'cur'})},t:[['0s end at',lo],['2s start at',hi+1]]});
s('i','Everything between i and hi is unknown.',st());
while(i<=hi){if(a[i]===0){s('z','A 0: swap it to lo. Both lo and i move on.',st());[a[i],a[lo]]=[a[lo],a[i]];lo++;i++}
else if(a[i]===2){s('t','A 2: swap it to hi. Only hi moves, so we check the new a[i] next.',st());[a[i],a[hi]]=[a[hi],a[i]];hi--}
else{s('o','A 1: already in the middle zone. Move i.',st());i++}}
s('w','i has passed hi, so nothing is unknown. Sorted.',st(1));return a}};

RUN['fixed-window']={q:'You get a list of numbers and a size k. Among all runs of k neighbours, find the biggest sum.',
f:{a:['nums','ints',{n:[2,8],v:[-9,20]}],k:['k','int',{v:[1,8]}]},
fix:({a,k})=>{if(k>a.length)bad(`k cannot be more than ${a.length}, the length of the list.`)},
x:[[{a:[2,1,5,1,3,2,6],k:3},'3 + 2 + 6 = 11.'],[{a:[4,-2,-3],k:1},'With k = 1 it is just the biggest number.'],[{a:[-1,-5,-2,-4],k:2},'All negative, so best must not start at 0.']],
r:()=>({a:RA(7,0,9),k:R(2,4)}),
go(s,{a,k}){const n=a.length;let q=0,b=-Infinity;const st=(l,r,c={})=>({a,w:l>r?null:[l,r],p:{R:r},c:{...cls(rng(l,r),'win'),...c},t:[['k',k],['sum',q],['best',b===-Infinity?'-inf':b]]});
for(let r=0;r<n;r++){q+=a[r];const l=Math.max(0,r-k+1);s('a',`${a[r]} enters. Sum is ${q}.`,st(l,r,{[r]:'cur'}));
if(r>=k-1){const w=q>b;b=Math.max(b,q);s('b',`Window is full. ${w?`${q} is the new best.`:`${q} does not beat ${b}.`}`,st(l,r,w?G(rng(l,r)):{}));q-=a[l];if(r<n-1)s('o',`${a[l]} leaves before the next step. Sum is ${q}.`,st(l+1,r,{[l]:'done'}))}}return b}};

RUN['variable-window']={q:'You get a list of positive numbers and a target. Find the length of the shortest run of neighbours whose sum is at least the target. Return 0 if there is none.',
f:{a:['nums','ints',{n:[1,7],v:[1,20]}],T:['target','int',{v:[1,60]}]},
x:[[{a:[2,3,1,2,4,3],T:7},'4 + 3 is enough.'],[{a:[1,4,4],T:4},'One number can be enough.'],[{a:[1,1,1,1],T:11},'The whole list only adds up to 4.']],
r:()=>({a:RA(6,1,9),T:R(8,18)}),want:x=>x>1,
go(s,{a,T}){const n=a.length;let q=0,L=0,b=Infinity,B=null;const t=()=>[['target','sum >= '+T],['sum',q],['best',inf(b)]];const st=(r,c={})=>({a,w:L>r?null:[L,r],p:{...(L<n&&{L}),R:r},c:{...cls(rng(0,L-1),'done'),...cls(rng(L,r),'win'),...c},t:t()});
for(let r=0;r<n;r++){q+=a[r];s('a',`Grow: ${a[r]} enters, sum ${q}.${q<T?' Not enough yet.':''}`,st(r,{[r]:'cur'}));
while(q>=T){const z=r-L+1;if(z<b){b=z;B=[L,r]}s('b',`Valid with length ${z}. Best is ${b}. Can it be shorter?`,st(r));q-=a[L];L++;s('o',`Shrink: ${a[L-1]} leaves, sum ${q}.`,st(r))}}
if(!B){s('e',`Even the whole list never reached ${T}. Return 0.`,{a,c:{},p:{},t:t()});return 0}
s('e',`Shortest is ${b}: [${a.slice(B[0],B[1]+1)}].`,{a,w:B,p:{},c:G(rng(...B)),t:t()});return b}};

RUN['prefix-sum']={q:'You get a list that may contain negative numbers, and a number k. Count how many runs of neighbours add up to exactly k.',
f:{a:['nums','ints',{n:[1,7],v:[-9,20]}],k:['k','int',{v:[-20,40]}]},
x:[[{a:[1,2,3,-2,2,1],k:3},'For example [1, 2], [3] and [2, 1].'],[{a:[1,-1,0],k:0},'[1, -1], [0] and [1, -1, 0].'],[{a:[2,4,6],k:5},'No run gives 5.']],
r:()=>({a:RA(6,-3,5),k:R(1,6)}),want:x=>x>1&&x<7,
go(s,{a,k}){const n=a.length;let run=0,ans=0;const m={0:1},pre=Array(n).fill('');const pl=()=>Object.entries(m).sort((x,y)=>x[0]-y[0]).map(([a,b])=>`${a}:${b}`);const st=(i,c={},d={})=>({a,b:pre,bn:'run',p:{i},c:{[i]:'cur',...c},d,t:[['k',k],['seen',pl()],['ans',ans]]});
s('i','An empty prefix has sum 0, and we have seen it once.',{...st(0),p:{},c:{}});
a.forEach((x,i)=>{run+=x;pre[i]=run;s('a',`Running total is ${run}.`,st(i,{},{[i]:'cur'}));const h=m[run-k]||0;ans+=h;let j=pre.findIndex((y,q)=>q<i&&y===run-k);const d={[i]:'cur'};if(h&&j>=0)d[j]='good';const w=k<0?`(${k})`:k;
s('b',h?`Need ${run} - ${w} = ${run-k}. Seen it ${h}x, so ${h===1?'one run ends':h+' runs end'} here.`:`Need ${run} - ${w} = ${run-k}. Never seen.`,st(i,h?G(rng(run-k===0?0:j+1,i)):{},d));m[run]=(m[run]||0)+1;s('c',`Store ${run} for later.`,st(i,{},{[i]:'win'}))});
s('e',`${ans===1?'1 run adds':ans+' runs add'} up to ${k}.`,{...st(n-1),p:{},c:{}});return ans}};

RUN['prefix-suffix']={q:'You get a list of numbers. For each position, return the product of all the other numbers. You may not use division.',
f:{a:['nums','ints',{n:[2,6],v:[-9,9]}]},
x:[[{a:[2,3,4,5]},'For 2 it is 3 × 4 × 5 = 60.'],[{a:[1,2,0,4]},'One zero makes every other answer 0.'],[{a:[0,3,0]},'Two zeros make everything 0.']],
r:()=>({a:RA(R(4,5),1,6)}),
go(s,{a}){const n=a.length,O=Array(n).fill('');let r=1;const st=(i,k,c={},d={})=>({a,b:O,bn:'out',p:i==null?{}:{i},c,d:{...(i==null?{}:{[i]:'cur'}),...d},t:[[k,r]]});
s('i','Nothing is to the left of the first item, so left starts at 1.',st(null,'left'));for(let i=0;i<n;i++){O[i]=r;s('l',`Everything left of ${a[i]} multiplies to ${r}. Write it.`,st(i,'left',cls(rng(0,i-1),'win')));r=r*a[i]+0}
r=1;s('m','Now walk back with right = 1.',st(null,'right'));for(let i=n-1;i>=0;i--){const o=O[i];O[i]=O[i]*r+0;s('r',`Everything right of ${a[i]} is ${r}. ${o} × ${r} = ${O[i]}.`,st(i,'right',cls(rng(i+1,n-1),'win')));r=r*a[i]+0}s('e','Each cell is the product of all the others.',st(null,'right',{},G(rng(0,n-1))));return O}};

RUN['kadane']={q:'You get a list of numbers, some negative. Find the biggest sum of any run of neighbours. The run must hold at least one number.',
f:{a:['nums','ints',{n:[1,9],v:[-20,20]}]},
x:[[{a:[-2,1,-3,4,-1,2,1,-5,4]},'4 - 1 + 2 + 1 = 6.'],[{a:[-3,-1,-2]},'All negative, so the best is the single -1.'],[{a:[5,4,-1,7,8]},'Taking everything is best.']],
r:()=>({a:RA(8,-6,7)}),want:x=>x>3,
go(s,{a}){let c=a[0],b=a[0],L=0,B=[0,0];const n=a.length,st=(i,x={})=>({a,w:[L,i],p:{i},c:{...cls(rng(0,L-1),'done'),...cls(rng(L,i),'win'),[i]:'cur',...x},t:[['cur',c],['best',b]]});
s('i','Start with the first value.',st(0));
for(let i=1;i<n;i++){const o=c;if(a[i]>c+a[i]){c=a[i];L=i;s('a',`Carrying ${o} only hurts. Start fresh at ${a[i]}.`,st(i))}else{c+=a[i];s('a',`${o} + ${a[i]<0?`(${a[i]})`:a[i]} = ${c}. Keep extending.`,st(i))}
if(c>b){b=c;B=[L,i];s('b',`New best: ${b}.`,st(i,G(rng(L,i))))}}
s('e',`Best is ${b}, from [${a.slice(B[0],B[1]+1)}].`,{a,w:B,p:{},c:G(rng(...B)),t:[['cur',c],['best',b]]});return b}};

RUN['binary-search']={q:'You get a sorted list and a target. Return the first position whose value is at least the target. If every value is smaller, return the length of the list.',
f:{a:['nums','ints',{n:[1,8],v:[0,40],sort:1}],T:['target','int',{v:[0,41]}]},
x:[[{a:[1,3,5,5,5,8,9,12],T:5},'The first of the three 5s.'],[{a:[1,3,8,12],T:6},'6 is missing. It would go before 8.'],[{a:[2,4,6],T:9},'Everything is smaller, so the answer is the length.']],
r(){const a=asc(RA(8,1,14));return{a,T:Math.random()<.8?pick(a):R(1,15)}},
go(s,{a,T}){const n=a.length;let lo=0,hi=n;const st=(m,c={})=>({a,p:{lo,...(m==null?{}:{mid:m}),hi},c:{...cls(rng(0,lo-1),'done'),...cls(rng(hi,n-1),'done'),...cls(rng(lo,hi-1),'win'),...(m==null?{}:{[m]:'cur'}),...c},t:[['target','first >= '+T]]});
s('i','The answer is somewhere from lo to hi. hi starts one past the end.',st(null));
while(lo<hi){const m=(lo+hi)>>1;if(a[m]>=T){s('h',`a[mid] = ${a[m]} is >= ${T}. It could be the answer, so keep it: hi = mid.`,st(m));hi=m}
else{s('l',`a[mid] = ${a[m]} is < ${T}. Rule it out: lo = mid + 1.`,st(m));lo=m+1}}
s('e',lo===n?`Every value is smaller than ${T}. Return ${n}, one past the end.`:a[lo]===T?`lo and hi meet at index ${lo}: the first ${T}.`:`${T} is not here. Index ${lo} holds ${a[lo]}, the first value above it.`,st(null,lo<n?{[lo]:'good'}:{}));return lo}};

RUN['rotated-search']={q:'A sorted list without repeats was cut somewhere and the two parts were swapped. Find the position of a target in O(log n). Return -1 if it is not there.',
f:{a:['nums','ints',{n:[1,8],v:[1,20],uniq:1}],T:['target','int',{v:[1,21]}]},
fix:({a})=>{if(a.filter((x,i)=>x>a[(i+1)%a.length]).length>1)bad('This must be a sorted list that was rotated, like 4 5 6 1 2.')},
x:[[{a:[4,5,6,7,8,1,2,3],T:2},''],[{a:[6,7,1,3,5],T:7},'The target is in the first part.'],[{a:[3,4,5,1],T:2},'2 is not in the list.']],
r(){const a=asc(RA(8,1,12,true)),k=R(1,7);const b=[...a.slice(k),...a.slice(0,k)];return{a:b,T:Math.random()<.85?pick(b):R(1,12)}},
go(s,{a,T}){const n=a.length;let lo=0,hi=n-1;const st=(m,c={})=>({a,p:{...(lo<n&&{lo}),...(m!=null&&{mid:m}),...(hi>=0&&{hi})},c:{...cls(rng(0,lo-1),'done'),...cls(rng(hi+1,n-1),'done'),...(m!=null&&{[m]:'cur'}),...c},t:[['target',T]]});
s('i','Sorted, but the end was moved to the front.',st(null));while(lo<=hi){const m=(lo+hi)>>1;if(a[m]===T){s('f',`a[mid] is ${T}. Found at index ${m}.`,st(m,{[m]:'good'}));return m}if(a[lo]<=a[m]){const y=a[lo]<=T&&T<a[m];s('l',`Left half ${a[lo]} to ${a[m]} is sorted. ${T} is ${y?'inside, go left':'not inside, go right'}.`,st(m,cls(rng(lo,m-1),'win')));if(y)hi=m-1;else lo=m+1}else{const y=a[m]<T&&T<=a[hi];s('r',`Right half ${a[m]} to ${a[hi]} is sorted. ${T} is ${y?'inside, go right':'not inside, go left'}.`,st(m,cls(rng(m+1,hi),'win')));if(y)lo=m+1;else hi=m-1}}
s('m',`lo has passed hi. ${T} is not here: return -1.`,st(null));return-1}};

RUN['search-answer']={q:'There are piles of bananas and you have H hours. Each hour you pick one pile and eat up to v bananas from it. Find the smallest speed v that finishes every pile in time.',
f:{P:['piles','ints',{n:[1,5],v:[1,11]}],H:['H','int',{v:[1,40]}]},
fix:({P,H})=>{if(H<P.length)bad(`You need at least ${P.length} hours, one per pile.`)},
x:[[{P:[3,6,7,11],H:8},'At speed 4 it takes 1 + 2 + 2 + 3 = 8 hours.'],[{P:[5,9,4],H:3},'One hour per pile, so you need the size of the biggest pile.'],[{P:[2,3],H:10},'Plenty of time, so speed 1 is enough.']],
r(){const P=RA(4,2,11);return{P,H:R(6,12)}},want:x=>x>1,
go(s,{P,H}){const M=Math.max(...P),a=rng(1,M);let lo=1,hi=M;const D={};const st=(m,h,c={})=>({a,b:a.map(x=>D[x]||''),bn:'ok?',p:{lo:lo-1,...(m?{mid:m-1}:{}),hi:hi-1},c:{...cls(rng(0,lo-2),'done'),...cls(rng(hi,M-1),'done'),...cls(rng(lo-1,hi-1),'win'),...(m?{[m-1]:'cur'}:{}),...c},t:[['piles',P],['hours',h?`${h} of ${H} allowed`:`${H} allowed`]]});const T=v=>P.reduce((q,p)=>q+Math.ceil(p/v),0);
s('i',`Each cell is an eating speed. Finish all piles within ${H} hours, as slowly as possible.`,st());
while(lo<hi){const m=(lo+hi)>>1,h=T(m);if(h<=H){D[m]='yes';s('h',`Speed ${m} takes ${h} hours. Works, so try slower.`,st(m,h));hi=m}else{D[m]='no';s('l',`Speed ${m} takes ${h} hours. Too slow, go faster.`,st(m,h));lo=m+1}}
s('e',`${lo} is the slowest speed that works.`,st(0,T(lo),{[lo-1]:'good'}));return lo}};

RUN['cyclic-sort']={q:'You get an unsorted list of n numbers. Find the smallest positive whole number that is missing, in O(n) time and with no extra memory.',
f:{a:['nums','ints',{n:[1,7],v:[-9,20]}]},
x:[[{a:[3,4,-1,1,8,2]},'1 to 4 are there, 5 is not.'],[{a:[1,2,3]},'Nothing is missing, so the answer is the next one.'],[{a:[7,8,9]},'Even 1 is missing.']],
r(){const n=6,m=R(2,n),a=rshuf(rng(1,n+1).filter(x=>x!==m));if(Math.random()<.5)a[R(0,n-1)]=R(-2,0);return{a}},
go(s,{a}){const n=a.length;let i=0;const ok=()=>a.map((x,j)=>x===j+1?j:-1).filter(x=>x>=0);const st=(c={})=>({a,p:i<n?{i}:{},c:{...cls(ok(),'win'),...(i<n&&{[i]:'cur'}),...c},t:[['at home',ok().map(x=>x+1)]]});
s('i','Value 1 belongs at index 0, value 2 at index 1, and so on.',st());while(i<n){const x=a[i],h=x-1;if(x>=1&&x<=n&&a[h]!==x){s('w',`${x} belongs at index ${h}. Swap it home.`,st({[h]:'wait'}));[a[i],a[h]]=[a[h],a[i]]}else{s('n',x===i+1?`${x} is home. Next.`:x>=1&&x<=n?`The seat of ${x} already holds a ${x}. Leave it.`:`${x} has no seat here. Leave it.`,st());i++}}
const m=a.findIndex((x,j)=>x!==j+1);if(m<0){s('e',`Everyone is home, so the answer is ${n+1}.`,st(G(rng(0,n-1))));return n+1}s('e',`Index ${m} should hold ${m+1} but does not. ${m+1} is missing.`,st({[m]:'good'}));return m+1}};

RUN['majority-vote']={q:'You get a list where one value fills more than half of the places. Find it with constant extra memory.',
f:{a:['nums','ints',{n:[1,9],v:[0,20]}]},
x:[[{a:[2,2,1,1,3,2,2]},'2 appears 4 times out of 7.'],[{a:[3,3,4]},''],[{a:[1,2,3]},'No majority exists. That is why you count again when it is not promised.']],
r(){const x=R(1,5);return{a:rshuf([x,x,x,x,...RA(3,1,5)])}},want:x=>x!==null,
go(s,{a}){const N=a.length;let n=0,c='-';const st=(i,x={})=>({a,p:i<N?{x:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<N&&{[i]:'cur'}),...x},t:[['candidate',c],['count',n]]});
a.forEach((x,i)=>{if(n===0){c=x;n=1;s('c',`Count is 0, so ${x} becomes the candidate.`,st(i))}else if(x===c){n++;s('p',`Another ${x}. Count is ${n}.`,st(i))}else{n--;s('m',`${x} cancels one ${c}. Count is ${n}.`,st(i))}});const k=a.filter(x=>x===c).length;
if(k*2<=N){s('e',`${c} is left, but it appears only ${k} of ${N} times. A second count shows there is no majority.`,st(N));return null}s('e',`${c} is left standing.`,st(N,G(a.map((x,i)=>x===c?i:-1).filter(x=>x>=0))));return c}};

RUN['next-permutation']={q:'Read the list as one arrangement of its digits. Rearrange it into the next bigger arrangement. If it is already the biggest, return the smallest one.',
f:{a:['nums','ints',{n:[2,6],v:[1,9]}]},
x:[[{a:[1,3,5,4,2]},'The next number after 13542 is 14235.'],[{a:[3,2,1]},'Already the biggest, so start over.'],[{a:[1,1,5]},'Swapping the last two is enough.']],
r:()=>({a:RA(5,1,6)}),
go(s,{a}){const n=a.length;const st=(p,c={})=>({a,p,c,t:[['number',a.join('')]]});let i=n-2;while(i>=0&&a[i]>=a[i+1])i--;const tail=rng(i+1,n-1);
if(i<0){s('i','Read from the right, it never drops. This is the biggest arrangement.',st({},cls(tail,'win')));a.reverse();s('i','Reverse everything to get the smallest one.',st({},G(tail)));return a}
s('i',`Read from the right, ${a.slice(i+1).reverse().join(' ')} never drops. That tail is already at its biggest.`,st({},cls(tail,'win')));s('i',`${a[i]} is the first dip: it is smaller than its right neighbour.`,st({i},{...cls(tail,'win'),[i]:'cur'}));let j=n-1;while(a[j]<=a[i])j--;
s('j',`${a[j]} is the last value in the tail that is bigger than ${a[i]}.`,st({i,j},{...cls(tail,'win'),[i]:'cur',[j]:'wait'}));[a[i],a[j]]=[a[j],a[i]];s('s','Swap them. The tail still never drops from the right.',st({i,j},{...cls(tail,'win'),[i]:'cur',[j]:'cur'}));a.splice(i+1,n,...a.slice(i+1).reverse());s('r','Reverse the tail to make it as small as possible.',st({i},G(rng(0,n-1))));return a}};

RUN['merge-sort']={q:'Sort a list in O(n log n) without calling a built-in sort.',
f:{a:['nums','ints',{n:[2,4],v:[0,99]}]},
x:[[{a:[5,2,8,1]},''],[{a:[3,3,1]},'Equal values keep their order.'],[{a:[1,2]},'Already sorted.']],
r:()=>({a:RA(4,1,30)}),
go(s,{a}){const pos={},K={},V={},on=[],D=[],n=a.length;let leaf=0;(function lay(k,x,d){V[k]=x;let m;if(x.length<2)m=52+(256/(n-1))*leaf++;else{const h=x.length>>1;K[k]=[k+'a',k+'b'];const p=lay(k+'a',x.slice(0,h),d+1),q=lay(k+'b',x.slice(h),d+1);m=(p+q)/2}pos[k]=[m,26+d*62];return m})('r',a,0);const st=(u,c={})=>({pos,nodes:[...on],E:te(K).filter(e=>on.includes(e[1])),tx:Object.fromEntries(on.map(k=>[k,V[k].join(' ')])),c:{...cls(D,'win'),[u]:'cur',...c},t:[]});
(function f(u){on.push(u);const k=K[u];if(!k){D.push(u);s('d',`[${V[u]}] is one item, so it is sorted.`,st(u));return}s('d',`Split [${V[u]}] in half.`,st(u));f(k[0]);f(k[1]);const x=V[k[0]],y=V[k[1]];V[u]=asc([...x,...y]);D.push(u);s('m',`Merge [${x}] and [${y}] into [${V[u]}].`,st(u,{[u]:'good',[k[0]]:'done',[k[1]]:'done'}))})('r');return V.r}};

RUN['rotate-matrix']={q:'You get a square grid of numbers. Turn it 90 degrees clockwise, inside the same grid.',
f:{g:['matrix','matrix',{r:[2,4],c:[2,4],v:[0,99]}]},fix:({g})=>{if(g.length!==g[0].length)bad('It has to be square: as many rows as columns.')},h:I=>16+40*I.g.length,
x:[[{g:[[1,2,3],[4,5,6],[7,8,9]]},'The left column, read upwards, becomes the top row.'],[{g:[[1,2],[3,4]]},'']],
r(){const n=R(2,4);return{g:rng(1,n).map(()=>RA(n,1,20))}},
go(s,{g}){const n=g.length,N=rng(0,n-1),st=(c={})=>({g,c,t:[]}),di=cls(N.map(i=>i+','+i),'done');s('t',`The goal: the left column, read upwards (${N.map(i=>g[n-1-i][0]).join(' ')}), becomes the top row.`,st(cls(N.map(i=>i+',0'),'win')));for(let r=0;r<n;r++)for(let c=r+1;c<n;c++){[g[r][c],g[c][r]]=[g[c][r],g[r][c]];s('t',`Swap across the diagonal: ${g[c][r]} and ${g[r][c]}.`,st({...di,[r+','+c]:'cur',[c+','+r]:'cur'}))}
for(const r of N){g[r].reverse();s('v',`Reverse row ${r}: ${g[r].join(' ')}.`,st(cls(N.map(c=>r+','+c),'cur')))}s('v','Rotated 90 degrees clockwise.',st(G(N.flatMap(r=>N.map(c=>r+','+c)))));return g}};

RUN['spiral-matrix']={q:'You get a grid of numbers. Read every number in spiral order: along the top, down the right side, back along the bottom, up the left side, then inwards.',
f:{g:['matrix','matrix',{r:[1,4],c:[1,5],v:[0,99]}]},h:I=>16+40*I.g.length,
x:[[{g:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]},''],[{g:[[1,2,3]]},'One row must not be read twice.'],[{g:[[1],[2],[3]]},'Neither must one column.']],
r(){const r=R(3,4),c=R(3,5);return{g:rng(1,r).map(()=>RA(c,1,30))}},
go(s,{g}){const O=[],D=[];let t=0,b=g.length-1,l=0,r=g[0].length-1;const st=(n=[])=>({g,c:{...cls(D,'done'),...cls(n,'cur')},t:[['out',O]]});const go=(k,m,c)=>{c.forEach(x=>O.push(g[x[0]][x[1]]));const n=c.map(x=>x+'');s(k,m,st(n));D.push(...n)};
s('i','Four walls: top, bottom, left, right.',st());while(t<=b&&l<=r){go('a','Right along the top. Then the top wall moves down.',rng(l,r).map(c=>[t,c]));t++;const d=rng(t,b).map(x=>[x,r]);if(d.length)go('b','Down the right side. Then the right wall moves in.',d);r--;if(t<=b&&l<=r){go('c','Left along the bottom. Then the bottom wall moves up.',rng(l,r).reverse().map(c=>[b,c]));b--}const u=rng(t,b).reverse().map(x=>[x,l]);if(l<=r&&u.length)go('d','Up the left side. Then the left wall moves in.',u);l++}s('i','The walls have crossed. Every cell was read once.',st());return O}};

RUN['xor-bits']={q:'Every number in the list appears exactly twice, except one that appears once. Find that one with constant extra memory.',
f:{a:['nums','ints',{n:[1,9],v:[0,15]}]},fix:({a})=>{const c={};a.forEach(x=>c[x]=(c[x]||0)+1);const v=Object.values(c);if(v.filter(x=>x===1).length!==1||v.some(x=>x>2))bad('One number must appear once, and all the others exactly twice.')},
x:[[{a:[4,1,2,1,2]},''],[{a:[7]},'A single number is the answer.'],[{a:[0,5,5]},'0 can be the lonely one too.']],
r(){const v=RA(4,1,7,true);return{a:rshuf([v[0],v[1],v[1],v[2],v[2],...(Math.random()<.5?[v[3],v[3]]:[])])}},
go(s,{a}){const n=a.length;let r=0;const w=Math.max(3,...a.map(x=>x.toString(2).length)),B=x=>x.toString(2).padStart(w,'0');const st=(i,x={},h)=>({a,p:i<n?{x:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<n&&{[i]:'cur'}),...x},t:[['before',h==null?'-':B(h)],['x',i<n?B(a[i])+' ('+a[i]+')':'-'],['ans',B(r)+' ('+r+')']]});
a.forEach((x,i)=>{const o=r;r^=x;s('x',a.indexOf(x)<i?`${x} again: its bits switch back.`:`${x} switches its bits on.`,st(i,{},o))});s('e',`All pairs cancelled. ${r} is left.`,st(n,{[a.indexOf(r)]:'good'}));return r}};

RUN['fast-power']={q:'Work out x to the power n with far fewer than n multiplications.',
f:{x:['x','int',{v:[-9,9]}],n:['n','int',{v:[0,15]}]},
x:[[{x:3,n:13},'13 = 8 + 4 + 1, so only three of the squares are used.'],[{x:2,n:10},''],[{x:7,n:0},'Anything to the power 0 is 1.']],
r:()=>({x:R(2,5),n:R(5,15)}),
go(s,{x,n}){const X=x,N=n,bits=Math.max(1,n.toString(2).length),a=rng(0,bits-1).map(i=>2**(bits-1-i)),u=[],at=()=>bits-1-i;let r=1,i=0;const st=(p,c={})=>({a,p:p?{bit:at()}:{},c:{...cls(u.map(k=>bits-1-k),'win'),...c},t:[['n',n],['x',x],['ans',r]]}),parts=a.filter(b=>N&b);
s('i',N?`${X} to the power ${N}. In parts: ${N} = ${parts.join(' + ')}.`:'n is 0, so the loop never runs.',st(0));while(n){if(n&1){r*=x;u.push(i);s('o',`${n} is odd. Take this x (${x}) into the answer: ${r}.`,st(1,{[at()]:'cur'}))}else s('c',`${n} is even. Take nothing.`,st(1,{[at()]:'cur'}));n>>=1;if(n){x*=x;i++;s('s',`Square x to ${x}, halve n to ${n}.`,st(1))}}s('e',N>3?`${X}^${N} = ${r}, in ${bits} rounds instead of ${N}.`:`${X}^${N} = ${r}.`,st(0,G(u.map(k=>bits-1-k))));return r}};
RUN['frequency-map']={q:'You get a list of words. Put words that use exactly the same letters into the same group, and return the groups.',
f:{a:['words','words',{n:[1,6],l:[1,4]}]},
x:[[{a:['eat','tea','tan','ate','nat','bat']},''],[{a:['abc']},'One word makes one group.'],[{a:['ab','ba','abb']},'Same letters is not enough. The counts must match too.']],
r(){const S=[['eat','tea','ate'],['tan','nat','ant'],['bat','tab'],['arc','car'],['dog','god'],['pot','top','opt'],['won','now','own'],['ram','arm','mar']];return{a:rshuf(rshuf(S).slice(0,3).flatMap(g=>rshuf(g).slice(0,2)))}},
go(s,{a}){const n=a.length,key=w=>[...w].sort().join(''),ks=[...new Set(a.map(key))],B={};const st=(i,k,c={})=>({a,p:i<n?{word:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<n?{[i]:'cur'}:{}),...c},t:[['key',k||'-'],...ks.map(x=>[x,B[x]||[]])]});
a.forEach((w,i)=>{const k=key(w);s('k',`"${w}" sorted is "${k}". That is its fingerprint.`,st(i,k));const z=!B[k];(B[k]??=[]).push(w);s('a',z?`First time we see "${k}". Open a new group.`:`"${k}" already exists. Same letters, same group.`,st(i,k,G(a.map((x,j)=>j<=i&&key(x)===k?j:-1).filter(x=>x>=0))))});
s('e',`${many(ks.length,'fingerprint')}, ${many(ks.length,'group')}.`,st(n));return Object.values(B)}};

const LET={ch:/^[a-z]+$/i};
RUN['unique-window']={q:'Find the length of the longest piece of a string that has no repeated letter. The piece must be neighbours, not picked letters.',
f:{a:['s','str',{n:[1,9],...LET,low:1}]},
x:[[{a:'abcbdae'},'"cbdae" has 5 different letters.'],[{a:'bbbb'},'Any longer piece repeats b.'],[{a:'pwwkew'},'"wke". "pwke" does not count, because it skips letters.']],
r:()=>({a:rng(1,8).map(()=>pick([...'abcde'])).join('')}),want:x=>x>2,
go(s,I){const a=[...I.a],n=a.length,S=new Set;let L=0,b=0,B;const st=(r,c={})=>({a,w:L>r?null:[L,r],p:{L,R:r},c:{...cls(rng(0,L-1),'done'),...cls(rng(L,r),'win'),[r]:'cur',...c},t:[['seen',[...S]],['best',b]]});
for(let r=0;r<n;r++){while(S.has(a[r])){const h=a[L];s('w',`"${a[r]}" is already inside. Remove "${h}" from the left.`,st(r,{[a.indexOf(a[r],L)]:'wait'}));S.delete(h);L++}
S.add(a[r]);const z=r-L+1;if(z>b){b=z;B=[L,r]}s('a',`"${a[r]}" goes in. Window length ${z}, best ${b}.`,st(r))}
s('e',`Longest is "${a.slice(B[0],B[1]+1).join('')}", length ${b}.`,{...st(n-1),w:B,p:{},c:G(rng(...B))});return b}};

RUN['minimum-window']={q:'You get a string s and some letters t. Find the shortest piece of s that contains every letter of t, counting repeats. Return an empty string if there is none.',
f:{a:['s','str',{n:[1,9],...LET,up:1}],t:['t','str',{n:[1,4],...LET,up:1}]},
x:[[{a:'AEBDACB',t:'ABC'},'"ACB" holds all three.'],[{a:'AABBC',t:'AAB'},'Two As are needed, so "AAB".'],[{a:'ABD',t:'ABC'},'There is no C.']],
r(){const s=rng(1,8).map(()=>pick([...'ABCDE'])).join('');return{a:s,t:rshuf([...new Set(s)]).slice(0,3).join('')}},want:x=>x.length>2,
go(s,I){const a=[...I.a],n=a.length,ks=[...new Set(I.t)],N={};for(const c of I.t)N[c]=(N[c]||0)+1;let m=I.t.length,L=0,B=null;const best=()=>B?a.slice(B[0],B[1]+1).join(''):'';const st=(r,c={})=>({a,w:L>r?null:[L,r],p:{...(L<n&&{L}),R:r},c:{...cls(rng(0,L-1),'done'),...cls(rng(L,r),'win'),...(L<=r&&{[r]:'cur'}),...c},t:[['need',ks.map(k=>`${k}:${N[k]}`)],['missing',m],['best',best()||'none']]});
s('i',`We need ${[...I.t].join(', ')}. ${many(m,'letter')} missing.`,{...st(0),w:null,p:{},c:{}});
for(let r=0;r<n;r++){const h=a[r],k=N[h]>0;if(k)m--;N[h]=(N[h]||0)-1;s('a',k?`"${h}" was owed. Missing is now ${m}.`:ks.includes(h)?`"${h}" is a spare. Missing stays ${m}.`:`"${h}" is not needed. Missing stays ${m}.`,st(r));
while(m===0){if(!B||r-L<B[1]-B[0])B=[L,r];s('b',`Everything is inside. Length ${r-L+1}, best "${best()}".`,st(r,G(rng(L,r))));const x=a[L];N[x]=(N[x]||0)+1;const y=N[x]>0;if(y)m++;L++;s('o',y?`"${x}" leaves and we owe it again. Stop shrinking.`:`"${x}" leaves and we are still complete.`,st(r))}}
s('b',B?`Smallest window: "${best()}".`:'Something was still missing at the end. No window exists.',{...st(n-1),w:B,p:{},c:B?G(rng(...B)):{}});return best()}};

RUN['expand-centre']={q:'Find the longest piece of a string that reads the same forwards and backwards.',
f:{a:['s','str',{n:[1,8],...LET,low:1}]},
x:[[{a:'cabbad'},'"abba" has an even length, so its centre is between two letters.'],[{a:'racecar'},'The whole word.'],[{a:'abc'},'Only single letters. Any one of them is correct.']],
r(){const h=rng(1,R(1,3)).map(()=>pick([...'abc'])).join(''),m=pick(['','a','b']);return{a:(pick([...'cd'])+h+m+[...h].reverse().join('')+pick([...'de'])).slice(0,8)}},want:x=>x.length>2,
go(s,I){const a=[...I.a],n=a.length;let B=[0,-1];const cut=()=>a.slice(B[0],B[1]+1).join('');const st=(L,R,c)=>({a,p:{...(L>=0&&{L}),...(R<n&&{R})},c,t:[['best',cut()||'none']]});
for(let c=0;c<n;c++)for(const e of[0,1]){let L=c,R=c+e;if(R>=n)continue;if(e&&a[L]!==a[R]){s('v',`Even centre between "${a[L]}" and "${a[R]}": no match.`,st(L,R,{[L]:'wait',[R]:'wait'}));continue}
s(e?'v':'o',e?`Even centre: "${a[L]}" matches "${a[R]}".`:`Odd centre at "${a[c]}".`,st(L,R,cls(rng(L,R),'cur')));
while(L>=0&&R<n&&a[L]===a[R]){if(R-L>e)s('x',`"${a[L]}" matches "${a[R]}". Keep growing.`,st(L,R,{...cls(rng(L,R),'win'),[L]:'cur',[R]:'cur'}));L--;R++}
if(R-L-2>B[1]-B[0]){B=[L+1,R-1];s('b',`New best: "${cut()}".`,st(L+1,R-1,G(rng(...B))))}}
s('b',`Longest is "${cut()}".`,st(-1,99,G(rng(...B))));return cut()}};

RUN['digit-carry']={q:'You get two whole numbers written as strings, possibly too long for a normal number type. Return their sum as a string.',
f:{a:['a','str',{n:[1,6],ch:/^\d+$/,say:'digits'}],b:['b','str',{n:[1,6],ch:/^\d+$/,say:'digits'}]},fix:I=>{I.a=I.a.replace(/^0+(?=\d)/,'');I.b=I.b.replace(/^0+(?=\d)/,'')},
x:[[{a:'957',b:'68'},''],[{a:'99',b:'1'},'The last carry adds a new digit.'],[{a:'0',b:'0'},'The answer is "0", not an empty string.']],
r:()=>({a:''+R(100,9999),b:''+R(10,999)}),
go(s,I){const n=Math.max(I.a.length,I.b.length)+1,row=x=>[...x.padStart(n,' ')].map(c=>c.trim()),a=row(I.a),b=row(I.b),O=[];let c=0;const st=i=>{const k=i>=0?{[i]:'cur',...cls(rng(i+1,n-1),'done')}:{};return{a,b,an:'a',bn:'b',p:i>=0?{col:i}:{},c:k,d:k,t:[['carry',c],['out',[...O].reverse()]]}};
s('i',`${I.a} + ${I.b}. Start at the right.`,st(-1));for(let i=n-1;i>=0;i--){if(i===0&&!c)break;const x=+a[i]||0,y=+b[i]||0,q=x+y+c;s('a',`${c} carried + ${x} + ${y} = ${q}.`,st(i));O.push(q%10);c=q/10|0;s('o',`Write ${q%10}, carry ${c}.`,st(i))}const r=[...O].reverse().join('');s('e',`Reverse the output: ${r}.`,st(-1));return r}};

/* ---------- stacks and queues ---------- */
RUN['bracket-stack']={q:'You get a string made of ( ) [ ] { }. Return true if every bracket is closed by the same kind, in the right order.',
f:{a:['s','str',{n:[1,10],ch:/^[()[\]{}]+$/,say:'brackets'}]},
x:[[{a:'{[()()]}'},''],[{a:'(]'},'Wrong kind of closer.'],[{a:'(()'},'One opener is never closed.'],[{a:')('},'A closer with nothing open.']],
r(){const g=d=>d<1?'':pick([()=>{const p=pick(['()','[]','{}']);return p[0]+g(d-1)+p[1]},()=>g(d-1)+g(d-1)])();let t='';while(t.length<4||t.length>8)t=g(4);if(Math.random()<.3){const i=R(0,t.length-1);t=t.slice(0,i)+pick([...'()[]{}'])+t.slice(i+1)}return{a:t}},
go(s,I){const a=[...I.a],n=a.length,S=[],P={')':'(',']':'[','}':'{'};const st=(i,c={})=>({a,p:i<n?{ch:i}:{},c:{...cls(rng(0,i-1),'done'),...cls(S.map(x=>x[1]),'wait'),...(i<n?{[i]:'cur'}:{}),...c},t:[['stack',S.map(x=>x[0])]]});
for(let i=0;i<n;i++){const h=a[i];if(!P[h]){S.push([h,i]);s('p',`${h} opens. Push it.`,st(i));continue}const t=S.at(-1);if(!t){s('c',`${h} closes, but nothing is open. Return false.`,st(i));return false}if(t[0]!==P[h]){s('c',`${h} closes, but the top is ${t[0]}. They do not match. Return false.`,st(i,{[t[1]]:'wait'}));return false}s('c',`${h} closes. The top is ${t[0]}, which matches.`,st(i,{[t[1]]:'good',[i]:'good'}));S.pop();s('o','Pop it.',st(i))}
if(S.length){s('e',`${many(S.length,'opener')} left on the stack. Return false.`,st(n));return false}s('e','The stack is empty, so every bracket is matched.',st(n,G(rng(0,n-1))));return true}};

RUN['min-stack']={q:'Build a stack that can push, pop and tell you its smallest value, each in O(1) time.',
f:{o:['steps','ops',{n:[1,9],re:/^(push -?\d{1,2}|pop|getMin)$/,say:'push 5, pop, getMin'}]},
fix:({o})=>{let d=0;for(const x of o){d+=x[0]==='p'&&x[1]==='u'?1:x==='pop'?-1:0;if(d<0||(x==='getMin'&&!d))bad(`"${x}" would run on an empty stack.`);if(d>5)bad('The drawing holds 5 items at once.')}},
x:[[{o:['push 5','push 3','push 7','push 2','getMin','pop','getMin']},'The answers are the two getMin calls.'],[{o:['push 1','push 1','pop','getMin']},'With equal values, one pop must not lose the minimum.'],[{o:['push 4','push 9','getMin']},'']],
r(){const o=[];let d=0;while(o.length<7){const k=d<2?0:R(0,5);if(k<3&&d<5){o.push('push '+R(1,9));d++}else if(k===3&&d>1){o.push('pop');d--}else if(k>3&&o.at(-1)!=='getMin')o.push('getMin')}if(!o.includes('getMin'))o.push('getMin');return{o}},
go(s,{o}){const A=[],M=[],out=[];const st=(op,k='cur')=>({a:fill(A,5),b:fill(M,5),an:'stack',bn:'mins',p:A.length?{top:A.length-1}:{},c:{[A.length-1]:k},d:{[A.length-1]:k},t:[['call',op],['answers',[...out]]]});for(const x of o){if(x==='pop'){const v=A.pop();M.pop();s('o',`Pop ${v}. ${M.length?`The minimum is ${M.at(-1)}, with no searching.`:'The stack is empty now.'}`,st(x))}else if(x==='getMin'){out.push(M.at(-1));s('g',`getMin just reads the top of mins: ${M.at(-1)}.`,st(x,'good'))}else{const v=+x.slice(5);A.push(v);M.push(Math.min(v,M.at(-1)??v));s('p',`Push ${v}. The minimum up to here is ${M.at(-1)}.`,st(x))}}return out}};

RUN['expression-stack']={q:'You get a calculation in reverse Polish form, where the operator comes after its two numbers. Work out the result. Division drops the part after the decimal point.',
f:{a:['tokens','toks',{n:[1,9]}]},
fix({a}){const S=[];for(const x of a){if(/^\d{1,2}$/.test(x))S.push(+x);else if(/^[-+*/]$/.test(x)){if(S.length<2)bad(`"${x}" needs two numbers before it.`);const b=S.pop(),q=S.pop();if(x==='/'&&!b)bad('That divides by zero.');S.push(x==='+'?q+b:x==='-'?q-b:x==='*'?q*b:Math.trunc(q/b))}else bad(`"${x.slice(0,8)}" is not a number or an operator.`);if(S.length>4)bad('The drawing holds 4 waiting numbers.');if(Math.abs(S.at(-1))>9999)bad('The numbers get too big to draw.')}if(S.length>1)bad('There are numbers left over. Add an operator.')},
x:[[{a:['4','2','1','+','*','3','-']},'4 × (2 + 1) - 3 = 9.'],[{a:['8','3','-']},'The order matters: 8 - 3, not 3 - 8.'],[{a:['7','2','/']},'3.5 becomes 3.']],
r(){const o=()=>pick(['+','-','*']),n=()=>''+R(1,9);return{a:pick([()=>[n(),n(),n(),o(),o(),n(),o()],()=>[n(),n(),o(),n(),n(),o(),o()],()=>[n(),n(),o(),n(),o(),n(),o()]])()}},
go(s,{a}){const n=a.length,S=[];const st=(i,c={},d={})=>({a,b:fill(S,4),an:'tokens',bn:'stack',p:i<n?{t:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<n&&{[i]:'cur'}),...c},d,t:[]});
a.forEach((x,i)=>{if(!isNaN(x)){S.push(+x);s('p',`${x} is a number. It waits.`,st(i,{},{[S.length-1]:'cur'}))}else{const z=S.length;s('o',`${x} needs two numbers: ${S[z-2]} and ${S[z-1]}.`,st(i,{},{[z-1]:'wait',[z-2]:'wait'}));const b=S.pop(),q=S.pop(),r=(x==='+'?q+b:x==='-'?q-b:x==='*'?q*b:Math.trunc(q/b))+0;S.push(r);s('o',`${q} ${x} ${b<0?`(${b})`:b} = ${r}. Push the result back.`,st(i,{},{[S.length-1]:'cur'}))}});s('e',`One number is left. That is the answer: ${S[0]}.`,st(n,{},{0:'good'}));return S[0]}};

RUN['decode-stack']={q:'In this code, k[text] means "text repeated k times", and it can be nested. Return the decoded string.',
f:{a:['s','str',{n:[1,11],ch:/^[a-z0-9[\]]+$/,low:1,say:'characters: letters, digits and [ ]'}]},
fix({a}){let i=0;const p=()=>{let o='';while(i<a.length&&a[i]!==']'){if(/\d/.test(a[i])){let k='';while(/\d/.test(a[i]||''))k+=a[i++];if(a[i]!=='[')bad(`Put a [ after ${k}.`);if(!+k)bad('Repeat at least once.');i++;const t=p();if(a[i]!==']')bad('A ] is missing.');i++;if(t.length*k>40)bad('The decoded text would be longer than 40 letters.');o+=t.repeat(+k)}else if(a[i]==='[')bad('A [ needs a number before it.');else o+=a[i++]}if(o.length>40)bad('The decoded text would be longer than 40 letters.');return o};p();if(i<a.length)bad('There is a ] with no [ before it.')},
x:[[{a:'3[a2[c]]'},'The inside becomes "acc", then three times that.'],[{a:'2[ab]c'},'Letters can come after a group too.'],[{a:'10[z]'},'Numbers can have two digits.']],
r(){const l=()=>pick([...'abcxyz']);return{a:pick([()=>`${R(2,3)}[${l()}${R(2,3)}[${l()}]]`,()=>`${R(2,4)}[${l()}${l()}]${l()}`,()=>`${l()}${R(2,3)}[${l()}]${R(2,3)}[${l()}]`,()=>`2[${R(2,3)}[${l()}]${l()}]`])()}},
go(s,I){const a=[...I.a],z=a.length,S=[];let c='',n=0;const st=(i,x={})=>({a,p:i<z?{ch:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<z&&{[i]:'cur'}),...x},t:[['cur','"'+c+'"'],['num',n],['shelf',S.map(q=>`"${q[0]}" x${q[1]}`)]]});
a.forEach((h,i)=>{if(h>='0'&&h<='9'){n=n*10+ +h;s('d',`A digit. The next group repeats ${n} times.`,st(i))}else if(h==='['){S.push([c,n]);const m=`Shelve "${c}" and the ${n}. Start fresh inside.`;c='';n=0;s('o',m,st(i))}else if(h===']'){const[b,k]=S.pop(),o=c;c=b+c.repeat(k);s('c',`Take back "${b}" and add "${o}" ${many(k,'time')}: "${c}".`,st(i))}else{c+=h;s('l',`A letter. cur is "${c}".`,st(i))}});s('e',`Decoded: "${c}".`,st(z,G(rng(0,z-1))));return c}};

RUN['collision-stack']={q:'Each number is an asteroid in a row. Its size is the number and its sign is the direction: plus flies right, minus flies left, all at the same speed. When two meet, the smaller one explodes, and equal ones both explode. Which are left?',
f:{a:['asteroids','ints',{n:[1,7],v:[-20,20]}]},fix:({a})=>{if(a.includes(0))bad('0 has no direction, so it cannot be used.')},
x:[[{a:[6,3,-4,8,-5,-9]},'-9 destroys 8 and then 6.'],[{a:[8,-8]},'Equal sizes destroy each other.'],[{a:[-2,-1,1,2]},'They fly apart, so nobody ever meets.']],
r:()=>({a:rng(1,6).map(()=>R(1,9)*(Math.random()<.5?-1:1))}),want:(x,I)=>x.length<I.a.length-1,
go(s,{a}){const n=a.length,S=[];const st=(i,d={})=>({a,b:fill(S,n),an:'items',bn:'stack',p:i<n?{x:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<n&&{[i]:'cur'})},d,t:[]});
a.forEach((x,i)=>{let ok=1;while(ok&&x<0&&S.at(-1)>0){const t=S.at(-1);if(t<-x){s('w',`${x} meets ${t}. ${t} is smaller, so it is gone.`,st(i,{[S.length-1]:'wait'}));S.pop()}else if(t===-x){s('q',`${x} meets ${t}. Same size, so both are gone.`,st(i,{[S.length-1]:'wait'}));S.pop();ok=0}else{ok=0;s('d',`${x} meets ${t}. ${t} is bigger, so ${x} is gone.`,st(i,{[S.length-1]:'good'}))}}if(ok){S.push(x);s('p',x>0?`${x} flies right. Nothing to hit yet.`:`${x} has nobody left to hit. It survives.`,st(i,{[S.length-1]:'cur'}))}});s('e',S.length?`Survivors: ${S.join(', ')}.`:'Nobody survives.',st(n,G(rng(0,S.length-1))));return S}};

RUN['monotonic-stack']={q:'For each number in a list, find the first bigger number to its right. Use -1 if there is none.',
f:{a:['nums','ints',{n:[1,8],v:[1,20]}]},
x:[[{a:[5,3,1,4,2,6]},''],[{a:[5,4,3]},'Only falling, so nobody gets an answer.'],[{a:[2,2,3]},'Equal does not count as bigger.']],
r:()=>({a:RA(6,1,9)}),
go(s,{a}){const n=a.length,S=[],O=Array(n).fill('?');const st=(i,c={})=>({a,p:i<n?{i}:{},c:{...cls(rng(0,i-1),'done'),...cls(S,'wait'),...(i<n?{[i]:'cur'}:{}),...c},t:[['stack',S.map(x=>`${x} (${a[x]})`)],['ans',O]]});
for(let i=0;i<n;i++){s('r',`${a[i]} arrives.${S.length?'':' Nobody is waiting.'}`,st(i));while(S.length&&a[S.at(-1)]<a[i]){const j=S.pop();O[j]=a[i];s('w',`${a[i]} beats ${a[j]}. That is its answer, so pop it.`,st(i,{[j]:'good'}))}S.push(i);s('p',`${a[i]} joins the stack and waits.`,st(i))}
for(const j of S)O[j]=-1;s('e','Anyone still on the stack has no greater value: -1.',st(n));return O}};

RUN['monotonic-deque']={q:'A window of size k slides over a list one step at a time. Return the biggest number in the window at every stop.',
f:{a:['nums','ints',{n:[1,8],v:[1,20]}],k:['k','int',{v:[1,8]}]},fix:({a,k})=>{if(k>a.length)bad(`k cannot be more than ${a.length}, the length of the list.`)},
x:[[{a:[4,2,1,5,3,2,1,6],k:3},''],[{a:[9,5,3,1],k:2},'The old maximum has to expire from the front.'],[{a:[7,2],k:1},'With k = 1 it is the list itself.']],
r:()=>({a:RA(7,1,9),k:R(2,3)}),
go(s,{a,k}){const n=a.length,D=[],O=[];const st=(r,c={})=>({a,w:[Math.max(0,r-k+1),r],p:{R:r},c:{...cls(rng(0,r-k),'done'),...cls(D,'wait'),[r]:'cur',...c},t:[['deque',D.map(x=>`${x} (${a[x]})`)],['out',O]]});
for(let r=0;r<n;r++){while(D.length&&a[D.at(-1)]<=a[r]){const j=D.pop();s('w',`${a[r]} is newer and at least as tall as ${a[j]}. Remove ${a[j]} from the back.`,st(r,{[j]:'done'}))}
D.push(r);s('p',`${a[r]} joins the back.`,st(r));if(D[0]<=r-k){const j=D.shift();s('x',`${a[j]} has left the window. Remove it from the front.`,st(r,{[j]:'done'}))}
if(r>=k-1){O.push(a[D[0]]);s('o',`The front is the max of this window: ${a[D[0]]}.`,st(r,{[D[0]]:'good'}))}}return O}};

RUN['histogram-stack']={q:'You get the heights of bars that stand side by side, each 1 wide. Find the area of the biggest rectangle that fits inside them.',
f:{a:['heights','ints',{n:[1,7],v:[1,12]}]},
x:[[{a:[2,1,5,6,2,3]},'Height 5 across two bars.'],[{a:[4]},'One bar.'],[{a:[2,2,2]},'Equal bars join into one wide rectangle.']],
r:()=>({a:RA(6,1,7)}),
go(s,I){const a=[...I.a,0],n=a.length,S=[];let b=0,B,H;const st=(i,c={},w)=>({a,w,p:i<n?{i}:{},c:{...cls(rng(0,i-1),'done'),...cls(S,'wait'),...(i<n&&{[i]:'cur'}),...c},t:[['stack',S.map(x=>`${x} (${a[x]})`)],['best',b]]});
for(let i=0;i<n;i++){while(S.length&&a[S.at(-1)]>=a[i]){const j=S.pop(),l=S.length?S.at(-1):-1,q=a[j]*(i-l-1),y=q>b;if(y){b=q;B=[l+1,i-1];H=a[j]}s('w',`Height ${a[j]} stops here. Width ${i-l-1}, area ${q}${y?', the best so far':''}.`,st(i,{[j]:'good'},[l+1,i-1]))}S.push(i);s('p',i<n-1?`${a[i]} joins the stack. It may still grow.`:'The 0 at the end has emptied the stack.',st(i))}
s('e',`Largest rectangle is ${b}: height ${H}, width ${B[1]-B[0]+1}.`,{...st(n,G(rng(...B)),B),t:[['stack',[]],['best',b]]});return b}};

RUN['iterative-inorder']={q:'Return the values of a binary tree in in-order (left side, node, right side) without using recursion.',
f:{t:['root','tree',{v:[0,99]}]},
x:[[{t:[5,3,8,1,4,null,9]},'This is a search tree, so the output comes out sorted.'],[{t:[1,null,2]},'No left side at all.'],[{t:[7]},'Just the root.']],r:()=>({t:rbst()}),
go(s,{t}){const{pos,K,E,root}=tree(t),S=[],O=[];const st=(u,x)=>({pos,E,c:{...cls(O,'done'),...cls(S,'wait'),...(u!=null&&{[u]:x||'cur'})},t:[['stack',[...S]],['out',[...O]]]});let c=root;s('i','Start at the root with an empty stack.',st(root));while(c!=null||S.length){while(c!=null){S.push(c);s('l',`Push ${c}, then slide left.`,st(c));c=K[c][0]}c=S.pop();s('p',`Nothing further left. Pop ${c} and write it down.`,st(c,'good'));O.push(c);const r=K[c][1];s('r',r!=null?`Step right to ${r}.`:`${c} has no right child. Back to the stack.`,st(r));c=r}s('w',O.every((x,i)=>!i||x>O[i-1])&&O.length>1?'Both are empty. The output is sorted, because this is a BST.':'Both are empty. Every node was visited once.',st(null));return O}};

const qOps=(o,re)=>{let d=0;for(const x of o){d+=/^p(ush|ut)/.test(x)?1:-1;if(d<0)bad(`"${x}" would run on an empty queue.`);if(d>5)bad('The drawing holds 5 items at once.')}};
RUN['queue-two-stacks']={q:'Build a first-in, first-out queue using only two stacks. Return what each pop gives.',
f:{o:['steps','ops',{n:[1,10],re:/^(push \d{1,2}|pop)$/,say:'push 1, pop'}]},fix:({o})=>qOps(o),
x:[[{o:['push 1','push 2','push 3','pop','push 4','pop','pop','pop']},'They come out in the order they went in.'],[{o:['push 5','pop','push 6','pop']},'The outbox is empty each time, so each pop pours.'],[{o:['push 1','push 2','pop']},'']],
r(){const o=[];let d=0;while(o.length<8){if(d<4&&(d<1||Math.random()<.55)){o.push('push '+R(1,9));d++}else{o.push('pop');d--}}return{o}},want:x=>x.length>1,
go(s,{o}){const I=[],O=[],out=[];const st=(op,c={},d={})=>({a:fill(I,5),b:fill(O,5),an:'inbox',bn:'outbox',p:{},c,d,t:[['call',op],['popped',[...out]]]});
for(const x of o){if(x!=='pop'){I.push(+x.slice(5));s('p',`Push ${I.at(-1)} into the inbox. The top is on the right.`,st(x,{[I.length-1]:'cur'}));continue}if(!O.length){s('t','The outbox is empty, so pour the inbox over.',st(x,cls(rng(0,I.length-1),'wait')));while(I.length)O.push(I.pop());s('t',`The order is flipped. ${O.at(-1)}, the oldest, is on top.`,st(x,{},cls(rng(0,O.length-1),'win')))}s('o',`Pop ${O.at(-1)} from the outbox.`,st(x,{},{[O.length-1]:'good'}));out.push(O.pop())}s('o',`Out came ${out.join(', ')||'nothing yet'}: first in, first out.`,st('-'));return out}};

RUN['circular-queue']={q:'Build a queue that holds a fixed number of items in one array. A push on a full queue fails, and a pop on an empty one gives nothing. Return what each pop gives.',
f:{cap:['capacity','int',{v:[1,6]}],o:['steps','ops',{n:[1,12],re:/^(push [A-Za-z]|pop)$/,say:'push A, pop'}]},
x:[[{cap:5,o:['push A','push B','push C','push D','pop','pop','push E','push F','push G','push H']},'F wraps round to slot 0. H does not fit.'],[{cap:2,o:['push A','push B','push C','pop']},'C is refused because the queue is full.'],[{cap:3,o:['pop']},'Nothing to take.']],
r(){const o=[];let c=65,d=0;const cap=R(3,5);while(o.length<10){if(Math.random()<(d<2?.85:.6)){o.push('push '+String.fromCharCode(c++));d=Math.min(cap,d+1)}else{o.push('pop');d=Math.max(0,d-1)}}return{cap,o}},want:x=>x.length>1,
go(s,{cap,o}){const B=Array(cap).fill(''),out=[];let h=0,n=0;const st=(op,c={})=>({a:[...B],p:{head:h,next:(h+n)%cap},c:{...cls(rng(0,n-1).map(i=>(h+i)%cap),'win'),...c},t:[['call',op],['count',n+' of '+cap],['popped',[...out]]]});s('i',`${many(cap,'slot')}. "next" is where the next item will go.`,st('-'));
for(const x of o){if(x==='pop'){if(!n){s('o','Count is 0. Nothing to take.',st(x));out.push(null);continue}const v=B[h];s('o',`Take ${v} from head.`,st(x,{[h]:'good'}));out.push(v);B[h]='';h=(h+1)%cap;n--;s('o',`Head moves to slot ${h}. Nothing is shifted.`,st(x));continue}const v=x.slice(5);if(n===cap){s('f',`Count is ${n} of ${cap}. No room for ${v}.`,st(x));continue}const i=(h+n)%cap,w=h+n>=cap;B[i]=v;n++;s('p',w?`Past the end, so wrap round: ${v} goes in slot ${i}.`:`${v} goes in slot ${i}.`,st(x,{[i]:'cur'}))}return out}};
RUN['reverse-list']={q:'You get the head of a linked list. Turn all the arrows around and return the new head.',
f:{n:['list','ints',{n:[1,5],v:[0,99]}]},x:[[{n:[1,2,3,4]},''],[{n:[7]},'One node stays as it is.'],[{n:[1,2]},'']],r:()=>({n:RA(R(3,5),1,20)}),
go(s,{n}){const N=n.length,nx=rng(1,N);let p=-1,c=0;const v=i=>i<0||i>=N?'null':n[i];const st=(x={},q={})=>({n,nx,p:{prev:p,cur:c,...x},c:{...cls(rng(0,p),'done'),...(c<N?{[c]:'cur'}:{}),...q},t:[]});
s('i','prev starts at null, cur at the head.',st());while(c<N){const t=nx[c];s('s',`Save: remember that next is ${v(t)}.`,st({next:t}));nx[c]=p;s('f',`Flip: ${n[c]} now points back to ${v(p)}.`,st({next:t}));p=c;c=t;s('c','Step, step: prev and cur both move right.',st())}
s('e',`cur is null, so prev (${v(p)}) is the new head.`,st({},{...cls(rng(0,N-1),'win'),[N-1]:'good'}));return[...n].reverse()}};

RUN['fast-slow']={q:'Return the middle node of a linked list in one pass. If there are two middles, return the second one.',
f:{n:['list','ints',{n:[1,6],v:[0,99]}]},x:[[{n:[1,2,3,4,5,6]},'Even length: the second middle.'],[{n:[1,2,3,4,5]},'Odd length: the exact middle.'],[{n:[9]},'']],r:()=>({n:RA(R(4,6),1,20)}),
go(s,{n}){const N=n.length,nx=rng(1,N);let a=0,b=0;const v=i=>i>=N?'null':n[i];const st=(c={})=>({n,nx,p:{slow:a,fast:b},c:{[a]:'cur',...(b<N?{[b]:b===a?'cur':'win'}:{}),...c},t:[]});
s('i','Both start at the head.',st());while(b<N&&b+1<N){a++;b+=2;s('m',`slow is on ${n[a]}. fast is on ${v(b)}.`,st())}s('e',`fast is out of road. The middle is ${n[a]}.`,st({[a]:'good'}));return n[a]}};

RUN['cycle-start']={q:'The last node of a linked list may point back to an earlier node. Return the value where that loop begins, or none if there is no loop. Use constant extra memory.',
f:{n:['list','ints',{n:[2,7],v:[0,99]}],k:['back to position','int',{v:[-1,5]}]},fix:({n,k})=>{if(k>n.length-2)bad(`Use -1 for no loop, or 0 to ${n.length-2}.`)},
x:[[{n:[1,2,3,4,5,6,7],k:2},'The last node points back to position 2, which holds 3.'],[{n:[4,8,6,3],k:0},'The whole list is one loop.'],[{n:[1,2,3,4],k:-1},'-1 means the last node points to null.']],
r(){const N=R(5,7);return{n:RA(N,1,20,true),k:Math.random()<.85?R(0,N-3):-1}},
go(s,{n,k}){const N=n.length,nx=rng(1,N);nx[N-1]=k<0?null:k;let pos;if(k<0)pos=n.map((_,i)=>[30+i*Math.min(54,300/(N-1)),96]);else{const m=N-k,Q=Math.min(74,m===2?44:28+m*9),g=Math.min(54,(318-2*Q)/Math.max(1,k)),x0=26+k*g;pos=n.map((_,i)=>i<k?[26+i*g,96]:[x0+Q-Q*Math.cos((i-k)/m*2*Math.PI),96-Q*Math.sin((i-k)/m*2*Math.PI)])}
let a=0,b=0;const st=(p,c={})=>({n,nx,pos,p:p==null?{slow:a,...(b!=null&&{fast:b})}:{p,slow:a},c:{[a]:'cur',...(p==null?(b!=null?{[b]:a===b?'cur':'win'}:{}):{[p]:'cur'}),...c},t:[]});
s('i',k<0?`Both start at the head. Node ${n[N-1]} points to null.`:`Both start at the head. Node ${n[N-1]} points back to ${n[k]}.`,st());
for(;;){if(b==null||nx[b]==null){s('w','fast has run off the end, so there is no loop.',st(null));return null}a=nx[a];b=nx[nx[b]];s('m',`slow on ${n[a]}, fast on ${b==null?'null':n[b]}.`,st(null));if(a===b)break}
s('x',`They meet on ${n[a]}. There is a loop.`,st(null,{[a]:'good'}));let p=0;s('p','Put p at the head. slow stays where it is.',st(p));while(p!==a){p=nx[p];a=nx[a];s('q',`One step each: p on ${n[p]}, slow on ${n[a]}.`,st(p))}s('e',`They meet on ${n[p]}, where the loop begins.`,st(p,{[p]:'good'}));return n[p]}};

RUN['gap-pointers']={q:'Remove the nth node counted from the end of a linked list, in one pass. Return the list that is left.',
f:{l:['list','ints',{n:[1,5],v:[0,99]}],k:['n','int',{v:[1,5]}]},fix:({l,k})=>{if(k>l.length)bad(`n cannot be more than ${l.length}, the length of the list.`)},
x:[[{l:[1,2,3,4,5],k:2},'4 is the second from the end.'],[{l:[1,2,3],k:3},'This removes the head. The dummy makes it an ordinary case.'],[{l:[1],k:1},'Nothing is left.']],r(){const l=RA(5,1,20);return{l,k:R(1,5)}},
go(s,{l,k}){const n=['D',...l],N=n.length,nx=rng(1,N),T=[['n',`${k} (remove ${nth(k)} from the end)`]];let a=0,b=0;const st=(c={})=>({n,nx,p:{slow:a,fast:b},c:{0:'done',[a]:'cur',...(b<N?{[b]:'cur'}:{}),...c},t:T});
s('i','D is the dummy. Both pointers start there.',st());for(let i=0;i<=k;i++){b++;s('g',`Open the gap: fast is ${i+1} ahead.`,st())}while(b<N){a++;b++;s('m',`Move both. The gap stays ${k+1}.`,st())}
const g=a+1;s('d',`fast is null. slow.next is ${n[g]}, the one to remove.`,st({[g]:'wait'}));nx[a]=g+1;s('d','Point around it.',st({[g]:'done'}));const h=nx[0];s('e',h<N?'Return dummy.next, the real head.':'dummy.next is null: the list is empty now.',{n,nx,p:{head:h},c:{0:'done',[g]:'done',...(h<N&&{[h]:'good'})},t:T});return l.filter((_,i)=>i+1!==g)}};

RUN['merge-lists']={q:'You get two sorted linked lists. Join them into one sorted list by re-pointing the existing nodes.',
f:{A:['a','ints',{n:[1,3],v:[0,99],sort:1}],B:['b','ints',{n:[1,3],v:[0,99],sort:1}]},x:[[{A:[1,4,6],B:[2,3,7]},''],[{A:[1,2],B:[5,6]},'One list runs out first, and the rest is attached in one move.'],[{A:[3],B:[3]},'Equal values: take from a first.']],r:()=>({A:asc(RA(3,1,20)),B:asc(RA(3,1,20))}),
go(s,{A,B}){const na=A.length,nb=B.length,n=['D',...A,...B],nx=[null,...A.map((_,i)=>i<na-1?i+2:null),...B.map((_,i)=>i<nb-1?na+i+2:null)],ord=rng(1,na+nb).sort((x,y)=>n[x]-n[y]||x-y),pos=[[26,82],...rng(1,na+nb).map(i=>[82+ord.indexOf(i)*50,i<=na?34:122])];let a=1,b=na+1,t=0;const D=[];const st=(c={})=>({n,nx,pos,p:{tail:t,...(a&&{a}),...(b&&{b})},c:{0:'done',...cls(D,'win'),...(a&&{[a]:'cur'}),...(b&&{[b]:'cur'}),...c},t:[['merged',D.map(i=>n[i])]]});
s('i','List a on top, list b below. tail sits on the dummy.',st());
while(a&&b){const y=n[a]<=n[b],x=y?a:b;s(y?'a':'b',n[a]===n[b]?`Both are ${n[a]}. Take the one from a.`:`${n[a]} or ${n[b]}? ${n[x]} is smaller, so attach it.`,st({[x]:'good'}));if(y)a=nx[a];else b=nx[b];nx[t]=x;t=x;D.push(x);s('t',`tail moves to ${n[t]}.`,st())}
const r=a||b;nx[t]=r;for(let i=r;i;i=nx[i])D.push(i);a=b=null;s('r',`One list is empty. Attach the rest (starting at ${n[r]}) in one go.`,{...st(),p:{tail:t}});const O=D.map(i=>n[i]);s('e',`Follow the arrows: ${O.join(' ')}.`,{...st(G(D)),p:{head:nx[0]}});return O}};

RUN['reorder-list']={q:'Reorder a linked list so it goes first, last, second, second last, and so on. Move the nodes, not the values.',
f:{n:['list','ints',{n:[3,5],v:[0,99]}]},x:[[{n:[1,2,3,4,5]},''],[{n:[1,2,3,4]},'With an even count, the middle ends up last.'],[{n:[8,6,7]},'']],r:()=>({n:RA(R(4,5),1,20,true)}),
go(s,{n}){const N=n.length,X=[50,115,180,245,310],row=o=>n.map((_,i)=>[X[o.indexOf(i)],44]),nx=n.map((_,i)=>i<N-1?i+1:null);let pos=row(rng(0,N-1));const st=(p,c={})=>({n,nx,pos,p:Object.fromEntries(Object.entries(p).filter(x=>x[1]!=null)),c,t:[]});const M=N>>1,want=[];for(let i=0,j=N-1;i<=j;i++,j--){want.push(i);if(i<j)want.push(j)}const vals=want.map(i=>n[i]);
s('m',`A normal list. We want ${vals.join(', ')}.`,st({head:0}));s('m',`Fast and slow give the middle: ${n[M]}.`,st({mid:M},{[M]:'cur'}));nx[M]=null;pos=n.map((_,i)=>[X[i],i<=M?44:122]);const back=rng(M+1,N-1);s('c','Cut after the middle. Two separate lists.',st({mid:M,second:M+1},cls(back,'win')));
back.forEach(i=>nx[i]=i===M+1?null:i-1);pos=n.map((_,i)=>i<=M?[X[i],44]:[X[N-1-i],122]);s('r',`Reverse the second half: ${[...back].reverse().map(i=>n[i]).join(' then ')}.`,st({first:0,second:N-1},cls(back,'win')));
let f=0,g=N-1;const D=[];while(g!=null){const a=nx[f],b=nx[g];nx[f]=g;nx[g]=a;D.push(f,g);const m=`Weave: ${n[f]} points to ${n[g]}, and ${n[g]} points to ${n[a]}.`;f=a;g=b;s('w',m,st({first:f,second:g},G(D)))}
pos=row(want);s('w',`Laid out in order: ${vals.join(', ')}.`,st({head:0},G(rng(0,N-1))));return vals}};

RUN['lru-cache']={q:'Build a cache that holds a fixed number of keys. Reading or writing a key makes it the most recent. When it is full, a new key pushes out the one that was used longest ago. Return what each get finds, or -1.',
f:{cap:['capacity','int',{v:[1,4]}],o:['steps','ops',{n:[1,9],re:/^(get|put) [A-Z]$/,say:'put A, get A'}]},
x:[[{cap:3,o:['put A','put B','put C','get A','put D','get B']},'A was just used, so D pushes out B.'],[{cap:2,o:['put A','put B','put C','get A','get C']},'Without the get, A is the oldest and goes.'],[{cap:1,o:['put A','put A','get A']},'Writing the same key again does not push anything out.']],
r(){const cap=R(2,3),K=[...'ABCD'],o=['put A','put B'];while(o.length<8)o.push((Math.random()<.45?'get ':'put ')+pick(K));return{cap,o}},want:x=>x.length>1,
go(s,{cap,o}){let L=[];const out=[];const st=(op,c={})=>{const pos={front:[34,52],...Object.fromEntries(L.map((k,i)=>[k,[96+i*58,52]]))},ns=['front',...L];return{pos,nodes:ns,tx:Object.fromEntries(ns.map(k=>[k,k==='front'?'new':k])),E:L.map((k,i)=>[i?L[i-1]:'front',k]),c:{front:'done',...c},t:[['call',op],['map keys',[...L].sort()],['answers',[...out]]]}};
s('p',`Capacity is ${cap}. The most recent item is always next to "new".`,st('-'));for(const x of o){const k=x.slice(4),h=L.includes(k);if(x[0]==='g'){if(!h){out.push(-1);s('x',`get ${k}: not in the map, so return -1.`,st(x));continue}out.push(k);s('g',`get ${k}: the map jumps straight to it.`,st(x,{[k]:'cur'}));if(L[0]!==k){L=[k,...L.filter(y=>y!==k)];s('g','It was just used, so move it to the front.',st(x,{[k]:'cur'}))}continue}
if(h){L=[k,...L.filter(y=>y!==k)];s('p',`put ${k}: it is already there. Update it and move it to the front.`,st(x,{[k]:'cur'}));continue}L=[k,...L];const v=L.length>cap?L.at(-1):null;s('p',`put ${k}: add it at the front.${v?` That makes ${L.length}, one too many.`:''}`,st(x,{[k]:'cur',...(v&&{[v]:'wait'})}));if(v){L.pop();s('v',`Evict the last one, ${v}, from the list and from the map.`,st(x,{[k]:'cur'}))}}return out}};

RUN['copy-random']={q:'Every node in a linked list has a normal next pointer and a random pointer that may go to any node or to null. Make a full copy that shares nothing with the original.',
f:{r:['random of 1, 2, 3','ints',{n:[3,3],v:[0,3]}]},fix:({r})=>r.forEach((x,i)=>{if(x===i+1)bad(`Node ${x} pointing at itself cannot be drawn here. Use another node, or 0 for null.`)}),
x:[[{r:[3,0,2]},'1 points to 3, 2 to null (written as 0), and 3 to 2.'],[{r:[0,0,0]},'No random pointers at all.'],[{r:[2,1,1]},'Two nodes may point to the same one.']],
r:()=>({r:[1,2,3].map(i=>pick([0,1,2,3].filter(x=>x!==i)))}),want:(x,I)=>I.r.filter(Boolean).length>1,
go(s,{r}){const pos={1:[70,76],2:[180,76],3:[290,76],a:[70,182],b:[180,182],c:[290,182]},T={1:'a',2:'b',3:'c'},bend=(u,v)=>Math.abs(u-v)===2?(u<v?50:68):(u<v?30:44),Q=r.map((v,i)=>[i+1,v]).filter(x=>x[1]),E=[['1','2'],['2','3'],...Q.map(([u,v])=>[''+u,''+v,'',bend(u,v),'r'])],on=['1','2','3'];const st=(c={},e={})=>({pos,nodes:[...on],E:[...E],tx:{1:1,2:2,3:3,a:"1'",b:"2'",c:"3'"},c,e,t:[]});
s('i','Straight arrows are next. Curved arrows are random.',st());for(const k of[1,2,3]){on.push(T[k]);s('n',`Copy ${k}. The map now says ${k} means ${k}'.`,st({[k]:'cur',[T[k]]:'good'}))}
for(const[u,v]of[[1,2],[2,3]]){E.push([T[u],T[v]]);s('w',`${u} points to ${v}, so ${u}' points to ${v}'.`,st({[u]:'cur',[T[u]]:'good'},{[u+'-'+v]:'cur',[T[u]+'-'+T[v]]:'good'}))}
for(const[u,v]of Q){E.push([T[u],T[v],'',bend(u,v)*.8,'r']);s('r',`Random of ${u} is ${v}, so random of ${u}' is ${v}'.`,st({[u]:'cur',[T[u]]:'good'},{[u+'-'+v+'r']:'cur',[T[u]+'-'+T[v]+'r']:'good'}))}s('e','The bottom row is a full copy. No arrow crosses between rows.',st(G(['a','b','c'])));return{say:`a new list 1' -> 2' -> 3', random: [${jn(r.map(x=>x?x+"'":'null'))}]`}}};

/* ---------- trees ---------- */
RUN['tree-dfs']={q:'Visit every node of a binary tree and return the values in pre-order, in-order and post-order.',
f:{t:['root','tree',{v:[0,99]}]},x:[[{t:[1,2,3,4,5,null,6]},''],[{t:[1,null,2,3]},'A gap on the left of the root.'],[{t:[8]},'All three orders are the same.']],
go(s,{t}){const{pos,K,E,root}=tree(t),A=[],B=[],C=[],P=[];const st=(u,x)=>({pos,E,c:{...cls(C,'done'),...cls(P,'win'),[u]:x||'cur'},t:[['pre',A],['in',B],['post',C]]});
(function f(u){if(u==null)return;P.push(u);A.push(u);s('p',`Arrive at ${u}. Pre-order writes it now.`,st(u));f(K[u][0]);B.push(u);s('i',`Left side of ${u} is finished. In-order writes it now.`,st(u));f(K[u][1]);C.push(u);P.pop();s('o',`Both sides of ${u} are finished. Post-order writes it now.`,st(u,'good'))})(root);return{pre:A,in:B,post:C}}};

RUN['level-order']={q:'Return the values of a binary tree level by level, from top to bottom, each level from left to right.',
f:{t:['root','tree',{v:[0,99]}]},x:[[{t:[1,2,3,4,5,null,6]},''],[{t:[1,2,null,3]},'One node on each level.'],[{t:[4]},'']],
go(s,{t}){const{pos,K,E,root}=tree(t);let Q=[root],V=[],O=[],D=[];const st=(u,x)=>({pos,E,c:{...cls(D,'done'),...cls(Q,'wait'),...(u!=null?{[u]:x||'cur'}:{})},t:[['queue',[...Q]],['level',V],['out',O.map(x=>'['+x+']')]]});
s('i','The queue starts with the root.',st());while(Q.length){const n=Q.length;V=[];s('z',`Size is ${n}, so this level has ${many(n,'node')}.`,st());for(let i=0;i<n;i++){const u=Q.shift();V.push(u);const k=kids(K,u);Q.push(...k);s(k.length?'q':'p',k.length?`Pop ${u}, push ${k.join(' and ')}.`:`Pop ${u}. No children.`,st(u));D.push(u)}O.push(V);s('o',`Level finished: ${V.join(', ')}.`,st())}return O}};

RUN['bottom-up']={q:'Find the longest path between any two nodes of a binary tree, counted in edges. The path does not have to go through the root.',
f:{t:['root','tree',{v:[0,99]}]},x:[[{t:[1,2,3,4,5,null,6]},'4 - 2 - 1 - 3 - 6 has 4 edges.'],[{t:[1,2,null,3,4]},'3 - 2 - 4 misses the root, and is as long as 3 - 2 - 1.'],[{t:[5]},'One node, no edges.']],
go(s,{t}){const{pos,K,E,root}=tree(t);let b=0;const H={},P=[];const st=(u,x)=>({pos,E,nl:Object.fromEntries(Object.entries(H).map(([k,v])=>[k,'h='+v])),c:{...cls(Object.keys(H),'done'),...cls(P,'win'),[u]:x||'cur'},t:[['waiting',P.filter(x=>x!==u)],['best',b]]});
(function f(u){if(u==null)return 0;P.push(u);s('c',kids(K,u).length?`${u} asks its children first.`:`${u} has no children. Both sides report 0.`,st(u));const L=f(K[u][0]),R=f(K[u][1]);const o=b;b=Math.max(b,L+R);s('b',`${u}: left ${L}, right ${R}. Path through here is ${L+R}${b>o?', a new best':''}.`,st(u,b>o?'good':'cur'));H[u]=1+Math.max(L,R);P.pop();s('r',`${u} reports height ${H[u]}${u===root?'. The answer is '+b:' to its parent'}.`,st(u));return H[u]})(root);return b}};

RUN['top-down']={q:'Is there a path from the root down to a leaf whose values add up to exactly the target? Return true or false.',
f:{t:['root','tree',{v:[-20,40]}],T:['target','int',{v:[-60,120]}]},x:[[{t:[5,4,8,11,7,null,2],T:16},'5 + 4 + 7 = 16.'],[{t:[1,2,3],T:5},'1 + 2 = 3 and 1 + 3 = 4.'],[{t:[1,2],T:1},'The root alone does not count, because it is not a leaf.']],
r(){const t=rtree(1,12),{K,root}=tree(t);let u=root,q=u;while(kids(K,u).length){u=pick(kids(K,u));q+=u}return{t,T:Math.random()<.75?q:R(5,30)}},
go(s,{t,T}){const{pos,K,E,root}=tree(t),N={},D=[],P=[];const st=(u,x)=>({pos,E,nl:{...N},c:{...cls(D,'done'),...cls(P,'win'),[u]:x||'cur'},e:Object.fromEntries(P.slice(1).map((v,i)=>[P[i]+'-'+v,'cur'])),t:[['target',T],['path',[...P]]]});
const f=(u,l)=>{if(u==null)return false;P.push(u);l-=u;N[u]=l+' left';s('m',`Take ${u}. ${l} left to find.`,st(u));if(!kids(K,u).length){s('l',l===0?`${u} is a leaf and nothing is left. Path found.`:`${u} is a leaf but ${l} is left. Dead end.`,st(u,l===0?'good':'wait'));if(l===0)return true;P.pop();D.push(u);delete N[u];return false}
const r=f(K[u][0],l)||f(K[u][1],l);if(!r){P.pop();D.push(u);delete N[u]}return r};const r=f(root,T);if(!r)s('g',`Every leaf was tried. No path gives ${T}.`,{pos,E,c:cls(D,'done'),t:[['target',T],['path',[]]]});return r}};

RUN['bst-bounds']={q:'Return true if a binary tree is a valid search tree: everything on the left of a node is smaller than it, and everything on the right is bigger.',
f:{t:['root','tree',{v:[0,99]}]},x:[[{t:[8,3,10,1,6,7,14]},'7 is fine under 10, but it sits on the right side of 8.'],[{t:[8,3,10,1,6,9,14]},'With 9 instead it is valid.'],[{t:[5,6]},'6 cannot be on the left of 5.']],
r(){const t=rbst();if(Math.random()<.5){const i=t.map((x,i)=>x===null?-1:i).filter(i=>i>0);const k=pick(i);let v;do v=R(1,25);while(t.includes(v));t[k]=v}return{t}},
go(s,{t}){const{pos,K,E,root}=tree(t),D=[];const st=(u,r,x,m)=>({pos,E,c:{...cls(D,'done'),...(u!=null&&{[u]:x||'cur'})},t:[['node',u??'-'],['allowed',r],['check',m]]}),z=x=>x===-Infinity?'-inf':x===Infinity?'inf':x;
const f=(u,lo,hi)=>{if(u==null)return true;const r=`${z(lo)} to ${z(hi)}`,ok=lo<u&&u<hi;s(ok?'c':'x',ok?(lo===-Infinity&&hi===Infinity?`${u} is the root. Anything is allowed.`:`${u} must be between ${z(lo)} and ${z(hi)}. It is.`):u<=lo?`${u} must be above ${lo}, because it is on the right of ${lo}. Not a BST.`:`${u} must be below ${hi}, because it is on the left of ${hi}. Not a BST.`,st(u,r,ok?'cur':'good',ok?'ok':'fails'));if(!ok)return false;D.push(u);return f(K[u][0],lo,u)&&f(K[u][1],u,hi)};const r=f(root,-Infinity,Infinity);if(r)s('l','Every node is inside its range. This is a valid BST.',st(null,'-','','all ok'));return r}};

RUN['lca']={q:'You get two nodes p and q of a binary tree. Find the deepest node that has both of them at or below it.',
f:{t:['root','tree',{v:[0,99]}],p:['p','int',{v:[0,99]}],q:['q','int',{v:[0,99]}]},fix({t,p,q}){for(const x of[p,q])if(!t.includes(x))bad(`${x} is not in the tree.`);if(p===q)bad('p and q must be two different nodes.')},
x:[[{t:[1,2,3,4,5,null,6],p:4,q:5},''],[{t:[1,2,3,4,5,null,6],p:4,q:6},'They split at the root.'],[{t:[1,2,3,4,5,null,6],p:2,q:5},'A node counts as its own ancestor.']],
r(){const t=rtree(),[p,q]=rshuf(t.filter(x=>x!==null)).slice(0,2);return{t,p,q}},
go(s,{t,p,q}){const{pos,K,E,root}=tree(t),N={},D=[];const st=(u,x)=>({pos,E,nl:{...N},c:{[p]:'wait',[q]:'wait',...cls(D,'done'),[u]:x||'cur'},t:[['find',`${p} and ${q}`]]});
const r=(function f(u){if(u==null)return null;if(u===p||u===q){N[u]='found';s('b',`This is ${u}. Shout it up.`,st(u,'win'));return u}s('c',`At ${u}: ask both sides.`,st(u));const L=f(K[u][0]),R=f(K[u][1]);if(L!=null&&R!=null){N[u]='LCA';s('s',`${u} hears ${L} from the left and ${R} from the right. This is the split.`,st(u,'good'));return u}const r=L??R;N[u]=r!=null?'up: '+r:'nothing';if(r==null)D.push(u);s('u',r!=null?`${u} hears one answer only, so it passes ${r} up.`:`${u} heard nothing. Return null.`,st(u,r!=null?'win':'cur'));return r})(root);s('u',`The answer is ${r}.`,st(r,'good'));return r}};

RUN['two-trees']={q:'You get two binary trees. Return true if they have the same shape and the same values everywhere.',
f:{A:['first','tree',{v:[0,99],dup:1}],B:['second','tree',{v:[0,99],dup:1}]},x:[[{A:[1,2,3,null,null,null,6],B:[1,2,3,null,null,null,7]},'They differ at the last node.'],[{A:[1,2,3],B:[1,2,3]},''],[{A:[1,2],B:[1,null,2]},'Same values, but on different sides.']],
r(){const A=rtree(1,9),B=[...A];if(Math.random()<.7){const k=pick(B.map((x,i)=>x===null?-1:i).filter(i=>i>0));B[k]=B[k]%9+1}return{A,B}},
go(s,{A,B}){const a=slots(A),b=slots(B),pos={},tx={},E=[],D=[];[['a',a,0],['b',b,180]].forEach(([o,S,dx])=>S.forEach((v,i)=>{if(v===null)return;pos[o+i]=[HALF[i][0]+dx,HALF[i][1]];tx[o+i]=v;if(i)E.push([o+(i-1>>1),o+i])}));const st=(i,x='cur')=>({pos,tx,E,c:{...cls(D,'done'),...(i!=null&&{...(a[i]!=null&&{['a'+i]:x}),...(b[i]!=null&&{['b'+i]:x})})},t:[]});const w=['on each root','to the left','to the right'];
const f=i=>{const x=a[i]??null,y=b[i]??null;if(x===null&&y===null)return true;if(x===null||y===null){s('n',`One side has ${x??y}, the other has nothing. Return false.`,st(i,'good'));return false}if(x!==y){s('x',`${x} is not ${y}. Return false, and the answer passes all the way up.`,st(i,'good'));return false}const leaf=[2*i+1,2*i+2].every(k=>a[k]==null&&b[k]==null);s('c',`${i?`Both go ${i%2?'left':'right'}`:'One finger on each root'}: ${x} and ${y} match.${leaf?' Both have nothing below.':''}`,st(i));D.push('a'+i,'b'+i);return i>2||(f(2*i+1)&&f(2*i+2))};const r=f(0);if(r)s('c','Every pair matched. The trees are the same.',st(null));return r}};

const orders=t=>{const{K,root}=tree(t),p=[],i=[];(function f(u){if(u==null)return;p.push(u);f(K[u][0]);i.push(u);f(K[u][1])})(root);return{p,i}};
RUN['build-tree']={q:'You get the pre-order and the in-order of the same binary tree, with no repeated values. Rebuild the tree.',
f:{p:['preorder','ints',{n:[1,7],v:[0,99],uniq:1}],i:['inorder','ints',{n:[1,7],v:[0,99],uniq:1}]},
fix({p,i}){if(asc(p)+''!==asc(i)+'')bad('Both lists must hold the same numbers.');let n=0;(function f(lo,hi,d){if(lo>hi)return;if(d>2)bad('That tree has more than 3 levels, which does not fit the drawing.');const m=i.indexOf(p[n++]);if(m<lo||m>hi)bad('These two orders do not belong to the same tree. Random gives you a matching pair.');f(lo,m-1,d+1);f(m+1,hi,d+1)})(0,p.length-1,0)},
x:[[{p:[3,9,20,15,7],i:[9,3,15,20,7]},''],[{p:[1,2],i:[2,1]},'2 comes before 1 in-order, so it is on the left.'],[{p:[1,2],i:[1,2]},'Now it is on the right.']],r:()=>orders(rtree()),
go(s,{p:pre,i:ino}){const pos={},on=[],E=[],S=Array(7).fill(null);let n=0;const st=(u,l,r)=>({pos:{...pos},nodes:on.map(String),E:[...E],c:u!=null?{[u]:'cur'}:{},t:[['preorder',pre.map((x,i)=>i<n?'·':x)],['left side',l||[]],['right side',r||[]]]});const say=a=>a.join(' ')||'nothing';
s('i',`preorder ${pre.join(' ')}, inorder ${ino.join(' ')}.`,st(null));(function f(lo,hi,p,k){if(lo>hi)return;const u=pre[n++],m=ino.indexOf(u),l=ino.slice(lo,m),r=ino.slice(m+1,hi+1);S[k]=u;pos[u]=SLOT[k];on.push(u);if(p!=null)E.push([''+p,''+u]);s('b',`Next in preorder is ${u}, so it is the root here.`,st(u));s('s',`In inorder, ${say(l)} is left of ${u} and ${say(r)} is right.`,st(u,l,r));f(lo,m-1,u,2*k+1);f(m+1,hi,u,2*k+2)})(0,pre.length-1,null,0);s('b','Preorder is used up. The tree is finished.',st(null));return{say:SHOW.tree(level(S))}}};
/* ---------- tries ---------- */
const WL={n:[1,5],l:[1,4]},WSETS=[['car','cat','do','dog'],['to','tea','ten','inn'],['bad','bat','be','bee'],['sun','sum','so','sit'],['pen','pet','pat','pan'],['mad','map','me','met'],['far','fan','fat','go'],['ice','ink','in','it']],rwords=()=>rshuf(pick(WSETS));
const trieHW=I=>40+46*deep(I.w)+20;
const trieDraw=(ws,o)=>{const pos=layTrie(ws,o),nx=k=>Object.keys(pos).filter(x=>x.length===k.length+1&&x.startsWith(k)).sort();return{pos,nx,draw:(made,end,c={},x={},e={})=>({pos,nodes:[...made],E:made.filter(k=>k).map(k=>[k.slice(0,-1),k]),tx:Object.fromEntries(made.map(k=>[k,k?k.at(-1):'root'])),nl:Object.fromEntries(end.map(k=>[k,'end'])),c:{...cls(end.filter(k=>made.includes(k)),'win'),...c},e,...x})}};
RUN['trie']={q:'Build a structure that stores words and can tell whether a word was stored. Looking up a word must take time that depends on its length, not on how many words there are.',
f:{w:['stored words','words',WL],q:['search for','str',{n:[1,5],ch:/^[a-z]+$/,low:1}]},h:trieHW,
x:[[{w:['car','cat','do','dog'],q:'ca'},'"ca" is only the start of a word, so the answer is false.'],[{w:['car','cat','do','dog'],q:'do'},'"do" was stored itself.'],[{w:['tea','ten'],q:'tip'},'The path breaks after t.']],
r(){const w=rwords(),x=pick(w);return{w,q:pick([x,x,x.slice(0,-1)||x,x+'s'])}},
go(s,{w,q}){const{draw}=trieDraw(w),made=[''],end=[];const st=(c,t,e)=>draw(made,end,c,{t:[['word',t]]},e);s('i','Start with an empty root.',st({'':'cur'},'-'));
for(const x of w){let p='';for(const h of x){const k=p+h,n=!made.includes(k);if(n)made.push(k);s(n?'n':'w',n?`No "${h}" here yet. Create it.`:`"${h}" already exists. Reuse the path.`,st({[k]:'cur'},x,{[p+'-'+k]:'cur'}));p=k}end.push(x);s('e',`Mark "${x}" as a full word.`,st({[x]:'good'},x))}
let k=0;while(k<q.length&&made.includes(q.slice(0,k+1)))k++;const at=q.slice(0,k),on={...cls(rng(1,k).map(i=>q.slice(0,i)),'cur')},e=path(at);if(k<q.length){s('s',`Search "${q}": ${k?`"${at}" is there, but there is no "${q[k]}" after it`:`no word starts with "${q[0]}"`}. Not stored.`,st({...on,[at]:'wait'},q,e));return false}
s('s',`Search "${q}": every letter is there.`,st(on,q,e));const y=end.includes(q);s('t',y?`"${q}" has the end flag. It is a stored word.`:`No end flag. "${q}" is the start of a word, but not a word.`,st({...on,[q]:y?'good':'wait'},q,e));return y}};

RUN['trie-suggest']={q:'You get a list of words and what a user has typed so far. Return every word that starts with it, in alphabetical order.',
f:{w:['words','words',WL],p:['typed','str',{n:[1,4],ch:/^[a-z]+$/,low:1}]},h:trieHW,
x:[[{w:['car','card','cart','cat','dog'],p:'car'},'"car" itself counts too.'],[{w:['to','tea','ten'],p:'t'},''],[{w:['to','tea'],p:'x'},'Nothing starts with x.']],
r(){const w=[...rwords()];return{w,p:pick(w).slice(0,R(1,2))}},want:x=>x.length>1,
go(s,{w,p}){const{pos,nx,draw}=trieDraw(w),all=Object.keys(pos),O=[],T=()=>({t:[['typed','"'+p+'"'],['out',[...O]]]});const st=(c,e)=>draw(all,w,c,T(),e);
s('w',`All the words are stored. The user has typed "${p}".`,st({'':'cur'}));for(let i=1;i<=p.length;i++){const k=p.slice(0,i);if(!all.includes(k)){s('w',`There is no "${p[i-1]}" here, so there are no suggestions.`,st({[k.slice(0,-1)]:'wait'},path(k.slice(0,-1))));return[]}s('w',`Walk to "${k}".`,st({[k]:'cur'},path(k)))}
(function f(k){if(w.includes(k)){O.push(k);s('a',k===p?`"${k}" is a word itself. Add it.`:`Below it: "${k}". Add it.`,st({[p]:'cur',[k]:'good'},path(k)))}nx(k).forEach(f)})(p);s('c',O.length<w.length?'Done. The other branches were never visited.':'Done. Every word starts this way.',st({...cls(all.filter(k=>k&&!k.startsWith(p)&&!p.startsWith(k)),'done'),...G(O)}));return O}};

RUN['trie-wildcard']={q:'You get a list of stored words and a pattern. A dot in the pattern stands for any one letter. Is there a stored word that fits the whole pattern?',
f:{w:['words','words',WL],q:['pattern','str',{n:[1,4],ch:/^[a-z.]+$/,low:1,say:'letters or dots'}]},h:trieHW,
x:[[{w:['bad','bag','cat'],q:'.at'},'"cat" fits. The search tries b first and has to come back.'],[{w:['bad','bag'],q:'b..'},''],[{w:['bad','cat'],q:'..'},'Two letters exist, but no word ends there.']],
r(){const w=rwords(),x=[...pick(w)];x[R(0,x.length-1)]='.';if(Math.random()<.4)x[R(0,x.length-1)]=pick([...'aeot']);return{w,q:x.join('')}},want:(x,I)=>I.q.includes('.'),
go(s,{w,q}){const{pos,nx,draw}=trieDraw(w),all=Object.keys(pos),X=[];const st=(k,i,z)=>draw(all,w,{...cls(X,'done'),[k]:z||'cur'},{t:[['pattern',[...q]],['now at',i<q.length?q[i]:'end']]},path(k));s('c',`Search for "${q}".`,st('',0));
const f=(k,i)=>{if(i===q.length){const y=w.includes(k);s('e',y?`The pattern is used up and "${k}" has the end flag. Found.`:`The pattern is used up, but no word ends at "${k}".`,st(k,i,y?'good':'wait'));return y}const h=q[i];if(h==='.'){const c=nx(k);s('d',c.length?`A dot: try every child (${c.map(x=>x.at(-1)).join(', ')}).`:'A dot, but there is nothing below. This road fails.',st(k,i,c.length?'cur':'wait'));for(const x of c){if(f(x,i+1))return true;X.push(...all.filter(y=>y.startsWith(x)))}if(c.length)s('x',`Every child of ${k?`"${k}"`:'the root'} failed. Go back.`,st(k,i,'wait'));return false}
if(!all.includes(k+h)){s('n',`Under ${k?`"${k}"`:'the root'} there is no "${h}". This road fails.`,st(k,i,'wait'));return false}s('c',`"${h}" exists. Go on.`,st(k+h,i+1));return f(k+h,i+1)};return f('',0)}};

RUN['trie-prefix-match']={q:'You get a list of stored prefixes and one word. Return the longest stored prefix that the word starts with. (Replace Words asks for the shortest one. The walk is the same.)',
f:{w:['stored','words',{n:[1,4],l:[1,5]}],q:['word','str',{n:[1,9],ch:/^[a-z]+$/,low:1}]},h:I=>{const y=Object.values(layTrie(I.w,{side:1})).map(p=>p[1]);return Math.max(...y)+46},
x:[[{w:['in','inter','of'],q:'internet'},'"in" fits too, but "inter" is longer.'],[{w:['cat','bat'],q:'cattle'},''],[{w:['dog'],q:'do'},'The word ends before the prefix does.']],
r(){const[w,q]=pick([[['un','under','up'],['underline','unfair','upper','use']],[['re','read','red'],['reader','redo','return','rest']],[['s','star','st'],['start','stone','sun','tar']],[['out','over','o'],['outside','overall','open','in']],[['con','cont','co'],['control','cone','cold','cat']]]);return{w:rshuf(w),q:pick(q)}},
go(s,{w,q}){const{pos,draw}=trieDraw(w,{side:1}),all=Object.keys(pos);let last=null,first=null;const st=(c,k='')=>draw(all,w,c,{t:[['word',q],['last match',last??'none']]},path(k));s('i',`Stored: ${w.join(', ')}. Look up "${q}".`,st({'':'cur'}));let k='',cut=false;for(const h of q){if(!all.includes(k+h)){s('x',`Next letter is ${h}. No child, so stop.`,st({[k]:'wait'},k));cut=true;break}k+=h;if(w.includes(k)){last=k;first??=k;s('e',`"${k}" has an end flag. ${first===k?'This is the shortest match.':'It replaces the earlier match.'}`,st({[k]:'good'},k))}else s('w',`${h} is there. Not a stored word${last?`, so keep "${last}"`:''}.`,st({[k]:'cur'},k))}if(!cut)s('w','The word is used up.',st({[k]:'cur'},k));
s('r',last?`Longest match is "${last}".${first!==last?` Shortest was "${first}".`:''}`:'No stored word fits.',st(last?{[last]:'good'}:{}));return last}};

RUN['trie-counts']={q:'Build a word store that can add a word, remove a word, and count how many stored words start with given letters. The same word may be stored more than once. Return what each count gives.',
f:{o:['steps','ops',{n:[1,8],re:/^(insert|count|erase) [a-z]{1,4}$/,say:'insert cat, count ca, erase cat'}]},
fix({o}){const c={};for(const x of o){const[k,w]=x.split(' ');if(k==='insert')c[w]=(c[w]||0)+1;if(k==='erase'){if(!c[w])bad(`"${w}" cannot be erased before it is inserted.`);c[w]--}}if(!Object.keys(c).length)bad('Insert at least one word.');if(Object.keys(c).length>5)bad('Use at most 5 different words.')},
h:I=>trieHW({w:I.o.filter(x=>x[0]==='i').map(x=>x.slice(7))}),
x:[[{o:['insert cat','insert car','insert cat','insert do','count ca','erase cat','count ca']},'Three words start with "ca", then two.'],[{o:['insert a','insert ab','count a']},'"a" starts with itself too.'],[{o:['insert dog','count c']},'Nothing starts with c.']],
r(){const w=rwords().slice(0,3),o=[...w.map(x=>'insert '+x),'insert '+w[0]],p=()=>'count '+pick(w).slice(0,R(1,2));return{o:[...o,p(),'erase '+pick(w),p()]}},
go(s,{o}){const all=[...new Set(o.filter(x=>x[0]==='i').map(x=>x.slice(7)))],{pos,draw}=trieDraw(all),n={},out=[];const st=(op,c={},e)=>{const m=['',...Object.keys(n)],f=draw(m,[],c,{t:[['call',op],['answers',[...out]]]},e);f.nl=Object.fromEntries(Object.keys(n).map(k=>[k,''+n[k]]));return f};const pre=w=>rng(1,w.length).map(i=>w.slice(0,i));
s('i','The number beside each node is its pass count.',st('-',{'':'cur'}));for(const x of o){const[k,w]=x.split(' ');if(k==='insert'){pre(w).forEach(p=>n[p]=(n[p]||0)+1);s('i',`Insert "${w}": add 1 to every node on its path.`,st(x,cls(pre(w),'cur'),path(w)))}else if(k==='erase'){pre(w).forEach(p=>n[p]--);s('d',`Erase one "${w}": subtract 1 along its path.`,st(x,cls(pre(w),'cur'),path(w)))}else{const c=n[w]||0;out.push(c);const got=pre(w).filter(p=>p in n);s('c',w in n?`How many start with "${w}"? Walk there and read the number: ${c}.`:`The path for "${w}" breaks, so the count is 0.`,st(x,{...cls(got,'win'),...(w in n&&{[w]:'good'})},path(got.at(-1)||'')))}}return out}};

RUN['trie-bits']={q:'You get a list of numbers and a number x. Pick the number from the list that gives the biggest result when combined with x by XOR, and return that result.',
f:{a:['nums','ints',{n:[1,5],v:[0,7],uniq:1}],x:['x','int',{v:[0,7]}]},h:()=>198,
x:[[{a:[1,3,6],x:5},'5 XOR 3 = 6 (101 and 011 give 110).'],[{a:[5],x:5},'A number XOR itself is 0.'],[{a:[0,7,2],x:0},'With x = 0 the biggest number wins.']],
r:()=>({a:asc(RA(R(3,5),0,7,true)),x:R(1,7)}),
go(s,{a,x}){const B=v=>v.toString(2).padStart(3,'0'),ws=a.map(B),{pos,draw}=trieDraw(ws),all=Object.keys(pos),nl=Object.fromEntries(a.map(v=>[B(v),'= '+v]));let ans=0;const st=(k,b,z)=>({...draw(all,[],{[k]:z||'cur'},{t:[['x',B(x)+' ('+x+')'],['bit',b],['ans',ans]]},path(k)),nl});
s('i',`Stored as three bits each: ${a.map(v=>`${v} is ${B(v)}`).join(', ')}.`,st('','-'));s('q',`Which one gives the biggest XOR with ${x}, which is ${B(x)}?`,st('','-'));let k='';for(let i=0;i<3;i++){const b=+B(x)[i],w=1-b,v=4>>i,y=all.includes(k+w);k+=y?w:b;if(y)ans+=v;s(y?'o':'s',y?`This bit of ${x} is ${b}. We want ${w}, and it exists. Add ${v}.`:`This bit of ${x} is ${b}. We want ${w}, but only ${b} exists. Add nothing.`,st(k,v+'s'))}
const v=parseInt(k,2);s('e',`Best partner is ${v}, and ${x} XOR ${v} = ${ans}.`,st(k,'-','good'));return ans}};

/* ---------- graphs ---------- */
const P5={A:[36,60],B:[104,32],C:[104,120],D:[166,76],E:[60,176]},PD={A:[40,52],B:[40,150],C:[140,100],D:[232,46],E:[232,156],F:[322,100]},PC={A:[40,100],B:[130,44],C:[130,156],D:[226,44],E:[226,156],F:[316,100]},PU={1:[60,46],2:[60,152],3:[172,46],4:[172,152],5:[296,100]},PG={A:[36,100],B:[116,40],C:[116,160],D:[196,100],E:[280,56],F:[324,140]},PB={A:[40,60],B:[140,140],C:[220,60],D:[320,140]};
const ED=(pos,o)=>['edges','edges',{pos,n:[1,8],...o}],E_=t=>t.split(' ').map(x=>{const[a,w]=x.split(':');return w?[a[0],a[1],+w]:[a[0],a[1]]});
RUN['adjacency-list']={q:'You get the edges of an undirected graph. Build a table that lists, for every node, its direct neighbours.',
f:{E:ED(P5)},fix({E}){const c={};E.flat().forEach(k=>c[k]=(c[k]||0)+1);for(const k in c)if(c[k]>3)bad(`${k} has ${c[k]} neighbours, but the drawing has room for 3.`)},
x:[[{E:E_('AB AC BD CD CE')},'Every edge is written twice, once in each box.'],[{E:E_('AB')},'C, D and E have empty lists.']],r:()=>({E:redges(P5,R(4,6))}),
go(s,{E}){const M=Object.fromEntries(Object.keys(P5).map(k=>[k,[]])),on=[];const st=(e,h={})=>({pos:P5,E,box:M,bc:h,c:e?{[e[0]]:'cur',[e[1]]:'cur'}:{},e:{...G(on),...(e?{[e.join('-')]:'cur'}:{})},t:[]});
s('i','Five nodes, five empty boxes.',st());for(const e of E){const[u,v]=e;M[u].push(v);s('u',`Edge ${u}-${v}: ${v} goes into ${u}'s box.`,st(e,{[u]:'cur'}));M[v].push(u);s('v',`And ${u} goes into ${v}'s box.`,st(e,{[v]:'cur'}));on.push(e.join('-'))}s('i','Now "who are my neighbours?" is one lookup.',st());return M}};

RUN['graph-bfs']={q:'You get an undirected graph and a start node. Return the fewest edges needed to reach every other node, or -1 if a node cannot be reached.',
f:{E:ED(GP),S:['start','pick',{of:[...'ABCDEF']}]},x:[[{E:GE,S:'A'},''],[{E:GE,S:'F'},'The same graph from the other end.'],[{E:E_('AB AC DF'),S:'A'},'D, E and F cannot be reached.']],r:()=>({E:redges(GP,R(6,7)),S:pick([...'ABCDEF'])}),
go(s,{E,S}){const A=adjN(GP,E),Q=[S],d={[S]:0},D=[],T=[];const st=(u,e)=>({pos:GP,E,nl:Object.fromEntries(Object.entries(d).map(([k,v])=>[k,'d='+v])),c:{...cls(D,'done'),...cls(Q,'wait'),...(u?{[u]:'cur'}:{})},e:{...G(T),...e},t:[['queue',[...Q]],['seen',Object.keys(d)]]});
s('i',`Start at ${S}, distance 0.`,st());while(Q.length){const u=Q.shift();s('p',`Pop ${u} from the front.`,st(u));for(const v of A[u]){const k=ek(E,u,v);if(v in d){s('f',`${v} is already seen. Skip.`,st(u,{[k]:T.includes(k)?'good':'cur'}))}else{d[v]=d[u]+1;Q.push(v);s('n',`${v} is new: distance ${d[v]}. Mark it and queue it.`,st(u,{[k]:'cur'}));T.push(k)}}D.push(u)}const no=Object.keys(GP).filter(k=>!(k in d));s('w',`Queue is empty. ${T.length?`The thick edges are the shortest paths from ${S}.`:''}${no.length?` Not reached: ${no.join(', ')}.`:''}`,st());return Object.fromEntries(Object.keys(GP).map(k=>[k,d[k]??-1]))}};

RUN['graph-dfs']={q:'You get six nodes and some undirected edges. Count how many separate groups there are, where a group is a set of nodes that can reach each other.',
f:{E:ED(PG)},x:[[{E:E_('AB AC BD CD EF')},'A, B, C, D and E, F.'],[{E:E_('AB')},'Every node with no edge is a group of its own.'],[{E:E_('AB BD CD DE EF')},'Everything is connected.']],r:()=>({E:redges(PG,R(3,6))}),want:x=>x>1&&x<4,
go(s,{E}){const pos=PG,A=adjN(pos,E),S=[],D=[],seen=[],T=[];let g=0;const st=(u,e={})=>({pos,E,c:{...cls(D,'done'),...cls(S,'win'),...(u?{[u]:'cur'}:{})},e:{...G(T),...e},t:[['call stack',[...S]],['seen',[...seen]],['groups',g]]});
const f=u=>{seen.push(u);S.push(u);s('d',`Enter ${u} and mark it.`,st(u));for(const v of A[u]){const k=ek(E,u,v);if(seen.includes(v)){if(!T.includes(k))s('f',`${v} is already seen. Skip.`,st(u,{[k]:'cur'}))}else{s('f',`${v} is new. Go deeper before anything else.`,st(u,{[k]:'cur'}));T.push(k);f(v)}}S.pop();D.push(u);s('b',`${u} has nothing new. Back up.`,st(S.at(-1)))};
for(const u of Object.keys(pos))if(!seen.includes(u)){g++;s('o',`${u} is unseen, so this is group ${g}.`,st(u));f(u)}s('o',`${many(g,'group')}.`,st());return g}};

const gridH=I=>16+40*I.g.length;
RUN['grid-islands']={q:'You get a grid of 1s (land) and 0s (water). Count the islands. Land cells belong together when they touch up, down, left or right.',
f:{g:['grid','grid',{r:[1,5],c:[1,7],ch:/^[01]+$/,say:'Only 0 and 1.'}]},h:gridH,x:[[{g:['11001','10011','00000','01101']},''],[{g:['101','010','101']},'Diagonal does not count, so there are five.'],[{g:['000']},'Only water.']],
r:()=>({g:rng(1,4).map(()=>rng(1,5).map(()=>Math.random()<.45?1:0).join(''))}),want:x=>x>1&&x<6,
go(s,I){const g=I.g.map(r=>[...r].map(Number)),C={},N={};let n=0;const st=(k,x)=>({g:g.map((r,i)=>r.map((v,j)=>N[i+','+j]||v)),c:{...Object.fromEntries(g.flatMap((r,i)=>r.map((v,j)=>[i+','+j,v===0?'sea':'land']))),...C,...(k?{[k]:x||'cur'}:{})},t:[['count',n]]});
s('o','Scan left to right, top to bottom, for land.',st());const f=(r,c)=>{if(g[r]?.[c]!==1)return;const k=r+','+c;g[r][c]=2;C[k]='done';N[k]='#'+n;s('m',`Sink (${r}, ${c}). It belongs to island ${n}.`,st(k));for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]])f(r+a,c+b)};
for(let r=0;r<g.length;r++)for(let c=0;c<g[0].length;c++)if(g[r][c]===1){n++;s('o',`Untouched land at (${r}, ${c}). That is island ${n}.`,st(r+','+c,'good'));f(r,c)}s('o',`${many(n,'island')}.`,st());return n}};

RUN['multi-source-bfs']={q:'In a grid, 2 is a rotten orange, 1 is a fresh one and 0 is an empty cell. Every minute, each fresh orange next to a rotten one goes rotten. How many minutes until none are fresh? Return -1 if some never rot.',
f:{g:['grid','grid',{r:[1,5],c:[1,7],ch:/^[012]+$/,say:'Only 0, 1 and 2.'}]},h:gridH,x:[[{g:['21111','11011','10111','11112']},'Two rotten ones spread at the same time.'],[{g:['210','001']},'The orange in the corner is cut off.'],[{g:['02']},'Nothing is fresh, so it takes 0 minutes.']],
r(){const g=rng(1,4).map(()=>rng(1,5).map(()=>Math.random()<.18?0:1));for(let i=0;i<R(1,2);i++)g[R(0,3)][R(0,4)]=2;return{g:g.map(r=>r.join(''))}},want:x=>x>2,
go(s,I){const g=I.g.map(r=>[...r].map(x=>x==='0'?'x':x==='1'?'.':0)),C=(i,j)=>i+','+j;let Q=g.flatMap((r,i)=>r.flatMap((x,j)=>x===0?[[i,j]]:[])),m=0,f=g.flat().filter(x=>x==='.').length;const n0=Q.length;const st=(X,o={})=>({g:g.map(r=>r.map(x=>x==='.'||x==='x'?'':x)),c:{...Object.fromEntries(g.flatMap((r,i)=>r.map((x,j)=>[C(i,j),x==='x'?'wall':x==='.'?'land':X||x!==m?'done':'cur']))),...o},t:[['queue',many(Q.length,'cell')],['fresh',f],['minute',m]]});
s('i',`${many(n0,'rotten cell')} in the queue at minute 0. Solid cells are empty and block the way.`,st());
while(Q.length&&f){const N=[];for(const[r,c]of Q)for(const[a,b]of[[0,1],[1,0],[0,-1],[-1,0]])if(g[r+a]?.[c+b]==='.'){g[r+a][c+b]=m+1;f--;N.push([r+a,c+b])}Q=N;if(!N.length)break;m++;s('m',`Minute ${m}: the whole front moves one step. ${f} fresh left.`,st())}
const at=y=>g.flatMap((r,i)=>r.flatMap((x,j)=>x===y?[C(i,j)]:[]));if(f){s('e',`${f} fresh ${f===1?'one is':'ones are'} cut off and will never rot. Return -1.`,st(1,cls(at('.'),'wait')));return-1}s('e',`Nothing fresh is left. Answer: ${many(m,'minute')}.`,st(1,m?G(at(m)):{}));return m}};

RUN['topological-sort']={q:'An arrow A->B means A must be done before B. Return an order in which everything can be done, or an empty list if that is impossible.',
f:{E:ED(PD,{dir:1})},x:[[{E:E_('AC BC BE CD CE DF EF')},'Other orders can be right too.'],[{E:E_('AC CD DA')},'A, C and D wait for each other forever.'],[{E:E_('AB')},'The rest have no rules at all.']],
r:()=>({E:redges(PD,R(6,7),{mixed:Math.random()<.2})}),
go(s,{E}){const pos=PD,A=adjN(pos,E,1),I=Object.fromEntries(Object.keys(pos).map(k=>[k,0]));E.forEach(e=>I[e[1]]++);const Q=[],O=[],X=[];const st=(u,e={})=>({pos,E,nl:Object.fromEntries(Object.entries(I).filter(([k])=>!O.includes(k)).map(([k,v])=>[k,'in '+v])),c:{...cls(O,'done'),...cls(Q,'wait'),...(u?{[u]:'cur'}:{})},e:{...cls(X,'done'),...e},t:[['queue',[...Q]],['order',[...O]]]});
s('i','Count incoming arrows. "in 2" means two things must finish first.',st());Q.push(...Object.keys(I).filter(k=>!I[k]));s('q',Q.length?`${Q.join(', ')} ${Q.length>1?'are':'is'} blocked by nothing. Queue ${Q.length>1?'them':'it'}.`:'Everything is blocked by something.',st());while(Q.length){const u=Q.shift();O.push(u);s('p',`Do ${u}. Add it to the order.`,st(u));for(const v of A[u]){I[v]--;const k=u+'-'+v;if(I[v]===0){Q.push(v);s('z',`${v} drops to 0. It is free now, so queue it.`,st(u,{[k]:'cur'}))}else s('f',`${v} drops to ${I[v]}. Still blocked.`,st(u,{[k]:'cur'}));X.push(k)}}
if(O.length<6){const z=Object.keys(I).filter(k=>!O.includes(k));s('e',`Only ${O.length} of 6 are in the order. ${z.join(', ')} ${z.length>1?'are':'is'} stuck in or behind a cycle.`,{...st(),c:{...cls(O,'done'),...cls(z,'wait')}});return[]}s('e','All 6 are in the order, so there is no cycle.',st());return O}};

RUN['cycle-colours']={q:'You get a graph with one-way arrows. Return true if you can start somewhere, follow the arrows, and come back to where you started.',
f:{E:ED(PC,{dir:1})},x:[[{E:E_('AB AC BD CD CE EF FC')},'C -> E -> F -> C.'],[{E:E_('AB AC BD CD')},'D is reached twice, but you can never come back.'],[{E:E_('AB BA')},'Two nodes are enough.']],
r:()=>({E:redges(PC,R(6,7),{mixed:true})}),
go(s,{E}){const pos=PC,A=adjN(pos,E,1),S={},P=[];const st=(u,e={},x={})=>({pos,E,c:{...Object.fromEntries(Object.entries(S).map(([k,v])=>[k,v===1?'win':'done'])),...(u&&{[u]:'cur'}),...x},e,t:[['grey path',[...P]],['black',Object.keys(S).filter(k=>S[k]===2)]]});
const f=u=>{S[u]=1;P.push(u);s('g',`${u} turns grey: it is on the current path.`,st(u));for(const v of A[u]){const k=u+'-'+v;if(S[v]===1){const c=P.slice(P.indexOf(v));s('x',`${v} is grey. We walked back into our own path: a cycle.`,st(u,G([...c.slice(1).map((x,i)=>c[i]+'-'+x),k]),G(c)));return true}if(S[v]===2){s('f',`${v} is black. Already safe, skip it.`,st(u,{[k]:'cur'}));continue}s('f',`${v} is white. Go in.`,st(u,{[k]:'cur'}));if(f(v))return true}S[u]=2;P.pop();s('b',`${u} is finished with no cycle. Paint it black.`,st(u,{},{[u]:'done'}));return false};
for(const u of Object.keys(pos))if(!S[u]&&f(u))return true;s('b','Everything is black, so there is no cycle.',st(null));return false}};

RUN['union-find']={q:'Five computers start unconnected and cables are added one by one. Report how many separate groups remain, and which cables were useless because both ends were already connected.',
f:{E:ED(PU)},x:[[{E:E_('12 34 24 45 13')},'1 and 3 are already connected through 2 and 4.'],[{E:E_('12 34')},'5 is alone.'],[{E:E_('12 24 34 13')},'The last cable closes a loop.']],r:()=>({E:rshuf(redges(PU,R(4,6)))}),
go(s,{E}){const pos=PU,P={1:1,2:2,3:3,4:4,5:5},on=[],extra=[];const find=x=>{while(P[x]!=x)x=P[x];return''+x},gr=()=>new Set(Object.keys(P).map(find)).size;const st=(e,x={})=>({pos,E:E.filter(q=>on.includes(q.join('-'))||q===e),nl:Object.fromEntries(Object.keys(P).map(k=>[k,'boss '+find(k)])),c:x,e:{...G(on),...(e?{[e.join('-')]:'cur'}:{})},t:[['parent',Object.entries(P).map(([a,b])=>a+':'+b)],['groups',gr()]]});
s('i','Everyone starts as their own boss: 5 groups.',st());for(const e of E){const[a,b]=e,ra=find(a),rb=find(b);if(ra===rb){extra.push(a+'-'+b);s('c',`${a} and ${b} both have boss ${ra}. This edge closes a cycle.`,st(e,{[a]:'good',[b]:'good'}));continue}s('u',`Join ${a} and ${b}: bosses are ${ra} and ${rb}.`,st(e,{[a]:'cur',[b]:'cur',...(ra!==a&&{[ra]:'wait'}),...(rb!==b&&{[rb]:'wait'})}));P[rb]=+ra;on.push(e.join('-'));s('j',`${rb} now reports to ${ra}. Two groups become one.`,st(null,cls(Object.keys(P).filter(k=>find(k)===ra),'win')))}return{groups:gr(),useless:extra}}};

RUN['dijkstra']={q:'You get an undirected graph where every edge has a cost, and a start node. Return the cheapest total cost to reach every node.',
f:{E:ED(DPOS,{w:[1,20]}),S:['start','pick',{of:[...'ABCDEF']}]},x:[[{E:DE,S:'A'},'A to B is cheaper through C: 1 + 2 = 3.'],[{E:E_('AB:1 AC:5 BC:1'),S:'A'},'D, E and F cannot be reached, so their cost is infinite.']],r:()=>({E:redges(DPOS,R(7,8),{w:[1,9]}),S:pick([...'AAB'])}),
go(s,{E,S}){const pos=DPOS,A=adjN(pos,E),d=Object.fromEntries(Object.keys(pos).map(k=>[k,k===S?0:Infinity]));let H=[[0,S]];const D=[],par={},srt=()=>H.sort((a,b)=>a[0]-b[0]);const st=(u,e={})=>({pos,E,nl:Object.fromEntries(Object.entries(d).map(([k,v])=>[k,''+inf(v)])),c:{...cls(H.map(h=>h[1]).filter(k=>!D.includes(k)),'wait'),...cls(D,'done'),...(u?{[u]:'cur'}:{})},e:{...G(D.filter(k=>par[k]).map(k=>ek(E,par[k],k))),...e},t:[['heap',H.map(h=>h[1]+':'+h[0])],['settled',[...D]]]});
s('i',`${S} costs 0. Everything else is unknown.`,st());while(H.length){srt();const[q,u]=H.shift();if(q>d[u]){s('s',`(${q}, ${u}) is stale: we already have ${d[u]}. Skip.`,st(u));continue}s('p',`${u} is the closest. ${q} is final.`,st(u));for(const[v,w]of A[u]){if(D.includes(v))continue;const k=ek(E,u,v);if(q+w<d[v]){const o=d[v];d[v]=q+w;par[v]=u;H.push([d[v],v]);srt();s('r',`${v} via ${u}: ${q} + ${w} = ${d[v]}${o===Infinity?'':`, better than ${o}`}.`,st(u,{[k]:'cur'}))}else s('f',`${v} via ${u}: ${q} + ${w} = ${q+w}, no better than ${d[v]}.`,st(u,{[k]:'cur'}))}D.push(u)}
const no=Object.keys(d).filter(k=>d[k]===Infinity);s('w',`All settled. The thick edges are the cheapest routes from ${S}.${no.length?` Not reached: ${no.join(', ')}.`:''}`,st());return d}};

RUN['bipartite']={q:'Can you split the nodes into two teams so that every edge joins people from different teams? Return true or false.',
f:{E:ED(GP)},x:[[{E:GE},'Left: A, D, E. Right: B, C, F.'],[{E:E_('AB AC BC')},'Three in a triangle: two of them must share a team.'],[{E:E_('AB CE')},'Separate parts are checked one by one.']],r:()=>({E:redges(GP,R(5,7))}),
go(s,{E}){const A=adjN(GP,E),K={},Q=[],w=x=>x?'right':'left';const st=(u,e={},x={})=>({pos:GP,E,nl:Object.fromEntries(Object.entries(K).map(([k,v])=>[k,w(v)])),c:{...Object.fromEntries(Object.entries(K).map(([k,v])=>[k,v?'win':'good'])),...(u&&{[u]:'cur'}),...x},e,t:[['queue',[...Q]],['left',Object.keys(K).filter(k=>!K[k])],['right',Object.keys(K).filter(k=>K[k])]]});
for(const z of Object.keys(GP)){if(z in K)continue;K[z]=0;Q.push(z);s('i',`${z} has no colour yet. Put it in the left group.`,st());while(Q.length){const u=Q.shift(),N=[],b=A[u].find(v=>K[v]===K[u]);if(b){s('k',`${u} and ${b} are neighbours, but both are ${w(K[u])}. Impossible.`,st(u,{[ek(E,u,b)]:'cur'},{[b]:'wait'}));return false}for(const v of A[u])if(!(v in K)){N.push(v);K[v]=1-K[u];Q.push(v)}s(N.length?'n':'k',N.length?`${u} is ${w(K[u])}, so ${N.join(' and ')} go${N.length>1?'':'es'} ${w(1-K[u])}.`:A[u].length?`${u}: every neighbour is already on the other side. Fine.`:`${u} has no neighbours.`,st(u,cls(A[u].map(v=>ek(E,u,v)),'cur')))}}s('e','No clash anywhere: it splits into two groups.',st());return true}};

RUN['mst-kruskal']={q:'You get six towns and possible roads with their building costs. Connect all towns for the lowest total cost, and return that cost. Return none if it cannot be done.',
f:{E:ED(DPOS,{w:[1,20]})},x:[[{E:DE},''],[{E:E_('AB:1 CE:2')},'Two roads cannot join six towns.'],[{E:E_('AB:2 AC:2 BC:2 CE:1 DE:1 DF:1')},'With equal costs, any choice that makes no loop works.']],r:()=>({E:redges(DPOS,R(7,8),{w:[1,9]})}),want:x=>x!==null,
go(s,{E}){const S=[...E].sort((a,b)=>a[2]-b[2]),P={},ns=Object.keys(DPOS);ns.forEach(k=>P[k]=k);const f=x=>P[x]===x?x:f(P[x]);let tot=0,n=0;const on=[],no=[];const st=(e)=>({pos:DPOS,E,c:{...cls(ns.filter(k=>on.some(q=>q.includes(k))),'win'),...(e&&{[e[0]]:'cur',[e[1]]:'cur'})},e:{...G(on),...cls(no,'done'),...(e&&{[e[0]+'-'+e[1]]:'cur'})},t:[['total',tot],['edges used',n+' of 5']]});
s('i',`Sorted costs: ${S.map(e=>e[2]).join(' ')}.`,st());for(const e of S){const a=f(e[0]),b=f(e[1]),k=e[0]+'-'+e[1];if(a!==b){P[b]=a;tot+=e[2];n++;s('t',`${k} costs ${e[2]} and joins two groups. Take it.`,st(e));on.push(k)}else{s('k',`${k} costs ${e[2]} but they are already connected. Skip.`,st(e));no.push(k)}if(n===5)break}if(n<5){s('e',`The edges ran out with only ${n} used. Some towns stay cut off.`,st());return null}s('e',`5 edges join 6 nodes. Total ${tot}.`,st());return tot}};

RUN['bellman-ford']={q:'You get one-way flights with prices. Find the cheapest price from A to D with at most K stops on the way, or -1 if there is no such route.',
f:{E:ED(PB,{dir:1,w:[1,20],n:[1,7]}),K:['K','int',{v:[0,2]}]},x:[[{E:E_('AB:1 BC:1 AC:5 CD:1'),K:1},'A, B, C, D costs only 3, but it needs two stops.'],[{E:E_('AB:1 BC:1 AC:5 CD:1'),K:2},'With two stops the cheap route is allowed.'],[{E:E_('AB:1 BC:1 CD:1'),K:0},'There is no direct flight.']],
r:()=>({E:redges(PB,R(4,5),{w:[1,9]}),K:R(1,2)}),want:x=>x>0,
go(s,{E,K}){const pos=PB;let d={A:[0,[]],B:[Infinity],C:[Infinity],D:[Infinity]};const F=v=>''+inf(v);const st=(n,r,e={},c={})=>({pos,E,nl:Object.fromEntries(Object.entries(n).map(([k,v])=>[k,F(v[0])])),c:{A:'win',...c},e,t:[['last round',Object.entries(d).map(([k,v])=>k+':'+F(v[0]))],['edges allowed',r]]});
s('i',`Cheapest A to D with at most ${many(K,'stop')}, so ${many(K+1,'round')}.`,st(d,0));for(let r=1;r<=K+1;r++){const n={...d};for(const[u,v,w]of E)if(d[u][0]+w<n[v][0]){const o=n[v][0];n[v]=[d[u][0]+w,[...d[u][1],u+'-'+v]];s('r',`Round ${r}: ${u} to ${v} costs ${d[u][0]} + ${w} = ${n[v][0]}${o===Infinity?'':`, better than ${o}`}.`,st(n,r,{[u+'-'+v]:'cur'},{[v]:'cur'}))}d=n;s('d',`Round ${r} is over. These are the best prices with at most ${many(r,'edge')}.`,st(d,r))}const[c,p]=d.D;if(c===Infinity){s('e','D was never reached. Return -1.',st(d,K+1,{},{D:'wait'}));return-1}s('e',`D costs ${c}, going ${['A',...p.map(x=>x.at(-1))].join(', ')}.`,st(d,K+1,G(p),{D:'good'}));return c}};
RUN['top-k']={q:'Find the kth biggest number in an unsorted list. Repeated numbers count separately.',
f:{a:['nums','ints',{n:[1,7],v:[-9,40]}],k:['k','int',{v:[1,7]}]},fix:({a,k})=>{if(k>a.length)bad(`k cannot be more than ${a.length}, the length of the list.`)},
x:[[{a:[5,2,9,1,7,6],k:3},'Sorted it is 9, 7, 6, so the third is 6.'],[{a:[4,4,4,1],k:2},'The second 4 counts.'],[{a:[3],k:1},'']],r:()=>({a:RA(6,1,20),k:R(2,4)}),
go(s,{a,k}){const n=a.length,H=[],m=Math.min(n,k+1);const st=(i,c={},d={})=>({a,b:fill(H,m),bn:'heap',p:i<n?{x:i}:{},c:{...cls(rng(0,i-1),'done'),...(i<n?{[i]:'cur'}:{}),...c},d:{0:H.length?'wait':'',...d},t:[['k',k],['top',H[0]??'empty']]});
for(let i=0;i<n;i++){H.push(a[i]);H.sort((x,y)=>x-y);s('p',`Push ${a[i]}. The heap holds ${H.length}.`,st(i,{},{[H.indexOf(a[i])]:'cur'}));if(H.length>k){s('q',`More than ${k}. The smallest, ${H[0]}, goes.`,st(i,{},{0:'done'}));H.shift();s('q',`Now the weakest of the best ${k} is ${H[0]}.`,st(i))}}
s('e',`The heap is the top ${k}. Its top, ${H[0]}, is the ${k===1?'':nth(k)+' '}largest.`,st(n,{},{...cls(rng(1,k-1),'win'),0:'good'}));return H[0]}};

RUN['two-heaps']={q:'Numbers arrive one at a time. After each one, return the median: the middle value, or the average of the two middle values.',
f:{a:['stream','ints',{n:[1,6],v:[-20,60]}]},x:[[{a:[5,2,8,3,9]},'After 5 and 2 the median is halfway, 3.5.'],[{a:[1,1,1]},''],[{a:[9,1]},'']],r:()=>({a:RA(5,1,20)}),
go(s,{a}){const n=a.length,L=[],H=[],out=[];const st=(i,g)=>{const b=[...L,...H];return{a,b:fill(b,n),bn:'halves',p:{x:i},c:{...cls(rng(0,i-1),'done'),[i]:'cur'},d:{...cls(rng(0,L.length-1),'win'),...cls(rng(L.length,b.length-1),'wait'),...(g&&{[L.length-1]:'good',...(H.length===L.length&&{[L.length]:'good'})})},t:[['low',[...L]],['high',[...H]],['medians',[...out]]]}};
a.forEach((x,i)=>{L.push(x);L.sort((p,q)=>p-q);H.push(L.pop());H.sort((p,q)=>p-q);s('a',`Add ${x}: through low, and the biggest of low goes to high.`,st(i));if(H.length>L.length){L.push(H.shift());s('b','high is bigger, so give its smallest back to low.',st(i))}const m=L.length>H.length?L.at(-1):(L.at(-1)+H[0])/2;out.push(m);s('m',`Median is ${m}${L.length>H.length?', the top of low':', halfway between the two tops'}.`,st(i,1))});return out}};

RUN['k-way-merge']={q:'You get several lists that are each sorted. Merge them all into one sorted list.',
f:{g:['lists','matrix',{r:[1,4],c:[1,6],v:[0,99],any:1,sort:1}]},h:I=>16+40*I.g.length,x:[[{g:[[1,5,8],[2,3,9],[4,6,7]]},''],[{g:[[1,2],[3]]},'Lists can have different lengths.'],[{g:[[4,4],[4]]},'Repeats are kept.']],r:()=>({g:rng(1,3).map(()=>asc(RA(R(2,4),1,20)))}),
go(s,I){const w=Math.max(...I.g.map(r=>r.length)),g=I.g,I_=g.map(()=>0),O=[],D=[],no=cls(g.flatMap((r,i)=>rng(r.length,w-1).map(j=>i+','+j)),'sea');const H=()=>I_.map((c,r)=>[g[r][c],r,c]).filter(x=>x[0]!=null).sort((a,b)=>a[0]-b[0]);const st=k=>({g:g.map(r=>fill(r,w)),c:{...no,...cls(D,'done'),...cls(H().map(x=>x[1]+','+x[2]),'wait'),...(k&&{[k]:'cur'})},t:[['heap',H().map(x=>x[0])],['out',O]]});
s('i',`Each row is a sorted list. The ${many(g.length,'front')} go${g.length>1?'':'es'} into the heap.`,st());while(H().length){const[v,r,c]=H()[0];O.push(v);I_[r]++;s('n',I_[r]<g[r].length?`${v} is the smallest front. Take it and bring in ${g[r][I_[r]]}.`:`${v} is the smallest front. Take it. That list is empty now.`,st(r+','+c));D.push(r+','+c)}s('e','One sorted list.',st());return O}};

RUN['greedy-heap']={q:'You have stones with weights. Again and again, smash the two heaviest together: equal ones both vanish, otherwise the difference stays as a new stone. Return the weight of the last stone, or 0.',
f:{a:['stones','ints',{n:[1,7],v:[1,40]}]},x:[[{a:[2,7,4,1,8,1]},'8 and 7 leave 1, then 4 and 2 leave 2, and so on.'],[{a:[3,3]},'Both vanish.'],[{a:[5]},'One stone, nothing to smash.']],r:()=>({a:RA(6,1,15)}),
go(s,{a:q}){const n=q.length;let h=asc(q).reverse();const st=(c={})=>({a:fill(h,n),p:{},c,t:[['size',h.length]]});s('i',`${many(n,'stone')}, biggest first. Smash the two heaviest together each time.`,st());while(h.length>1){const[a,b]=h;s('p',`Take ${a} and ${b}.`,st({0:'cur',1:'cur'}));h=h.slice(2);if(a!==b){h.push(a-b);h.sort((x,y)=>y-x);s('q',`${a} - ${b} = ${a-b} goes back in.`,st({[h.indexOf(a-b)]:'win'}))}else s('q','Equal, so both are gone.',st())}s('e',h.length?`One stone is left: ${h[0]}.`:'Nothing is left: 0.',st(h.length?{0:'good'}:{}));return h[0]||0}};

const IV={n:[1,6],v:[0,18]};
RUN['merge-intervals']={q:'You get a list of time ranges in any order. Join all ranges that overlap or touch, and return what remains.',
f:{V:['intervals','ivs',IV]},x:[[{V:[[9,12],[1,5],[15,17],[3,7],[10,11],[6,8]]},'1-5, 3-7 and 6-8 chain into 1-8.'],[{V:[[1,4],[4,6]]},'Touching at 4 counts as overlapping.'],[{V:[[1,9],[2,3]]},'One range is completely inside the other.']],
go(s,{V}){const n=V.length,O=[];const st=(i,c={})=>({iv:V,o:O,c:{...cls(rng(0,i-1),'done'),...(i>=0&&i<n?{[i]:'cur'}:{}),...c},t:[['out',O.map(x=>x.join('-'))]]});
s('s','Out of order, every pair could overlap.',st(-1));V.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);s('s','Sorted by start, overlaps are always neighbours.',st(-1));O.push([...V[0]]);s('i','Keep the first one.',st(0));
for(let i=1;i<n;i++){const[a,b]=V[i],l=O.at(-1);if(a<=l[1]){const o=l[1];l[1]=Math.max(o,b);s('m',`${a} is not after ${o}, so merge. The end is ${b<=o?`still ${o}`:`now ${l[1]}`}.`,st(i))}else{const z=l[1];O.push([a,b]);s('n',`${a} starts after ${z}. A gap, so begin a new block.`,st(i))}}
s('e',`${many(n,'interval')} became ${O.length}.`,{...st(n),g:1});return O}};

RUN['meeting-rooms']={q:'You get the start and end times of meetings. Find the smallest number of rooms so that no two meetings share a room at the same time.',
f:{V:['meetings','ivs',IV]},x:[[{V:[[1,5],[2,7],[6,9],[8,12],[8,11],[13,16]]},'From 8 to 9 three meetings run at once.'],[{V:[[1,3],[3,5]]},'One ends exactly when the other starts, so one room is enough.'],[{V:[[1,9],[2,8],[3,7]]},'All at the same time.']],
go(s,{V}){V.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const n=V.length,H=[];const st=i=>({iv:V,c:{...cls(rng(0,i-1),'done'),...(i<n&&i>=0&&{[i]:'cur'})},t:[['end times',[...H]],['rooms',H.length]]});s('i','Meetings sorted by start time.',st(-1));V.forEach(([a,b],i)=>{if(H.length&&H[0]<=a){const o=H.shift();H.push(b);H.sort((x,y)=>x-y);s('f',`Starts at ${a}. A room was free from ${o}, so reuse it.`,st(i))}else{const o=H[0];H.push(b);H.sort((x,y)=>x-y);s('n',`Starts at ${a}. ${o!=null?`The earliest end is ${o}, still busy.`:'No rooms yet.'} Open room ${H.length}.`,st(i))}});s('e',`${many(H.length,'room')} ${H.length===1?'is':'are'} enough.`,st(n));return H.length}};

RUN['sort-by-end']={q:'You get a list of time ranges. What is the smallest number you must remove so that none of the others overlap? Ranges that only touch are fine.',
f:{V:['intervals','ivs',IV]},x:[[{V:[[1,4],[3,5],[0,7],[5,8],[7,10],[9,12]]},'Keep 1-4, 5-8 and 9-12.'],[{V:[[1,2],[2,3]]},'Touching is allowed.'],[{V:[[1,10],[2,3],[4,5]]},'Remove the one long range.']],
go(s,{V}){V.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);const n=V.length,O=[];let l=-Infinity;const K={};const st=i=>({iv:V,o:O,c:{...K,...(i<n&&i>=0&&{[i]:'cur'})},t:[['last end',l===-Infinity?'-inf':l],['kept',O.length]]});s('i','Sorted by end time.',st(-1));V.forEach(([a,b],i)=>{if(a>=l){O.push([a,b]);l=b;s('k',`Starts at ${a}, no clash. Keep it. Last end is ${b}.`,st(i));K[i]='win'}else{s('x',`Starts at ${a}, before ${l}. Skip it.`,st(i));K[i]='done'}});s('e',`Kept ${O.length}, so ${n-O.length} must be removed.`,st(n));return n-O.length}};

RUN['furthest-reach']={q:'You stand on the first cell. The number in a cell is the longest jump you may take from it. Can you reach the last cell?',
f:{a:['nums','ints',{n:[1,8],v:[0,9]}]},x:[[{a:[2,3,1,0,2,1,0]},''],[{a:[3,2,1,0,4]},'Every road ends on the 0.'],[{a:[0]},'You are already there.']],r:()=>({a:RA(7,0,3)}),want:(x,I)=>I.a[0]>0,
go(s,{a}){const n=a.length;let R=0;const st=(i,c={})=>{const z=Math.min(R,n-1);return{a,w:[0,z],p:i<n?{i}:{},c:{...cls(rng(0,z),'win'),...cls(rng(0,i-1),'done'),...(i<n&&{[i]:'cur'}),...c},t:[['reach',R]]}};s('i','The frame shows every cell we can reach so far.',st(0));for(let i=0;i<n;i++){if(i>R){s('x',`Cell ${i} is outside the reach. We are stuck: return false.`,st(i,{[i]:'wait'}));return false}const o=R;R=Math.max(R,i+a[i]);s('m',R>o?`From ${i} we can jump ${a[i]}, up to ${R}.`:`${i} + ${a[i]} = ${i+a[i]}. No further than ${R}.`,st(i));if(R>=n-1)break}s('e','The last cell is inside the reach.',st(n,{...cls(rng(0,n-2),'done'),[n-1]:'good'}));return true}};

/* ---------- small classes ---------- */
RUN['time-window-queue']={q:'Allow at most limit calls in any time window of the given length. For each call time, answer whether the call is allowed. Refused calls do not count.',
f:{a:['call times','ints',{n:[1,8],v:[0,60],sort:1}],k:['limit','int',{v:[1,5]}],w:['window','int',{v:[1,30]}]},
x:[[{a:[1,2,3,9,11,12,14],k:3,w:10},'9 is refused. At 11 the call from time 1 has expired.'],[{a:[1,1,1],k:2,w:5},'Several calls can come at the same time.'],[{a:[0,5,10],k:1,w:5},'A call exactly one window old no longer counts.']],
r:()=>({a:asc(RA(7,1,20)),k:R(2,3),w:R(5,10)}),want:x=>x.includes(false)&&x.filter(Boolean).length>2,
go(s,{a,k,w}){const Q=[],C={},out=[];const st=(i,c={})=>({a,p:{now:i},c:{...C,...cls(Q,'wait'),[i]:'cur',...c},t:[['rule',`${many(k,'call')} per ${w} s`],['queue',Q.map(j=>a[j])]]});
a.forEach((t,i)=>{while(Q.length&&a[Q[0]]<=t-w){const j=Q.shift();C[j]='done';s('o',`Time ${t}: the call at ${a[j]} is ${w} s old or more. Drop it.`,st(i))}if(Q.length>=k){s('x',`Time ${t}: already ${many(k,'call')} in the window. Reject.`,st(i,{[i]:'done'}));C[i]='done';out.push(false)}else{Q.push(i);out.push(true);s('p',`Time ${t}: ${Q.length} of ${k} used. Allow it.`,st(i,{[i]:'good'}))}});return out}};

RUN['array-plus-map']={q:'Build a set where adding an item, removing an item and picking a random item all take O(1) time. Return the array that is left at the end.',
f:{o:['steps','ops',{n:[1,9],re:/^((insert|remove) [A-Z]|random)$/,say:'insert A, remove A, random'}]},
fix({o}){const S=new Set;for(const x of o){const k=x.at(-1);if(x[0]==='i')S.add(k);else if(x==='random'){if(!S.size)bad('random needs at least one item.')}else{if(!S.has(k))bad(`${k} cannot be removed before it is inserted.`);S.delete(k)}if(S.size>5)bad('The drawing holds 5 items at once.')}},
x:[[{o:['insert A','insert B','insert C','insert D','remove B','random']},'D moves into the place of B.'],[{o:['insert A','insert B','remove B']},'Removing the last item needs no move.'],[{o:['insert A','insert A']},'A set keeps each item once.']],
r(){const o=['insert A','insert B','insert C'],S=new Set('ABC');let c=68;while(o.length<7){if(Math.random()<.5&&S.size>1){const k=pick([...S]);S.delete(k);o.push('remove '+k)}else if(S.size<5){const k=String.fromCharCode(c++);S.add(k);o.push('insert '+k)}}return{o:[...o,'random']}},
go(s,{o}){const A=[],P={};const st=(op,c={})=>({a:fill(A,5),p:{},c,t:[['call',op],['pos',Object.entries(P).map(([x,i])=>x+':'+i)]]});for(const x of o){const k=x.at(-1);if(x==='random'){const i=A.length>>1;s('r',`With no holes, any random index is a valid pick. Say ${i}: ${A[i]}.`,st(x,{[i]:'good'}));continue}if(x[0]==='i'){if(k in P){s('i',`${k} is already in the map. Nothing to do.`,st(x,{[P[k]]:'wait'}));continue}P[k]=A.length;A.push(k);s('i',`Insert ${k} at the end and remember index ${P[k]}.`,st(x,{[P[k]]:'cur'}));continue}
const i=P[k],l=A.length-1,z=A[l];s('f',`Remove ${k}. The map says it is at index ${i}. ${i===l?'That is the last item already.':`The last item is ${z}.`}`,st(x,{[i]:'wait',...(i!==l&&{[l]:'cur'})}));if(i!==l){A[i]=z;P[z]=i;s('m',`Copy ${z} over ${k}, and tell the map ${z} now lives at ${i}.`,st(x,{[i]:'cur',[l]:'done'}))}A.pop();delete P[k];s('d','Pop the end. No holes, no shifting.',st(x,i!==l?{[i]:'good'}:{}))}return A}};

RUN['time-map']={q:'A key has been given new values at different times. What was its value at time t? Use the latest one that is not after t, or an empty string if there is none.',
f:{a:['saved at','ints',{n:[1,7],v:[1,60],sort:1,uniq:1}],T:['t','int',{v:[0,60]}]},x:[[{a:[1,4,6,9,12],T:10},'The version saved at 9 was still valid at 10.'],[{a:[5,8],T:3},'Nothing had been saved yet.'],[{a:[2,7],T:7},'Exactly at 7, the new value already counts.']],
r:()=>({a:asc(RA(6,1,20,true)),T:R(1,21)}),
go(s,{a,T}){const n=a.length,V=a.map((_,i)=>'v'+(i+1));let lo=0,hi=n;const st=(m,c={},d={})=>({a,b:V,an:'time',bn:'value',p:{lo,...(m!=null&&{mid:m}),hi},c:{...cls(rng(0,lo-1),'win'),...cls(rng(hi,n-1),'done'),...(m!=null&&{[m]:'cur'}),...c},d,t:[['asked','value at time '+T]]});s('s',`${many(n,'version')} of one key, saved in time order.`,{...st(null),p:{},c:{}});s('g',`What was the value at time ${T}?`,st(null));while(lo<hi){const m=(lo+hi)>>1;if(a[m]<=T){s('l',`Time ${a[m]} is not after ${T}. It could be the one, so look right of it.`,st(m));lo=m+1}else{s('h',`Time ${a[m]} is too new. Look left.`,st(m));hi=m}}if(!lo){s('e','Even the first version is too new. Return an empty string.',st(null));return''}s('e',`${lo<n?`The first one that is too new is at ${lo}`:'None is too new'}, so step back one: ${V[lo-1]}.`,st(null,{[lo-1]:'good'},{[lo-1]:'good'}));return V[lo-1]}};
const DIG={v:[0,9],uniq:1};
RUN['bt-subsets']={q:'You get a list of different numbers. Return every possible subset, including the empty one.',
f:{a:['nums','ints',{n:[1,3],...DIG}]},h:I=>44+54*I.a.length,x:[[{a:[1,2,3]},'Three yes-or-no choices make 8 subsets.'],[{a:[5]},'Take it, or do not.'],[{a:[4,7]},'']],r:()=>({a:asc(RA(3,1,9,true))}),
go(s,{a}){const n=a.length,P=[],O=[],pos={r:[180,22]};(function lay(k,d,x,w){pos[k]=[x,22+d*54];if(d<n){lay(k+'t',d+1,x-w/2,w/2);lay(k+'s',d+1,x+w/2,w/2)}})('r',0,180,172);
const W=walker(pos,s,()=>[['path',[...P]],['out',O.map(br_)]]);W.enter('r','start');W.say('g',`${many(n,'item')}: ${a.join(', ')}. Start with an empty path.`);
(function f(k,i){if(i===n){O.push([...P]);W.say('a',`No items left. Save a copy: ${br_(P)}.`,'good');W.leave('good');return}P.push(a[i]);W.enter(k+'t','+'+a[i]);W.say('c',`Choose ${a[i]}.`);f(k+'t',i+1);if(i<n-1)W.leave();P.pop();W.say('u',`Undo: take ${a[i]} back out.`);W.enter(k+'s','no '+a[i]);W.say('k',`Now go on without ${a[i]}.`);f(k+'s',i+1);if(i<n-1)W.leave()})('r',0);W.done('g',`Every leaf is one subset: ${a.map(()=>2).join(' × ')}${n>1?' = '+2**n:''}.`);return O}};

RUN['bt-permutations']={q:'You get a list of different numbers. Return every order they can be put in.',
f:{a:['nums','ints',{n:[1,3],...DIG}]},h:I=>44+54*I.a.length,x:[[{a:[1,2,3]},''],[{a:[4,9]},''],[{a:[7]},'']],r:()=>({a:RA(3,1,9,true)}),
go(s,{a}){const n=a.length,P=[],O=[],pos={r:[180,22]},N={1:1,2:2,3:6}[n];let leaf=0;(function lay(k,left){if(!left.length)return pos[k][0]=N>1?35+290/(N-1)*leaf++:180;const xs=left.map(x=>{const q=k+x;pos[q]=[0,22+(k.length)*54];return lay(q,left.filter(y=>y!==x))});return pos[k][0]=(xs[0]+xs.at(-1))/2})('r',a);
const W=walker(pos,s,()=>[['path',[...P]],['used',a.filter(x=>P.includes(x))],['out',O.map(x=>x.join(''))]]);W.enter('r','start');W.say('g',`${many(n,'seat')}, and nobody is sitting.`);
(function f(k){if(P.length===n){O.push([...P]);W.say('a',`All seats are full: ${P.join(' ')}. Save a copy.`,'good');W.leave('good');return}for(const x of a){if(P.includes(x))continue;P.push(x);W.enter(k+x,''+x);W.say('c',`Seat ${P.length}: choose ${x}.`);const L=P.length===n;f(k+x);if(!L)W.leave();P.pop();W.say('u',`Undo ${x}. Seat ${P.length+1} is free again.`)}})('r');W.done('g',`${rng(1,n).reverse().join(' × ')}${n>1?' = '+N:''} order${N>1?'s':''}.`);return O}};

RUN['bt-combination-sum']={q:'You get different positive numbers and a target. Return every combination that adds up to the target. You may use the same number as often as you like, and order does not matter.',
f:{a:['nums','ints',{n:[1,4],v:[1,20],uniq:1,sort:1}],T:['target','int',{v:[1,20]}]},
x:[[{a:[2,3,5],T:5},'2 + 3, or 5 alone.'],[{a:[2,3],T:6},'2 + 2 + 2 and 3 + 3.'],[{a:[4,5],T:3},'Everything is too big.']],
r:()=>({a:asc(RA(3,2,7,true)),T:R(5,9)}),want:x=>x.length>0,
plan({a,T}){const kid={},left={r:T};let L=0,D=0;(function f(k,b,l,d){D=Math.max(D,d);const q=[];if(l>0)for(let i=b;i<a.length;i++){const c=k+'.'+a[i];q.push(c);if(a[i]>l){left[c]=null;D=Math.max(D,d+1);L++;break}left[c]=l-a[i];f(c,i,l-a[i],d+1)}kid[k]=q;if(!q.length)L++})('r',0,T,0);return{kid,left,L,D}},
fix(I){const{L,D}=RUN['bt-combination-sum'].plan(I);if(L>8||D>4)bad('That tree is too big to draw. Try a smaller target or bigger numbers.')},h:I=>44+54*RUN['bt-combination-sum'].plan(I).D,
go(s,{a,T}){const{kid,L}=RUN['bt-combination-sum'].plan({a,T}),P=[],O=[],pos={},gap=L>1?Math.min(66,310/(L-1)):0;let n=0;(function lay(k,d){const q=(kid[k]||[]).map(c=>lay(c,d+1)),x=q.length?(q[0]+q.at(-1))/2:180-gap*(L-1)/2+gap*n++;pos[k]=[x,22+54*d];return x})('r',0);
const W=walker(pos,s,()=>[['path',[...P]],['out',O.map(x=>x.join('+'))]]);W.enter('r',''+T);W.say('g',`Use ${a.join(', ')} to make ${T}. Each circle shows what is left.`);
(function f(k,b,l){if(l===0){O.push([...P]);W.say('a',`Nothing left: ${P.join(' + ')} works. Save it.`,'good');W.leave('good');return true}for(let i=b;i<a.length;i++){const x=a[i],q=k+'.'+x;if(x>l){W.enter(q,'cut',x);W.say('x',`${x} is more than the ${l} that is left. Cut here${i<a.length-1?', and skip all bigger numbers too':''}.`,'wait');W.leave('wait');break}P.push(x);W.enter(q,''+(l-x),x);W.say('c',`Choose ${x}. ${l-x} left.`);const z=f(q,i,l-x);if(!z)W.leave();P.pop();W.say('u',`Undo ${x}. Back to ${l} left.`)}return false})('r',0,T);W.done('g',O.length?`${many(O.length,'way')}: ${O.map(x=>x.join(' + ')).join(', ')}.`:`No combination makes ${T}.`);return O}};

RUN['bt-parentheses']={q:'Return every valid way to write n pairs of round brackets.',f:{n:['n','int',{v:[1,3]}]},h:I=>40+74*I.n,x:[[{n:3},'Five ways.'],[{n:2},''],[{n:1},'']],r:()=>({n:R(1,3)}),
go(s,{n}){const P=[],O=[],pos={r:[180,20]},LV={1:1,2:2,3:5}[n];let leaf=0;(function lay(k,o,c){const d=o+c;pos[k]=[0,20+d*37];const q=[];if(o<n)q.push(lay(k+'(',o+1,c));if(c<o)q.push(lay(k+')',o,c+1));return pos[k][0]=q.length?(q[0]+q.at(-1))/2:LV>1?36+288/(LV-1)*leaf++:180})('r',0,0);
const W=walker(pos,s,()=>[['path',P.join('')||'empty'],['out',[...O]]]);W.enter('r','start');W.say('g',`${many(n,'pair')}. The first one has to be "(".`);
(function f(k,o,c){if(o+c===2*n){O.push(P.join(''));W.say('a',`Full: ${P.join('')}. Save it.`,'good');W.leave('good');return}const go=(h,l,t)=>{P.push(h);W.enter(k+h,h);W.say(l,t);const L=o+c===2*n-1;f(k+h,h==='('?o+1:o,h===')'?c+1:c);if(!L)W.leave();P.pop()};const two=o<n&&c<o;if(o<n)go('(','o',`Add "(". ${o+1} of ${n} used.`);if(two)W.say('u','Undo back to here. There is one more choice.');if(c<o)go(')','c',`Add ")". ${o-c-1} still open.`)})('r',0,0);W.done('g',`${many(O.length,'valid string')}. No invalid one was ever built.`);return O}};

RUN['bt-n-queens']={q:'Place n queens on an n by n board so that no two share a row, a column or a diagonal. Return the column used in each row, or none if it cannot be done.',
f:{n:['n','int',{v:[1,6]}]},h:I=>16+40*I.n,x:[[{n:4},'The first try, a queen in the corner, fails.'],[{n:3},'Impossible on a 3 by 3 board.'],[{n:5},'']],r:()=>({n:R(3,6)}),
go(s,{n}){const Q=[];const st=(c={},x=[])=>{const g=rng(1,n).map(()=>Array(n).fill('')),C={};x.forEach(([r,q])=>{g[r][q]='×';C[r+','+q]='done'});Q.forEach((q,r)=>{g[r][q]='Q';C[r+','+q]='win'});return{g,c:{...C,...c},t:[['columns',[...Q]]]}};const no=(r,c)=>Q.some((q,i)=>q===c||Math.abs(q-c)===r-i);
s('g',`${many(n,'queen')}, none on the same row, column or diagonal.`,st());
const f=r=>{if(r===n)return true;const X=[];for(let c=0;c<n;c++){if(no(r,c)){X.push([r,c]);continue}const w=X.length;Q.push(c);s('c',`Row ${r}: ${w?`column${w>1?'s':''} ${X.map(x=>x[1]).join(', ')} ruled out. `:''}Place a queen in column ${c}.`,st({[r+','+c]:'cur'},X));if(f(r+1))return true;Q.pop();X.push([r,c]);s('u',`Undo: take the queen off row ${r}, column ${c}.`,st({[r+','+c]:'wait'},X))}s('d',r?`Row ${r}: no safe square left. Dead end, so go back up.`:`Every column in row 0 failed. It cannot be done for ${n}.`,st({},X));return false};if(!f(0))return null;s('a',`All ${n} are placed. No one attacks anyone.`,st(G(Q.map((q,r)=>r+','+q))));return Q}};

RUN['bt-word-grid']={q:'You get a grid of letters and a word. Can you spell the word by moving up, down, left or right from cell to cell, using each cell at most once?',
f:{g:['board','grid',{r:[1,4],c:[1,6],ch:/^[A-Z]+$/,up:1,say:'Only letters.'}],w:['word','str',{n:[1,7],...LET,up:1}]},h:I=>16+40*I.g.length,
x:[[{g:['ABCE','SFCS','ADEE'],w:'SEE'},'The first S leads nowhere. The second one works.'],[{g:['AB','CD'],w:'ABDC'},''],[{g:['AB'],w:'ABA'},'The same A cannot be used twice.']],
r(){const g=rng(1,3).map(()=>rng(1,4).map(()=>pick([...'ABCES'])));let r=R(0,2),c=R(0,3),w=g[r][c];const U=new Set([r+','+c]);while(w.length<4){const m=[[0,1],[1,0],[0,-1],[-1,0]].map(([a,b])=>[r+a,c+b]).filter(([x,y])=>g[x]?.[y]&&!U.has(x+','+y));if(!m.length)break;[r,c]=pick(m);U.add(r+','+c);w+=g[r][c]}if(Math.random()<.2)w=w.slice(0,-1)+'Z';return{g:g.map(x=>x.join('')),w}},want:(x,I)=>I.w.length>2,
go(s,{g:q,w}){const g=q.map(r=>[...r]),P=[];const st=(c={})=>({g,c:{...cls(P,'win'),...c},ar:P.slice(1).map((p,i)=>[...P[i].split(','),...p.split(',')].map(Number)),t:[['word',w],['path',P.map(p=>{const[r,c]=p.split(',');return g[r][c]})]]});const D=[[-1,0],[0,1],[1,0],[0,-1]];
s('g',`Find ${w}. Try every ${w[0]} as a starting cell.`,st());const f=(r,c,k)=>{const z=r+','+c;P.push(z);s('c',`Cover ${w[k]} at (${r}, ${c}).${k<w.length-1?` Next we need ${w[k+1]}.`:''}`,st({[z]:'cur'}));if(k===w.length-1){s('a','The whole word is found.',st(G(P)));return true}for(const[a,b]of D){const x=r+a,y=c+b;if(g[x]?.[y]===w[k+1]&&!P.includes(x+','+y)&&f(x,y,k+1))return true}s('u',`No road from (${r}, ${c}) works. Uncover it and step back.`,st({[z]:'wait'}));P.pop();return false};
for(let r=0;r<g.length;r++)for(let c=0;c<g[0].length;c++)if(g[r][c]===w[0]&&f(r,c,0))return true;s('x',`Every start was tried. ${w} is not in the grid.`,st());return false}};

/* ---------- DP ---------- */
RUN['dp-memo']={q:'You climb a staircase with n steps and can take 1 or 2 steps at a time. In how many different ways can you get to the top?',f:{n:['n','int',{v:[2,5]}]},h:I=>74+44*(I.n-1),x:[[{n:5},''],[{n:2},'1 + 1, or 2.'],[{n:3},'1 + 1 + 1, 1 + 2, or 2 + 1.']],r:()=>({n:R(3,5)}),
go(s,{n:Z}){const pos={},V={},E=[],F=[1,1];for(let i=2;i<=Z+1;i++)F[i]=F[i-1]+F[i-2];const LV=F[Z],all_=2*LV-1;let x=0;(function lay(k,n,d){V[k]=n;let m;if(n<2)m=24+Math.min(64,312/(LV-1))*x++;else{E.push([k,k+'a'],[k,k+'b']);const a=lay(k+'a',n-1,d+1),b=lay(k+'b',n-2,d+1);m=(a+b)/2}pos[k]=[m,40+d*44];return m})('r',Z,0);const all=Object.keys(pos),tx=Object.fromEntries(all.map(k=>[k,V[k]]));
const Fr=(c,t,nodes=all,nl={},e={})=>({pos,nodes,E:E.filter(q=>nodes.includes(q[0])&&nodes.includes(q[1])),tx,nl,c,e,t}),T0=[['calls',all_],['memo','not used']],is=n=>all.filter(k=>V[k]===n);
s('g',`Climb ${Z} steps, 1 or 2 at a time. Each circle is one recursive call.`,Fr({},T0));for(let m=Z-2,q=0;m>1&&q<2;m--){const c=is(m).length;if(c>1){s('g',q?`ways(${m}) is worked out ${c} times. All of that is wasted work.`:`ways(${m}) is worked out ${c} times, with everything below it.`,Fr(cls(is(m),'cur'),T0));q++}}
const M={},N=[],P=[],nl={},C={},mm=()=>Object.entries(M).map(([a,b])=>a+':'+b);const st=(k,z)=>Fr({...C,...cls(P,'win'),[k]:z||'cur'},[['calls',N.length],['memo',mm()]],[...N],{...nl},cls(P.slice(1).map((v,i)=>P[i]+'-'+v),'cur'));
(function f(k){const n=V[k];N.push(k);P.push(k);let r;if(n<2){r=1;nl[k]='=1';s('b',`ways(${n}) is 1.`,st(k));C[k]='done'}else if(n in M){r=M[n];nl[k]='='+r;s('h',`ways(${n}) is in the notebook: ${r}. The whole branch below is skipped.`,st(k,'good'));C[k]='good'}else{s('g',`ways(${n}) is not known yet. Ask for ${n-1} and ${n-2}.`,st(k));r=f(k+'a')+f(k+'b');M[n]=r;nl[k]='='+r;s('c',`ways(${n}) = ${r}. Write it in the notebook.`,st(k));C[k]='done'}P.pop();return r})('r');
s('t',`${N.length<all_?`${N.length} calls instead of ${all_}. `:''}For 30 steps it is 59 calls instead of about 2.7 million.`,Fr({...C,r:'good'},[['calls',N.length],['memo',mm()]],[...N],{...nl}));return M[Z]}};

RUN['dp-take-skip']={q:'Houses stand in a row, each holding some money. If you rob two neighbours, the alarm goes off. What is the most you can take?',
f:{a:['nums','ints',{n:[1,7],v:[0,40]}]},x:[[{a:[2,7,9,3,1]},'2 + 9 + 1 = 12.'],[{a:[2,1,1,2]},'Skip two in a row: 2 + 2.'],[{a:[5]},'']],r:()=>({a:RA(R(5,6),1,12)}),
go(s,{a}){const n=a.length,B=Array(n).fill('');let t=0,o=0;const st=(i,d={},x=[],ar=[],c={})=>({a,b:B,bn:'best',p:i<n?{x:i}:{},c:{...(i<n&&{[i]:'cur'}),...c},d,ar,t:[['take',x[0]??'-'],['skip',x[1]??'-']]});
a.forEach((x,i)=>{const T=t+x,S=o,k=T>S;s('c',`House ${i}: take it and get ${t} + ${x} = ${T}, or skip it and keep ${S}.`,st(i,{...(i>1&&{[i-2]:'win'}),...(i>0&&{[i-1]:'win'})},[T,S],[...(i>1?[[i-2,i,'']]:[]),...(i>0?[[i-1,i,'']]:[])]));t=o;o=Math.max(T,S);B[i]=o;s('u',`${k?'Take':'Skip'} wins. Best so far is ${o}.`,st(i,{[i]:'cur'},[T,S],k?(i>1?[[i-2,i,'cur']]:[]):(i>0?[[i-1,i,'cur']]:[])))});
const H=[],ar=[];for(let i=n-1;i>=0;){if(i&&B[i]===B[i-1]){ar.unshift([i-1,i,'good']);i--}else{H.push(i);if(i>1)ar.unshift([i-2,i,'good']);i-=2}}const on=[...new Set([...H,...ar.flatMap(x=>x.slice(0,2))])];
s('e',`Best total is ${o}. Walk the winning arrows back: ${H.length>1?'houses':'house'} ${H.join(', ')} ${H.length>1?'were':'was'} taken.`,st(n,G(on),[],ar,G(H)));return o}};

RUN['dp-coin-change']={q:'You get coin values and an amount. Using each coin as often as you like, find the fewest coins that make exactly that amount. Return -1 if it cannot be done.',
f:{C:['coins','ints',{n:[1,4],v:[1,20],sort:1,uniq:1}],N:['amount','int',{v:[1,9]}]},x:[[{C:[1,3,4],N:6},'3 + 3. Always taking the biggest coin gives 4 + 1 + 1, which is worse.'],[{C:[2],N:3},'Only even amounts are possible.'],[{C:[5],N:5},'']],
r:()=>({C:asc([1,...RA(2,2,6,true)]),N:R(6,9)}),
go(s,{C,N}){const D=[0,...Array(N).fill(Infinity)],F={},a=rng(0,N),z=v=>v===Infinity?'∞':v;const st=(i,d={},t=[],ar=[])=>({a,b:D.map(z),an:'amt',bn:'coins',p:i>=0?{amt:i}:{},c:i>=0?{[i]:'cur'}:{},d,ar,t:[['coin set',C],['tries',t]]});s('i',`Coins ${C.join(', ')}. Making 0 needs no coins.`,st(-1,{0:'win'}));
for(let m=1;m<=N;m++){const o=C.filter(c=>c<=m),T=o.map(c=>D[m-c]+1),b=Math.min(Infinity,...T);if(b===Infinity){s('t',`Amount ${m}: ${o.length?'no coin leaves something we can make':'every coin is too big'}. Still ∞.`,st(m,{[m]:'cur'},o.map((c,i)=>`coin ${c}: ${z(T[i])}`),o.map(c=>[m-c,m,''])));continue}const w=o[T.indexOf(b)];D[m]=b;F[m]=m-w;s('t',`Amount ${m}: end with a ${w}. That leaves ${m-w}, which needs ${b-1}. Total ${b}.`,st(m,{...cls(o.map(c=>m-c),'win'),[m]:'cur'},o.map((c,i)=>`coin ${c}: ${z(T[i])}`),o.map(c=>[m-c,m,c===w?'cur':''])))}
if(D[N]===Infinity){s('e',`${N} is still ∞, so it cannot be made. Return -1.`,st(-1,{[N]:'wait'}));return-1}const ar=[],u=[];for(let m=N;m;m=F[m]){ar.unshift([F[m],m,'good']);u.push(m-F[m])}const g=[];let l=N;for(const c of[...C].reverse())while(l>=c){g.push(c);l-=c}
s('e',`Walk back from ${N}: ${u.join(' + ')}.${g.length>u.length&&!l?` Always taking the biggest coin gives ${g.join(' + ')}.`:''}`,st(-1,G([0,...ar.map(x=>x[1])]),[],ar));return D[N]}};

RUN['dp-grid-paths']={q:'You start in the top left corner of a grid and may only move right or down. How many different ways lead to the bottom right corner?',
f:{r:['rows','int',{v:[1,5]}],c:['columns','int',{v:[1,7]}]},h:I=>16+40*I.r,x:[[{r:3,c:4},''],[{r:1,c:5},'Only one way: straight ahead.'],[{r:2,c:2},'Right then down, or down then right.']],r:()=>({r:R(2,4),c:R(3,6)}),
go(s,{r:Y,c:X}){const g=rng(0,Y-1).map(i=>rng(0,X-1).map(j=>i&&j?'':1)),edge_=[...rng(0,X-1).map(j=>'0,'+j),...rng(1,Y-1).map(i=>i+',0')];const st=(c,ar)=>({g,ar,c:{...cls(edge_,'done'),...c},t:[]});s('i','Only one way to walk along each edge.',st({}));for(let r=1;r<Y;r++)for(let c=1;c<X;c++){g[r][c]=g[r-1][c]+g[r][c-1];s('f',`${g[r-1][c]} from above + ${g[r][c-1]} from the left = ${g[r][c]}.`,st({[(r-1)+','+c]:'win',[r+','+(c-1)]:'win',[r+','+c]:'cur'},[[r-1,c,r,c],[r,c-1,r,c]]))}
const p=[[0,0]];while(p.at(-1)[0]<Y-1||p.at(-1)[1]<X-1){const[i,j]=p.at(-1);p.push(i===Y-1||(j<X-1&&(i+j)%2===0)?[i,j+1]:[i+1,j])}const w=g[Y-1][X-1];s('e',`${w===1?'1 way reaches':w+' ways reach'} the corner. ${w===1?'This is it.':'This is one of them.'}`,st(G(p.map(x=>x+'')),p.slice(1).map((x,i)=>[...p[i],...x,'good'])));return w}};

RUN['dp-subset-sum']={q:'You get a list of positive numbers. Can you split them into two groups with the same sum?',
f:{N:['nums','ints',{n:[1,6],v:[1,20]}]},fix:({N})=>{if(N.reduce((a,b)=>a+b)>20)bad('Keep the total at 20 or less, so the table fits.')},x:[[{N:[3,1,2,4]},'3 + 2 = 1 + 4.'],[{N:[1,2,3,5]},'The total is 11, which is odd.'],[{N:[1,1,4]},'The half is 3, but nothing adds up to 3.']],
r(){let N;do N=RA(R(4,5),1,7);while(N.reduce((a,b)=>a+b)>20||N.reduce((a,b)=>a+b)%2);return{N}},
go(s,{N}){const S=N.reduce((a,b)=>a+b),T=S>>1,a=rng(0,T),D=a.map(i=>i?0:1),F={};const st=(x,n=[],c={},ar=[])=>({a,b:D.map(v=>v?'yes':''),an:'sum',bn:'can?',p:{},c:{},d:{...cls(a.filter(i=>D[i]),'win'),...cls(n,'cur'),...c},ar,t:[['nums',N],['now using',x]]});if(S%2){s('i',`${N.join(' + ')} = ${S}. That is odd, so two equal halves are impossible.`,st('-'));s('e','Return false.',st('-'));return false}
s('i',`The total is ${S}. Can some of them make ${T}? A sum of 0 is always possible.`,st('-'));for(const x of N){const n=[];for(let t=T;t>=x;t--)if(!D[t]&&D[t-x]){D[t]=1;F[t]=x;n.push(t)}s('x',n.length?`Add ${x} to every sum we already had. New: ${n.reverse().join(', ')}.`:`${x} adds nothing new.`,st(x,n,{},n.map(t=>[t-x,t,'cur'])));if(D[T])break}
if(!D[T]){s('e',`${T} was never reached. No equal split exists.`,st('-',[],{[T]:'wait'}));return false}const ar=[],u=[];for(let t=T;t;t-=F[t]){ar.unshift([t-F[t],t,'good']);u.push(F[t])}s('e',`${T} = ${u.join(' + ')}, so the list splits into two equal halves.`,st('-',[],G([0,...ar.map(x=>x[1])]),ar));return true}};

RUN['dp-two-strings']={q:'You get two strings. Find the length of the longest run of letters that appears in both in the same order. You may skip letters in either string.',
f:{A:['a','str',{n:[1,4],...LET,up:1}],B:['b','str',{n:[1,5],...LET,up:1}]},h:I=>96+40*I.A.length,x:[[{A:'ACE',B:'ABCE'},'ACE itself.'],[{A:'ABC',B:'XYZ'},'Nothing in common.'],[{A:'AB',B:'BA'},'The order matters, so only one letter.']],
r(){const L=[...'ABCDE'],B=RA(5,0,4).map(i=>L[i]).join('');let A='';for(const c of B)if(Math.random()<.6&&A.length<3)A+=c;return{A:A.length>1?A:A+pick(L)+pick(L),B}},
go(s,{A,B}){const n=A.length+1,m=B.length+1;const g=[['','-',...B],['-',...Array(m).fill(0)],...[...A].map(h=>[h,0,...Array(m-1).fill('')])];const base={'0,0':'sea',...cls(rng(1,m).map(i=>'0,'+i).concat(rng(1,n).map(i=>i+',0')),'hd')};const st=(c,ar)=>({g,ar,c:{...base,...c},t:[]});s('i',`Rows are ${A}, columns are ${B}. "-" is the empty string.`,st({}));for(let i=2;i<=n;i++)for(let j=2;j<=m;j++){const a=g[i][0],b=g[0][j],k=i+','+j;if(a===b){g[i][j]=g[i-1][j-1]+1;s('s',`${a} = ${b}: diagonal ${g[i-1][j-1]} + 1 = ${g[i][j]}.`,st({['0,'+j]:'win',[i+',0']:'win',[(i-1)+','+(j-1)]:'win',[k]:'cur'},[[i-1,j-1,i,j]]))}else{const u=g[i-1][j],l=g[i][j-1];g[i][j]=Math.max(u,l);s('d',`${a} and ${b} differ: best of ${u} above and ${l} on the left is ${g[i][j]}.`,st({[(i-1)+','+j]:'win',[i+','+(j-1)]:'win',[k]:'cur'},[[i-1,j,i,j,u>=l?'cur':''],[i,j-1,i,j,l>=u?'cur':'']]))}}
const R=g[n][m];if(!R){s('e','The corner says 0. They share no letter.',st({[n+','+m]:'good'}));return 0}s('e',`The corner says ${R}. Walk back from it: every diagonal step is a shared letter.`,st({[n+','+m]:'good'}));const P=[],C={[n+','+m]:'good'};let i=n,j=m,w='';while(w.length<R){const a=g[i][0]===g[0][j],x=a?[i-1,j-1]:g[i-1][j]>=g[i][j-1]?[i-1,j]:[i,j-1];P.unshift([...x,i,j,'good']);if(a){w=g[i][0]+w;C[i+',0']='good';C['0,'+j]='good'}const h=g[i][0];[i,j]=x;if(i>1&&j>1)C[i+','+j]='good';s('e',a?`Diagonal: "${h}" is shared. So far: ${w}.`:'Not equal, so step to the bigger neighbour.',st({...C},[...P]))}return R}};

RUN['dp-increasing']={q:'Find the length of the longest run of numbers that keeps growing. The numbers must stay in their order, but you may skip some.',
f:{a:['nums','ints',{n:[1,8],v:[-9,40]}]},x:[[{a:[4,1,3,2,5,3]},'1, 3, 5 for example.'],[{a:[5,4,3]},'Only falling, so any single number.'],[{a:[2,2,2]},'Equal is not growing.']],r:()=>({a:RA(7,1,12)}),want:x=>x>2,
go(s,{a}){const n=a.length,D=Array(n).fill(1),F={};const st=(i,c={},d={},ar=[])=>({a,b:[...D],bn:'chain',p:i>=0?{i}:{},c:{...(i>=0&&{[i]:'cur'}),...c},d,ar,t:[]});s('i','Alone, every item is a chain of 1.',st(-1));for(let i=1;i<n;i++){const S=rng(0,i-1).filter(j=>a[j]<a[i]);if(!S.length){s('r',`Nothing before ${a[i]} is smaller. Its chain stays 1.`,st(i,{},{[i]:'cur'}));continue}const m=S.reduce((p,j)=>D[j]>D[p]?j:p,S[0]);D[i]=D[m]+1;F[i]=m;s('c',`Smaller before ${a[i]}: ${S.map(j=>a[j]).join(', ')}. The longest chain ends at ${a[m]} (${D[m]}), so ${D[i]}.`,st(i,cls(S,'win'),{...cls(S,'win'),[i]:'cur'},S.map(j=>[j,i,j===m?'cur':''])))}
const M=Math.max(...D),P=[];for(let i=D.indexOf(M);i!=null;i=F[i])P.unshift(i);s('e',M>1?`Longest chain is ${M}. Follow the arrows: ${P.map(i=>a[i]).join(', ')}.`:'Nothing ever grows, so the answer is 1.',st(-1,G(P),G(P),P.slice(1).map((x,i)=>[P[i],x,'good'])));return M}};
RUN['rotate-array']={q:'You get a list and a number k. Move every item k places to the right, inside the same list. Items that fall off the end come back at the front.',
f:{a:['nums','ints',{n:[1,8],v:[-9,99]}],k:['k','int',{v:[0,30]}]},
x:[[{a:[1,2,3,4,5,6,7],k:3},'5, 6 and 7 come round to the front.'],[{a:[1,2,3],k:4},'Four steps on three items is the same as one step.'],[{a:[8,9],k:2},'A full round changes nothing.']],
r:()=>({a:rng(1,R(6,8)),k:R(2,5)}),
go(s,{a,k}){const n=a.length,K=k%n,want=[...a.slice(n-K),...a.slice(0,n-K)];const st=(p={},c={})=>({a,p,c,t:[['k',k===K?k:`${k}, same as ${K}`]]});s('i',K?`Move ${K} to the right: the last ${K} should end up in front.`:'k is a multiple of the length, so nothing moves.',st({},K?cls(rng(n-K,n-1),'win'):{}));if(!K)return a;
const rev=(l,L,H,m)=>{if(L>=H){s(l,m+(H<L?' Nothing to do.':' It is one item, so nothing changes.'),st({},cls(rng(L,H),'win')));return}s(l,m,st({},cls(rng(L,H),'win')));let i=L,j=H;while(i<j){[a[i],a[j]]=[a[j],a[i]];s('s',`Swap: ${a[j]} and ${a[i]} change places.`,st({L:i,R:j},{...cls(rng(L,H),'win'),[i]:'cur',[j]:'cur'}));i++;j--}};
rev('a',0,n-1,'Reverse everything. The right items are in front now, but backwards.');rev('b',0,K-1,`Reverse the first ${K}. That part is in order again.`);rev('c',K,n-1,'Reverse the rest.');s('c',`Done: ${want.join(', ')}.`,st({},G(rng(0,n-1))));return a}};

RUN['difference-array']={q:'You start with n zeros. Each update says: add v to every cell from position l to position r. Return the list after all updates.',
f:{n:['n','int',{v:[1,8]}],u:['updates','ops',{n:[1,5],re:/^\d-\d:-?\d{1,2}$/,say:'l-r:v like 1-3:5'}]},
fix({n,u}){for(const x of u){const[l,r]=x.split(':')[0].split('-').map(Number);if(l>r)bad(`${x}: the start must not be after the end.`);if(r>=n)bad(`${x}: the last position is ${n-1}.`)}},
x:[[{n:6,u:['1-3:5','2-5:2','0-1:1']},'Position 1 gets 5 and 1. Position 2 gets 5 and 2.'],[{n:4,u:['0-3:4']},'The whole list, so there is no stop mark.'],[{n:3,u:['0-2:5','1-1:-5']},'Updates can take away too.']],
r(){const n=R(6,8);return{n,u:rng(1,3).map(()=>{const l=R(0,n-2),r=R(l,n-1);return`${l}-${r}:${R(1,9)}`})}},
go(s,{n,u}){const D=Array(n).fill(0),O=Array(n).fill('');const st=(w,c={},d={},t='-')=>({a:D,b:O,an:'diff',bn:'out',w,c,d,t:[['update',t]]});s('i',`${many(n,'cell')}, all 0. diff will hold only the changes.`,st(null));
for(const x of u){const[p,q]=x.split(':'),v=+q,[l,r]=p.split('-').map(Number),T=`add ${v} from ${l} to ${r}`;D[l]+=v;s('l',`${v<0?`Take away ${-v}`:`Add ${v}`} from ${l} to ${r}: put ${v} at the start, position ${l}.`,st([l,r],{[l]:'cur'},{},T));if(r+1<n){D[r+1]-=v;s('e',`It stops after ${r}, so put ${-v} at position ${r+1}.`,st([l,r],{[l]:'win',[r+1]:'cur'},{},T))}else s('e','It runs to the end, so no stop mark is needed.',st([l,r],{[l]:'win'},{},T))}
let run=0;for(let i=0;i<n;i++){const o=run;run+=D[i];O[i]=run;s('p',i?`${o} + ${D[i]<0?`(${D[i]})`:D[i]} = ${run}.`:`Now add up from the left. Start with ${run}.`,st(null,{[i]:'cur'},{...cls(rng(0,i-1),'win'),[i]:'cur'}))}s('d','Every update is in, with one single walk.',st(null,{},G(rng(0,n-1))));return O}};

RUN['pack-text']={q:'Turn a list of words into one single string, and turn that string back into the same list. The words may contain any sign, even the ones you use yourself.',
f:{w:['words','ops',{n:[1,4],re:/^[A-Za-z0-9#]{1,9}$/,say:'up to 4 words with letters, digits or #, separated by commas'}]},
fix({w}){if(w.reduce((n,x)=>n+x.length+2,0)>14)bad('The packed text would be longer than 14 signs. Use shorter or fewer words.')},
x:[[{w:['go','3#x','dsa']},'The word 3#x looks like the format itself, and still comes back correctly.'],[{w:['a','b']},''],[{w:['##']},'Only # signs are fine too.']],
r:()=>({w:pick([['cat','a1','b#'],['hi','go','ok'],['x#y','map'],['2#','no','yes'],['queue','is'],['a','bb','ccc']])}),
go(s,{w}){const S=w.map(x=>x.length+'#'+x).join(''),n=S.length,out=[];let a=Array(n).fill(''),at=0;const st=(p,c={})=>({a,p,c:{...cls(rng(0,at-1),'done'),...c},t:[['words back',[...out]]]});
let i=0;for(const x of w){const e=x.length+'#'+x,b=i;[...e].forEach((c,k)=>a[b+k]=c);i+=e.length;s('p',`Pack "${x}": its length ${x.length}, then #, then the word.`,st({},cls(rng(b,i-1),'cur')))}
s('u','Now read it back. Start at the front.',st({i:0}));i=0;while(i<n){const j=S.indexOf('#',i),z=+S.slice(i,j);s('j',`Before the # it says ${z}. So the next ${many(z,'sign')} ${z===1?'is':'are'} the word, whatever ${z===1?'it is':'they are'}.`,st({i,j},{...cls(rng(i,j-1),'cur'),[j]:'wait'}));const x=S.slice(j+1,j+1+z);out.push(x);s('t',`Take ${z}: "${x}".`,st({i,j},G(rng(j+1,j+z))));i=j+z+1;at=i;s('m',i<n?`Jump to position ${i}, where the next length begins.`:'That was the end of the string.',st(i<n?{i}:{}))}return{packed:S,unpacked:out}}};

RUN['undo-store']={q:'Build a store with set and get. After begin, changes can be undone with rollback or kept with commit. A begin inside another begin is allowed, and rollback or commit always belongs to the latest one. Return what each get finds.',
f:{o:['steps','ops',{n:[1,10],re:/^(set [A-Z] -?\d{1,2}|get [A-Z]|begin|rollback|commit)$/,say:'set A 5, get A, begin, rollback, commit'}]},
fix({o}){let d=0;const K=new Set;for(const x of o){if(x==='begin')d++;else if(x==='rollback'||x==='commit'){if(!d)bad(`"${x}" needs a begin before it.`);d--}else K.add(x.split(' ')[1])}if(K.size>5)bad('The drawing holds 5 different keys.');if(!K.size)bad('Set or get at least one key.')},
x:[[{o:['set A 5','begin','set A 7','set B 2','get A','rollback','get A','get B']},'After the rollback A is 5 again, and B never existed.'],[{o:['set A 1','begin','set A 2','begin','set A 3','commit','rollback','get A']},'The inner commit is undone by the outer rollback.'],[{o:['begin','set A 4','commit','get A']},'Commit keeps the change.']],
r(){const o=['set A '+R(1,9)],K=['A','B','C'];let d=0;o.push('begin');d++;while(o.length<9){const z=Math.random();if(z<.5)o.push(`set ${pick(K)} ${R(1,20)}`);else if(z<.62&&d<2){o.push('begin');d++}else if(z<.82&&d&&o.at(-1)!=='begin'){o.push(pick(['rollback','rollback','commit']));d--}else if(o.at(-1)[0]!=='g')o.push('get '+pick(K))}return{o:[...o,'get A']}},want:(x,I)=>I.o.includes('rollback'),
go(s,{o}){const ks=[...new Set(o.filter(x=>/^[sg]et/.test(x)).map(x=>x.split(' ')[1]))].sort(),V={},L=[],out=[],z=v=>v===undefined?'none':v;const st=(op,c={})=>({a:ks,b:ks.map(k=>V[k]??''),an:'key',bn:'value',p:{},c:{},d:Object.fromEntries(Object.entries(c).map(([k,v])=>[ks.indexOf(k),v])),t:[['call',op],['notes',L.flatMap((l,i)=>['begin '+(i+1),...l.map(([k,v])=>`${k} was ${z(v)}`)])],['answers',out.map(z)]]});
s('i','The store is empty, and no notes are being taken.',st('-'));for(const x of o){const[c,k,v]=x.split(' ');if(c==='set'){const old=V[k];if(L.length){L.at(-1).push([k,old]);s('u',`Note first: ${k} was ${z(old)}.`,st(x,{[k]:'wait'}))}V[k]=+v;s('s',`Now set ${k} to ${v}.`,st(x,{[k]:'cur'}))}
else if(c==='get'){out.push(V[k]);s('g',V[k]===undefined?`${k} is not in the store.`:`${k} is ${V[k]}.`,st(x,{[k]:V[k]===undefined?'wait':'good'}))}
else if(c==='begin'){L.push([]);s('b',`Transaction ${L.length} starts, with an empty page for notes.`,st(x))}
else if(c==='rollback'){const l=L.at(-1);if(!l.length)s('r','There are no notes on this page, so nothing to undo.',st(x));while(l.length){const[q,old]=l.pop();if(old===undefined)delete V[q];else V[q]=old;s('r',`Read the last note: ${q} was ${z(old)}. ${old===undefined?'Remove it.':'Put it back.'}`,st(x,{[q]:'cur'}))}L.pop();s('r','This page is used up. Throw it away.',st(x))}
else{const l=L.pop();if(L.length)L.at(-1).push(...l);s('c',L.length?'Keep the changes, but hand the notes to the outer transaction. It may still roll back.':'Keep the changes for good. The notes are no longer needed.',st(x))}}return out.map(v=>v===undefined?null:v)}};
/* EXPLAIN[id] = { w: what it does, a: everyday comparison, y: why this way, s: steps, e: small example }.
   A line starting with "nums = ..." style input in e matches the diagram's first test where possible. */
const EXPLAIN={};
Object.assign(EXPLAIN,{
'hash-lookup':{w:'Finds two numbers that add up to a target, in one walk through the list.',
a:'You are at a party and your ticket says 8. The prize goes to a pair that adds up to 12, so you need a 4. You could ask every guest, or you could check the board at the door where each arriving guest wrote their number. The board is the map.',
y:'Checking every pair means two loops, which is O(n²). The map remembers everyone who already passed, so finding the partner is one quick look instead of a second loop.',
s:['Take the next number.','Work out the partner it needs: target minus this number.','Is that partner already in the map? Then you are done.','If not, write this number and its position in the map, and move on.'],
e:'Target 12, list 3, 8, 5, 11, 4. At 3 you need 9, not there. At 8 you need 4, not there yet. At 5 and 11 nothing. At 4 you need 8, and 8 is on the board. Done.'},
'opposite-ends':{w:'Finds a pair in a sorted list by closing in from both sides.',
a:'Two friends stand at the ends of a shelf where books go from cheapest to dearest. They want to spend exactly 10. Too expensive? The friend at the dear end steps in. Too cheap? The friend at the cheap end steps in.',
y:'Because the list is sorted, one comparison tells you which end can never be part of the answer. You throw away one item per step, so it takes n steps and no extra memory.',
s:['Put L on the first item and R on the last.','Add the two values.','Too small? Only a bigger left value can help, so move L right.','Too big? Only a smaller right value can help, so move R left.','Stop when the sum is right, or when L and R meet.'],
e:'Target 10 in 1, 3, 4, 6, 8, 11, 15. 1 + 15 is too big, 1 + 11 too big, 1 + 8 too small, 3 + 8 too big, 3 + 6 too small, 4 + 6 = 10.'},
'read-write':{w:'Cleans up a list inside itself, keeping only what you want at the front.',
a:'You are clearing a wardrobe rail. One hand (read) checks every shirt. The other hand (write) marks the next free hook at the front. You hang a shirt there only when it is worth keeping.',
y:'Deleting from the middle shifts everything after it, which is O(n) every time. Writing keepers to the front touches each item once and needs no second list.',
s:['The first item always stays, so write starts at 1.','read looks at every item in turn.','Same as the last one you kept? Ignore it.','Different? Copy it to the write position, then move write forward.','At the end, everything before write is your answer.'],
e:'1, 1, 2, 2, 2, 3, 5, 5. Read passes the second 1, copies 2 to position 1, passes the other 2s, copies 3 to position 2 and 5 to position 3. The front now reads 1, 2, 3, 5.'},
'three-way':{w:'Sorts a list that has only three kinds of value, in a single pass.',
a:'You sort laundry on a long table. Whites get pushed to the left end, darks to the right end, and coloured clothes just stay in the middle.',
y:'A normal sort is O(n log n). With only three kinds, you already know which end each item belongs to, so one walk is enough.',
s:['lo marks where the next 0 goes, hi marks where the next 2 goes, i looks at the current item.','A 0: swap it with lo. Move both lo and i.','A 2: swap it with hi. Move only hi, because the item that came back is still unknown.','A 1: it is fine in the middle, so move i.','Stop when i passes hi.'],
e:'2, 0, 1. The 2 swaps with the last item and gives 1, 0, 2. Now i sees 1 and moves on, then sees 0 and swaps it to the front: 0, 1, 2.'},
'fixed-window':{w:'Finds the best group of k neighbours without adding the same numbers again and again.',
a:'You look out of a train window that always shows three houses. When the train moves by one house, one new house appears and one disappears. You do not need to look at the middle ones again.',
y:'Adding up each group from scratch repeats the middle numbers k times. Sliding does one plus and one minus per step, so it is O(n) for any k.',
s:['Add the new item on the right.','If the window does not have k items yet, keep going.','Window full: compare its sum with the best so far.','Subtract the item on the left, because it is about to leave.','Repeat until the end.'],
e:'k = 3 in 2, 1, 5, 1. First window 2 + 1 + 5 = 8. Slide: take out 2, bring in 1, and you get 7. No need to add 1 + 5 + 1 again.'},
'variable-window':{w:'Finds the shortest (or longest) stretch that meets a rule, using a window that stretches and shrinks.',
a:'Think of a caterpillar. Its head moves forward until it has eaten enough. Then its tail catches up as far as it can while it is still full.',
y:'Trying every start and end is O(n²). Here both ends only ever move forward. Each item enters once and leaves once, so it is O(n).',
s:['Move R right and add the new number.','Is the sum big enough? If not, keep growing.','If it is, note the length, then remove from the left and move L.','Keep shrinking while the rule still holds. You want it as short as possible.','Go back to growing.'],
e:'Target 7 in 2, 3, 1, 2, 4, 3. Grow to 2 + 3 + 1 + 2 = 8, length 4. Shrinking breaks it. Keep going, and 4 + 3 = 7 gives length 2.'},
'prefix-sum':{w:'Counts stretches that add up to k, even when there are negative numbers.',
a:'A car shows total kilometres driven. If it says 60 now and it said 57 earlier, you drove exactly 3 km in between. So to find a trip of 3 km, look for an old reading that is 3 less than now.',
y:'With negatives, making the window bigger can make the sum smaller, so a sliding window does not know which side to move. Old totals in a map work no matter what the signs are.',
s:['Keep a running total as you walk.','Ask: how many times have I seen total minus k before?','Each time you saw it is one stretch that ends right here. Add that to the answer.','Now write down the current total for later.','Start with total 0 already seen once, for stretches that begin at the very start.'],
e:'k = 3 in 1, 2, 3. Totals are 1, 3, 6. At 3 you look for 0, which was seen at the start: [1, 2]. At 6 you look for 3, which was seen: [3]. Two stretches.'},
'prefix-suffix':{w:'Gives each position the product of everyone else, without dividing.',
a:'You stand in a queue and want to know about everybody except yourself. One message comes from the front with everything ahead of you. Another comes from the back with everything behind you. Put them together and only you are missing.',
y:'Multiplying all the others for each position is O(n²). Dividing the total by yourself breaks when there is a zero. Two walks give the same answer in O(n).',
s:['Walk left to right with a running product. Write it down before you include yourself.','Now each cell holds everything on its left.','Walk right to left with a new running product.','Multiply it into each cell, again before including yourself.','Left part times right part is everyone but you.'],
e:'2, 3, 4, 5. For the 4: on the left 2 × 3 = 6, on the right 5. So 6 × 5 = 30.'},
'kadane':{w:'Finds the stretch with the biggest sum when some numbers are negative.',
a:'You carry a bag of money from house to house. Some houses give, some take. If your bag is below zero, drop it and start with an empty one. A bag of debt never helps.',
y:'Trying every stretch is O(n²). At each number there are only two sensible choices: add it to what you carry, or start fresh. That decision takes one step.',
s:['Start with the first number as both current and best.','For each next number, compare: number alone, or current plus number.','Keep the bigger one as current.','If current beats best, save it as best.','At the end, best is the answer.'],
e:'-2, 1, -3, 4, -1, 2, 1. At 1 the bag holds -2, so drop it. At 4 the bag holds -2 again, so drop it. Then 4, 3, 5, 6. Best is 6.'},
'binary-search':{w:'Finds the first position in a sorted list where a condition becomes true.',
a:'Open a dictionary in the middle. The word you want comes earlier? Forget the whole second half. Repeat with what is left, and a thousand pages take about ten looks.',
y:'Checking one by one is O(n). Each look here throws away half of what is left, so a million items need only about 20 looks.',
s:['lo is the first possible answer, hi is one past the end.','Look at the middle.','Is it big enough? It might be the answer, so keep it: hi = mid.','Too small? It cannot be the answer: lo = mid + 1.','When lo and hi meet, that is the first position that works.'],
e:'First value that is 5 or more in 1, 3, 5, 5, 5, 8, 9, 12. The middle is a 5, so keep the left part. Then 5 again, keep left. Then 3, too small, move past it. You land on index 2.'},
'rotated-search':{w:'Does binary search in a sorted list that was cut and swapped around.',
a:'Someone cut a sorted pack of cards and put the bottom part on top. Split the pack anywhere and one of the two halves is still in perfect order. You can trust that half.',
y:'Normal binary search fails because the list is no longer sorted as a whole. But one half always is, and in a sorted half you can tell at once whether the target can be there. So it stays O(log n).',
s:['Look at the middle. Found it? Stop.','Compare the first item with the middle one to see if the left half is sorted. If not, the right half is.','Check whether the target lies between the two ends of the sorted half.','If it does, search there. If not, search the other half.','Repeat.'],
e:'Find 2 in 4, 5, 6, 7, 8, 1, 2, 3. The middle is 7. The left half 4 to 7 is sorted and 2 is not in that range, so go right. In 8, 1, 2, 3 repeat the same check.'},
'search-answer':{w:'Finds the smallest value that works, by guessing the answer and testing the guess.',
a:'You are finding the lowest shower setting that is warm enough. If 5 is warm enough, there is no point trying 6 or higher. If 3 is cold, 1 and 2 are cold too. So jump to the middle each time.',
y:'You cannot calculate the answer directly, but you can easily test a guess. And once a guess works, every bigger one works too. That yes-or-no line is sorted, so binary search fits.',
s:['Write down the smallest and biggest possible answer.','Guess the middle.','Test it with a simple loop: is it good enough?','Works? Try smaller, but keep this one as a candidate.','Fails? Everything smaller fails too, so go bigger.'],
e:'Piles 3, 6, 7, 11 and 8 hours. Speed 6 takes 6 hours, works. Speed 3 takes 10, fails. Speed 5 takes 8, works. Speed 4 takes 8, works. Answer 4.'},
'cyclic-sort':{w:'Finds the missing number by sending every number to its own seat.',
a:'Seats in a cinema are numbered 1 to n. Everybody checks their ticket and moves to their own seat. When all have settled, the seat with the wrong person shows who is missing.',
y:'Sorting costs O(n log n) and a set costs extra memory. Here the value itself tells you its place, so the list becomes its own notebook. Each swap puts one number home for good, so it is O(n).',
s:['Look at the number at position i.','If it has a seat (1 to n) and is not there yet, swap it into its seat.','Stay at i, because a new number just arrived.','If it is home, or has no seat at all, move on.','Walk once more. The first seat with the wrong number is the answer.'],
e:'3, 4, -1, 1. The 3 goes to seat 3, bringing -1. The 4 goes to seat 4, bringing 1. The 1 goes to seat 1. You get 1, -1, 3, 4. Seat 2 is wrong, so 2 is missing.'},
'majority-vote':{w:'Finds the value that fills more than half of the list, with just two variables.',
a:'Imagine a fight where people from different teams knock each other out one for one. If one team has more than half of all the people, someone from that team is still standing at the end.',
y:'Counting everything in a map works but uses memory. Cancelling pairs of different values can never remove a true majority, because it has more members than all the others together.',
s:['Keep one candidate and a count.','If the count is 0, the current value becomes the candidate.','Same value as the candidate? Count up.','Different value? Count down. They cancel each other.','If a majority is not promised, count the winner once more to be sure.'],
e:'2, 2, 1, 1, 3, 2, 2. The two 2s are cancelled by the two 1s. Then 3 becomes the candidate and a 2 cancels it. The last 2 is left.'},
'next-permutation':{w:'Finds the very next bigger arrangement of the same digits.',
a:'Think of the kilometre counter in a car. The right side changes first, and a digit further left goes up only when everything to its right has reached its maximum. Then the right side starts again from the smallest.',
y:'Listing all arrangements is n!, which explodes. But the next one changes as little as possible, as far right as possible. So you only need to find where the right side is already at its maximum.',
s:['From the right, walk left while the numbers do not get smaller. That tail is at its maximum.','The number just before the tail is the one that must go up.','Swap it with the smallest number in the tail that is bigger.','Reverse the tail so it becomes as small as possible.','No such number? You had the last arrangement, so reverse everything.'],
e:'1 3 5 4 2. The tail is 5 4 2 and the number to raise is 3. Swap it with 4 and get 1 4 5 3 2. Reverse the tail: 1 4 2 3 5.'},
'merge-sort':{w:'Sorts by splitting into halves and joining sorted halves.',
a:'Two people each hold a sorted pile of exam papers. To make one sorted pile, compare only the two top papers and take the smaller one. Easy. So first make small sorted piles, then keep joining them.',
y:'Simple sorts compare almost every pair, O(n²). Joining two sorted halves takes only n steps, and you can halve a list only log n times. So the total is O(n log n), always.',
s:['Cut the list in half, again and again, until each piece has one item.','One item is already sorted.','Join two sorted pieces: compare the fronts, take the smaller.','When one piece is empty, add the rest of the other.','Keep joining until one list is left.'],
e:'5, 2, 8, 1. Split into 5, 2 and 8, 1. Sorted they are 2, 5 and 1, 8. Join: take 1, then 2, then 5, then 8.'},
'rotate-matrix':{w:'Turns a square grid by 90 degrees without a second grid.',
a:'Take a square photo with see-through paper. Flip it over the diagonal line, then flip it like a page of a book. Two simple flips, and the photo has turned.',
y:'Moving four corners at a time is correct, but the index maths is easy to get wrong in an interview. Two flips give the same result and are hard to mess up.',
s:['Swap every cell with its mirror cell across the diagonal: row r, column c with row c, column r.','Do this only for cells above the diagonal, or you swap everything back.','Rows have now become columns.','Reverse each row.','Done: the grid is turned clockwise.'],
e:'1 2 over 3 4. After the diagonal flip: 1 3 over 2 4. After reversing each row: 3 1 over 4 2.'},
'spiral-matrix':{w:'Reads a grid in a spiral, from the outside in.',
a:'You mow a rectangular lawn. Go along the top edge, down the right side, back along the bottom, up the left side. After each side, the uncut lawn is a bit smaller.',
y:'You could mark visited cells and turn when you hit one, but that costs extra memory. Four walls that close in tell you the same thing with four numbers.',
s:['Set four walls: top, bottom, left, right.','Read the top row, then move the top wall down.','Read the right column, then move the right wall in.','If rows are left, read the bottom row backwards and move it up.','If columns are left, read the left column upwards and move it in. Repeat.'],
e:'1 2 3 over 4 5 6. Top row: 1 2 3. Right side: 6. Bottom going back: 5 4. The walls have crossed, so stop: 1 2 3 6 5 4.'},
'xor-bits':{w:'Finds the one number without a twin, using a single variable.',
a:'Think of a light switch. Press it once and the light is on. Press the same switch again and it is off. Every twin presses its switches twice, so only the lonely number leaves lights on.',
y:'A map of counts needs extra memory. XOR has a handy rule: a number with itself gives 0, and the order does not matter. So all pairs disappear by themselves.',
s:['Start with 0, all lights off.','XOR every number into it.','The first time a number comes, its bits switch on.','The second time, the same bits switch off again.','What is left is the number that came only once.'],
e:'4, 1, 2, 1, 2. The two 1s cancel, the two 2s cancel, and 4 is left.'},
'fast-power':{w:'Works out x to the power n in a few steps instead of n steps.',
a:'Fold a sheet of paper in half ten times and you have 1,024 layers. You did not add layers one by one. You doubled each time. Squaring does the same for powers.',
y:'Multiplying x by itself n times is O(n). Squaring jumps from x to x², x⁴, x⁸, so the power doubles each step and you need only about log n steps.',
s:['Start with answer 1.','Is n odd? Then this x is needed, so multiply it into the answer.','Square x.','Halve n and drop the remainder.','Repeat until n is 0.'],
e:'3 to the power 13. 13 = 8 + 4 + 1. The squares are 3, 9, 81, 6561. Use the ones for 1, 4 and 8: 3 × 81 × 6561 = 1,594,323.'},

'frequency-map':{w:'Puts words made of the same letters into the same group.',
a:'Sort socks by pattern, not by comparing each sock with every other. Look at the pattern, and drop the sock in the drawer with that label.',
y:'Comparing every word with every other is O(n²) comparisons. If all anagrams turn into the same label, the map does the grouping for you.',
s:['Take a word.','Make its label: sort its letters, or count them.','Look up that label in the map.','Add the word to that group. If there is no group yet, start one.','At the end, each entry in the map is one group.'],
e:'"eat" sorted is "aet". "tea" sorted is "aet" too, so they share a drawer. "tan" becomes "ant" and gets its own.'},
'unique-window':{w:'Finds the longest piece of text with no repeated letter.',
a:'A lift allows only one person from each family. When a second person from the same family wants in, people leave from the front, one after another, until that family is gone.',
y:'Checking every piece is slow, O(n²) or worse. The window always holds a valid piece, and both ends only move forward, so each letter enters once and leaves once.',
s:['Look at the next letter.','Is it already in the window? Remove letters from the left until it is not.','Add the new letter.','Compare the window length with the best so far.','Move on.'],
e:'"abcb". The window grows to abc, length 3. Then b comes again: remove a, remove b, add b. The window is cb. Best stays 3.'},
'minimum-window':{w:'Finds the shortest piece of text that contains all the letters you need.',
a:'You have a shopping list and walk down a long street of shops. Walk on until your list is complete. Then see how many of the first shops you could have skipped and still have everything.',
y:'Checking every piece again for all letters is very slow. A counter called missing tells you in one look whether the window is complete, so growing and shrinking are both cheap.',
s:['Write the shopping list: how many of each letter you need.','Move R right. If the new letter was needed, missing goes down.','missing is 0? Save this window if it is the shortest.','Remove from the left. If you now lack that letter, missing goes up.','Go back to growing.'],
e:'Find A, B, C in AEBDACB. AEBDAC has all three, length 6. Drop A, E: BDAC, length 4. Later ACB has all three with length 3.'},
'expand-centre':{w:'Finds the longest piece that reads the same both ways.',
a:'Drop a stone in water and the rings grow evenly to both sides. A palindrome is the same: start in the middle and let it grow while both sides match.',
y:'Checking every piece from its ends takes O(n³). There are only about 2n middles, and each grows until the first mismatch, so it is O(n²) with no extra memory.',
s:['Pick a middle: a letter, or the gap between two letters.','Compare the letters on both sides.','Same? Step one further out on each side.','Different, or at the edge? Stop.','Keep the longest you found, then try the next middle.'],
e:'"cabbad". Start in the gap between the two b letters. b = b, then a = a, then c and d differ. So "abba".'},
'digit-carry':{w:'Adds numbers that are too long for a normal number type.',
a:'This is the column addition you learned in school. Start at the right, write one digit, carry the rest to the next column.',
y:'Turning the text into a number overflows when it is very long. Working on one digit at a time never handles anything bigger than 19.',
s:['Start at the last digit of both numbers, with carry 0.','Add both digits and the carry. A number that has run out counts as 0.','Write the last digit of that sum.','Carry the rest.','Go on while digits or a carry are left, then reverse what you wrote.'],
e:'957 + 68. 7 + 8 = 15: write 5, carry 1. 5 + 6 + 1 = 12: write 2, carry 1. 9 + 1 = 10: write 0, carry 1. Write 1. Reversed: 1025.'},

'bracket-stack':{w:'Checks that every bracket is closed by the right kind, in the right order.',
a:'Think of boxes inside boxes. You put a small box into a bigger one. To close them, you must close the last one you opened first.',
y:'Counting openers and closers is not enough. "(]" and ")(" have balanced counts but are wrong. A stack remembers the order too.',
s:['An opener comes: put it on the stack.','A closer comes: look at the top of the stack.','Is it the matching opener? Take it off.','Wrong kind, or nothing there? The text is not valid.','At the end the stack must be empty.'],
e:'{[()]}. Stack grows to { [ (. Then ) matches (, ] matches [, } matches {. Empty, so it is valid.'},
'min-stack':{w:'A stack that can always tell you its smallest value at once.',
a:'You climb a mountain and write in your diary at each camp: height here, and lowest camp so far. When you go back down one camp, you just read the previous page.',
y:'Searching the stack for the minimum is O(n). One variable is not enough either, because after a pop you would not know the old minimum. Saving it next to each item solves both.',
s:['Keep a second stack called mins.','On push, add the value to the main stack.','On mins, push the smaller of the new value and the current minimum.','On pop, remove from both.','getMin just reads the top of mins.'],
e:'Push 5, 3, 7. mins holds 5, 3, 3. The minimum is 3. Pop 7: mins holds 5, 3, and the minimum is still 3.'},
'expression-stack':{w:'Calculates an expression where the operator comes after its numbers.',
a:'A cook puts ingredients on the counter. When the recipe says "mix", he takes the last two, mixes them, and puts the result back on the counter.',
y:'In this form there are no brackets and no rules about which operator goes first. Every operator uses the two newest numbers, and "newest first" is exactly what a stack gives you.',
s:['Read the next token.','A number? Put it on the stack.','An operator? Take off two numbers. The first one off is the right-hand side.','Calculate, and put the result back.','The last number on the stack is the answer.'],
e:'4 2 1 + *. Stack: 4, 2, 1. Plus takes 2 and 1 and puts back 3. Times takes 4 and 3 and puts back 12.'},
'decode-stack':{w:'Unpacks nested text like 3[a2[c]].',
a:'You are writing a letter when the phone rings. You put a bookmark in the letter, handle the call, then come back and continue where you stopped. Each "[" is a phone call.',
y:'You cannot finish the outer part before the inner part is known. A stack holds the unfinished outer work, however deep the nesting goes.',
s:['Digits: build up the repeat number.','Letters: add them to the current text.','"[": put the current text and the number on the stack, and start with empty text.','"]": take the old text and number back.','New text = old text + current text repeated that many times.'],
e:'3[a2[c]]. Inside the inner bracket the text is c. Closing it gives a + cc = acc. Closing the outer one gives acc three times: accaccacc.'},
'collision-stack':{w:'Finds out who is left when items moving towards each other destroy the smaller one.',
a:'A corridor where people walking right wait in line. Someone comes from the other side and has to get past the last person in line, then the one before, and so on, until they lose or reach the end.',
y:'Simulating every round is O(n²). A newcomer can only meet the most recent survivor first, and that is the top of a stack. Each item is added once and removed once.',
s:['Take the next item.','If it moves right, nobody is in its way. Push it.','If it moves left, it meets the top, if the top moves right.','Smaller top: it is gone, and the newcomer meets the next one.','Same size: both go. Bigger top: the newcomer goes.'],
e:'6, 3, -4. The -4 destroys 3, then meets 6 and is destroyed. 6 is left.'},
'monotonic-stack':{w:'Finds, for each number, the next bigger number to its right.',
a:'People of different heights stand in a queue looking for someone taller. When a tall person arrives, everyone shorter at the end of the queue says "found you" and leaves.',
y:'Looking right from every position is O(n²). The people still waiting are always in order, with the shortest last. So a new arrival answers the nearest ones first and stops as soon as someone is taller.',
s:['Look at the next number.','While it is bigger than the one on top of the stack, that one has its answer. Pop it.','Push the position of the new number. It waits now.','Go on until the end.','Anyone still waiting has no bigger number: -1.'],
e:'5, 3, 1, 4. The 4 arrives. 1 gets 4 as its answer, 3 gets 4 too, and 5 keeps waiting.'},
'histogram-stack':{w:'Finds the biggest rectangle that fits inside a row of bars.',
a:'Each bar wants to stretch a banner left and right at its own height. A shorter neighbour stops the banner. The moment a shorter bar shows up, you know exactly how long the banner was.',
y:'Growing each bar to both sides is O(n²). The stack keeps bars that can still grow. When one is popped, both its limits are known: the shorter bar now, and the one below it on the stack.',
s:['Add a 0 at the end so that everything gets measured.','Taller than the top? Push it, it can still grow.','Shorter or equal? Pop the top and measure it.','Its width runs from just after the new top to just before the current bar.','Keep the biggest height times width.'],
e:'2, 1, 5, 6, 2. When 2 arrives, 6 is popped with width 1 (area 6), then 5 with width 2 (area 10).'},
'iterative-inorder':{w:'Walks a tree left, node, right without calling itself.',
a:'You explore a cave and always take the left tunnel first, dropping a pebble at every fork. At a dead end you go back to the last pebble, look around, and then try the right tunnel.',
y:'Recursion uses a hidden stack. With your own stack you can stop halfway and carry on later, which an iterator needs, and very deep trees do not crash.',
s:['Go left as far as you can, pushing every node.','No left any more? Pop one. It is next in the output.','Step to its right child.','From there, slide left again.','Stop when there is no node and the stack is empty.'],
e:'Root 5 with children 3 and 8. Push 5, push 3. Pop 3, write it. Pop 5, write it. Go right to 8, write it. Output 3, 5, 8.'},
'queue-two-stacks':{w:'Makes a first-in, first-out queue out of two stacks.',
a:'You have a pile of plates, and the oldest is at the bottom. Move them one by one to a second pile, and the oldest ends up on top.',
y:'Pouring back and forth on every call would be slow. If you pour only when the second pile is empty, each item moves once, so the average cost stays O(1).',
s:['Push: always put the item on the inbox.','Pop: look at the outbox first.','Outbox empty? Pour the whole inbox into it. The order flips.','Take the top of the outbox.','Leave the rest there for the next pops.'],
e:'Push 1, 2, 3. Pop: pour, and the outbox has 1 on top. You get 1. Push 4 into the inbox. The next pop gives 2 with no pouring.'},
'circular-queue':{w:'A queue in a fixed array that never has to move its items.',
a:'A round sushi belt with five plates. The cook puts food on the next empty spot, you eat from the oldest one, and after the last spot comes the first again.',
y:'In a normal array, taking from the front means shifting everyone, O(n). Moving a "head" marker instead costs one step, and % brings you back to the start at the end.',
s:['Remember where the oldest item is (head) and how many there are (count).','Push: the free spot is (head + count) % size.','Full when count equals size. Refuse.','Pop: take the item at head, then move head by one, again with %.','Count goes up and down as you go.'],
e:'5 slots. Push four items and pop two: head is 2 and count is 2. The next push goes to slot (2 + 2) % 5 = 4. The one after that goes to (2 + 3) % 5 = 0, back at the start.'},
'monotonic-deque':{w:'Gives the maximum of every window as it slides along.',
a:'A team keeps a list of possible captains. When a stronger player joins, everyone weaker who joined earlier can forget about it, because they will also leave earlier. The first on the list is captain.',
y:'Looking through each window is O(n × k). Someone who is both older and smaller can never be the maximum again, so you can drop them for good. Each item goes in and out once: O(n).',
s:['A new number arrives. Remove everyone at the back who is not bigger.','Add its position at the back.','Is the front too old for this window? Remove it.','The front is now the maximum.','Write it down once the window is full.'],
e:'k = 3 in 4, 2, 1, 5. Candidates are 4, 2, 1, so the maximum is 4. Then 5 arrives. It is newer and bigger than all three, so they all go. The maximum is 5.'}
});
Object.assign(EXPLAIN,{
'reverse-list':{w:'Turns all the arrows of a linked list around.',
a:'Children walk in a line, each holding the shoulder of the child in front. You go along the line and turn each one around. Before a child lets go, you must remember who came next, or the rest of the line walks away.',
y:'You could copy the values into an array and write them back, but that needs O(n) memory. Turning each arrow as you pass needs just three pointers.',
s:['Save the next node, so you do not lose the rest.','Turn the current arrow to point back to prev.','Move prev to the current node.','Move cur to the saved next node.','When cur is null, prev is the new first node.'],
e:'1 -> 2 -> 3. After the first round, 1 points to null. Then 2 points to 1. Then 3 points to 2. The new head is 3.'},
'fast-slow':{w:'Finds the middle of a list in one walk.',
a:'Two people walk the same road, and one is exactly twice as fast. When the fast one reaches the end, the slow one is halfway.',
y:'Counting the nodes first and then walking half way takes two passes. Here one pass is enough and you never need the length.',
s:['Both start at the first node.','slow takes one step, fast takes two.','Before each round, check that fast has two steps of road left.','When it does not, stop.','slow is standing on the middle.'],
e:'1 to 6. slow goes 2, 3, 4 while fast goes 3, 5, end. The middle is 4 (the second of the two middles).'},
'cycle-start':{w:'Finds out whether a list loops, and where the loop begins.',
a:'Two runners on a road that leads into a round track. The faster one laps the slower one, so they must meet. On a road with an end, they never would.',
y:'Saving every visited node in a set works, but needs memory. The trick here: when they meet, the walk from the start to the entrance is as long as the walk from the meeting point to the entrance (perhaps with some full laps).',
s:['Move slow by one and fast by two.','fast falls off the end? There is no loop.','They meet? There is a loop.','Put a new pointer at the head and leave slow where it is.','Move both by one. Where they meet is the entrance.'],
e:'1 to 7, and 7 goes back to 3. slow and fast meet on 6. From the head: 1, 2, 3. From 6: 6, 7, 3. Both arrive at 3 together.'},
'gap-pointers':{w:'Removes the nth node from the end in one walk.',
a:'Two friends walk with a rope between them. The rope is a fixed length. When the front one reaches the end of the road, the back one is exactly that far from the end.',
y:'From the front you do not know how long the list is. A fixed gap measures the distance from the end for you, so you do not have to count first.',
s:['Put a dummy node before the head, so the head is not a special case.','Send fast n + 1 steps ahead.','Move both together until fast falls off.','slow now stands just before the node to remove.','Point slow past it.'],
e:'1 to 5, remove the 2nd from the end. With a gap of 3, fast reaches the end when slow is on 3. Point 3 to 5, and 4 is gone.'},
'merge-lists':{w:'Joins two sorted lists into one sorted list.',
a:'Two queues, both ordered by height, have to become one. Look only at the two people in front, and wave the shorter one through. Repeat.',
y:'Throwing everything together and sorting again ignores that both are already sorted. Comparing just the two fronts takes n + m steps and no new nodes.',
s:['Make a dummy node to hold on to, and let tail point to it.','Compare the two front nodes.','Attach the smaller one to tail, and step forward in that list.','Move tail to the node you attached.','When one list is empty, attach the whole rest of the other.'],
e:'1, 4, 6 and 2, 3, 7. Take 1, 2, 3, 4, 6. The first list is empty now, so attach 7.'},
'reorder-list':{w:'Rearranges a list as first, last, second, second last, and so on.',
a:'Take a strip of paper with numbers on it and fold it in the middle. Now the first lies on the last, and the second on the second last. Read them in pairs.',
y:'A linked list cannot be read backwards. Reversing the second half makes it readable from the end, without any extra memory.',
s:['Find the middle with a slow and a fast pointer.','Cut the list there.','Reverse the second half.','Take one from the first half, one from the second, and so on.','Stop when the second half is used up.'],
e:'1 to 5. First half 1, 2, 3. Second half reversed: 5, 4. Zip them: 1, 5, 2, 4, 3.'},
'lru-cache':{w:'A small storage that throws out whatever you have not used for the longest time.',
a:'A pile of books on your desk. Whenever you read one, you put it back on top. When there is no more room, the book at the bottom goes.',
y:'A map finds things fast but knows nothing about order. A list knows the order but is slow to search. Together, each does the job that the other is bad at, and everything is O(1).',
s:['The map takes you from a key straight to its node.','The list keeps the most recent at the front.','get: find the node by the map, move it to the front.','put: add or update at the front.','Too many? Remove the last node, and its key from the map.'],
e:'Room for 3: A, B, C. Read A, and it moves to the front. Add D: B is now the one not used for longest, so B goes.'},
'copy-random':{w:'Makes a full copy of a list whose extra pointers can go anywhere.',
a:'You copy a school class with their friendships. First give each child a twin and note who belongs to whom. Then, if Asha is friends with Ravi, make twin Asha friends with twin Ravi.',
y:'If you copy pointers as you go, a random pointer may lead to a node that has no copy yet. Making all copies first removes that problem.',
s:['Walk once and make a copy of every node.','Write in a map: old node to new node.','Walk again. For each old node, look at where next and random go.','Use the map to find the copies of those nodes.','Connect the copy to them.'],
e:'1 has random 3. The map says 1 means 1\' and 3 means 3\'. So 1\' gets random 3\'.'},

'tree-dfs':{w:'Visits every node, going deep into one side before the other.',
a:'You walk through a museum with rooms inside rooms. The route is always the same. The only question is when you write in your notebook: on entering a room, between its two side rooms, or when leaving it.',
y:'Going deep needs only the path you are on, so memory is the height of the tree. And you can choose the writing moment that suits the job.',
s:['Arrive at a node. Pre-order writes it now.','Do the whole left side.','Back from the left. In-order writes it now.','Do the whole right side.','Leaving for good. Post-order writes it now.'],
e:'Root 1 with children 2 and 3. Pre: 1, 2, 3. In: 2, 1, 3. Post: 2, 3, 1.'},
'level-order':{w:'Visits a tree floor by floor, from top to bottom.',
a:'A cinema queue where each person who gets in calls their children to the back of the queue. The whole first generation goes in before the second one.',
y:'Going deep mixes up the levels. A queue serves whoever came first, and the parents always came before the children, so the levels come out in order.',
s:['Put the root in the queue.','Count how many are in the queue now. That is one full level.','Take out exactly that many.','For each, add its children to the back.','One level is done. Repeat until the queue is empty.'],
e:'Queue: 1. Take 1, add 2 and 3. Now there are two, so take both: level 2, 3. Their children wait for the next round.'},
'bottom-up':{w:'Answers a question about a tree by asking the children first.',
a:'A manager wants to know how many people work under her. She asks her two team leads, who ask their people. The numbers come back up, and she adds them.',
y:'Measuring the height again at every node costs O(n²). If each child reports its height once, the parent has all it needs, and every node is visited only once.',
s:['Ask the left child for its height.','Ask the right child for its height.','The longest path through this node is left plus right. Save it if it is the best.','Report to your own parent: 1 plus the bigger side.','An empty child reports 0.'],
e:'Node 2 has two leaves. Each reports 1. The path through 2 is 1 + 1 = 2 edges, and 2 reports height 2 to its parent.'},
'top-down':{w:'Passes information down from the root until a leaf can decide.',
a:'You leave home with 16 rupees and pay a toll at every stop. At each stop you tell the next person how much is left. Only at the end of the road can you say whether you spent it all.',
y:'You could collect every path and add it up later, but passing on "how much is left" is enough. Each node is visited once.',
s:['Start at the root with the full target.','Subtract the value of this node.','Is it a leaf? Then the answer is yes if nothing is left.','Not a leaf? Hand what is left to both children.','One yes is enough.'],
e:'Target 16. At 5: 11 left. At 4: 7 left. At leaf 7: 0 left. Found it.'},
'bst-bounds':{w:'Checks that a tree is a real search tree.',
a:'Every room in a building has a sign: "only numbers between 8 and 10 here". Each time you go down, the sign gets stricter. Someone may fit next to their neighbour and still be in the wrong room.',
y:'Comparing a node only with its parent misses mistakes from further up. Passing the allowed range down keeps every ancestor\'s rule alive.',
s:['The root may be anything.','Check that the node is inside its allowed range.','Going left: the node\'s value becomes the new upper limit.','Going right: it becomes the new lower limit.','One node out of range is enough to say no.'],
e:'8 has right child 10, and 10 has left child 7. 7 is below 10, which looks fine. But the range there is 8 to 10, so 7 is wrong.'},
'lca':{w:'Finds the lowest node that has both given nodes below it (or is one of them).',
a:'Two lost children in a big family. Each parent asks both sides of the family: "is one of them with you?" The first parent who hears yes from both sides is the one you look for.',
y:'Writing down both paths from the root and comparing them works, but needs extra lists. Passing "found" upwards does it in a single walk.',
s:['Is this node one of the two? Report it upwards.','Otherwise ask the left and the right side.','Both sides found someone? This node is the answer.','Only one side did? Pass that result up.','Nobody did? Pass up nothing.'],
e:'Looking for 4 and 5, both children of 2. At 2, the left says 4 and the right says 5. So 2 is the answer.'},
'two-trees':{w:'Compares two trees by walking them side by side.',
a:'Spot the difference between two pictures. You put one finger on each picture, at the same place, and move both fingers in the same way.',
y:'Comparing only the lists of values is not enough, because two different shapes can give the same list. Walking together checks shape and values at once, and stops at the first difference.',
s:['Look at both nodes.','Both empty? Fine, this part matches.','Only one empty? Different shapes, so no.','Different values? No.','Otherwise compare left with left, and right with right.'],
e:'1 with a left child 2, against 1 with a right child 2. The values are the same, but on the left one finger finds 2 and the other finds nothing. Not the same.'},
'build-tree':{w:'Rebuilds a tree from two lists of its values.',
a:'You have two witnesses. One tells you who the boss is in each group. The other tells you who sits left and right of the boss. Neither is enough alone, but together they give the full seating plan.',
y:'Many trees share the same pre-order. In-order removes the doubt, because it shows what lies on each side of the root. With a map of positions, each node takes one step.',
s:['The next value in pre-order is the root of this part.','Find it in in-order.','Everything before it belongs to the left side, everything after it to the right side.','Build the left side first, because pre-order lists it first.','Then build the right side.'],
e:'Pre-order 3, 9, 20, 15, 7 and in-order 9, 3, 15, 20, 7. The root is 3. Left of it is 9. Right of it are 15, 20, 7, and their root is 20.'},

'trie':{w:'Stores words so that shared beginnings are stored only once.',
a:'Think of road signs. "car" and "cat" share the road c, a, and only then split. A flag at the end of a road says that a word stops there.',
y:'A set can tell you whether a whole word exists, but not whether any word starts with "ca". In a trie, a lookup takes as many steps as the word has letters, even with a million words.',
s:['Start at the root.','For each letter, follow its road.','Adding a word: no road yet? Build it.','At the last letter, set the end flag.','Searching: a missing road means no. At the end, check the flag.'],
e:'After "car" and "cat", searching "ca" works letter by letter, but there is no flag on a. So "ca" is a beginning, not a word.'},
'trie-suggest':{w:'Lists all words that start with what the user has typed.',
a:'Folders on your computer. You open the folder "c", then "ca", and everything inside is a match. You never look into the other folders.',
y:'Checking every word for its beginning takes longer as the list grows. Here you walk straight to the right place and see only words that match.',
s:['Walk down one node per typed letter.','A letter is missing? There are no suggestions.','Is this node a word itself? Add it.','Visit its children from a to z and collect their words.','They come out in alphabetical order.'],
e:'Words car, card, cart, cat, dog. Typing "car" leads to r. That node is a word, and below it are d and t: car, card, cart.'},
'trie-wildcard':{w:'Searches for words when some letters are unknown.',
a:'You look for a house but one digit of the number is smudged. At that point you have to try each street in turn, and come back when one is wrong.',
y:'Filling in all 26 letters and testing each word is wasteful. In the trie you only try letters that really exist at that spot.',
s:['A normal letter: follow its one road. No road means this way fails.','A dot: try every road that exists here.','A road failed? Come back and try the next.','All roads failed? This place fails too.','Pattern finished: is there an end flag?'],
e:'Pattern ".at" with bad, bag, cat. The dot tries b: then a, but there is no t. Back. It tries c: a, t, and a flag. "cat" fits.'},
'trie-prefix-match':{w:'Finds the stored beginning that fits a word best.',
a:'A postman reads an address from big to small: country, city, street. The more of it he recognises, the closer he gets. He uses the most exact match he has.',
y:'Testing each stored beginning one by one is slow when there are many. One walk along the word passes all of them in order, from shortest to longest.',
s:['Walk along the word, one node per letter.','Passing an end flag? Remember this as the last match.','No road for the next letter? Stop.','The last match you remembered is the longest.','Need the shortest instead? Stop at the first flag.'],
e:'Stored: in, inter, of. Word: internet. You pass a flag at "in", then one at "inter", then there is no n. Longest is "inter".'},
'trie-counts':{w:'Counts how many stored words begin with given letters.',
a:'Footprints on a path. Everyone who goes to the house at the end leaves one at each corner. To know how many people passed a corner, just count the footprints there.',
y:'Collecting all words below a node each time is slow. If every node keeps its own count, the answer is just there to read.',
s:['Adding a word: add 1 at each node on its way.','Counting: walk down the letters and read the number.','The road breaks? The count is 0.','Removing a word: walk the same way and subtract 1.','A second counter for word ends tells you how often a full word was stored.'],
e:'Add cat, car, cat. The node "ca" shows 3 and "cat" shows 2. Remove one cat, and they show 2 and 1.'},
'trie-bits':{w:'Finds the number that gives the biggest XOR with x.',
a:'You want a dance partner who is your opposite in everything, starting with the most important thing. At each question you choose the opposite if there is one. If not, you take what is there.',
y:'Trying every pair is O(n²). A high bit is worth more than all lower bits together, so deciding from the top bit down is always right. That takes one step per bit.',
s:['Write every number as bits and store them in a trie, highest bit first.','Take x and look at its highest bit.','Does the opposite bit exist here? Go there and add its value.','If not, follow the same bit and add nothing.','Go on to the lowest bit.'],
e:'x = 5, which is 101, and the list is 1 (001), 3 (011), 6 (110). Want 0: exists, +4. Want 1: exists, +2. Want 0: only 1 is there. The partner is 3 and the result is 6.'},

'adjacency-list':{w:'Turns a list of connections into "who are my neighbours?".',
a:'The contacts in your phone. Everybody has their own list. To find your friends, you open your list. You do not read through everyone else\'s.',
y:'With only a list of edges, finding neighbours means reading all of them each time. A full table of every pair wastes space when there are few connections. A list per node is the middle way.',
s:['Make an empty list for every node.','Take the next edge, say A-B.','Add B to the list of A.','Add A to the list of B. Skip this if the edge goes one way only.','Now a neighbour lookup is one step.'],
e:'Edges A-B and A-C. A gets [B, C], B gets [A], C gets [A].'},
'graph-bfs':{w:'Finds the fewest steps from one place to every other.',
a:'A rumour spreads. You tell your friends, and the next day they tell theirs. Someone who hears it on day 3 is exactly 3 steps away from you.',
y:'Going deep first may reach a place by a long way round. BFS finishes everything at distance 1 before distance 2, so the first time you reach a place is also the shortest way.',
s:['Put the start in a queue, with distance 0.','Take the first one out.','Look at its neighbours.','A new one? Its distance is one more. Mark it at once and put it in the queue.','Already seen? Skip it. Go on until the queue is empty.'],
e:'A connects to B and C, and B connects to D. A is 0, B and C are 1, D is 2.'},
'graph-dfs':{w:'Explores everything you can reach, and counts separate groups.',
a:'You explore a maze with a ball of thread. Go on until you are stuck, then follow the thread back to the last crossing with a new way. When the whole maze is done and there is another maze, that is a new group.',
y:'You just need to know what is connected, not the shortest way. Going deep is short to write, and each node and edge is looked at only once.',
s:['Go through all nodes one by one.','Not seen yet? This is a new group. Count it.','From there, visit every neighbour that is new, and their neighbours.','Stuck? Go back one step.','Mark each node when you enter, so you never go in circles.'],
e:'A, B, C are connected, and D, E are connected. Start at A and see B and C too: group 1. D has not been seen: group 2.'},
'grid-islands':{w:'Counts groups of land cells in a map.',
a:'You fly over the sea with a bucket of paint. Whenever you see an unpainted island, you count it and paint all of it. Painted islands are never counted twice.',
y:'Comparing land cells with each other is slow and confusing. Painting a whole island when you first see it makes sure that it counts once.',
s:['Look at each cell, row by row.','Land that is not painted yet? Count one island.','Paint it, then go to the cells above, below, left and right.','Stop at water, at the edge and at painted cells.','Go on scanning.'],
e:'110 over 001. The first 1 is a new island, and its neighbour is painted with it. The 1 in the corner below touches only diagonally, so it is a second island.'},
'multi-source-bfs':{w:'Measures how long something takes to spread from several places at once.',
a:'Several people in a hall start clapping at the same moment, and each clap infects the neighbours. You do not follow one person after another. You watch all the waves together.',
y:'Running a separate search from every start is slow. Putting all starts in the queue at time 0 gives each cell the nearest one by itself.',
s:['Put all starting cells in the queue.','Count how many fresh cells there are.','One minute: handle everything that is in the queue now.','Each fresh neighbour is infected and joins the queue.','No fresh ones left: the minutes are the answer. Queue empty but fresh ones left: impossible.'],
e:'2 1 1 1 2. Minute 1: the cells next to both ends turn. Minute 2: the middle one turns. Answer 2. With only one rotten end it would take twice as long.'},
'topological-sort':{w:'Puts tasks in an order that respects "this must come first".',
a:'Getting dressed. Socks before shoes, shirt before jacket. Start with anything that has nothing before it. Each thing you put on makes other things possible.',
y:'Trying all orders is hopeless. Counting how many things each task is still waiting for is enough: when it is 0, the task can be done.',
s:['For each task, count what must come before it.','Put all tasks with count 0 in a queue.','Do one. Write it in the order.','Lower the count of everything that was waiting for it. Those at 0 join the queue.','Not everything done at the end? Then some tasks wait for each other in a circle.'],
e:'Socks -> shoes, trousers -> shoes. Socks and trousers have 0. After both are done, shoes drops from 2 to 0 and can go last.'},
'cycle-colours':{w:'Finds out whether you can follow arrows and come back to where you were.',
a:'You leave breadcrumbs only on your current path. If you find your own breadcrumbs in front of you, you have walked in a circle. When you step back out of a place, you pick them up and mark it as "checked, safe".',
y:'Just remembering "seen" is not enough. You may reach the same place by two different ways without any circle. Three colours tell "on my path now" from "checked long ago".',
s:['White means never visited.','On entering a node, paint it grey: it is on your current path.','An arrow to a grey node? That is a circle.','An arrow to a black node? Already checked, skip it.','When all its arrows are done, paint the node black.'],
e:'A -> B -> C -> A. A, B and C turn grey, then C points to grey A: a circle. In A -> B, A -> C, B -> C, the second way to C finds it black, so there is no circle.'},
'union-find':{w:'Keeps track of who belongs together while connections keep coming.',
a:'Every village has a chief. To see whether two people are from the same village, ask both for their chief. When two villages join, one chief starts to report to the other.',
y:'Searching the whole graph again after each new edge is slow. Asking for the chief takes almost no time, because the way to the chief gets shorter each time you use it.',
s:['At the start, everybody is their own chief.','A new edge: find the chief on both sides.','Same chief? They were already connected, so this edge closes a circle.','Different chiefs? Let one report to the other. Two groups become one.','While looking for a chief, shorten the way for next time.'],
e:'1-2 joined, 3-4 joined, 2-4 joined. Now 1 and 3 have the same chief. So an edge 1-3 adds nothing new.'},
'dijkstra':{w:'Finds the cheapest way from one place to all others when roads have different costs.',
a:'Water spreads through pipes of different lengths. It always reaches the nearest open end first. When it gets somewhere, no other way could have been quicker.',
y:'BFS counts roads, not cost, so one expensive road would look better than three cheap ones. Always taking the cheapest open place next makes its cost final, as long as no cost is negative.',
s:['The start costs 0, everything else is unknown.','Take the place with the smallest cost out of the heap. Its cost is final.','For each neighbour: this cost plus the road.','Cheaper than what you had? Save it and put it in the heap.','An old, more expensive entry comes out? Ignore it.'],
e:'A to B costs 4, A to C costs 1, C to B costs 2. C is final first with 1. Through C, B costs 3, which beats 4.'},
'bipartite':{w:'Checks whether you can split everyone into two teams with no rivals on the same team.',
a:'Seat guests at two tables so that no two enemies share one. Put the first guest at table 1, all her enemies at table 2, their enemies at table 1, and so on. If someone would need both tables, it cannot work.',
y:'Trying every split is 2^n. But once the first person has a seat, everyone connected to them is forced. You just follow and check.',
s:['Put any person without a team on the left.','All their neighbours must go right.','All the neighbours of those must go left, and so on.','A neighbour is already on your own team? Impossible.','Other separate groups start again in the same way.'],
e:'A-B, B-C, C-A. A left, B right. C is next to B, so left, but it is also next to A, who is left. Impossible.'},
'mst-kruskal':{w:'Connects all places for the lowest total cost.',
a:'You lay water pipes between villages with little money. Buy the cheapest pipe each time. If it only connects villages that already share water, do not buy it.',
y:'Trying every set of roads is hopeless. Taking the cheapest useful one each time is safe: if two groups must be joined somehow, the cheapest connection between them is never a mistake.',
s:['Sort all roads by cost.','Take the cheapest one left.','Does it join two separate groups? Take it.','Are both ends connected already? Skip it, it would only make a loop.','Stop when there is one road fewer than places.'],
e:'A-C costs 1, B-C costs 2, A-B costs 4. Take 1, take 2. The third would make a loop, so skip it. Total 3.'},
'bellman-ford':{w:'Finds the cheapest way with a limit on the number of stops.',
a:'You plan flights with a travel card that is good for a fixed number of flights. First look at what one flight reaches, then two, and so on. In each round you extend only the trips from the last round.',
y:'Dijkstra always follows the cheapest way, even if it has too many stops, and may miss a dearer one that is allowed. Counting in rounds keeps the number of flights under control.',
s:['The start costs 0, everything else is unknown.','One round allows one more flight.','For each flight, take the price from the last round and add the ticket.','Cheaper? Write it in the new list, not in the old one.','After K + 1 rounds you have used at most K stops.'],
e:'A-B-C-D costs 3 and A-C-D costs 6. With at most one stop, only two flights are allowed. So the answer is 6.'}
});
Object.assign(EXPLAIN,{
'top-k':{w:'Finds the kth biggest item without sorting everything.',
a:'A club has only 3 chairs for the best players. When a new player comes, he only has to beat the weakest one sitting. If he does, he takes that chair. So the club only ever needs to know who its weakest is.',
y:'Sorting everything is O(n log n), though you care about only k items. A heap of size k does O(n log k), and also works when numbers keep coming in.',
s:['Keep a min-heap: the smallest is on top.','Add the next number.','More than k inside? Throw out the top, the weakest.','At the end, the heap holds the k biggest.','Its top is the kth biggest.'],
e:'k = 3 in 5, 2, 9, 1, 7. After 5, 2, 9 it is full. 1 comes and goes straight out. 7 comes and 2 goes. Inside are 5, 7, 9, so the 3rd biggest is 5.'},
'two-heaps':{w:'Gives the middle value at any time while numbers keep coming.',
a:'Split a class by height into a short half and a tall half. The tallest of the short ones and the shortest of the tall ones stand face to face in the middle. The median is right there.',
y:'Sorting again after each number is slow. You need only the two values in the middle, and two heaps keep exactly those on top.',
s:['The low half keeps its biggest on top. The high half keeps its smallest on top.','Put a new number in low, then move the biggest of low to high.','high has more than low? Move its smallest back.','low has one more? Its top is the median.','Same size? Take the average of both tops.'],
e:'5, 2, 8. Low holds 2 and 5, high holds 8. The median is 5. After a 3: low 2, 3 and high 5, 8. The median is 4.'},
'k-way-merge':{w:'Merges many sorted lists into one.',
a:'Several supermarket queues are each sorted by height. To make one line, only the first person of each queue matters. Pick the shortest of them, and the next one in that queue steps up.',
y:'Comparing all k fronts each time costs k per item. A heap finds the smallest front in log k steps.',
s:['Put the first item of each list in a min-heap.','Take out the smallest. It is next in the result.','Remember which list it came from.','Put the next item of that list in the heap.','Go on until the heap is empty.'],
e:'Three lists: [1, 5], [2, 3] and [4]. The heap has 1, 2, 4. Take 1, add 5. Take 2, add 3. Take 3, then 4, then 5.'},
'greedy-heap':{w:'Always works with the biggest item left, even when the items change.',
a:'A teacher always helps the child with the most homework left. After helping, that child has less, and someone else may be first now.',
y:'Sorting again after each change is slow. A heap gives you the biggest in O(log n) and takes changed items back just as fast.',
s:['Put everything in a max-heap.','Take out the biggest two.','Smash them together.','Something left over? Put the difference back.','Go on until one or none is left.'],
e:'8, 7, 4. Take 8 and 7, and 1 goes back. Take 4 and 1, and 3 goes back. The last stone is 3.'},
'merge-intervals':{w:'Joins overlapping time ranges into bigger ones.',
a:'You paint a wall in strips. When a new strip starts before the last one ended, they become one long strip. When there is a gap, a new strip begins.',
y:'Comparing every range with every other is O(n²). After sorting by start time, a range can only overlap the block you are working on, so one look back is enough.',
s:['Sort by start time.','Keep the first range.','Does the next one start before the last kept one ends (or right then)? Join them.','When joining, keep the later end of the two.','Otherwise there is a gap: keep it as a new block.'],
e:'1-5, 3-7, 9-12. 3 is before 5, so join to 1-7. 9 is after 7, so begin a new block. Result: 1-7 and 9-12.'},
'meeting-rooms':{w:'Finds how many rooms you need so that no meetings clash.',
a:'Tables in a restaurant. When guests arrive, look at the table that becomes free first. If it is free already, use it. If not, no other table is free either, so bring a new one.',
y:'Checking each meeting against every other is O(n²). You only have to know the earliest end time, and a min-heap has it on top.',
s:['Sort the meetings by start time.','Keep the end times of all rooms in a min-heap.','Has the earliest one ended by now? Reuse that room.','If not, open a new room.','The number of end times in the heap is the number of rooms.'],
e:'1-5, 2-7, 6-9. The first gets room 1. At 2 it is still busy, so open room 2. At 6 room 1 is free again. Two rooms.'},
'sort-by-end':{w:'Keeps as many ranges as possible with no overlaps.',
a:'You want to see as many films as possible in one day. Always pick the one that ends first. You are out early, and the most time is left for others.',
y:'Picking the shortest or the earliest start can go wrong: one long early film can block three others. The one that ends first can never do harm.',
s:['Sort by end time.','Take the first one.','Next: does it start after the last kept one has ended (or right then)? Keep it.','If it starts earlier, skip it.','Removed = all minus kept.'],
e:'0-7, 1-4, 5-8. Sorted by end: 1-4, 0-7, 5-8. Keep 1-4, skip 0-7, keep 5-8. One is removed.'},
'furthest-reach':{w:'Checks whether you can jump to the end.',
a:'You cross a river on stones. Each stone tells you how far you can jump from it. You do not plan a route. You just remember the furthest stone you could reach by now.',
y:'Trying all jumps grows very fast. If you can reach cell 5, you can reach every cell before it too. So a single number says it all.',
s:['reach starts at 0.','Go cell by cell.','Is this cell beyond reach? You are stuck.','Otherwise see how far you get from here, and keep the bigger value.','Is the last cell within reach? Done.'],
e:'2, 3, 1, 0, 2. From cell 0 you reach 2. From cell 1 you reach 4, which is the end.'},

'time-window-queue':{w:'Limits how often something may happen in a period of time.',
a:'A doorman lets in 3 people per 10 minutes. He keeps the entry times on a slip of paper. When someone comes, he first crosses out old times, then counts the rest.',
y:'A counter that resets every 10 minutes lets in too many around the reset. Keeping the real times is exact. New times always go on at the end, so the old ones are always at the front.',
s:['A call comes at time now.','Remove from the front whatever is too old.','Still at the limit? Refuse.','Otherwise add this time at the back and allow it.','Refused calls are not written down.'],
e:'3 per 10 seconds, calls at 1, 2, 3, 9, 11. At 9 there are three, so refuse. At 11 the call from 1 is 10 seconds old and drops out, so allow.'},
'array-plus-map':{w:'Adds, removes and picks at random, all in one step.',
a:'Children sit in a row with no empty chairs. When one in the middle leaves, the last child in the row takes that chair. No one else has to move.',
y:'An array gives you a random item quickly, but removing from the middle shifts everything. A map removes quickly, but cannot pick at random. Together they can do both.',
s:['The array holds the items, the map holds their positions.','Add: put it at the end and note the position.','Remove: find the position in the map.','Move the last item into that place and correct its position in the map.','Now cut off the end. Random is any position.'],
e:'A, B, C, D. Remove B at position 1. D moves to position 1, and the end is cut off: A, D, C.'},
'time-map':{w:'Tells you which value was valid at a given time.',
a:'A shop keeps old price tags in a drawer, each with its date. What did it cost on 10 May? Look for the newest tag that is not later than 10 May.',
y:'New values always come later, so each list is already sorted by time. That makes binary search possible, instead of reading all old versions.',
s:['Save: add the time and value at the end of the list for that key.','Ask: find the list of the key.','Binary search for the first time that is later than yours.','Take one step back. That is the value that was valid.','No step back possible? There was no value yet.'],
e:'Saved at 1, 4, 6, 9, 12. Asked for 10. The first later one is 12, so step back to 9.'},

'bt-subsets':{w:'Lists every possible selection of items.',
a:'You pack a suitcase. For each thing you ask: take it or leave it? You go through one full set of answers, then change the last answer, then the one before it, until you have seen every suitcase.',
y:'The question wants all of them, and there are 2^n. No trick makes that shorter. Backtracking builds them with a single list, instead of copying it at every step.',
s:['Look at the first item.','Put it in, and decide on the rest.','Take it out again.','Decide on the rest without it.','No items left? Save a copy of the list.'],
e:'Items 1 and 2. Take 1, take 2: {1, 2}. Take 1, leave 2: {1}. Leave 1, take 2: {2}. Leave both: {}.'},
'bt-permutations':{w:'Lists every order of the items.',
a:'You seat friends on a bench. For the first seat, try each of them. For the second, try each one still standing. To try someone else, the last one has to stand up again.',
y:'You need all n! orders, so you cannot avoid visiting them. The used marks make sure nobody sits twice, and undoing lets you reuse the same bench.',
s:['All seats full? Save a copy.','For the next seat, go through everyone.','Already sitting? Skip.','Sit them down and fill the remaining seats.','Let them stand up again, and try the next person.'],
e:'1, 2, 3. Start with 1: then 2, 3 gives 123. Undo 3 and 2, take 3 first: 132. Then start with 2, and so on.'},
'bt-combination-sum':{w:'Lists every combination that adds up to a target.',
a:'You want to pay exactly 5 with your coins, and want to know every way to do it. You put coins on the table one by one. Too much? Take the last coin back and try another.',
y:'Trying all combinations wastes time on ones that are already too big. With sorted numbers, one that is too big means that all later ones are too big as well. So you can stop early.',
s:['Sort the numbers.','Nothing left to pay? Save this combination.','Try each number from the current one on. Never go back to earlier ones, so no combination comes twice.','Bigger than what is left? Stop here.','Otherwise take it, go on, then take it back.'],
e:'2, 3, 5 with target 5. Take 2, 3 left. Take 2 again, 1 left, stuck. Undo, take 3: done, 2 + 3. Later 5 alone works too.'},
'bt-parentheses':{w:'Builds every correct bracket text and never a wrong one.',
a:'Doors in a corridor. You may open a door as long as you have doors left. You may close one only if one is open. Follow these two rules and you can never make a mistake.',
y:'Writing down every text of ( and ) and then checking it makes 64 texts for 3 pairs, and only 5 are right. Following the rules while building skips all the wrong ones.',
s:['Text long enough? Save it.','Openers left? Add "(" and go on.','Take it back.','More opened than closed? Add ")" and go on.','Take it back too.'],
e:'2 pairs. "((" must go on as "(())". Back to "(", now close: "()", and then "()()". Two answers.'},
'bt-n-queens':{w:'Places pieces so that none breaks the rules, and goes back when stuck.',
a:'You seat difficult guests, one table after another. When there is no place left for the next guest, the mistake was made earlier. So move the last guest and try again.',
y:'Testing every full board is far too many. Checking each queen when you place it cuts off thousands of boards at once.',
s:['One queen per row, so start with row 0.','Try each column in this row.','Same column or diagonal as an earlier queen? Skip.','Safe? Place it and go to the next row.','No safe place there? Come back, take the queen off and try the next column.'],
e:'4 by 4. A first queen in the corner always ends in a dead end. With the first queen in column 1, the rest fits: columns 1, 3, 0, 2.'},
'bt-word-grid':{w:'Checks whether a word can be traced through a grid of letters.',
a:'You trace a path with your finger and may not step on the same tile twice. So you put a coin on each tile you use. On the way back you pick the coins up again.',
y:'You cannot know in advance which start leads to the end. But a wrong letter stops a path at once, so most of them end after a step or two.',
s:['Try every cell that has the first letter.','Cover the cell, so it is not used twice.','Look for the next letter up, down, left and right.','All letters found? Done.','Stuck? Uncover the cell and go back.'],
e:'Looking for SEE. The first S has no E next to it. The second S does, and one of its two ways has another E beside it.'},

'dp-memo':{w:'Makes slow recursion fast by remembering answers.',
a:'A teacher asks "what is 17 × 23?" and you work it out. A minute later she asks again. You do not calculate it again. You look at your notes.',
y:'Plain recursion solves the same small problem again and again, and the work explodes as n grows. With notes, each small problem is solved once, so it is O(n).',
s:['Write the recursion: ways to n = ways to n-1 plus ways to n-2.','Before working something out, look in your notes.','There already? Use it.','If not, work it out and write it down.','Once you know what each answer needs, you can also fill a table from small to big.'],
e:'For 5 steps you need the answers for 4 and 3. While solving 4 you already solved 3. So the second time, 3 comes straight from the notes.'},
'dp-take-skip':{w:'Finds the best total when you may not take two neighbours.',
a:'You may eat dessert, but never two days in a row. Each day you ask: is today\'s dessert plus my best up to the day before yesterday better than yesterday\'s best?',
y:'Trying every selection is 2^n. But for today\'s choice, all you need to know is the best result one day ago and two days ago. Two numbers are enough.',
s:['two is the best up to two items back, one is the best up to the last item.','Take: this value plus two.','Skip: just one.','The bigger one is the new best.','Move both numbers forward.'],
e:'2, 7, 9. Best after the first is 2, after the second 7. For 9: take gives 2 + 9 = 11, skip gives 7. So 11.'},
'dp-coin-change':{w:'Finds the fewest coins for an amount.',
a:'You climb to step 6, and may jump 1, 3 or 4 steps. Your last jump came from step 5, 3 or 2. If you know the best way to each of those, just pick the best and add one jump.',
y:'Always taking the biggest coin can be wrong: 6 from 1, 3, 4 would be 4 + 1 + 1, but 3 + 3 is better. The table looks at every possible last coin.',
s:['Amount 0 needs 0 coins.','Go through the amounts from small to big.','For each coin that fits, look up the rest: amount minus coin.','Take the smallest of those and add 1.','Nothing works? It stays impossible.'],
e:'Amount 6 with 1, 3, 4. The rest is 5 (2 coins), 3 (1 coin) or 2 (2 coins). The best is 3, so 1 + 1 = 2 coins.'},
'dp-grid-paths':{w:'Counts the ways from one corner to the other.',
a:'You come home either from the north street or from the west street. If there are 3 ways to the north corner and 3 to the west corner, there are 6 ways home.',
y:'Walking each path separately is far too many for a big grid. Each cell needs only the two numbers next to it, so every cell is filled once.',
s:['Along the top row and the left column there is only one way.','For any other cell, take the number above.','Add the number on the left.','Go row by row, so both are ready when you need them.','The last corner is the answer.'],
e:'A 3 by 3 grid. The rows are 1 1 1, then 1 2 3, then 1 3 6. So there are 6 ways.'},
'dp-subset-sum':{w:'Checks whether some of the numbers add up to a target.',
a:'You have weights of 3, 1 and 2 kg. First you can weigh only 0. With the 3 you can weigh 0 and 3. With the 1 also 1 and 4. Each new weight adds to what you could already do.',
y:'Trying every selection is 2^n. Many selections give the same sum, and the sum is all that counts. So one yes or no per sum is enough.',
s:['Half of the total is the target. Is the total odd? Then it is impossible.','Sum 0 is always possible.','For each number: every possible sum plus this number is possible too.','Go from the big sums down to the small ones, so you do not use the number twice.','Is the target marked yes?'],
e:'3, 1, 2, 4 has total 10, so the target is 5. After 3: 0, 3. After 1: 0, 1, 3, 4. After 2: 5 is possible as 3 + 2.'},
'dp-two-strings':{w:'Finds the longest order of letters that two texts share.',
a:'Two friends list the cities of their trips. You want the longest list of cities that both visited in the same order. Other stops in between do not matter.',
y:'Trying every selection of letters is 2^n. The answer for two beginnings depends only on slightly shorter beginnings, so a table with one cell per pair does it.',
s:['Rows are the letters of one text, columns those of the other.','Same letter? Go diagonally back and add 1.','Different? Take the better of the cell above and the cell on the left.','Fill in row by row.','The last corner is the length. Walk back to find the letters.'],
e:'ACE and ABCE. A matches: 1. B matches nothing, so keep 1. C matches: 2. E matches: 3.'},
'dp-increasing':{w:'Finds the longest chain of numbers that keeps growing.',
a:'You build a tower of boxes in the order they arrive, each one bigger than the one before. For every new box you ask: which tower that ends in a smaller box is the longest? Put me on that one.',
y:'Trying every selection is 2^n. For each number you need to know only one thing about each earlier number: how long the best chain that ends there is.',
s:['Each number alone is a chain of length 1.','Go left to right.','Look at every earlier number that is smaller.','Take the longest chain among them and add 1.','The biggest value in the whole row is the answer, not the last one.'],
e:'4, 1, 3, 2, 5. For 5, all the others are smaller. The longest chain is 1, 3 with length 2. So 5 gets 3.'}
});
Object.assign(EXPLAIN,{
'rotate-array':{w:'Moves every item k places to the right without a second list.',
a:'Hold both hands in front of you, palms facing you. Turn both hands together as one block, and left and right have swapped sides, but the fingers run the wrong way. Now turn each hand on its own, and every finger is right again.',
y:'Shifting everything by one, k times, is O(n × k). Copying into a new list needs O(n) memory. Three reversals touch each item only about twice and need no extra list.',
s:['Shorten k: going round the whole list changes nothing, so use k % n.','Reverse the whole list. The last k items are in front now, but backwards.','Reverse the first k items.','Reverse all the others.','Both parts are in the right order again.'],
e:'1 2 3 4 5 with k = 2. Reverse all: 5 4 3 2 1. Reverse the first two: 4 5 3 2 1. Reverse the rest: 4 5 1 2 3.'},
'difference-array':{w:'Applies many "add v from here to there" updates in one go.',
a:'A bus driver does not count all heads at each stop. He notes only the change: 5 get on here, 5 get off there. Adding up the changes from the first stop gives the number of passengers at every stop.',
y:'Changing every cell for each update is slow when the ranges are long: O(n) each time. Two marks per update are enough, and a single walk at the end fills in all the values.',
s:['Start with a list of zeros for the changes.','For each update, add v where it starts.','Take v away right after it ends.','Walk from left to right and keep a running total.','That total is the value of each cell.'],
e:'4 cells, add 5 from 1 to 2. Marks: 0, +5, 0, -5. The running total is 0, 5, 5, 0.'},
'pack-text':{w:'Packs several words into one string so that they can be taken apart again safely.',
a:'You send a parcel and write on it: "3 books inside". The person who opens it counts to 3 and knows that everything after that belongs to the next parcel. What is printed on the books does not matter.',
y:'Putting a comma between the words seems simple, until a word contains a comma itself. With the length in front, the reader counts letters and never has to search for the end.',
s:['For each word, write its length, then #, then the word.','To read, go from the current position to the next #.','The number before it tells you how long the word is.','Take exactly that many signs, without looking at what they are.','Jump behind the word and repeat.'],
e:'"go" and "3#x" become 2#go3#3#x. Read 2, take go. Read 3, take the next three signs: 3#x. The # inside the word causes no trouble.'},
'undo-store':{w:'A small store in which you can try changes and take them back.',
a:'You move furniture around in a room. Before you move something, you write down where it stood. Do you not like the result? Read your notes from the last line to the first, and put everything back.',
y:'You could copy the whole store at every begin, but that is slow when it is big. Notes grow only with what you really changed, so begin is instant and an undo costs only as much as you did.',
s:['begin: take an empty page for notes.','set: first note the old value on the latest page, then change it.','rollback: go through the latest page from the end and put the old values back.','commit: the changes stay. If there is an outer page, add the notes to it.','No page open? Then set simply changes the value.'],
e:'A is 5. begin, then set A to 7: the note says "A was 5". rollback reads the note, and A is 5 again.'}
});
const LINES=[
{id:'arrays',n:'Arrays',c:'red',b:'#c81c28',P:ARR,d:'Almost every array trick avoids the double loop. You either keep two positions, keep a running value, or remember the past in a map.'},
{id:'strings',n:'Strings',c:'blue',b:'#0a4bbd',P:STR,d:'A string is an array of letters, so windows and pointers still work. What is new is counting letters and growing from the middle.'},
{id:'stacks-queues',n:'Stacks and queues',s:'Stacks',c:'pink',b:'#a81c66',P:STK,d:'A stack answers "what did I see last that is still open?" A queue answers "what has waited longest?" Most of these are about who is still waiting, and what lets them leave.'},
{id:'linked-lists',n:'Linked lists',c:'black',b:'#1b1c1f',P:LST,d:'You cannot jump to an index, so everything is about which pointers you hold and in what order you change them. Draw it, always.'},
{id:'trees',n:'Trees',c:'green',b:'#00693a',P:TREE,d:'One question decides it: does the node need information from above (pass it down), from below (return it up), or from its own level (use a queue)?'},
{id:'tries',n:'Tries',c:'olive',b:'#525d00',P:TRI,d:'A tree where the path spells the word, so shared beginnings are stored once. Learn the plain one first. Every other station is the same walk with one extra idea.'},
{id:'graphs',n:'Graphs',c:'purple',b:'#7f1a84',P:GR,d:'A tree with loops and no root. Build the adjacency list, keep a seen set, then choose: queue for shortest, stack for exploring, heap for weights.'},
{id:'heaps-greedy',n:'Heaps, intervals and greedy',s:'Heaps',c:'teal',b:'#00606a',P:HEAP,d:'These share one habit: put things in the right order first, then make the obvious choice at every step. The skill is knowing what to sort by.'},
{id:'class-design',n:'Build a small class',s:'Design',c:'brown',b:'#6e3f1b',P:DES,d:'A limiter, a cache, a versioned store. In <a href="https://prachub.com/resources/most-common-coding-interview-patterns-by-company-analysis-of-prachub-question-data">one 2026 question bank</a>, building something with state was the largest group, at 24%. The trick is nearly always two simple structures kept in step. The LRU cache is on the linked list line, and min stack is on the stacks line.'},
{id:'backtracking',n:'Backtracking',c:'indigo',b:'#4a2bb0',P:BT,d:'Choose, explore, undo. Use it when the question wants every answer listed, or any arrangement that obeys some rules. If it only asks for how many or the best, look at DP instead.'},
{id:'dp-basics',n:'Basic DP',s:'DP',c:'orange',b:'#a63c00',P:DPL,d:'DP is recursion that never solves the same thing twice. Start with the first station. In the others, the arrows show which earlier cells each answer comes from, and the last step walks them back to show the choices.'}];
const ALL=LINES.flatMap(L=>L.P.map(p=>Object.assign(p,{L}))),BY=Object.fromEntries(ALL.map(p=>[p.id,p]));
const CUES=[['Pair or repeat, unsorted','hash-lookup'],['Sorted array, find a pair','opposite-ends'],['In place, remove or move items','read-write'],['Subarray of size k','fixed-window'],['Longest or shortest subarray, positives only','variable-window'],['Subarray sum equals k, with negatives','prefix-sum'],['Rotate by k, no extra list','rotate-array'],['Add v to a whole range, many times','difference-array'],['Everything except self','prefix-suffix'],['Maximum sum subarray','kadane'],['Sorted, or O(log n) required','binary-search'],['Sorted, then rotated','rotated-search'],['Minimise the maximum, smallest value that works','search-answer'],['Rectangle under bars','histogram-stack'],['New item wipes out earlier ones','collision-stack'],['Evaluate or calculate an expression','expression-stack'],['Repeat groups inside groups','decode-stack'],['Tree walk, no recursion','iterative-inorder'],['Queue with a fixed size','circular-queue'],['Min or max of a stack in O(1)','min-stack'],['Next greater or smaller','monotonic-stack'],['Max of every window','monotonic-deque'],['Numbers 1 to n, one is missing','cyclic-sort'],['Appears more than half the time','majority-vote'],['All appear twice except one','xor-bits'],['Rotate a matrix in place','rotate-matrix'],['Spiral order','spiral-matrix'],['Anagrams, same letters','frequency-map'],['Smallest substring containing all of','minimum-window'],['Palindromic substring','expand-centre'],['Nested brackets, newest closes first','bracket-stack'],['Starts with, prefix, dictionary','trie'],['Suggest words while typing','trie-suggest'],['Search where a dot matches anything','trie-wildcard'],['Which stored prefix fits best','trie-prefix-match'],['How many words share a prefix','trie-counts'],['Maximum XOR of two numbers','trie-bits'],['Numbers given as strings or lists','digit-carry'],['Encode, decode, read a format','pack-text'],['Middle of a list','fast-slow'],['Loop in a list','cycle-start'],['Nth from the end','gap-pointers'],['Cache with a size limit','lru-cache'],['Deep copy with odd pointers','copy-random'],['Same, symmetric or subtree','two-trees'],['Rebuild from preorder and inorder','build-tree'],['Tree, level or nearest','level-order'],['Height, diameter, balanced','bottom-up'],['Root-to-leaf path','top-down'],['Fewest steps, equal cost','graph-bfs'],['How many groups, can I reach','graph-dfs'],['Spreads from many places','multi-source-bfs'],['Prerequisites, order of tasks','topological-sort'],['Edges arrive, are they connected?','union-find'],['Cheapest path, different costs','dijkstra'],['Cheapest within K stops','bellman-ford'],['Connect everything for the least cost','mst-kruskal'],['Split into two groups with no clash','bipartite'],['K largest, closest, most frequent','top-k'],['Median of a stream','two-heaps'],['Many sorted lists into one','k-way-merge'],['Keep taking the biggest','greedy-heap'],['Overlapping times or ranges','merge-intervals'],['How many rooms at once','meeting-rooms'],['Remove the fewest overlaps','sort-by-end'],['Can you jump to the end','furthest-reach'],['Rate limit, last N seconds','time-window-queue'],['Insert, delete, random, all O(1)','array-plus-map'],['Value at a past time','time-map'],['Begin, commit, rollback, undo','undo-store'],['List all subsets or combinations','bt-subsets'],['List every order','bt-permutations'],['List all ways to reach a sum','bt-combination-sum'],['Generate only valid strings','bt-parentheses'],['Place pieces under rules','bt-n-queens'],['Trace a word through a grid','bt-word-grid'],['Correct recursion, but too slow','dp-memo'],['Fewest coins, ways to make a sum','dp-coin-change'],['Best total without neighbours','dp-take-skip'],['Compare two strings, skips allowed','dp-two-strings']];
const MIX=[
[['Sort','Two pointers'],'3Sum','Fix one number, then run opposite ends on the rest with target = -fixed. Skip equal neighbours at all three spots.'],
[['Prefix sum','Hash map'],'Subarray Sum Equals K','A window cannot shrink safely with negatives, so remember past totals instead.'],
[['Sliding window','Counts'],'Minimum Window Substring','The window moves as usual. The count map tells you in O(1) whether it is valid.'],
[['Sliding window','Monotonic deque'],'Sliding Window Maximum','The window decides who has expired. The deque keeps only possible winners.'],
[['At most k','Minus at most k-1'],'Subarrays with K Different Integers','"Exactly k" is hard to slide. Count at most k, subtract at most k-1.'],
[['Binary search','Greedy check'],'Split Array Largest Sum','Guess the answer, then test the guess in one greedy pass.'],
[['Middle','Reverse','Merge'],'Reorder List','Three small list patterns, one after another, with no extra memory.'],
[['Hash map','Doubly linked list'],'LRU Cache','The map finds a node in O(1). The list moves it to the front in O(1).'],
[['Heap','Linked lists'],'Merge k Sorted Lists','The heap holds one head per list. Pop the smallest, push its next.'],
[['Trie','Grid backtracking'],'Word Search II','Walk the trie and the grid together. If the trie has no such child, turn back at once.'],
[['Backtracking','Memo'],'Word Break II','Write the search first, then remember the answer for each start position.'],
[['Hash map','Heap'],'Top K Frequent Elements','Count first, then keep a min-heap of size k ordered by count.'],
[['BFS','State in the node'],'Shortest Path in a Grid with Obstacles Elimination','The seen set stores (row, col, removals left), not just the cell.'],
[['Map','Binary search'],'Time Based Key-Value Store','The map finds the key. Its list is already sorted by time, so binary search the version.'],
[['Sort by start','Heap of end times'],'Meeting Rooms II','Sorting gives the order of arrivals. The heap knows who leaves first.'],
[['Map','Trie'],'Replace Words','Walk each word down the trie and stop at the first end flag.'],
[['Sort edges','Union-find'],'Min Cost to Connect All Points','Kruskal: take the cheapest edge that joins two different groups.']];
const Q=[
['A sorted array of prices. Return two items that add up to exactly your budget, with no extra memory.','opposite-ends','prefix-sum','binary-search','fixed-window','Sorted plus a pair means one pointer at each end.'],
['An array has negative numbers. Count the subarrays whose sum is exactly k.','prefix-sum','variable-window','kadane','opposite-ends','Negatives break the window. Look up run - k in a map of past totals.'],
['For each day, find how many days until a warmer temperature.','monotonic-stack','variable-window','binary-search','top-k','"Next greater" in disguise. Days wait on the stack until a warmer one arrives.'],
['A ship must carry all packages in D days. Find the smallest capacity that works.','search-answer','merge-intervals','top-k','fixed-window','Capacities read no, no, yes, yes. Binary search for the first yes.'],
['Find the shortest subarray of positive numbers with sum at least 100.','variable-window','kadane','prefix-sum','fixed-window','Shortest, contiguous, all positive: grow with R, shrink with L.'],
['Given meeting times, combine the ones that overlap.','merge-intervals','union-find','top-k','monotonic-stack','Sort by start and compare with the last block kept.'],
['Return the maximum of every window of size k, in O(n).','monotonic-deque','fixed-window','top-k','monotonic-stack','A plain window cannot undo a max. The deque keeps the possible winners.'],
['Numbers arrive in a stream. At any time, return the 10th largest.','top-k','binary-search','monotonic-stack','read-write','A min-heap of size 10. Its top is the answer.'],
['Find the smallest part of a text that contains every letter of a given word.','minimum-window','unique-window','frequency-map','trie','A window that shrinks while nothing is missing.'],
['Decode a string like 3[a2[c]].','decode-stack','expand-centre','trie','expression-stack','Shelve the outer work at "[", take it back at "]".'],
['As the user types, suggest words that begin with those letters.','trie-suggest','frequency-map','trie-wildcard','binary-search','Walk to the end of the prefix, then collect everything below it.'],
['An array holds n+1 numbers from 1 to n. Find the repeated one without changing the array or using extra memory.','cycle-start','read-write','opposite-ends','three-way','Read each value as "next index". The repeat is the entrance of a loop.'],
['Delete the 3rd node from the end of a list in one pass.','gap-pointers','fast-slow','reverse-list','merge-lists','Two pointers with a fixed gap, starting from a dummy.'],
['What would you see if you looked at a binary tree from the right side?','level-order','tree-dfs','lca','bst-bounds','The last node of each level.'],
['Is every subtree of this tree height-balanced?','bottom-up','top-down','level-order','lca','Each node needs its children\'s heights first.'],
['Return the kth smallest value in a binary search tree.','tree-dfs','bottom-up','level-order','top-down','In-order traversal of a BST is sorted. Stop at the kth.'],
['A knight moves on a chessboard. What is the fewest moves to reach a square?','graph-bfs','graph-dfs','dijkstra','topological-sort','Fewest moves with equal cost is BFS.'],
['Several fires start in a forest grid. When does each cell burn?','multi-source-bfs','grid-islands','dijkstra','graph-dfs','Queue every fire at time 0 and spread together.'],
['Packages depend on other packages. Give an install order.','topological-sort','union-find','graph-bfs','dijkstra','Install what has no dependencies left, then unblock others.'],
['Friendships are added one by one. After each, how many separate circles are there?','union-find','topological-sort','dijkstra','cycle-colours','Edges keep arriving, so merge groups instead of searching again.'],
['Roads have different travel times. How long until a signal reaches every town?','dijkstra','graph-bfs','multi-source-bfs','union-find','Different weights means a heap, not a plain queue.'],
['How many separate lakes are on this map of 0s and 1s?','grid-islands','multi-source-bfs','topological-sort','dijkstra','Flood each one as you find it, and count the starts.'],
['An unsorted list of prices. Find two that add up to a gift card exactly, in one pass.','hash-lookup','opposite-ends','variable-window','binary-search','Unsorted and a pair: ask the map whether the partner already walked past.'],
['Ids 1 to n are stored in an array but one is missing. Find it with no extra space.','cyclic-sort','hash-lookup','majority-vote','read-write','Each value has its own seat. See which seat is wrong.'],
['Build a cache for 1,000 items that throws out whatever was used longest ago.','lru-cache','time-window-queue','top-k','min-stack','A map to find it and a two-way list to rank it.'],
['Allow each user at most 100 requests in any 60 seconds.','time-window-queue','lru-cache','fixed-window','array-plus-map','Queue the timestamps, drop the old ones, count the rest.'],
['Fares change over the day. What was the fare for a route at 14:05?','time-map','prefix-sum','time-window-queue','hash-lookup','Versions are sorted by time: binary search the last one that is not too new.'],
['Trains have arrival and departure times. How many platforms does the station need?','meeting-rooms','merge-intervals','sort-by-end','furthest-reach','Count how many overlap at once with a heap of end times.'],
['You can watch one show at a time. What is the most shows you can watch in full?','sort-by-end','meeting-rooms','merge-intervals','top-k','Always keep the one that ends first.'],
['Numbers keep arriving. Report the median after each one.','two-heaps','top-k','monotonic-deque','fixed-window','Two halves, each with its middle-most value on top.'],
['Ten servers each send a log file sorted by time. Produce one sorted log.','k-way-merge','merge-intervals','two-heaps','merge-lists','A heap with the front line of each file.'],
['A sorted array was rotated. Find a value in O(log n).','rotated-search','binary-search','search-answer','rotate-matrix','One half is always sorted. Check whether the target is inside it.'],
['Lay cable so every office is connected, as cheaply as possible.','mst-kruskal','dijkstra','bellman-ford','union-find','Connect everything, not a path between two. Cheapest edges first.'],
['Is every bracket in this code file closed in the right order?','bracket-stack','min-stack','frequency-map','queue-two-stacks','The last one opened must close first.'],
['Bars of different heights stand side by side. What is the biggest rectangle inside them?','histogram-stack','opposite-ends','monotonic-deque','kadane','Pop a bar when a shorter one arrives. That fixes its width.'],
['Robots on a line move left or right. When two meet, the weaker one is destroyed. Who is left?','collision-stack','opposite-ends','sort-by-end','greedy-heap','Each newcomer fights the top of the stack.'],
['Keep only the latest 500 log lines in memory without ever moving them.','circular-queue','lru-cache','monotonic-deque','queue-two-stacks','A fixed array where the end wraps round to the front.'],
['Compute 3 4 + 2 *.','expression-stack','decode-stack','digit-carry','fast-power','Numbers wait on the stack. Each operator takes two.'],
['A crossword helper: find a word that fits c.t','trie-wildcard','trie-suggest','frequency-map','expand-centre','At the dot, try every child.'],
['A server has rules for /api, /api/users and /img. Which rule fits /api/users/42 best?','trie-prefix-match','trie-suggest','binary-search','frequency-map','Walk down and remember the last end flag you passed.'],
['Return the values of a search tree one at a time, with little memory.','iterative-inorder','level-order','bottom-up','build-tree','Your own stack can pause between nodes. Recursion cannot.'],
['Print every possible team that can be picked from 5 players.','bt-subsets','dp-subset-sum','bt-permutations','top-k','Each player is in or out, and you must list them all.'],
['In how many different orders can 4 songs play? List them.','bt-permutations','bt-subsets','next-permutation','dp-take-skip','Everything is used and the order matters.'],
['Solve a sudoku.','bt-n-queens','grid-islands','dp-grid-paths','bipartite','Place, check, and take it back when you are stuck.'],
['How many ways are there to make 100 rupees from coins? Only the number.','dp-coin-change','bt-combination-sum','greedy-heap','search-answer','Only a count is asked, so do not list them. Fill a table.'],
['Show every set of dishes that costs exactly 500 rupees.','bt-combination-sum','dp-coin-change','opposite-ends','prefix-sum','The sets themselves are asked, so you have to walk them all and prune.'],
['Shift the weekly duty list by 3 places without a second list.','rotate-array','three-way','circular-queue','next-permutation','Reverse all, then reverse both parts.'],
['A hotel gets 10,000 bookings, each for a range of days. How many rooms are taken on each day?','difference-array','meeting-rooms','variable-window','merge-intervals','Mark where each booking starts and stops, then add up once.'],
['Send a list of names as one string. Names may contain any sign. The other side must get the same list back.','pack-text','decode-stack','frequency-map','trie','Write the length in front of each name.'],
['An in-memory database must be able to undo everything since the last begin.','undo-store','time-map','lru-cache','min-stack','Note the old value before each change. Undo reads the notes backwards.'],
['Fewest coins that make 11 rupees, using coins of 1, 2 and 5.','dp-coin-change','greedy-heap','dp-subset-sum','dp-take-skip','Try each last coin and look up the rest.']];

/* ---------- drawing ---------- */
const esc=x=>(''+x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i),at=(x,y)=>`style="transform:translate(${x}px,${y}px)"`;
const head=(x,y,a,z=8)=>{const p=(r,t)=>`${(x+r*Math.cos(t)).toFixed(1)},${(y+r*Math.sin(t)).toFixed(1)}`;return`<polygon points="${p(0,0)} ${p(z,a+2.65)} ${p(z,a-2.65)}"/>`};
const SL={'Pow(x, n)':'powx-n','Insert Delete GetRandom O(1)':'insert-delete-getrandom-o1','Insert Delete GetRandom O(1) - Duplicates allowed':'insert-delete-getrandom-o1-duplicates-allowed'};
function edge(k,[x1,y1],[x2,y2],r,c='',dir=0,w='',bend=0){const A=Math.atan2(y2-y1,x2-x1);let d,h='',mx=(x1+x2)/2,my=(y1+y2)/2;
 if(bend){const cy=Math.min(y1,y2)-bend,a1=Math.atan2(cy-y1,mx-x1),a2=Math.atan2(y2-cy,x2-mx),e=[x2-(r+2)*Math.cos(a2),y2-(r+2)*Math.sin(a2)];d=`M${x1+r*Math.cos(a1)} ${y1+r*Math.sin(a1)}Q${mx} ${cy} ${e}`;h=head(...e,a2)}
 else{const e=[x2-(r+(dir?2:0))*Math.cos(A),y2-(r+(dir?2:0))*Math.sin(A)];d=`M${x1+r*Math.cos(A)} ${y1+r*Math.sin(A)}L${e}`;if(dir)h=head(...e,A,10)}
 return`<g data-k="${k}" class="ed ${c||''}"><path d="${d}"/>${h}</g>`+(w?`<text data-k="${k}w" class="h" x="${mx-Math.sin(A)*11}" y="${my+Math.cos(A)*-11}">${w}</text>`:'')}
const ptrs=(p,X,y)=>{const n={};return Object.entries(p||{}).map(([k,i])=>{const q=n[i]=(n[i]||0)+1,[x,y0]=X(i);return`<g data-k="${k}" class="pt" ${at(x,(y0||0)+y+(q-1)*14)}>${q===1?'<path d="M0-16l5 7h-10z"/>':'<path d=""/>'}<text>${k}</text></g>`}).join('')};
const DRAW={
arr(f,v){const n=f.a.length,m=n+(v.x||0),S=Math.min(46,(f.b?300:340)/m),w=S-4,x0=(f.b?28:0)+(360-(f.b?28:0)-m*S)/2,X=i=>x0+i*S+S/2,b=f.b;
 const cell=(a,c,y,k)=>a.map((t,i)=>`<g data-k="${k+i}" class="${(c||{})[i]||''}" ${at(X(i),y)}><rect class="bx" x="${-w/2}" y="-17" width="${w}" height="34" rx="6"/><text${w<30?' class="s"':''}>${esc(t)}</text></g>`).join('');
 return`<g data-k="c">${v.noi?'':f.a.map((_,i)=>`<text class="s m" x="${X(i)}" y="12">${i}</text>`).join('')}${cell(f.a,f.c,42,'c')}</g><g data-k="w">${f.w?`<rect class="frame" x="${X(f.w[0])-S/2-1}" y="20" width="${(f.w[1]-f.w[0]+1)*S+2}" height="44" rx="10"/>`:''}</g><g data-k="p">${ptrs(f.p,i=>[X(i),0],82)}</g>${f.an?`<text data-k="an" class="s m" x="22" y="42">${f.an}</text>`:''}${b?`<g data-k="b"><text class="s m" x="22" y="142">${f.bn}</text>${cell(b,f.d,142,'d')}</g>`:''}<g data-k="ar">${(f.ar||[]).map(([i,j,k])=>edge('a'+i+'-'+j,[X(i),124],[X(j),124],0,k,1,'',18+Math.abs(i-j)*5)).join('')}</g>`},
bars(f){const n=f.a.length,S=Math.min(50,330/n),x0=(360-n*S)/2,X=i=>x0+i*S+S/2,U=Math.min(17,112/Math.max(...f.a)),Y=122;
 return`<g data-k="w">${f.w?`<rect class="frame" x="${X(f.w[0])-S/2}" y="6" width="${(f.w[1]-f.w[0]+1)*S}" height="${Y}" rx="10"/>`:''}</g><g data-k="c">${f.a.map((t,i)=>`<g data-k="${i}" class="${f.c[i]||''}"><rect class="bx" x="${X(i)-S/2+5}" y="${Y-t*U}" width="${S-10}" height="${t*U}" rx="4"/><text x="${X(i)}" y="${Y-t*U/2}">${t}</text></g>`).join('')}</g><g data-k="p">${ptrs(f.p,i=>[X(i),0],Y+22)}</g>`},
list(f,v){const n=f.n.length,[a,b]=v.pad||[0,0],S=344/(n+a+b),r=16,P=i=>(f.pos||v.pos)?(f.pos||v.pos)[i]:[8+(i+a+.5)*S,52];let N='';if(a)N+=`<text data-k="na" class="m" x="${P(-1)[0]}" y="52">null</text>`;if(b)N+=`<text data-k="nb" class="m" x="${P(n)[0]}" y="52">null</text>`;
 return`<g data-k="e">${f.nx.map((j,i)=>{if(j==null)return'';const p=P(i),q=P(j),far=p[1]===q[1]&&Math.abs(p[0]-q[0])>S*1.5&&!(f.pos||v.pos);return edge('e'+i,p,q,r,'',1,'',far?46:0)}).join('')}</g><g data-k="n">${N}${f.n.map((t,i)=>`<g data-k="${i}" class="${f.c[i]||''}" ${at(...P(i))}><circle class="bx" r="${r}"/><text>${t}</text></g>`).join('')}</g><g data-k="p">${ptrs(f.p,P,34)}</g>`},
net(f,v){const N=f.nodes||Object.keys(f.pos),r=17;let B='';if(f.box)B=Object.entries(f.box).map(([k,a],i)=>`<g data-k="${k}" class="${f.bc[k]||''}" ${at(222,28+i*37)}><rect class="bx" x="-14" y="-14" width="28" height="28" rx="6"/><text>${k}</text>${[0,1,2].map(j=>`<g data-k="${j}" ${at(34+j*32,0)}><rect class="bx" style="fill:var(--bg);stroke:var(--${a[j]?'ink':'line'})" x="-13" y="-13" width="26" height="26" rx="6"/><text style="fill:var(--ink)">${a[j]||''}</text></g>`).join('')}</g>`).join('');
 return`<g data-k="e">${f.E.map(([a,b,w,bd,x=''])=>edge(a+'-'+b+x,f.pos[a],f.pos[b],r,(f.e||{})[a+'-'+b+x],v.dir,w||'',bd||0)).join('')}</g><g data-k="n">${N.map(k=>`<g data-k="${k||'root'}" class="${(f.c||{})[k]||''}" ${at(...f.pos[k])}>${v.bw?`<rect class="bx" x="${-(f.tx[k].length*4.6+12)}" y="-15" width="${f.tx[k].length*9.2+24}" height="30" rx="7"/>`:`<circle class="bx" r="${r}"/>`}<text${!v.bw&&f.tx?.[k]?.length>2?' class="s"':''}>${esc(f.tx?f.tx[k]:k)}</text></g>`).join('')}</g><g data-k="l">${N.map(k=>{if(!f.nl?.[k])return'';const[x,y]=f.pos[k],R=v.lab&&x<300,dn=v.lab||y>130;return`<text data-k="${k}" class="h" x="${R?x+21:x}" y="${R?y:dn?y+27:y-26}"${R?' style="text-anchor:start"':''}>${f.nl[k]}</text>`}).join('')}</g><g data-k="b">${B}</g>`},
grid(f){const S=40,x0=(360-f.g[0].length*S)/2;return f.g.map((r,i)=>r.map((t,j)=>{const c=f.c[i+','+j]||'';return`<g data-k="${i}-${j}" class="${c}" ${at(x0+j*S+S/2,8+i*S+S/2)}><rect class="bx" x="-18" y="-18" width="36" height="36" rx="6"/><text>${c==='sea'?'':esc(t)}</text></g>`}).join('')).join('')+`<g data-k="ar">${(f.ar||[]).map(([a,b,c,d,k='cur'])=>edge('g'+a+b+c+d,[x0+b*S+S/2,8+a*S+S/2],[x0+d*S+S/2,8+c*S+S/2],a!==c&&b!==d?17:10,k,1)).join('')}</g>`},
iv(f){const X=t=>16+t*18.8;return`<g data-k="g">${rng(0,8).map(i=>`<text class="s m" x="${X(i*2+1)}" y="10">${i*2+1}</text>`).join('')}</g>`+f.iv.map(([a,b],i)=>`<g data-k="${a}-${b}" class="${f.c[i]||''}" ${at(X(a),30+i*21)}><rect class="bx" y="-8" width="${(b-a)*18.8}" height="16" rx="5"/></g>`).join('')+(f.o?`<text data-k="o" class="s m" x="180" y="160">result</text>`:'')+(f.o||[]).map(([a,b],i)=>`<g data-k="o${i}" class="${f.g||i===f.o.length-1?'good':'win'}"><rect class="bx" x="${X(a)}" y="170" width="${(b-a)*18.8}" height="20" rx="5"/><text class="s" x="${X((a+b)/2)}" y="181">${a}-${b}</text></g>`).join('')}};
/* update a drawing in place so moving parts glide */
function morph(o,n){const key=(e,i)=>e.getAttribute('data-k')??e.tagName+i,m=new Map([...o.children].map((e,i)=>[key(e,i),e]));[...n.children].forEach((e,i)=>{const k=key(e,i),x=m.get(k);if(!x||x.tagName!==e.tagName){o.append(e.cloneNode(true));return}m.delete(k);
 for(const a of e.attributes)if(x.getAttribute(a.name)!==a.value)x.setAttribute(a.name,a.value);for(const a of[...x.attributes])if(!e.hasAttribute(a.name))x.removeAttribute(a.name);if(e.children.length||x.children.length)morph(x,e);else if(x.textContent!==e.textContent)x.textContent=e.textContent});for(const e of m.values())e.remove()}
const NS='xmlns="http://www.w3.org/2000/svg"',svgOf=h=>new DOMParser().parseFromString(`<svg ${NS}>${h}</svg>`,'image/svg+xml').documentElement;

/* ---------- pattern data to page ---------- */
const slug=n=>SL[n]||n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
/* put an input into a pattern: new frames, and a drawing just big enough for them */
function load(p,I){const{F,ans}=runOn(p,I);p.I=I;p.F=F;p.ans=ans;
 const mp=Math.max(1,...F.map(f=>Math.max(0,...Object.values(Object.values(f.p||{}).reduce((o,i)=>(o[i]=(o[i]||0)+1,o),{})))));
 p.h=RUN[p.id].h?.(I)??p.v.h??(p.v.k==='bars'?146+14*mp:F.some(f=>f.b)&&p.v.k==='arr'?166:(p.v.k==='list'?88:84)+14*mp)}
for(const p of ALL){load(p,RUN[p.id].x[0][0]);p.i=Math.floor(p.F.length*.45);
 p.lines=p.code.split('\n').map(x=>{const m=x.match(/^(.*?)\s*@(\w)$/);return{t:m[1],k:m[2]}})}
const kw=t=>{const i=t.search(/#/),c=i<0?t:t.slice(0,i),d=i<0?'':t.slice(i);return esc(c).replace(/\b(while|for|if|elif|else|return|repeat|continue|and|or|not|in)\b/g,'<b>$1</b>')+(d?`<u>${esc(d)}</u>`:'')};
const mark={};try{Object.assign(mark,JSON.parse(localStorage.getItem('dsa-marks')||'{}'))}catch{}
const station=p=>`<article class="st" id="${p.id}"><div class="top"><h3>${p.n}</h3><span>${p.o}</span></div>
<p class="spot"><b>Spot it:</b> ${esc(p.spot)}</p><p class="hook">${esc(p.hook)}</p>
<div class="io"><button data-a="prob" aria-expanded="false" aria-controls="q-${p.id}">Problem and tests</button><button data-a="inp" aria-expanded="false" aria-controls="i-${p.id}">Change input</button></div><div class="pan" id="q-${p.id}" hidden></div><div class="pan" id="i-${p.id}" hidden></div>
<div class="duo"><div class="viz"><svg ${NS} viewBox="0 0 360 ${p.h}" role="img" aria-label="Step-by-step diagram of ${esc(p.n)}"></svg><p class="say"></p><div class="tray"></div>
<div class="ctl"><button class="pl" data-a="play">Play</button><button data-a="-1" aria-label="Previous step">&#8592;</button><button data-a="1" aria-label="Next step">&#8594;</button><input type="range" id="r-${p.id}" min="0" max="${p.F.length-1}" value="${p.i}" aria-label="Step"><button data-a="speed" class="sp" aria-label="Speed">1x</button></div></div>
<div class="side"><div class="code"><header><span>Pseudocode</span><button class="nx" data-a="next">Next line</button><button data-a="hide">Hide</button><button data-a="copy">Copy</button></header><pre><div>${p.lines.map(l=>{const s=l.t.match(/^ */)[0];return`<div class="ln" data-l="${l.k}">${s}<span>${kw(l.t.slice(s.length))}</span></div>`}).join('')}</div></pre></div>
<div class="io"><button data-a="exp" aria-expanded="false" aria-controls="e-${p.id}">Explain it simply</button></div><div class="pan exp" id="e-${p.id}" hidden></div>
<div class="foot"><p><b>Trap:</b> ${esc(p.trap)}</p><p><b>Practise:</b> ${p.pr.map(n=>`<a href="https://leetcode.com/problems/${slug(n)}/" style="white-space:normal">${n}</a>`).join(', ')}</p></div>
<div class="mk"><button data-a="solid" aria-pressed="false">Solid</button><button class="y" data-a="shaky" aria-pressed="false">Shaky</button></div></div></div></article>`;
$('lines').innerHTML=LINES.map((L,i)=>`<section id="${L.id}" style="--c:var(--${L.c});--b:${L.b}"><div class="band"><div class="wrap"><h2>${L.n}</h2><p>${L.d}</p></div></div><div class="wrap">${i?'':`<div class="key"><span><i style="background:var(--c);border-color:var(--c)"></i>looking at it now</span><span><i style="background:color-mix(in srgb,var(--c) 24%,var(--bg));border-color:var(--c)"></i>in play</span><span><i style="border:3px dashed var(--c)"></i>waiting</span><span><i style="background:var(--line);border-color:var(--mute)"></i>finished</span><span><i style="background:var(--ans);border-color:#16171a"></i>answer</span></div>`}${L.P.map(station).join('')}</div></section>`).join('');
$('nav').innerHTML=`<button class="rnd">Random</button><a href="#spot">Spot it</a>`+LINES.map(L=>`<a href="#${L.id}" style="--dot:${L.c==='black'?'var(--ink)':`var(--${L.c})`}"><i></i>${L.s||L.n}</a>`).join('')+`<a href="#coverage">Coverage</a><a href="#mix-match">Mix</a><a href="#drill">Drill</a>`;
$('cues').innerHTML=CUES.map(([q,i])=>`<li style="--c:var(--${BY[i].L.c})"><span>${q}</span><a href="#${i}">${BY[i].n}</a></li>`).join('');
$('strips').innerHTML=LINES.map(L=>`<div class="strip" style="--c:var(--${L.c})"><b>${L.n}</b><div>${L.P.map(p=>`<a href="#${p.id}" data-p="${p.id}">${p.n}</a>`).join('')}</div></div>`).join('');
$('mix').innerHTML=MIX.map(([a,n,t])=>`<article><div>${a.map(x=>`<span>${x}</span>`).join('+')}</div><h3>${n}</h3><p>${t}</p></article>`).join('');

const UN={'-':'no station'};
$('cov').innerHTML=Object.entries(COVER).map(([k,v])=>{const n=v.filter(x=>x[2].length>1).length;return`<details><summary>${k}<span><i style="width:${n/v.length*100}%"></i></span><b>${n} of ${v.length}</b></summary><ul>${v.map(([t,u,m])=>`<li><a href="https://leetcode.com/problems/${u}/">${t}</a>${BY[m]?`<a class="go" style="--c:var(--${BY[m].L.c})" href="#${m}">${BY[m].n}</a>`:`<em>${UN[m]}</em>`}</li>`).join('')}</ul></details>`}).join('');

/* ---------- problem and input panels, filled when first opened ---------- */
const inputText=(p,I)=>Object.entries(RUN[p.id].f).map(([k,[n,t,o]])=>`${n} = ${SHOW[t](I[k],o||{})}`);
const ioBox=(p,I,a)=>`<dl><dt>Input</dt><dd>${inputText(p,I).map(esc).join('<br>')}</dd><dt>Output</dt><dd>${esc(answer(a))}</dd></dl>`;
function probPanel(p){const g=RUN[p.id];return`<p>${esc(g.q)}</p><ol>${g.x.map(([I,m],i)=>`<li><b>Test ${i+1}</b>${ioBox(p,I,runOn(p,I).ans)}${m?`<p>${esc(m)}</p>`:''}<button data-a="use" data-n="${i}">Show in diagram</button></li>`).join('')}</ol>`}
function explainPanel(p){const x=EXPLAIN[p.id];return`<h4>What it does</h4><p>${esc(x.w)}</p><h4>Think of it like this</h4><p class="like">${esc(x.a)}</p><h4>Why this way</h4><p>${esc(x.y)}</p><h4>Step by step</h4><ol>${x.s.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><h4>Small example</h4><p>${esc(x.e)}</p>`}
function inputPanel(p){return`${Object.entries(RUN[p.id].f).map(([k,[n,t,o]])=>`<label for="f-${p.id}-${k}">${esc(n)} <small>${esc(HINT[t](o||{}))}</small></label><input type="text" id="f-${p.id}-${k}" data-k="${k}" autocomplete="off" autocapitalize="off" spellcheck="false">`).join('')}<p class="err" role="alert"></p><div class="io"><button data-a="run" class="pl">Apply</button><button data-a="rand">Random</button><button data-a="reset">Reset</button></div><div class="now"></div>`}
function syncInput(p){const e=$('i-'+p.id);if(!e.innerHTML)return;const f=RUN[p.id].f;e.querySelectorAll('[type=text]').forEach(x=>{const[,t,o]=f[x.dataset.k];x.value=TEXT[t](p.I[x.dataset.k],o||{});x.removeAttribute('aria-invalid')});e.querySelector('.err').textContent='';e.querySelector('.now').innerHTML=`<b>Now in the diagram</b>${ioBox(p,p.I,p.ans)}`}
function use(p,I,jump){stop();load(p,structuredClone(I));p.i=0;p.touched=1;const e=el(p),r=e.querySelector('[type=range]');r.max=p.F.length-1;e.querySelector('.viz svg').setAttribute('viewBox','0 0 360 '+p.h);show(p);syncInput(p);if(jump)e.querySelector('.viz').scrollIntoView({block:'nearest'})}
function applyInput(p,jump){const e=$('i-'+p.id),t={};e.querySelectorAll('[type=text]').forEach(x=>{t[x.dataset.k]=x.value;x.removeAttribute('aria-invalid')});try{use(p,readInput(p,t),jump)}catch(x){e.querySelector('.err').textContent=x.message;const b=x.field&&e.querySelector(`[data-k="${x.field}"]`);if(b){b.setAttribute('aria-invalid',true);b.focus()}}}
function toggle(p,b,id,fill){const e=$(id+p.id),on=e.hidden;if(on&&!e.innerHTML)e.innerHTML=fill(p);e.hidden=!on;b.setAttribute('aria-expanded',on);if(on&&id==='i-')syncInput(p)}

/* ---------- player ---------- */
let playing=null,timer=0,speed=1;
const el=p=>$(p.id);
function show(p){const f=p.F[p.i],e=el(p);morph(e.querySelector('svg'),svgOf(DRAW[p.v.k](f,p.v)));e.querySelector('.say').textContent=f.say;
 const T=f.t||[],t=e.querySelector('.tray');t.hidden=!T.length;t.innerHTML=T.map(([k,v])=>`<div><b>${esc(k)}</b><span>${Array.isArray(v)?v.length?v.map(x=>`<i>${esc(x)}</i>`).join(''):'<em>empty</em>':esc(v)}</span></div>`).join('');
 t.querySelectorAll('span').forEach(x=>x.scrollLeft=1e4);e.querySelectorAll('.ln').forEach(l=>l.classList.toggle('on',l.dataset.l===f.l));e.querySelector('[type=range]').value=p.i}
function stop(){clearTimeout(timer);if(playing)el(playing).querySelector('.pl').textContent='Play';playing=null}
function tick(){const p=playing;if(!p)return;if(p.i>=p.F.length-1)return stop();p.i++;show(p);timer=setTimeout(tick,1500/speed)}
function play(p){if(playing===p)return stop();stop();if(!p.touched||p.i>=p.F.length-1)p.i=0;p.touched=1;show(p);playing=p;el(p).querySelector('.pl').textContent='Pause';timer=setTimeout(tick,1300/speed)}
function marks(){for(const p of ALL){const m=mark[p.id];for(const e of[el(p),document.querySelector(`[data-p="${p.id}"]`)]){e.classList.toggle('solid',m==='solid');e.classList.toggle('shaky',m==='shaky')}el(p).querySelectorAll('.mk button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===m))}
 const n=k=>ALL.filter(p=>mark[p.id]===k).length;$('score').textContent=`${n('solid')} solid, ${n('shaky')} shaky, ${ALL.length-n('solid')-n('shaky')} to go`;filter()}
let only='';const keep=p=>!only||(only==='core'?CORE.includes(p.id):mark[p.id]==='shaky');
let solo=null;const vis=p=>solo?p===solo:keep(p);
function filter(){for(const p of ALL)el(p).hidden=document.querySelector(`[data-p="${p.id}"]`).hidden=!vis(p);for(const L of LINES)$(L.id).hidden=!L.P.some(vis);document.querySelectorAll('.strip').forEach((e,i)=>e.hidden=$(LINES[i].id).hidden);for(const k of['core','only'])$(k).setAttribute('aria-pressed',only===(k==='only'?'shaky':k))}
const hide=(e,on)=>{const c=e.querySelector('.code');c.classList.toggle('hide',on);c.querySelectorAll('.seen').forEach(x=>x.classList.remove('seen'));c.querySelector('[data-a=hide]').textContent=on?'Show':'Hide'};
$('lines').addEventListener('click',ev=>{const s=ev.target.closest('.st');if(!s)return;const p=BY[s.id],b=ev.target.closest('button'),ln=ev.target.closest('.hide .ln');if(ln)return ln.classList.toggle('seen');if(!b)return;const a=b.dataset.a;
 if(a==='prob')toggle(p,b,'q-',probPanel);else if(a==='inp')toggle(p,b,'i-',inputPanel);else if(a==='exp')toggle(p,b,'e-',explainPanel);else if(a==='use')use(p,RUN[p.id].x[b.dataset.n][0],1);else if(a==='run')applyInput(p,1);else if(a==='rand')use(p,randomInput(p));else if(a==='reset')use(p,RUN[p.id].x[0][0]);
 else if(a==='play')play(p);else if(a==='1'||a==='-1'){stop();p.touched=1;p.i=Math.max(0,Math.min(p.F.length-1,p.i+ +a));show(p)}
 else if(a==='speed'){speed=speed===1?2:speed===2?.5:1;document.querySelectorAll('.sp').forEach(x=>x.textContent=speed+'x')}
 else if(a==='hide')hide(s,!s.querySelector('.code').classList.contains('hide'));else if(a==='next')s.querySelector('.ln:not(.seen)')?.classList.add('seen');
 else if(a==='copy'){const t=p.lines.map(l=>l.t).join('\n');Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>b.textContent='Copied',()=>b.textContent='Blocked').then(()=>setTimeout(()=>b.textContent='Copy',1400))}
 else{if(mark[p.id]===a)delete mark[p.id];else mark[p.id]=a;try{localStorage.setItem('dsa-marks',JSON.stringify(mark))}catch{}const y=b.getBoundingClientRect().top;marks();if(!s.hidden)scrollBy(0,b.getBoundingClientRect().top-y)}});
$('lines').addEventListener('keydown',ev=>{if(ev.key==='Enter'&&ev.target.type==='text')applyInput(BY[ev.target.closest('.st').id])});
$('lines').addEventListener('input',ev=>{const s=ev.target.closest('.st');if(!s||ev.target.type!=='range')return;const p=BY[s.id];stop();p.touched=1;p.i=+ev.target.value;show(p)});
$('recall').onclick=e=>{const on=e.target.getAttribute('aria-pressed')!=='true';e.target.setAttribute('aria-pressed',on);ALL.forEach(p=>hide(el(p),on))};
$('only').onclick=()=>{only=only==='shaky'?'':'shaky';if(only&&!ALL.some(keep)){only='';$('score').textContent='Nothing is marked shaky yet. Mark a station first.';return}marks()};
$('core').onclick=()=>{only=only==='core'?'':'core';marks()};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a&&only&&$(a.hash.slice(1))?.closest('[hidden]')){only='';marks()}});
ALL.forEach(show);marks();

/* ---------- random station, one by one ---------- */
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let rd=null,back=0;
const saveRd=()=>{try{localStorage.setItem('dsa-random',JSON.stringify(rd))}catch{}};
function newRound(pool,last){let d=shuf(pool);if(d.length>1&&d[0]===last)d.push(d.shift());rd={k:only,d,i:0}}
function go(){stop();const p=solo=BY[rd.d[rd.i]];p.touched=0;p.i=0;show(p);if($('recall').getAttribute('aria-pressed')==='true')hide(el(p),true);
 filter();document.body.classList.add('solo');$('solo').hidden=false;$('s-info').textContent=`${rd.i+1} of ${rd.d.length}, ${p.L.n}`+(rd.k==='core'?' (Start here set)':rd.k==='shaky'?' (shaky only)':'');$('s-prev').disabled=!rd.i;scrollTo(0,0);saveRd()}
function startRandom(){if(!solo)back=scrollY;const pool=ALL.filter(keep).map(p=>p.id);if(!pool.length)return;let old=rd;if(!old)try{old=JSON.parse(localStorage.getItem('dsa-random'))}catch{}
 const same=old&&Array.isArray(old.d)&&old.k===only&&old.d.length===pool.length&&pool.every(i=>old.d.includes(i));
 if(same){rd=old;nextRandom()}else{newRound(pool);go()}}
function nextRandom(){if(rd.i<rd.d.length-1)rd.i++;else newRound(rd.d,rd.d[rd.i]);go()}
function exitRandom(y){stop();solo=null;document.body.classList.remove('solo');$('solo').hidden=true;filter();scrollTo(0,y)}
document.querySelectorAll('.rnd').forEach(b=>b.onclick=startRandom);
$('s-next').onclick=nextRandom;$('s-prev').onclick=()=>{if(rd.i){rd.i--;go()}};$('s-exit').onclick=()=>exitRandom(back);
addEventListener('hashchange',()=>{if(solo){exitRandom(0);$(location.hash.slice(1))?.scrollIntoView()}});

/* ---------- drill ---------- */
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let deck=mix(Q),qi=0,right=0,done=0;
function ask(){if(qi>=deck.length){deck=mix(Q);qi=0}const q=deck[qi++];$('ask').textContent=q[0];$('why').textContent='';let open=true;$('opts').innerHTML=mix(q.slice(1,5)).map(i=>`<button data-i="${i}">${BY[i].n}</button>`).join('');
 $('opts').onclick=e=>{const b=e.target.closest('button');if(!b||!open)return;open=false;const ok=b.dataset.i===q[1];done++;right+=ok;for(const x of $('opts').children)x.className=x.dataset.i===q[1]?'ok':x===b?'no':'';
 $('why').innerHTML=`<b>${ok?'Yes.':'Not this one.'}</b> ${esc(q[5])} <a href="#${q[1]}">Go to ${BY[q[1]].n}</a>`;tally()};tally()}
const tally=()=>$('tally').textContent=done?`${right} of ${done} right`:`${Q.length} questions`;
$('next').onclick=ask;ask();

/* ---------- metro map: BFS from any station ---------- */
{const M={red:[[40,92],[100,92],[160,92],[220,152],[280,152],[350,152]],blue:[[40,212],[100,212],[160,152],[220,152],[280,92],[350,92]],black:[[100,38],[100,92],[100,152],[100,212],[158,270],[232,270]],green:[[220,38],[220,96],[220,152],[220,212],[278,270],[350,270]],teal:[[350,212],[290,212],[232,270]],orange:[[40,152],[100,152],[160,212],[158,270]],pink:[[40,270],[100,270],[158,270],[220,212],[280,152]],olive:[[280,38],[280,92],[280,152],[350,212]],indigo:[[350,270],[290,212],[220,152],[160,212],[100,270]],brown:[[40,38],[100,38],[160,92],[160,152]],purple:[[350,38],[350,92],[350,152],[290,212],[220,212],[160,212],[100,212]]};
const N={},link=(a,b)=>{(N[a]??=new Set).add(b);(N[b]??=new Set).add(a)};for(const L of Object.values(M))L.forEach((p,i)=>i&&link(p+'',L[i-1]+''));
const K=Object.keys(N);let run=0;
$('map').innerHTML=Object.entries(M).map(([c,p])=>`<path stroke="var(--${c})" d="M${p.join('L')}"/>`).join('')+K.map(k=>{const[x,y]=k.split(',');return`<g data-s="${k}"><circle cx="${x}" cy="${y}" r="10"/><text x="${x}" y="${+y+4}"></text></g>`}).join('')+[['Arrays',18,72],['Strings',18,240],['Design',16,20],['Linked lists',76,20],['Trees',202,20],['Graphs',326,20],['DP',30,133],['Heaps',328,240],['Stacks',18,298],['Tries',264,20],['Backtracking',292,298]].map(([t,x,y])=>`<text class="nm" x="${x}" y="${y}">${t}</text>`).join('');
const G=k=>$('map').querySelector(`[data-s="${k}"]`);
async function bfs(s,fast){const id=++run;for(const k of K){G(k).setAttribute('class','');G(k).lastChild.textContent=''}let front=[s],d=0;const seen=new Set(front);
 while(front.length){for(const k of front){G(k).setAttribute('class',d?'hit':'cur');G(k).lastChild.textContent=d}
 $('now').textContent=d?`Distance ${d}: ${front.length} station${front.length>1?'s':''} reached.`:'Start here: distance 0.';if(!fast)await new Promise(r=>setTimeout(r,750));if(id!==run)return;const nx=[];for(const k of front)for(const v of N[k])if(!seen.has(v)){seen.add(v);nx.push(v)}if(!nx.length)break;front=nx;d++}
 $('now').textContent=`Every station numbered by its fewest stops. That is BFS. Tap another station to run it again.`}
$('map').addEventListener('click',e=>{const r=$('map').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*400,y=(e.clientY-r.top)/r.height*306;const k=K.map(k=>[k,Math.hypot(...k.split(',').map((v,i)=>v-[x,y][i]))]).sort((a,b)=>a[1]-b[1])[0][0];bfs(k,matchMedia('(prefers-reduced-motion:reduce)').matches)});
bfs('220,152',matchMedia('(prefers-reduced-motion:reduce)').matches)}
if(location.hash)document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
