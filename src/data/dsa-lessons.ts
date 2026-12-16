export type LangKey = "Java" | "Python" | "C++" | "TypeScript";

export type VisualSceneKind =
  | "array-two-sum"
  | "linked-list-reverse"
  | "stack-parens"
  | "queue-circular"
  | "tree-bfs"
  | "graph-bfs"
  | "binary-search"
  | "bubble-sort"
  | "recursion-stack"
  | "dp-stairs"
  | "hashmap-buckets"
  | "heap-topk"
  | "trie-prefix"
  | "sliding-window"
  | "backtracking-subsets"
  | "greedy-intervals";

export interface DsaStep {
  label: string;
  activeLine: number;
  traceNote: string;
}

export interface DsaFollowUp {
  question: string;
  answer: string;
}

export interface DsaLesson {
  slug: string;
  topic: string;
  category: "Data Structure" | "Algorithm";
  pattern: string;
  famousQuestion: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  difficulty: "Beginner" | "Core Interview" | "Intermediate";
  timeComplexity: string;
  spaceComplexity: string;
  problemStatement: string;
  hint: string;
  edgeCases: string[];
  followUp: DsaFollowUp;
  scene: VisualSceneKind;
  code: Record<LangKey, string[]>;
  steps: DsaStep[];
}

export const DSA_LESSONS: DsaLesson[] = [
  {
    slug: "arrays-two-sum",
    topic: "Arrays",
    category: "Data Structure",
    pattern: "Two Pointers (Opposite Ends)",
    famousQuestion: "Two Sum (Sorted Two-Pointer Search)",
    seoTitle: "Arrays 2D Visualizer: Two Sum Problem Explained Visually",
    seoDescription:
      "Learn Arrays and the famous Two Sum problem with interactive 2D pointer animations, memory addresses, Big-O analysis, and Java, Python, C++ & TypeScript code.",
    keywords: ["Two Sum visual", "Arrays DSA", "Two Pointers 2D animation", "Java Arrays"],
    difficulty: "Beginner",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    problemStatement:
      "Given a sorted array [2, 7, 11, 15, 21] and target = 18, find the two indices whose values sum to 18 without nested loops.",
    hint: "Place left pointer L at start (0) and right pointer R at end (4). If arr[L] + arr[R] > target, shift R left; if smaller, shift L right.",
    edgeCases: [
      "Array length < 2 (no valid pair exists — return empty/none).",
      "Negative values or duplicate numbers like [3, 3] summing to target 6.",
      "Integer overflow when adding arr[L] + arr[R] for values near INT_MAX (cast to long/int64 in Java/C++).",
    ],
    followUp: {
      question: "What if the input array is NOT sorted?",
      answer:
        "Sorting first costs O(n log n) and loses original indices. Instead, use a single-pass HashMap storing value -> index, checking (target - nums[i]) in O(1) expected time for O(n) total time and O(n) space.",
    },
    scene: "array-two-sum",
    code: {
      Java: [
        "int sum = arr[L] + arr[R];",
        "if (sum == target) return new int[]{L, R};",
        "if (sum < target) L++;",
        "else R--;",
      ],
      Python: [
        "total = arr[L] + arr[R]",
        "if total == target: return [L, R]",
        "if total < target: L += 1",
        "else: R -= 1",
      ],
      "C++": [
        "int sum = arr[L] + arr[R];",
        "if (sum == target) return {L, R};",
        "if (sum < target) L++;",
        "else R--;",
      ],
      TypeScript: [
        "const sum = arr[L] + arr[R];",
        "if (sum === target) return [L, R];",
        "if (sum < target) L++;",
        "else R--;",
      ],
    },
    steps: [
      {
        label: "L=0 (2) + R=4 (21) = 23 > 18",
        activeLine: 3,
        traceNote: "Sum 23 exceeds target 18 -> decrement R to reduce the sum.",
      },
      {
        label: "L=0 (2) + R=3 (15) = 17 < 18",
        activeLine: 2,
        traceNote: "Sum 17 is smaller than 18 -> increment L to increase the sum.",
      },
      {
        label: "L=1 (7) + R=2 (11) = 18 ✓",
        activeLine: 1,
        traceNote: "Found! arr[1] + arr[2] = 7 + 11 = 18 in O(n) single pass.",
      },
    ],
  },
  {
    slug: "linked-list-reverse",
    topic: "Linked List",
    category: "Data Structure",
    pattern: "3-Pointer In-Place Reversal",
    famousQuestion: "Reverse a Linked List (Iterative 3-Pointer)",
    seoTitle: "Linked List 2D Visualizer: Reverse a Linked List Step-by-Step",
    seoDescription:
      "Visualize how prev, curr, and next pointers rewire heap memory addresses in 2D to reverse a Singly Linked List in O(n) time and O(1) space.",
    keywords: ["Reverse Linked List visual", "Linked List 2D animation", "Pointers DSA"],
    difficulty: "Core Interview",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    problemStatement:
      "Reverse the singly linked list 10 -> 20 -> 30 -> NULL in-place so pointers point backwards: NULL <- 10 <- 20 <- 30.",
    hint: "Always save next = curr.next before flipping curr.next = prev so you never lose the rest of the chain.",
    edgeCases: [
      "Empty list (head == null) or single-node list (head.next == null) -> return head directly.",
      "Cyclic list — if a cycle exists, naive traversal loops infinitely unless detected with Floyd's Tortoise & Hare.",
      "Forgetting to sever or null-terminate the original head causes a 2-node tail cycle.",
    ],
    followUp: {
      question: "Can you reverse a linked list recursively, and what is the trade-off?",
      answer:
        "Yes: reverse the tail recursively (head.next.next = head; head.next = null), which runs in O(n) time but uses O(n) call-stack space and risks StackOverflowError on 10^5+ nodes compared to iterative O(1) space.",
    },
    scene: "linked-list-reverse",
    code: {
      Java: [
        "ListNode next = curr.next;",
        "curr.next = prev;",
        "prev = curr;",
        "curr = next;",
      ],
      Python: [
        "nxt = curr.next",
        "curr.next = prev",
        "prev = curr",
        "curr = nxt",
      ],
      "C++": [
        "Node* next = curr->next;",
        "curr->next = prev;",
        "prev = curr;",
        "curr = next;",
      ],
      TypeScript: [
        "const next = curr.next;",
        "curr.next = prev;",
        "prev = curr;",
        "curr = next;",
      ],
    },
    steps: [
      {
        label: "Flip Node(10).next -> NULL",
        activeLine: 1,
        traceNote: "Saved next=20, then reversed 10.next to prev (NULL).",
      },
      {
        label: "Flip Node(20).next -> Node(10)",
        activeLine: 1,
        traceNote: "Advanced prev=10, curr=20, and flipped 20.next backwards to 10.",
      },
      {
        label: "Flip Node(30).next -> Node(20) · New Head = 30",
        activeLine: 2,
        traceNote: "All links reversed in-place: 30 -> 20 -> 10 -> NULL with O(1) memory.",
      },
    ],
  },
  {
    slug: "stack-valid-parentheses",
    topic: "Stack",
    category: "Data Structure",
    pattern: "LIFO Stack Frame Matching",
    famousQuestion: "Valid Parentheses (Balanced Brackets)",
    seoTitle: "Stack 2D Visualizer: Valid Parentheses Problem Explained",
    seoDescription:
      "Watch LIFO push and pop stack operations animate in 2D for the classic Valid Parentheses coding interview question.",
    keywords: ["Valid Parentheses visual", "Stack LIFO animation", "Stack DSA"],
    difficulty: "Beginner",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Determine if the bracket string \"({[]})\" is valid—every opening bracket must be closed in exact LIFO order.",
    hint: "Push every opening bracket onto the stack; when a closing bracket arrives, it must match the stack top.",
    edgeCases: [
      "Odd-length string (e.g. \"([)\") — can immediately fail fast in O(1) if n % 2 === 1.",
      "Closing bracket arrives when stack is empty (e.g. \")()\") — guard stack.isEmpty() before popping.",
      "Leftover unclosed opening brackets at end of string (e.g. \"(([\") — return stack.isEmpty(), not true!",
    ],
    followUp: {
      question: "How can you optimize space to O(1) if there is only one bracket type '(' and ')'?",
      answer:
        "Replace the explicit stack with a single integer balance counter: increment on '(', decrement on ')', reject immediately if balance < 0, and verify balance === 0 at the end.",
    },
    scene: "stack-parens",
    code: {
      Java: [
        "if (isOpen(ch)) stack.push(ch);",
        "else if (stack.isEmpty() || !matches(stack.pop(), ch))",
        "  return false;",
        "return stack.isEmpty();",
      ],
      Python: [
        "if ch in '({[': stack.append(ch)",
        "elif not stack or pairs[stack.pop()] != ch:",
        "  return False",
        "return len(stack) == 0",
      ],
      "C++": [
        "if (isOpen(ch)) st.push(ch);",
        "else if (st.empty() || !matches(st.top(), ch))",
        "  return false; else st.pop();",
        "return st.empty();",
      ],
      TypeScript: [
        "if ('({['.includes(ch)) stack.push(ch);",
        "else if (pairs[stack.pop()!] !== ch)",
        "  return false;",
        "return stack.length === 0;",
      ],
    },
    steps: [
      {
        label: "Push '(', '{', '[' onto Stack",
        activeLine: 0,
        traceNote: "Three opening brackets pushed sequentially; '[' sits on top (LIFO).",
      },
      {
        label: "Pop '[' for ']', then '{' for '}'",
        activeLine: 1,
        traceNote: "Closing brackets match and pop top frames cleanly in reverse order.",
      },
      {
        label: "Pop '(' for ')' -> Stack Empty ✓",
        activeLine: 3,
        traceNote: "All frames matched; stack.isEmpty() == true so string is Valid!",
      },
    ],
  },
  {
    slug: "queue-circular-buffer",
    topic: "Queue",
    category: "Data Structure",
    pattern: "Modulo Ring Buffer Indexing",
    famousQuestion: "Implement Circular Queue (Ring Buffer)",
    seoTitle: "Queue 2D Visualizer: Circular Queue Enqueue & Dequeue",
    seoDescription:
      "Visualize FIFO Queue operations and wrap-around modulo arithmetic (rear + 1) % size in 2D for system design and interviews.",
    keywords: ["Circular Queue visual", "Queue FIFO 2D", "Ring Buffer DSA"],
    difficulty: "Core Interview",
    timeComplexity: "O(1)",
    spaceComplexity: "O(k)",
    problemStatement:
      "Implement a fixed-capacity Circular Queue of size 4 supporting O(1) enqueue and dequeue without shifting elements.",
    hint: "Use modulo wrap-around: rear = (rear + 1) % capacity so freed slots at index 0 can be reused.",
    edgeCases: [
      "Full vs Empty ambiguity when front === rear — solve by tracking `count` (size) or sacrificing 1 sentinel slot.",
      "Dequeue on an empty queue or enqueue on a full buffer — must return false/throw rather than overwriting live data.",
      "Negative index wrap-around if decrementing (e.g. Deque): use `(idx - 1 + cap) % cap` in Java/C++.",
    ],
    followUp: {
      question: "Why do high-throughput backend systems prefer Ring Buffers over Linked-List Queues?",
      answer:
        "A Circular Queue uses one contiguous pre-allocated array: zero GC allocations per enqueue, predictable bounded memory, and CPU L1/L2 cache-line locality.",
    },
    scene: "queue-circular",
    code: {
      Java: [
        "rear = (rear + 1) % cap;",
        "buf[rear] = val;",
        "int out = buf[front];",
        "front = (front + 1) % cap;",
      ],
      Python: [
        "rear = (rear + 1) % cap",
        "buf[rear] = val",
        "out = buf[front]",
        "front = (front + 1) % cap",
      ],
      "C++": [
        "rear = (rear + 1) % cap;",
        "buf[rear] = val;",
        "int out = buf[front];",
        "front = (front + 1) % cap;",
      ],
      TypeScript: [
        "rear = (rear + 1) % cap;",
        "buf[rear] = val;",
        "const out = buf[front];",
        "front = (front + 1) % cap;",
      ],
    },
    steps: [
      {
        label: "Enqueue 10, 20, 30 -> front=0, rear=2",
        activeLine: 1,
        traceNote: "Elements fill slots 0, 1, 2 in FIFO order; slot 3 remains open.",
      },
      {
        label: "Dequeue 10 -> front advances to index 1",
        activeLine: 3,
        traceNote: "Slot 0 is now free without moving 20 or 30 in memory!",
      },
      {
        label: "Enqueue 40 & 50 -> rear wraps to index 0!",
        activeLine: 0,
        traceNote: "(3 + 1) % 4 = 0: rear pointer wraps seamlessly to slot 0.",
      },
    ],
  },
  {
    slug: "binary-tree-traversal",
    topic: "Binary Tree",
    category: "Data Structure",
    pattern: "BFS Level-Order Queue",
    famousQuestion: "Binary Tree Level-Order Traversal (BFS)",
    seoTitle: "Binary Tree 2D Visualizer: Level-Order Traversal (BFS)",
    seoDescription:
      "Watch a 2D Binary Tree animate level-by-level from root to leaves using a BFS queue with Java, Python, C++ & TypeScript code.",
    keywords: ["Binary Tree BFS visual", "Level Order Traversal", "Tree DSA 2D"],
    difficulty: "Core Interview",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Given a binary tree with root 10, return its nodes level by level from top to bottom: [[10], [5, 15], [2, 8, 20]].",
    hint: "Push root into a Queue, then at each level pop all current nodes and enqueue their non-null left and right children.",
    edgeCases: [
      "Empty tree (root == null) — return empty list `[]` immediately before pushing null into queue.",
      "Completely skewed (linked-list-like) tree — max level width is 1, while balanced complete tree's last level holds n/2 nodes.",
      "Forgetting to snapshot `int levelSize = q.size()` before the inner loop mixes two levels together.",
    ],
    followUp: {
      question: "How do you adapt Level-Order BFS to compute the Binary Tree Right Side View or Zigzag order?",
      answer:
        "With the same `levelSize = q.size()` loop: for Right Side View pick index `i === levelSize - 1`; for Zigzag alternate inserting left-to-right vs right-to-left on odd levels.",
    },
    scene: "tree-bfs",
    code: {
      Java: [
        "TreeNode node = q.poll();",
        "level.add(node.val);",
        "if (node.left != null) q.offer(node.left);",
        "if (node.right != null) q.offer(node.right);",
      ],
      Python: [
        "node = q.popleft()",
        "level.append(node.val)",
        "if node.left: q.append(node.left)",
        "if node.right: q.append(node.right)",
      ],
      "C++": [
        "TreeNode* node = q.front(); q.pop();",
        "level.push_back(node->val);",
        "if (node->left) q.push(node->left);",
        "if (node->right) q.push(node->right);",
      ],
      TypeScript: [
        "const node = q.shift()!;",
        "level.push(node.val);",
        "if (node.left) q.push(node.left);",
        "if (node.right) q.push(node.right);",
      ],
    },
    steps: [
      {
        label: "Level 0: Visit Root [10]",
        activeLine: 1,
        traceNote: "Root 10 processed; children 5 and 15 enqueued for Level 1.",
      },
      {
        label: "Level 1: Visit [5, 15]",
        activeLine: 2,
        traceNote: "Processes 5 and 15 left-to-right while queuing leaves 2, 8, and 20.",
      },
      {
        label: "Level 2: Visit Leaves [2, 8, 20]",
        activeLine: 3,
        traceNote: "All 3 tree levels visited in O(n) time: [[10], [5, 15], [2, 8, 20]].",
      },
    ],
  },
  {
    slug: "graph-bfs-traversal",
    topic: "Graph",
    category: "Data Structure",
    pattern: "Unweighted Wavefront BFS",
    famousQuestion: "Breadth-First Search (BFS) Shortest Path",
    seoTitle: "Graph 2D Visualizer: Breadth-First Search (BFS) Explained",
    seoDescription:
      "Interactive 2D Graph BFS animation showing visited sets, distance layers, and unweighted shortest path discovery.",
    keywords: ["Graph BFS visual", "Shortest Path BFS 2D", "Graph Algorithms"],
    difficulty: "Core Interview",
    timeComplexity: "O(V + E)",
    spaceComplexity: "O(V)",
    problemStatement:
      "Starting from source node A in an unweighted graph, visit neighbors layer by layer to find the shortest hop path to node E.",
    hint: "Mark nodes as visited immediately when enqueuing them so cycles never re-enqueue the same vertex.",
    edgeCases: [
      "Graph with cycles or self-loops — marking visited on pop instead of push causes duplicate queue insertions.",
      "Disconnected components — outer loop over all vertices is needed if traversing the whole graph instead of a single source.",
      "Source equals target (`A === E`) -> shortest distance is 0 hops immediately.",
    ],
    followUp: {
      question: "When does BFS fail to find the shortest path in a graph?",
      answer:
        "BFS only guarantees shortest paths when every edge has equal weight (unweighted / unit cost). For non-negative weighted edges use Dijkstra's Priority Queue; for negative weights use Bellman-Ford.",
    },
    scene: "graph-bfs",
    code: {
      Java: [
        "int u = q.poll();",
        "for (int v : adj.get(u)) {",
        "  if (!visited[v]) { visited[v] = true; q.offer(v); }",
        "}",
      ],
      Python: [
        "u = q.popleft()",
        "for v in adj[u]:",
        "  if v not in visited:",
        "    visited.add(v); q.append(v)",
      ],
      "C++": [
        "int u = q.front(); q.pop();",
        "for (int v : adj[u]) {",
        "  if (!vis[v]) { vis[v] = true; q.push(v); }",
        "}",
      ],
      TypeScript: [
        "const u = q.shift()!;",
        "for (const v of adj[u]) {",
        "  if (!visited.has(v)) { visited.add(v); q.push(v); }",
        "}",
      ],
    },
    steps: [
      {
        label: "Hop 0: Start at Source [A]",
        activeLine: 0,
        traceNote: "Visited = {A}. Enqueue neighbors B and C at distance 1.",
      },
      {
        label: "Hop 1: Expand Wave [B, C]",
        activeLine: 2,
        traceNote: "Visited = {A, B, C}. Discover D and E at distance 2.",
      },
      {
        label: "Hop 2: Reached Target [E] in 2 Hops!",
        activeLine: 3,
        traceNote: "BFS guarantees shortest unweighted path A -> C -> E (2 edges).",
      },
    ],
  },
  {
    slug: "binary-search",
    topic: "Binary Search",
    category: "Algorithm",
    pattern: "Monotonic Search Space Halving",
    famousQuestion: "Binary Search in Sorted Array",
    seoTitle: "Binary Search 2D Visualizer: O(log n) Algorithm Step-by-Step",
    seoDescription:
      "See low, mid, and high pointers glide in 2D across a sorted array to find target elements in O(log n) time.",
    keywords: ["Binary Search visual", "O(log n) 2D animation", "Search Algorithm"],
    difficulty: "Beginner",
    timeComplexity: "O(log n)",
    spaceComplexity: "O(1)",
    problemStatement:
      "Locate target = 23 in sorted array [4, 11, 16, 23, 42] in logarithmic time.",
    hint: "Compare arr[mid] with target 23; discard half the search space each iteration.",
    edgeCases: [
      "Target missing from array — loop condition must be `while (low <= high)` and return `-1` when exhausted.",
      "Single-element array `[23]` where `low === high` — `low < high` would wrongly skip checking index 0!",
      "Duplicates (find first/last occurrence) require tightening bounds without returning on first match.",
    ],
    followUp: {
      question: "Why write `low + (high - low) / 2` instead of `(low + high) / 2`?",
      answer:
        "In 32-bit signed languages like Java or C++, if `low + high` exceeds 2,147,483,647 it overflows to a negative index and crashes with ArrayIndexOutOfBoundsException. `low + (high - low) / 2` never overflows.",
    },
    scene: "binary-search",
    code: {
      Java: [
        "int mid = low + (high - low) / 2;",
        "if (arr[mid] == target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
      Python: [
        "mid = low + (high - low) // 2",
        "if arr[mid] == target: return mid",
        "if arr[mid] < target: low = mid + 1",
        "else: high = mid - 1",
      ],
      "C++": [
        "int mid = low + (high - low) / 2;",
        "if (arr[mid] == target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
      TypeScript: [
        "const mid = Math.floor((low + high) / 2);",
        "if (arr[mid] === target) return mid;",
        "if (arr[mid] < target) low = mid + 1;",
        "else high = mid - 1;",
      ],
    },
    steps: [
      {
        label: "Check arr[mid=2] (16) < 23",
        activeLine: 0,
        traceNote: "low=0, mid=2, high=4. Since 16 < 23, search shifts right.",
      },
      {
        label: "Move low = mid + 1 (index 3)",
        activeLine: 2,
        traceNote: "Left half discarded in O(1); mid recalculates to index 3.",
      },
      {
        label: "Match! arr[3] == 23 Found",
        activeLine: 1,
        traceNote: "Target 23 matched at 0x10C in 2 comparisons.",
      },
    ],
  },
  {
    slug: "sorting-bubble-sort",
    topic: "Sorting",
    category: "Algorithm",
    pattern: "Adjacent Pairwise Bubble",
    famousQuestion: "Bubble Sort (Adjacent Comparison & Swap)",
    seoTitle: "Sorting 2D Visualizer: Bubble Sort Swaps Animated Step-by-Step",
    seoDescription:
      "Watch adjacent bar comparisons and 2D element swaps bubble the largest value into its sorted position.",
    keywords: ["Bubble Sort 2D visual", "Sorting Algorithm animation", "DSA Sorting"],
    difficulty: "Beginner",
    timeComplexity: "O(n²)",
    spaceComplexity: "O(1)",
    problemStatement:
      "Sort [34, 12, 28, 9] in ascending order by comparing adjacent pairs and swapping when out of order.",
    hint: "Each full pass bubbles the largest unsorted value to its final rightmost slot.",
    edgeCases: [
      "Already-sorted input — adding a `swapped` boolean flag terminates early in O(n) best-case time!",
      "Duplicate values (e.g. `[9, 12, 12, 34]`) — use strict `>` rather than `>=` so Bubble Sort remains a stable sort.",
      "Empty array or length 1 — zero swaps needed.",
    ],
    followUp: {
      question: "Why do real standard libraries use Timsort/Introsort instead of Bubble Sort?",
      answer:
        "Even with early-exit O(n) best case, Bubble Sort averages O(n²) comparisons and excessive O(n²) memory writes/swaps, whereas Merge Sort / Timsort / Quicksort achieve O(n log n) with superior cache locality.",
    },
    scene: "bubble-sort",
    code: {
      Java: [
        "if (arr[j] > arr[j + 1]) {",
        "  int tmp = arr[j];",
        "  arr[j] = arr[j + 1];",
        "  arr[j + 1] = tmp;",
      ],
      Python: [
        "if arr[j] > arr[j + 1]:",
        "  arr[j], arr[j + 1] =",
        "    arr[j + 1], arr[j]",
        "# largest bubbles right",
      ],
      "C++": [
        "if (arr[j] > arr[j + 1]) {",
        "  swap(arr[j], arr[j + 1]);",
        "}",
        "// largest bubbles right",
      ],
      TypeScript: [
        "if (arr[j] > arr[j + 1]) {",
        "  [arr[j], arr[j + 1]] =",
        "    [arr[j + 1], arr[j]];",
        "}",
      ],
    },
    steps: [
      {
        label: "Compare (34, 12) -> Swap!",
        activeLine: 1,
        traceNote: "34 > 12, so adjacent elements swap -> [12, 34, 28, 9].",
      },
      {
        label: "Compare (34, 28) & (34, 9) -> 34 Locked",
        activeLine: 2,
        traceNote: "34 bubbles all the way to the rightmost sorted slot [12, 28, 9, 34].",
      },
      {
        label: "Remaining Passes Complete -> [9, 12, 28, 34]",
        activeLine: 3,
        traceNote: "Array is completely sorted in-place with O(1) auxiliary memory.",
      },
    ],
  },
  {
    slug: "recursion-call-stack",
    topic: "Recursion",
    category: "Algorithm",
    pattern: "Call Stack Frame Unwinding",
    famousQuestion: "Recursion & Call Stack Unwinding (Factorial)",
    seoTitle: "Recursion 2D Visualizer: How Call Stack Frames Push & Unwind",
    seoDescription:
      "Understand Recursion deeply by watching 2D call stack frames allocate in memory and unwind return values back to main.",
    keywords: ["Recursion Call Stack visual", "Stack Frame animation", "Recursion DSA"],
    difficulty: "Beginner",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Compute factorial(3) recursively and trace every stack frame push until base case n <= 1.",
    hint: "Each call pauses on its multiplication line until the inner call returns from the base case.",
    edgeCases: [
      "Missing or unreachable base case (`n <= 1`) causes infinite recursion and StackOverflowError.",
      "Negative input `n < 0` — factorial is undefined; guard upfront or handle cleanly.",
      "Factorial overflows 32-bit `int` at `13!` and 64-bit `long` at `21!` — interviewers love hearing about BigInteger / overflow.",
    ],
    followUp: {
      question: "How do you prevent stack overflow if recursion depth exceeds ~10,000 calls?",
      answer:
        "Convert recursion to an explicit iterative loop (or explicit user-heap Stack), reducing call-stack space to O(1) for linear chains like factorial or Fibonacci.",
    },
    scene: "recursion-stack",
    code: {
      Java: [
        "int factorial(int n) {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
      Python: [
        "def factorial(n: int) -> int:",
        "  if n <= 1: return 1",
        "  return n * factorial(n - 1)",
        "# returns 6",
      ],
      "C++": [
        "int factorial(int n) {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
      TypeScript: [
        "function factorial(n: number): number {",
        "  if (n <= 1) return 1;",
        "  return n * factorial(n - 1);",
        "}",
      ],
    },
    steps: [
      {
        label: "Push Frame factorial(3) at 0x7FF0",
        activeLine: 0,
        traceNote: "Allocates stack frame for n=3 and waits for factorial(2).",
      },
      {
        label: "Push factorial(2) -> Base Case factorial(1)=1",
        activeLine: 1,
        traceNote: "Base case reached at 0x7FD0; returns 1 up the stack.",
      },
      {
        label: "Unwind Frames -> 3 × 2 × 1 = 6",
        activeLine: 2,
        traceNote: "Frames pop cleanly in LIFO order, returning final value 6.",
      },
    ],
  },
  {
    slug: "dynamic-programming-climbing-stairs",
    topic: "Dynamic Programming",
    category: "Algorithm",
    pattern: "1D Bottom-Up Tabulation",
    famousQuestion: "Climbing Stairs (1D Tabulation DP)",
    seoTitle: "Dynamic Programming 2D Visualizer: Climbing Stairs Explained",
    seoDescription:
      "Learn Dynamic Programming memoization and tabulation visually in 2D with the classic Climbing Stairs problem.",
    keywords: ["Climbing Stairs DP visual", "Dynamic Programming 2D", "DP Tabulation"],
    difficulty: "Core Interview",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "You can climb 1 or 2 steps at a time. Find the number of distinct ways to reach step n = 5 using DP tabulation.",
    hint: "To reach step i, you either stepped from (i - 1) or jumped from (i - 2), so dp[i] = dp[i - 1] + dp[i - 2].",
    edgeCases: [
      "Small inputs `n = 0` or `n = 1` — initializing `new int[n + 1]` without bounds check can crash if accessing `dp[1]` when `n = 0`.",
      "Large `n` (e.g. `n = 46+`) exceeds 32-bit signed integer limits — clarify whether modulo `10^9 + 7` or `long` is needed.",
      "Top-down recursion without memoization times out in O(2^n) due to overlapping subproblems.",
    ],
    followUp: {
      question: "How can you optimize Dynamic Programming space from O(n) down to O(1)?",
      answer:
        "Because `dp[i]` only depends on the previous two states (`dp[i-1]` and `dp[i-2]`), replace the whole `dp` array with two rolling variables (`prev2`, `prev1`) updated each iteration.",
    },
    scene: "dp-stairs",
    code: {
      Java: [
        "dp[0] = 1; dp[1] = 1;",
        "for (int i = 2; i <= n; i++) {",
        "  dp[i] = dp[i - 1] + dp[i - 2];",
        "} return dp[n];",
      ],
      Python: [
        "dp = [1, 1] + [0] * (n - 1)",
        "for i in range(2, n + 1):",
        "  dp[i] = dp[i - 1] + dp[i - 2]",
        "return dp[n]",
      ],
      "C++": [
        "dp[0] = 1; dp[1] = 1;",
        "for (int i = 2; i <= n; i++) {",
        "  dp[i] = dp[i - 1] + dp[i - 2];",
        "} return dp[n];",
      ],
      TypeScript: [
        "const dp = [1, 1];",
        "for (let i = 2; i <= n; i++) {",
        "  dp[i] = dp[i - 1] + dp[i - 2];",
        "} return dp[n];",
      ],
    },
    steps: [
      {
        label: "Base Cases: dp[0]=1, dp[1]=1",
        activeLine: 0,
        traceNote: "Initialize ground and step 1 with 1 distinct way each.",
      },
      {
        label: "Fill Table: dp[2]=2, dp[3]=3, dp[4]=5",
        activeLine: 2,
        traceNote: "Each cell reuses two previous cached answers in O(1) instead of recomputing.",
      },
      {
        label: "Result: dp[5] = dp[4] + dp[3] = 8 Ways ✓",
        activeLine: 3,
        traceNote: "Eliminates exponential O(2^n) recursion down to linear O(n)!",
      },
    ],
  },
  {
    slug: "hashmap-two-sum",
    topic: "HashMap",
    category: "Data Structure",
    pattern: "Hash Bucket Lookup O(1)",
    famousQuestion: "Two Sum (Unsorted Array HashMap Lookup)",
    seoTitle: "HashMap 2D Visualizer: Hash Buckets & Unsorted Two Sum O(n)",
    seoDescription:
      "Understand HashMap hashing, bucket collisions, and O(1) complement lookup visually in 2D for the classic unsorted Two Sum interview problem.",
    keywords: [
      "HashMap 2D visual",
      "Hash Table buckets animation",
      "Two Sum HashMap O(n)",
      "Hashing DSA",
    ],
    difficulty: "Core Interview",
    timeComplexity: "O(n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Given unsorted array [11, 2, 15, 7] and target = 9, map values into hash buckets so complement (target - x) is found in O(1) average time.",
    hint: "Before inserting nums[i], compute need = target - nums[i] and check seen.containsKey(need) in O(1) expected time.",
    edgeCases: [
      "Reusing the same element twice (e.g. target = 6 on [3, 2, 4]) — check the map BEFORE inserting nums[i].",
      "Hash collisions when multiple keys share (hash % cap) — resolved via chaining / balanced tree buckets.",
      "Mutable object keys whose hashCode changes after insertion break bucket lookup.",
    ],
    followUp: {
      question: "How does a HashMap handle load factor (0.75) and hash collisions?",
      answer:
        "When entries exceed 0.75 * capacity, HashMap doubles bucket capacity and rehashes keys. In Java 8+, if a single bucket exceeds 8 colliding nodes, its linked list converts into a balanced Red-Black Tree for O(log n) worst-case lookup.",
    },
    scene: "hashmap-buckets",
    code: {
      Java: [
        "int need = target - nums[i];",
        "if (seen.containsKey(need)) return new int[]{seen.get(need), i};",
        "seen.put(nums[i], i);",
        "// avg O(1) bucket lookup",
      ],
      Python: [
        "need = target - nums[i]",
        "if need in seen: return [seen[need], i]",
        "seen[nums[i]] = i",
        "# avg O(1) dict lookup",
      ],
      "C++": [
        "int need = target - nums[i];",
        "if (seen.count(need)) return {seen[need], i};",
        "seen[nums[i]] = i;",
        "// avg O(1) unordered_map",
      ],
      TypeScript: [
        "const need = target - nums[i];",
        "if (seen.has(need)) return [seen.get(need)!, i];",
        "seen.set(nums[i], i);",
        "// avg O(1) Map lookup",
      ],
    },
    steps: [
      {
        label: "i=0 (val=11): need=-2 (miss) -> put 11 -> bucket[3]",
        activeLine: 2,
        traceNote: "11 % 4 = bucket 3. Target complement -2 not in map, so store {11: 0}.",
      },
      {
        label: "i=1 (val=2): need=7 (miss) -> put 2 -> bucket[2]",
        activeLine: 2,
        traceNote: "2 % 4 = bucket 2. Store {2: 1}; i=2 stores {15: 2} in bucket 3.",
      },
      {
        label: "i=3 (val=7): need=9-7=2 -> HIT bucket[2]! Return [1, 3]",
        activeLine: 1,
        traceNote: "Hash lookup jumps straight to bucket[2] in O(1): nums[1] + nums[3] = 2 + 7 = 9 ✓.",
      },
    ],
  },
  {
    slug: "heap-kth-largest",
    topic: "Heap / Priority Queue",
    category: "Data Structure",
    pattern: "Min-Heap of Size K (Top-K)",
    famousQuestion: "Kth Largest Element in an Array (Min-Heap)",
    seoTitle: "Heap & Priority Queue 2D Visualizer: Kth Largest Element",
    seoDescription:
      "Watch a binary Min-Heap bubble values up and maintain the top K largest elements in O(n log k) time with array index mapping.",
    keywords: [
      "Min Heap 2D visual",
      "Priority Queue DSA",
      "Kth Largest Element",
      "Heapify animation",
    ],
    difficulty: "Core Interview",
    timeComplexity: "O(n log k)",
    spaceComplexity: "O(k)",
    problemStatement:
      "Maintain a Min-Heap of capacity k = 2 across stream [3, 2, 5, 6] so heap.peek() always yields the 2nd largest element (5).",
    hint: "Keep a Min-Heap (not Max-Heap!) capped at size k: whenever size exceeds k, poll() evicts the smallest element so the top k largest remain.",
    edgeCases: [
      "k = 1 or k = nums.length — valid boundary inputs (largest vs minimum element).",
      "Duplicate values like [5, 5, 6] with k = 2 must keep duplicates inside the heap -> 5.",
      "Python's `heapq` only provides a Min-Heap natively (negate values for Max-Heap).",
    ],
    followUp: {
      question: "Can Kth Largest be solved faster than O(n log k), and when is Heap still better?",
      answer:
        "Quickselect solves static arrays in O(n) average time (O(n²) worst case), whereas a size-k Min-Heap works cleanly on unbounded real-time data streams in O(k) memory.",
    },
    scene: "heap-topk",
    code: {
      Java: [
        "minHeap.offer(num);",
        "if (minHeap.size() > k) minHeap.poll();",
        "// root holds kth largest",
        "return minHeap.peek();",
      ],
      Python: [
        "heapq.heappush(min_heap, num)",
        "if len(min_heap) > k: heapq.heappop(min_heap)",
        "# root holds kth largest",
        "return min_heap[0]",
      ],
      "C++": [
        "pq.push(num);",
        "if (pq.size() > k) pq.pop();",
        "// min-heap via greater<int>",
        "return pq.top();",
      ],
      TypeScript: [
        "minHeap.push(num);",
        "if (minHeap.size() > k) minHeap.pop();",
        "// root holds kth largest",
        "return minHeap.peek();",
      ],
    },
    steps: [
      {
        label: "Push 3 & 2 -> Heapify [root=2, child=3]",
        activeLine: 0,
        traceNote: "Size == k (2). Smaller root 2 bubbles to index 0.",
      },
      {
        label: "Push 5 -> Size 3 > k -> Poll 2, Heap = [3, 5]",
        activeLine: 1,
        traceNote: "Evicted 2 (smallest). Current 2nd largest at root = 3.",
      },
      {
        label: "Push 6 -> Poll 3 -> Min-Heap = [5, 6] -> Peek 5 ✓",
        activeLine: 3,
        traceNote: "Top 2 elements {5, 6} remain; minHeap.peek() returns 5.",
      },
    ],
  },
  {
    slug: "trie-prefix-search",
    topic: "Trie (Prefix Tree)",
    category: "Data Structure",
    pattern: "Character-Edge Prefix Tree",
    famousQuestion: "Implement Trie (Insert & Prefix Search)",
    seoTitle: "Trie (Prefix Tree) 2D Visualizer: Autocomplete & Prefix Search",
    seoDescription:
      "Visualize character-by-character Trie nodes, shared prefixes, and isEnd markers in 2D for autocomplete and word search interviews.",
    keywords: [
      "Trie 2D visualizer",
      "Prefix Tree animation",
      "Autocomplete Trie DSA",
      "Implement Trie",
    ],
    difficulty: "Intermediate",
    timeComplexity: "O(L)",
    spaceComplexity: "O(N · L)",
    problemStatement:
      "Insert words \"cat\" and \"car\" into a Prefix Tree sharing prefix \"ca\", then distinguish startsWith(\"ca\") vs search(\"ca\").",
    hint: "Each node stores child pointers (one per character) plus a boolean `isEnd` flag to tell true words apart from incomplete prefixes.",
    edgeCases: [
      "Prefix vs whole word: after inserting \"car\", `startsWith(\"ca\")` is true while `search(\"ca\")` must return false!",
      "Word prefix of another word (inserting \"ca\" and \"car\") requires keeping `isEnd` per node.",
      "Empty string query \"\" or uppercase/Unicode inputs (use Map<Character, TrieNode> if non-ASCII).",
    ],
    followUp: {
      question: "When should you choose a Trie over a HashSet for storing strings?",
      answer:
        "Use a Trie when you need prefix queries (`startsWith`), autocomplete top-k suggestions, lexicographical ordering, or wildcard matching (`c.t`) without scanning the whole dictionary.",
    },
    scene: "trie-prefix",
    code: {
      Java: [
        "for (char c : word.toCharArray()) {",
        "  curr = curr.children.computeIfAbsent(c, k -> new Node());",
        "} curr.isEnd = true;",
        "return node != null && node.isEnd;",
      ],
      Python: [
        "for ch in word:",
        "  curr = curr.children.setdefault(ch, TrieNode())",
        "curr.is_end = True",
        "return node is not None and node.is_end",
      ],
      "C++": [
        "for (char c : word) {",
        "  if (!curr->next[c - 'a']) curr->next[c - 'a'] = new Node();",
        "  curr = curr->next[c - 'a'];",
        "} curr->isEnd = true;",
      ],
      TypeScript: [
        "for (const ch of word) {",
        "  curr = curr.children.get(ch) ?? curr.setChild(ch);",
        "} curr.isEnd = true;",
        "return Boolean(node?.isEnd);",
      ],
    },
    steps: [
      {
        label: "Insert \"cat\" -> root -> c -> a -> t (isEnd=true)",
        activeLine: 1,
        traceNote: "Allocates path c -> a -> t and marks node 't' as a complete word.",
      },
      {
        label: "Insert \"car\" -> Reuse c -> a, branch -> r (isEnd=true)",
        activeLine: 2,
        traceNote: "Shared prefix 'c->a' reuses existing nodes; only 'r' edge is added.",
      },
      {
        label: "Query \"ca\": startsWith=true, search=false (isEnd=false)",
        activeLine: 3,
        traceNote: "Path c->a exists (startsWith=true), but a.isEnd is false -> not a full word.",
      },
    ],
  },
  {
    slug: "sliding-window-max-sum",
    topic: "Sliding Window",
    category: "Algorithm",
    pattern: "Contiguous Window Reuse O(1)/step",
    famousQuestion: "Maximum Sum Subarray of Size K",
    seoTitle: "Sliding Window 2D Visualizer: Max Sum Subarray of Size K",
    seoDescription:
      "See how a Sliding Window shifts across an array in O(n) by subtracting the outgoing left element and adding the incoming right element.",
    keywords: [
      "Sliding Window 2D visual",
      "Max Sum Subarray size K",
      "Sliding Window pattern",
      "O(n) subarray algorithm",
    ],
    difficulty: "Beginner",
    timeComplexity: "O(n)",
    spaceComplexity: "O(1)",
    problemStatement:
      "Given [2, 1, 5, 1, 3, 2] and window size k = 3, find the maximum contiguous subarray sum without recomputing overlapping elements.",
    hint: "Instead of summing k elements every shift (O(n·k)), slide in O(1): winSum += nums[R] - nums[L - 1].",
    edgeCases: [
      "Array length < k or k <= 0 — guard and return 0 / invalid early.",
      "All negative numbers (e.g. [-4, -2, -7]) — initialize `maxSum = -Infinity` (or first window sum), never `0`!",
      "Variable-length window variants require shrinking `L` inside a `while` loop while constraint is violated.",
    ],
    followUp: {
      question: "How do you adapt Sliding Window when the window size is dynamic (Longest Substring Without Repeating Characters)?",
      answer:
        "Expand the right pointer `R`, track character counts/last indices in a HashMap, and advance `L = Math.max(L, lastSeen[ch] + 1)` whenever a duplicate enters the window.",
    },
    scene: "sliding-window",
    code: {
      Java: [
        "winSum += nums[r];",
        "if (r - l + 1 == k) {",
        "  maxSum = Math.max(maxSum, winSum);",
        "  winSum -= nums[l++];",
      ],
      Python: [
        "win_sum += nums[r]",
        "if r - l + 1 == k:",
        "  max_sum = max(max_sum, win_sum)",
        "  win_sum -= nums[l]; l += 1",
      ],
      "C++": [
        "winSum += nums[r];",
        "if (r - l + 1 == k) {",
        "  maxSum = max(maxSum, winSum);",
        "  winSum -= nums[l++];",
      ],
      TypeScript: [
        "winSum += nums[r];",
        "if (r - l + 1 === k) {",
        "  maxSum = Math.max(maxSum, winSum);",
        "  winSum -= nums[l++];",
      ],
    },
    steps: [
      {
        label: "Window [0..2]: [2, 1, 5] -> sum = 8",
        activeLine: 2,
        traceNote: "Initial window of size k=3 totals 2 + 1 + 5 = 8 (best so far: 8).",
      },
      {
        label: "Slide [1..3]: 8 - 2 + 1 = 7 -> Slide [2..4]: 7 - 1 + 3 = 9 ✓",
        activeLine: 3,
        traceNote: "Drops outgoing left nums[1]=1 and adds incoming nums[4]=3 -> new max = 9!",
      },
      {
        label: "Slide [3..5]: 9 - 5 + 2 = 6 -> Max Sum = 9",
        activeLine: 2,
        traceNote: "Single O(n) pass finishes with global maximum 9 from [5, 1, 3].",
      },
    ],
  },
  {
    slug: "backtracking-subsets",
    topic: "Backtracking",
    category: "Algorithm",
    pattern: "Choose -> Explore -> Undo Tree",
    famousQuestion: "Generate All Subsets (Power Set)",
    seoTitle: "Backtracking 2D Visualizer: Decision Tree & Subsets Explained",
    seoDescription:
      "Watch Backtracking explore include/exclude branches in a 2D recursion decision tree and pop elements to restore state cleanly.",
    keywords: [
      "Backtracking 2D visual",
      "Subsets Power Set",
      "Decision Tree recursion",
      "Choose Explore Undo",
    ],
    difficulty: "Intermediate",
    timeComplexity: "O(n · 2ⁿ)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Generate all 2^n subsets of [1, 2] by branching Include vs Skip at each index and backtracking cleanly.",
    hint: "Push nums[i] into current `path`, recurse to i + 1, then call `path.pop()` before exploring the next choice.",
    edgeCases: [
      "Pushing `path` by reference without cloning causes all saved subsets to mutate to `[]` at the end!",
      "Empty input `[]` must still return `[[]]` (1 subset).",
      "Duplicate numbers (Subsets II) require sorting first and skipping `i > start && nums[i] === nums[i - 1]`.",
    ],
    followUp: {
      question: "Why is Subsets time complexity O(n · 2ⁿ) instead of O(2ⁿ)?",
      answer:
        "There are 2ⁿ distinct leaves/nodes in the decision tree, and copying each `path` array (average length n/2) into the final answer list adds an O(n) copy cost per subset.",
    },
    scene: "backtracking-subsets",
    code: {
      Java: [
        "res.add(new ArrayList<>(path));",
        "for (int i = start; i < nums.length; i++) {",
        "  path.add(nums[i]); dfs(i + 1);",
        "  path.remove(path.size() - 1);",
      ],
      Python: [
        "res.append(path[:])",
        "for i in range(start, len(nums)):",
        "  path.append(nums[i]); dfs(i + 1)",
        "  path.pop()",
      ],
      "C++": [
        "res.push_back(path);",
        "for (int i = start; i < nums.size(); i++) {",
        "  path.push_back(nums[i]); dfs(i + 1);",
        "  path.pop_back();",
      ],
      TypeScript: [
        "res.push([...path]);",
        "for (let i = start; i < nums.length; i++) {",
        "  path.push(nums[i]); dfs(i + 1);",
        "  path.pop();",
      ],
    },
    steps: [
      {
        label: "Choose 1 -> Explore [1], then Choose 2 -> [1, 2]",
        activeLine: 2,
        traceNote: "Descends left branch recording [], [1], and [1, 2].",
      },
      {
        label: "Undo (pop 2), pop 1 -> Return to []",
        activeLine: 3,
        traceNote: "Backtracks up the tree restoring `path` so sibling branches stay clean.",
      },
      {
        label: "Choose 2 -> Explore [2] -> All 4 Subsets Found ✓",
        activeLine: 0,
        traceNote: "Collected full power set: [[], [1], [1, 2], [2]] in O(n · 2^n).",
      },
    ],
  },
  {
    slug: "greedy-merge-intervals",
    topic: "Greedy & Intervals",
    category: "Algorithm",
    pattern: "Sort + Local Greedy Merge",
    famousQuestion: "Merge Overlapping Intervals",
    seoTitle: "Greedy & Intervals 2D Visualizer: Merge Overlapping Intervals",
    seoDescription:
      "Visualize sorting intervals by start time and greedily merging overlapping timeline ranges in O(n log n).",
    keywords: [
      "Merge Intervals 2D visual",
      "Greedy Algorithm animation",
      "Calendar Intervals DSA",
      "Greedy interview question",
    ],
    difficulty: "Core Interview",
    timeComplexity: "O(n log n)",
    spaceComplexity: "O(n)",
    problemStatement:
      "Given unsorted intervals [[1,3], [8,10], [2,6]], sort by start time and merge all overlapping ranges into [[1,6], [8,10]].",
    hint: "After sorting by start, two intervals overlap iff `next.start <= lastMerged.end` — update `lastMerged.end = max(lastMerged.end, next.end)`.",
    edgeCases: [
      "Touch-point boundary `[1, 3]` and `[3, 6]` — inclusive overlap (`<=`) merges them into `[1, 6]`.",
      "Completely contained interval `[1, 10]` followed by `[2, 5]` — always use `Math.max(last.end, curr.end)`, never overwrite blindly with `curr.end`!",
      "Single interval or empty input list.",
    ],
    followUp: {
      question: "How does sorting criteria change for Activity Selection / Non-Overlapping Intervals (minimum removals)?",
      answer:
        "In Merge Intervals you sort by START time; in Activity Selection / Non-Overlapping Intervals you greedily sort by earliest END time so the remaining timeline stays maximally open.",
    },
    scene: "greedy-intervals",
    code: {
      Java: [
        "Arrays.sort(iv, (a, b) -> a[0] - b[0]);",
        "if (curr[0] <= last[1])",
        "  last[1] = Math.max(last[1], curr[1]);",
        "else merged.add(curr);",
      ],
      Python: [
        "iv.sort(key=lambda x: x[0])",
        "if curr[0] <= merged[-1][1]:",
        "  merged[-1][1] = max(merged[-1][1], curr[1])",
        "else: merged.append(curr)",
      ],
      "C++": [
        "sort(iv.begin(), iv.end());",
        "if (curr[0] <= merged.back()[1])",
        "  merged.back()[1] = max(merged.back()[1], curr[1]);",
        "else merged.push_back(curr);",
      ],
      TypeScript: [
        "iv.sort((a, b) => a[0] - b[0]);",
        "if (curr[0] <= last[1])",
        "  last[1] = Math.max(last[1], curr[1]);",
        "else merged.push(curr);",
      ],
    },
    steps: [
      {
        label: "Sort by Start -> [[1,3], [2,6], [8,10]]",
        activeLine: 0,
        traceNote: "Sorting brings potentially overlapping intervals adjacent in O(n log n).",
      },
      {
        label: "2 <= 3 Overlap -> Merge [1,3] + [2,6] => [1,6]",
        activeLine: 2,
        traceNote: "Because 2 <= 3, greedily extend end = max(3, 6) = 6.",
      },
      {
        label: "8 > 6 No Overlap -> Append [8,10] ✓",
        activeLine: 3,
        traceNote: "Disjoint interval starts new group -> Final: [[1,6], [8,10]].",
      },
    ],
  },
];
