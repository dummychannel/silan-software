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
  | "dp-stairs";

export interface DsaStep {
  label: string;
  activeLine: number;
  traceNote: string;
}

export interface DsaLesson {
  slug: string;
  topic: string;
  category: "Data Structure" | "Algorithm";
  famousQuestion: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  difficulty: "Beginner" | "Core Interview" | "Intermediate";
  timeComplexity: string;
  spaceComplexity: string;
  problemStatement: string;
  hint: string;
  scene: VisualSceneKind;
  code: Record<LangKey, string[]>;
  steps: DsaStep[];
}

export const DSA_LESSONS: DsaLesson[] = [
  {
    slug: "arrays-two-sum",
    topic: "Arrays",
    category: "Data Structure",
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
];
