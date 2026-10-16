export const INITIAL_USER = {
  name: 'Alex Chen',
  email: 'alex.chen@student.edu',
  role: 'student',
  joinedDate: 'October 2026',
};

export const INITIAL_TOPICS = [
  {
    id: 'topic-py-fundamentals',
    title: 'Python Core & Programming Foundations',
    description:
      'Master core syntax, data representations, memory models, functions, and object-oriented architecture in Python 3.',
    category: 'Programming',
    icon: 'terminal',
    level: 'Beginner',
    lessons: [
      {
        id: 'lesson-py-1',
        topicId: 'topic-py-fundamentals',
        title: 'Variables, Types & Memory Referencing',
        order: 1,
        durationMinutes: 15,
        summary:
          'Understand how Python handles variable bindings, mutability, dynamic typing, and memory allocations.',
        content: [
          'In Python, variables are symbolic names that act as references (pointers) to objects in memory rather than direct memory slots.',
          'Primitive data types include integers, floats, booleans, and strings. Understanding mutability is essential: immutable objects (integers, strings, tuples) cannot be altered in place, whereas mutable objects (lists, dictionaries, sets) can be modified without changing their memory address.',
          'When passing objects to functions, Python utilizes "call by object reference". Modifying a mutable object within a function affects the original caller object unless a deep copy is instantiated.',
        ],
        codeSample: `# Mutability and reference demonstration
def append_item(target_list, value):
    target_list.append(value)

items = [10, 20, 30]
append_item(items, 40)
print(items) # Output: [10, 20, 30, 40]

# Immutable rebinding
x = 100
y = x
x += 5
print(x, y) # Output: 105 100`,
        keyTakeaways: [
          'Python uses reference-based assignment for all identifiers.',
          'Immutable types prevent side-effects across function boundaries.',
          'Use id() to inspect underlying memory addresses when debugging unexpected state mutations.',
        ],
      },
      {
        id: 'lesson-py-2',
        topicId: 'topic-py-fundamentals',
        title: 'Control Flow, Iterators & List Comprehensions',
        order: 2,
        durationMinutes: 20,
        summary:
          'Deep dive into deterministic branching, generator expressions, iterable protocol, and clean comprehension syntax.',
        content: [
          'Python provides standard control flow constructs including if/elif/else conditions and while loops. However, idiomatic Python strongly favors iterator-based for-loops over index manipulation.',
          'List comprehensions offer a concise, highly optimized syntax for transforming collections. Internally, list comprehensions are executed in C-level bytecode loops, yielding performance superior to manual list.append calls.',
          'Generators allow lazy evaluation of unbounded sequences, minimizing memory consumption when processing large datasets.',
        ],
        codeSample: `# Idiomatic list comprehension vs generator
numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# List comprehension: eagerly creates a new list in memory
squares_of_evens = [n ** 2 for n in numbers if n % 2 == 0]
print(squares_of_evens) # [4, 16, 36, 64, 100]

# Generator expression: yields elements on demand (O(1) auxiliary memory)
gen = (n ** 2 for n in numbers if n % 2 == 0)
print(next(gen)) # 4`,
        keyTakeaways: [
          'List comprehensions offer cleaner syntax and lower execution overhead.',
          'Use generators for memory-constrained stream processing.',
          'Always avoid mutating a collection while iterating over it.',
        ],
      },
      {
        id: 'lesson-py-3',
        topicId: 'topic-py-fundamentals',
        title: 'Functions, Closures & Decorator Patterns',
        order: 3,
        durationMinutes: 25,
        summary:
          'Explore first-class functions, lexical scoping, closures, and custom decorators for cross-cutting concerns.',
        content: [
          'Functions in Python are first-class citizens. They can be assigned to variables, passed as arguments, and returned from other functions.',
          'A closure occurs when an inner nested function retains access to variables from its enclosing lexical scope even after the outer function has finished executing.',
          'Decorators leverage closures to wrap functions, providing a clean syntax (@decorator) for logging, caching, authentication, and execution timing.',
        ],
        codeSample: `import time

def timing_decorator(func):
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        duration = time.perf_counter() - start
        print(f"{func.__name__} executed in {duration * 1000:.3f} ms")
        return result
    return wrapper

@timing_decorator
def compute_sum(n):
    return sum(range(n))

val = compute_sum(100000)`,
        keyTakeaways: [
          'Functions can encapsulate and carry lexical state via closures.',
          'Decorators separate operational logic from core algorithmic code.',
          'Always preserve metadata using functools.wraps in production decorators.',
        ],
      },
    ],
  },
  {
    id: 'topic-cpp-memory',
    title: 'C++ Systems & Memory Model',
    description:
      'Learn low-level pointers, dynamic memory allocation on heap vs stack, RAII principles, and the Standard Template Library (STL).',
    category: 'Programming',
    icon: 'cpu',
    level: 'Intermediate',
    lessons: [
      {
        id: 'lesson-cpp-1',
        topicId: 'topic-cpp-memory',
        title: 'Pointers, References & The Stack vs Heap',
        order: 1,
        durationMinutes: 20,
        summary:
          'Understand memory layouts, pointer arithmetic, dereferencing, and the difference between value passing and references.',
        content: [
          'In C++, understanding memory architecture is fundamental. The Stack is managed automatically by the compiler: local variables are pushed and popped with zero overhead.',
          'The Heap represents dynamic memory pool, allocated via "new" or "malloc" and retained until explicitly freed.',
          'Pointers store the hexadecimal memory address of another object. References act as an immutable alias to an existing object that cannot be null.',
        ],
        codeSample: `#include <iostream>

void swapPointers(int* a, int* b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 42;
    int* ptr = &x; // Address-of operator
    std::cout << "Value: " << *ptr << " at Address: " << ptr << std::endl;
    return 0;
}`,
        keyTakeaways: [
          'Stack allocation is fast and auto-cleaned; Heap allocation requires explicit lifecycle management.',
          'References cannot be null and provide cleaner syntax than raw pointers.',
          'Never return a pointer or reference to a local stack variable.',
        ],
      },
      {
        id: 'lesson-cpp-2',
        topicId: 'topic-cpp-memory',
        title: 'RAII & Modern Smart Pointers',
        order: 2,
        durationMinutes: 25,
        summary:
          'Resource Acquisition Is Initialization (RAII), std::unique_ptr, and std::shared_ptr to eliminate memory leaks.',
        content: [
          'RAII guarantees that resources (memory, file handles, mutex locks) are acquired in a constructor and released in the destructor.',
          'Modern C++ (C++11 and newer) deprecates manual delete in favor of smart pointers: std::unique_ptr for exclusive ownership, and std::shared_ptr for reference-counted shared ownership.',
        ],
        codeSample: `#include <memory>
#include <iostream>

struct Node {
    int value;
    Node(int v) : value(v) { std::cout << "Node created: " << value << std::endl; }
    ~Node() { std::cout << "Node destroyed: " << value << std::endl; }
};

int main() {
    // Automatically freed when scope exits
    std::unique_ptr<Node> nodePtr = std::make_unique<Node>(99);
    return 0;
}`,
        keyTakeaways: [
          'RAII eliminates manual cleanup routines and avoids resource leaks.',
          'Prefer std::make_unique over raw new.',
          'Use raw pointers only for non-owning non-nullable references.',
        ],
      },
    ],
  },
  {
    id: 'topic-dsa-arrays',
    title: 'Arrays, Two Pointers & Sliding Window',
    description:
      'Understand contiguous memory, time-space complexities, in-place traversals, fast-slow pointers, and dynamic windows.',
    category: 'DSA',
    icon: 'layers',
    level: 'Beginner',
    lessons: [
      {
        id: 'lesson-dsa-arr-1',
        topicId: 'topic-dsa-arrays',
        title: 'Contiguous Memory & Two-Pointer Invariants',
        order: 1,
        durationMinutes: 18,
        summary:
          'Explore array cache locality, random access efficiency, and the classic inward two-pointer technique.',
        content: [
          'Arrays provide O(1) random access because elements are stored consecutively in memory, enabling CPU cache pre-fetching.',
          'The two-pointer technique initializes one pointer at the start and one at the end of a sorted sequence, moving inward based on comparison invariants to reduce O(N^2) brute force searches to O(N).',
          'Key invariant: if the current sum is less than target, the left pointer must advance; if greater, the right pointer must retreat.',
        ],
        codeSample: `def two_sum_sorted(numbers, target):
    left = 0
    right = len(numbers) - 1
    
    while left < right:
        current_sum = numbers[left] + numbers[right]
        if current_sum == target:
            return [left, right]
        elif current_sum < target:
            left += 1
        else:
            right -= 1
            
    return []`,
        keyTakeaways: [
          'Sorted arrays frequently yield O(N) solutions via two-pointer convergence.',
          'Avoid nested loops by establishing a clear monotonic invariant.',
          'Cache locality gives continuous arrays superior real-world performance.',
        ],
      },
      {
        id: 'lesson-dsa-arr-2',
        topicId: 'topic-dsa-arrays',
        title: 'The Sliding Window Pattern for Substrings & Subarrays',
        order: 2,
        durationMinutes: 22,
        summary:
          'Learn fixed-size and dynamically expanding/contracting windows for contiguous subarray optimization.',
        content: [
          'The Sliding Window pattern is used to track contiguous segments that satisfy a specific condition without recomputing values from scratch.',
          'In a dynamic window, expand the right pointer to add new elements until the condition becomes violated. Then, contract the left pointer until validity is restored.',
          'This pattern achieves strictly O(N) linear time because each element is added and removed at most once.',
        ],
        codeSample: `def max_subarray_sum_k(nums, k):
    if len(nums) < k: return 0
    window_sum = sum(nums[:k])
    max_sum = window_sum
    
    for i in range(k, len(nums)):
        window_sum += nums[i] - nums[i - k]
        max_sum = max(max_sum, window_sum)
        
    return max_sum`,
        keyTakeaways: [
          'Update window metrics incrementally: add incoming element, drop outgoing element.',
          'Dynamic windows maintain state using hash maps or counters.',
          'Amortized runtime is O(N) since left and right pointers only move forward.',
        ],
      },
    ],
  },
  {
    id: 'topic-dsa-trees',
    title: 'Trees, BSTs & Graph Traversals',
    description:
      'Hierarchical data structures, recursion trees, binary search tree invariants, DFS, BFS, and topological ordering.',
    category: 'DSA',
    icon: 'git-branch',
    level: 'Intermediate',
    lessons: [
      {
        id: 'lesson-dsa-tree-1',
        topicId: 'topic-dsa-trees',
        title: 'Binary Search Tree (BST) Properties & Validations',
        order: 1,
        durationMinutes: 20,
        summary:
          'Properties of BSTs, in-order sorted traversal, and recursive boundary validation.',
        content: [
          'A Binary Search Tree enforces the property that for every node, all values in its left subtree are strictly smaller, and all values in its right subtree are strictly greater.',
          'A common pitfall is only checking immediate children. A valid BST check requires propagating valid (low, high) range boundaries down every recursive branch.',
          'In-order traversal (Left, Root, Right) of any valid BST visits nodes in strictly ascending numerical order.',
        ],
        codeSample: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right

def is_valid_bst(root):
    def validate(node, low=float('-inf'), high=float('inf')):
        if not node:
            return True
        if node.val <= low or node.val >= high:
            return False
        return validate(node.left, low, node.val) and validate(node.right, node.val, high)
    
    return validate(root)`,
        keyTakeaways: [
          'Pass down lower and upper bounds in recursive tree checks.',
          'In-order traversal of a BST produces a sorted stream.',
          'Balanced BSTs guarantee O(log N) search, insertion, and deletion.',
        ],
      },
      {
        id: 'lesson-dsa-tree-2',
        topicId: 'topic-dsa-trees',
        title: 'Breadth-First Search (BFS) & Level-Order Queues',
        order: 2,
        durationMinutes: 22,
        summary:
          'Queue-based level traversals, shortest path in unweighted graphs, and spatial state frontiers.',
        content: [
          'BFS explores a graph or tree radially layer by layer using a First-In-First-Out (FIFO) queue.',
          'In tree level-order traversal, recording the snapshot length of the queue at the start of each loop enables isolating nodes into distinct hierarchical levels.',
          'BFS is guaranteed to discover the shortest path in unweighted graphs because it visits vertices in order of increasing distance from root.',
        ],
        codeSample: `from collections import deque

def level_order(root):
    if not root:
        return []
    result = []
    queue = deque([root])
    
    while queue:
        level_size = len(queue)
        current_level = []
        for _ in range(level_size):
            node = queue.popleft()
            current_level.append(node.val)
            if node.left: queue.append(node.left)
            if node.right: queue.append(node.right)
        result.append(current_level)
        
    return result`,
        keyTakeaways: [
          'Use collections.deque for efficient O(1) popleft in Python.',
          'Freeze queue length at loop start to separate levels.',
          'BFS guarantees minimum hop count in unweighted graphs.',
        ],
      },
    ],
  },
  {
    id: 'topic-dsa-dp',
    title: 'Dynamic Programming & Memoization',
    description:
      'Transform exponential recursion into polynomial runtime. State definition, transition equations, and base cases.',
    category: 'DSA',
    icon: 'hash',
    level: 'Advanced',
    lessons: [
      {
        id: 'lesson-dsa-dp-1',
        topicId: 'topic-dsa-dp',
        title: 'Overlapping Subproblems & Optimal Substructure',
        order: 1,
        durationMinutes: 25,
        summary:
          'Identify when DP applies, contrast top-down memoization with bottom-up tabulation.',
        content: [
          'Dynamic Programming applies to problems exhibiting two core characteristics: optimal substructure (an optimal solution contains optimal solutions to subproblems) and overlapping subproblems.',
          'Top-Down (Memoization) preserves natural recursive structure and stores computed states in a cache or hash table.',
          'Bottom-Up (Tabulation) computes base cases first and iteratively builds up to the target state in an array, often enabling space optimization by discarding expired states.',
        ],
        codeSample: `# Top-Down with Memoization
def climb_stairs_memo(n, memo={}):
    if n <= 2: return n
    if n in memo: return memo[n]
    memo[n] = climb_stairs_memo(n - 1, memo) + climb_stairs_memo(n - 2, memo)
    return memo[n]

# Bottom-Up with O(1) Space Tabulation
def climb_stairs_opt(n):
    if n <= 2: return n
    prev, curr = 1, 2
    for _ in range(3, n + 1):
        prev, curr = curr, prev + curr
    return curr`,
        keyTakeaways: [
          'Formulate the state clearly: what parameters uniquely define a subproblem?',
          'Write down the recurrence relation before writing code.',
          'Inspect previous states to evaluate if space can be compressed from O(N) to O(1).',
        ],
      },
    ],
  },
];

export const INITIAL_PROBLEMS = [
  {
    id: 'prob-1',
    title: 'Two Sum',
    slug: 'two-sum',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    description: `Given an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have exactly one solution, and you may not use the same element twice. You can return the answer in any order.`,
    examples: [
      {
        input: 'nums = [2, 7, 11, 15], target = 9',
        output: '[0, 1]',
        explanation: 'Because nums[0] + nums[1] == 9, we return [0, 1].',
      },
      {
        input: 'nums = [3, 2, 4], target = 6',
        output: '[1, 2]',
        explanation: 'Because nums[1] + nums[2] == 6, we return [1, 2].',
      },
    ],
    constraints: [
      '2 <= nums.length <= 10^4',
      '-10^9 <= nums[i] <= 10^9',
      '-10^9 <= target <= 10^9',
      'Only one valid answer exists.',
    ],
    starterCode: {
      python: `def twoSum(nums: list[int], target: int) -> list[int]:
    # Write your solution here
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []`,
      javascript: `function twoSum(nums, target) {
    // Write your solution here
    const seen = new Map();
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        if (seen.has(complement)) {
            return [seen.get(complement), i];
        }
        seen.set(nums[i], i);
    }
    return [];
}`,
      cpp: `#include <vector>
#include <unordered_map>

class Solution {
public:
    std::vector<int> twoSum(std::vector<int>& nums, int target) {
        std::unordered_map<int, int> seen;
        for (int i = 0; i < nums.size(); ++i) {
            int complement = target - nums[i];
            if (seen.find(complement) != seen.end()) {
                return {seen[complement], i};
            }
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
    },
    hints: [
      'A brute force approach compares every pair in O(N^2) time. Can you trade space for time?',
      'If you are at number X, what other value are you looking for? (target - X).',
      'Use a Hash Map / Dictionary to store numbers you have already visited along with their indices.',
    ],
    steps: [
      'Initialize an empty hash map to store value -> index mappings.',
      'Iterate through the array with current element num and index i.',
      'Compute the required complement: complement = target - num.',
      'Check if the complement exists in the hash map. If yes, return [seen[complement], i].',
      'Otherwise, insert num with its index i into the hash map and proceed.',
    ],
    testCases: [
      { input: 'nums = [2, 7, 11, 15], target = 9', expectedOutput: '[0, 1]' },
      { input: 'nums = [3, 2, 4], target = 6', expectedOutput: '[1, 2]' },
      { input: 'nums = [3, 3], target = 6', expectedOutput: '[0, 1]' },
    ],
  },
  {
    id: 'prob-2',
    title: 'Valid Parentheses',
    slug: 'valid-parentheses',
    difficulty: 'Easy',
    category: 'Stacks',
    description: `Given a string \`s\` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.`,
    examples: [
      {
        input: 's = "()"',
        output: 'true',
      },
      {
        input: 's = "()[]{}"',
        output: 'true',
      },
      {
        input: 's = "(]"',
        output: 'false',
      },
    ],
    constraints: [
      '1 <= s.length <= 10^4',
      "s consists of parentheses only '()[]{}'.",
    ],
    starterCode: {
      python: `def isValid(s: str) -> bool:
    # Write your solution here
    stack = []
    mapping = {")": "(", "}": "{", "]": "["}
    for char in s:
        if char in mapping:
            top = stack.pop() if stack else '#'
            if mapping[char] != top:
                return False
        else:
            stack.append(char)
    return len(stack) == 0`,
      javascript: `function isValid(s) {
    const stack = [];
    const mapping = { ')': '(', '}': '{', ']': '[' };
    for (const char of s) {
        if (mapping[char]) {
            const top = stack.length > 0 ? stack.pop() : '#';
            if (mapping[char] !== top) return false;
        } else {
            stack.push(char);
        }
    }
    return stack.length === 0;
}`,
      cpp: `#include <string>
#include <stack>
#include <unordered_map>

class Solution {
public:
    bool isValid(std::string s) {
        std::stack<char> st;
        std::unordered_map<char, char> map = {{')', '('}, {'}', '{'}, {']', '['}};
        for (char c : s) {
            if (map.count(c)) {
                if (st.empty() || st.top() != map[c]) return false;
                st.pop();
            } else {
                st.push(c);
            }
        }
        return st.empty();
    }
};`,
    },
    hints: [
      'Think about the Last-In, First-Out (LIFO) property. The most recently opened bracket must be closed first.',
      'Use a stack to hold open brackets as you traverse the string.',
      'When encountering a closing bracket, verify that the stack is non-empty and the top matches the corresponding open bracket.',
    ],
    steps: [
      'Initialize an empty stack and a lookup map for closing-to-opening bracket pairs.',
      'Loop over each character in the string.',
      'If character is an opening bracket, push it onto the stack.',
      'If character is a closing bracket, check if stack is empty or top does not match. If so, return false.',
      'After the loop, return true if and only if the stack is completely empty.',
    ],
    testCases: [
      { input: 's = "()"', expectedOutput: 'true' },
      { input: 's = "()[]{}"', expectedOutput: 'true' },
      { input: 's = "(]"', expectedOutput: 'false' },
      { input: 's = "([)]"', expectedOutput: 'false' },
    ],
  },
  {
    id: 'prob-3',
    title: 'Reverse Linked List',
    slug: 'reverse-linked-list',
    difficulty: 'Easy',
    category: 'Linked Lists',
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list's head pointer.`,
    examples: [
      {
        input: 'head = [1, 2, 3, 4, 5]',
        output: '[5, 4, 3, 2, 1]',
      },
      {
        input: 'head = [1, 2]',
        output: '[2, 1]',
      },
    ],
    constraints: [
      'The number of nodes in the list is the range [0, 5000].',
      '-5000 <= Node.val <= 5000',
    ],
    starterCode: {
      python: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverseList(head: ListNode) -> ListNode:
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
      javascript: `function reverseList(head) {
    let prev = null;
    let curr = head;
    while (curr) {
        const nextTemp = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextTemp;
    }
    return prev;
}`,
      cpp: `struct ListNode {
    int val;
    ListNode *next;
    ListNode(int x) : val(x), next(nullptr) {}
};

class Solution {
public:
    ListNode* reverseList(ListNode* head) {
        ListNode* prev = nullptr;
        ListNode* curr = head;
        while (curr) {
            ListNode* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        return prev;
    }
};`,
    },
    hints: [
      'To reverse pointer directions in-place, you need to redirect curr.next to point to prev.',
      'Before altering curr.next, remember to preserve the next node pointer in a temporary variable so you do not sever the list.',
    ],
    steps: [
      'Initialize prev = None and curr = head.',
      'In a while loop until curr is None:',
      'Save next_node = curr.next.',
      'Reverse link: curr.next = prev.',
      'Advance prev to curr, and advance curr to next_node.',
      'Return prev as the new head.',
    ],
    testCases: [
      { input: '[1, 2, 3, 4, 5]', expectedOutput: '[5, 4, 3, 2, 1]' },
      { input: '[1, 2]', expectedOutput: '[2, 1]' },
    ],
  },
  {
    id: 'prob-4',
    title: 'Container With Most Water',
    slug: 'container-with-most-water',
    difficulty: 'Medium',
    category: 'Two Pointers',
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i-th\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.`,
    examples: [
      {
        input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
        output: '49',
        explanation:
          'The vertical lines are represented by array [1,8,6,2,5,4,8,3,7]. In this case, the max area of water the container can contain is 49.',
      },
    ],
    constraints: [
      'n == height.length',
      '2 <= n <= 10^5',
      '0 <= height[i] <= 10^4',
    ],
    starterCode: {
      python: `def maxArea(height: list[int]) -> int:
    left, right = 0, len(height) - 1
    max_water = 0
    while left < right:
        width = right - left
        h = min(height[left], height[right])
        max_water = max(max_water, width * h)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return max_water`,
      javascript: `function maxArea(height) {
    let left = 0, right = height.length - 1;
    let maxWater = 0;
    while (left < right) {
        const width = right - left;
        const h = Math.min(height[left], height[right]);
        maxWater = Math.max(maxWater, width * h);
        if (height[left] < height[right]) {
            left++;
        } else {
            right--;
        }
    }
    return maxWater;
}`,
      cpp: `#include <vector>
#include <algorithm>

class Solution {
public:
    int maxArea(std::vector<int>& height) {
        int left = 0, right = height.size() - 1;
        int maxWater = 0;
        while (left < right) {
            int width = right - left;
            int h = std::min(height[left], height[right]);
            maxWater = std::max(maxWater, width * h);
            if (height[left] < height[right]) left++;
            else right--;
        }
        return maxWater;
    }
};`,
    },
    hints: [
      'Start with the widest container: left at index 0 and right at the end.',
      'The area is limited by the shorter line: min(height[left], height[right]) * (right - left).',
      'Moving the taller pointer inward can never increase area because the width decreases and the height cannot exceed the shorter line. Therefore, always advance the shorter pointer.',
    ],
    steps: [
      'Place left pointer at 0 and right pointer at length - 1.',
      'Initialize max_water = 0.',
      'While left < right:',
      'Calculate area = (right - left) * min(height[left], height[right]).',
      'Update max_water if area is greater.',
      'If height[left] < height[right], increment left; otherwise, decrement right.',
    ],
    testCases: [
      { input: '[1,8,6,2,5,4,8,3,7]', expectedOutput: '49' },
      { input: '[1,1]', expectedOutput: '1' },
    ],
  },
  {
    id: 'prob-5',
    title: 'Coin Change',
    slug: 'coin-change',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    description: `You are given an integer array \`coins\` representing coins of different denominations and an integer \`amount\` representing a total amount of money.

Return the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return \`-1\`.

You may assume that you have an infinite number of each kind of coin.`,
    examples: [
      {
        input: 'coins = [1, 2, 5], amount = 11',
        output: '3',
        explanation: '11 = 5 + 5 + 1',
      },
      {
        input: 'coins = [2], amount = 3',
        output: '-1',
      },
      {
        input: 'coins = [1], amount = 0',
        output: '0',
      },
    ],
    constraints: [
      '1 <= coins.length <= 12',
      '1 <= coins[i] <= 2^31 - 1',
      '0 <= amount <= 10^4',
    ],
    starterCode: {
      python: `def coinChange(coins: list[int], amount: int) -> int:
    dp = [float('inf')] * (amount + 1)
    dp[0] = 0
    for coin in coins:
        for x in range(coin, amount + 1):
            dp[x] = min(dp[x], dp[x - coin] + 1)
    return dp[amount] if dp[amount] != float('inf') else -1`,
      javascript: `function coinChange(coins, amount) {
    const dp = new Array(amount + 1).fill(Infinity);
    dp[0] = 0;
    for (const coin of coins) {
        for (let x = coin; x <= amount; x++) {
            dp[x] = Math.min(dp[x], dp[x - coin] + 1);
        }
    }
    return dp[amount] === Infinity ? -1 : dp[amount];
}`,
      cpp: `#include <vector>
#include <algorithm>

class Solution {
public:
    int coinChange(std::vector<int>& coins, int amount) {
        std::vector<int> dp(amount + 1, amount + 1);
        dp[0] = 0;
        for (int coin : coins) {
            for (int x = coin; x <= amount; ++x) {
                dp[x] = std::min(dp[x], dp[x - coin] + 1);
            }
        }
        return dp[amount] > amount ? -1 : dp[amount];
    }
};`,
    },
    hints: [
      'Define dp[i] as the minimum coins needed to make amount i.',
      'Base case: dp[0] = 0.',
      'Transition: For each coin, dp[i] = min(dp[i], dp[i - coin] + 1).',
    ],
    steps: [
      'Initialize array dp of size (amount + 1) filled with infinity.',
      'Set dp[0] = 0.',
      'Iterate through each coin in coins.',
      'Iterate through amounts from coin up to target amount.',
      'Update dp[x] = min(dp[x], dp[x - coin] + 1).',
      'Return dp[amount] if not infinity, else return -1.',
    ],
    testCases: [
      { input: 'coins = [1, 2, 5], amount = 11', expectedOutput: '3' },
      { input: 'coins = [2], amount = 3', expectedOutput: '-1' },
      { input: 'coins = [1], amount = 0', expectedOutput: '0' },
    ],
  },
  {
    id: 'prob-6',
    title: 'Course Schedule',
    slug: 'course-schedule',
    difficulty: 'Medium',
    category: 'Graphs',
    description: `There are a total of \`numCourses\` courses you have to take, labeled from \`0\` to \`numCourses - 1\`. You are given an array \`prerequisites\` where \`prerequisites[i] = [a_i, b_i]\` indicates that you must take course \`b_i\` first if you want to take course \`a_i\`.

Return \`true\` if you can finish all courses. Otherwise, return \`false\`.`,
    examples: [
      {
        input: 'numCourses = 2, prerequisites = [[1, 0]]',
        output: 'true',
        explanation:
          'There are 2 courses to take. To take course 1 you should have finished course 0. So it is possible.',
      },
      {
        input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]',
        output: 'false',
        explanation:
          'There are 2 courses to take. Course 1 depends on 0, and course 0 depends on 1. Cycle exists.',
      },
    ],
    constraints: [
      '1 <= numCourses <= 2000',
      '0 <= prerequisites.length <= 5000',
      'prerequisites[i].length == 2',
      '0 <= a_i, b_i < numCourses',
      'All the pairs prerequisites[i] are unique.',
    ],
    starterCode: {
      python: `from collections import deque, defaultdict

def canFinish(numCourses: int, prerequisites: list[list[int]]) -> bool:
    adj = defaultdict(list)
    in_degree = [0] * numCourses
    for dest, src in prerequisites:
        adj[src].append(dest)
        in_degree[dest] += 1
        
    queue = deque([i for i in range(numCourses) if in_degree[i] == 0])
    taken = 0
    while queue:
        node = queue.popleft()
        taken += 1
        for neighbor in adj[node]:
            in_degree[neighbor] -= 1
            if in_degree[neighbor] == 0:
                queue.append(neighbor)
                
    return taken == numCourses`,
      javascript: `function canFinish(numCourses, prerequisites) {
    const adj = Array.from({ length: numCourses }, () => []);
    const inDegree = new Array(numCourses).fill(0);
    for (const [dest, src] of prerequisites) {
        adj[src].push(dest);
        inDegree[dest]++;
    }
    const queue = [];
    for (let i = 0; i < numCourses; i++) {
        if (inDegree[i] === 0) queue.push(i);
    }
    let taken = 0;
    while (queue.length > 0) {
        const node = queue.shift();
        taken++;
        for (const neighbor of adj[node]) {
            inDegree[neighbor]--;
            if (inDegree[neighbor] === 0) queue.push(neighbor);
        }
    }
    return taken === numCourses;
}`,
      cpp: `#include <vector>
#include <queue>

class Solution {
public:
    bool canFinish(int numCourses, std::vector<std::vector<int>>& prerequisites) {
        std::vector<std::vector<int>> adj(numCourses);
        std::vector<int> inDegree(numCourses, 0);
        for (auto& edge : prerequisites) {
            adj[edge[1]].push_back(edge[0]);
            inDegree[edge[0]]++;
        }
        std::queue<int> q;
        for (int i = 0; i < numCourses; ++i) {
            if (inDegree[i] == 0) q.push(i);
        }
        int taken = 0;
        while (!q.empty()) {
            int node = q.front(); q.pop();
            taken++;
            for (int neighbor : adj[node]) {
                if (--inDegree[neighbor] == 0) q.push(neighbor);
            }
        }
        return taken == numCourses;
    }
};`,
    },
    hints: [
      'This problem is equivalent to detecting a cycle in a directed graph.',
      "You can apply Kahn's Algorithm (BFS topological sort) using in-degrees.",
      'If the count of nodes processed by topological sort equals numCourses, no cycle exists.',
    ],
    steps: [
      'Construct an adjacency list and an in-degree array of size numCourses.',
      'Add all nodes with in-degree 0 to a BFS queue.',
      'While queue has elements, dequeue a node and decrement in-degrees of its outgoing neighbors.',
      "Whenever a neighbor's in-degree drops to 0, push it to queue.",
      'Return true if total processed nodes == numCourses.',
    ],
    testCases: [
      {
        input: 'numCourses = 2, prerequisites = [[1, 0]]',
        expectedOutput: 'true',
      },
      {
        input: 'numCourses = 2, prerequisites = [[1, 0], [0, 1]]',
        expectedOutput: 'false',
      },
    ],
  },
];

export const INITIAL_CHAT_MESSAGES = [
  {
    id: 'msg-1',
    sender: 'ai',
    text: 'Hello Alex! I am your Agentic Teaching Assistant. I specialize exclusively in Programming syntax, memory models, and Data Structures & Algorithms. How can I help your learning today?',
    timestamp: '10:00 AM',
    suggestions: [
      'How does Two Pointers achieve O(N) runtime?',
      'Explain Dynamic Programming vs Recursion',
      'What is the difference between Heap and Stack in C++?',
    ],
  },
  {
    id: 'msg-2',
    sender: 'user',
    text: 'Can you explain why quicksort has an O(N log N) average time complexity but O(N^2) worst case?',
    timestamp: '10:02 AM',
  },
  {
    id: 'msg-3',
    sender: 'ai',
    text: 'Great algorithmic question! Let us break it down mathematically:\n\n1. **Average Case $O(N \\log N)$**:\nWhen the chosen pivot divides the array into roughly equal halves, the recursion tree has a depth of $\\log_2 N$. At each level of the tree, the partition step scans all $N$ elements across the subarrays. Thus: $N \\times \\log N = O(N \\log N)$.\n\n2. **Worst Case $O(N^2)$**:\nIf the pivot selection consistently isolates the minimum or maximum element (e.g., partitioning an already sorted array with the leftmost element as pivot), one subproblem has size $N-1$ and the other has size 0. The recursion depth stretches to $N$, yielding $N + (N-1) + \\dots + 1 = \\frac{N(N+1)}{2} = O(N^2)$.\n\n**Remedy**: Use randomized pivot selection or the Median-of-Three heuristic to guarantee average-case behavior.',
    timestamp: '10:02 AM',
    suggestions: [
      'How does randomized Quicksort work?',
      'Compare Quicksort vs Mergesort cache locality',
      'Show Python implementation of partition',
    ],
  },
];
