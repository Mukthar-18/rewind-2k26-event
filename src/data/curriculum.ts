import {
  Achievement,
  AssistantThread,
  BookmarkItem,
  CodeExample,
  DailyGoal,
  Lesson,
  NoteItem,
  PracticeChallenge,
  QuizDeck,
  RevisionCard,
  StudentProfile,
  VisualTrace,
} from '../types';

export const DEFAULT_PROFILE: StudentProfile = {
  name: '',
  educationLevel: 'Undergraduate (CS / Engineering)',
  experience: 'Beginner — Learning syntax & logic',
  languages: ['Python', 'JavaScript'],
  dailyGoalMinutes: 45,
  onboardingCompleted: false,
  joinedDate: 'December 2026',
  fontSize: 'comfortable',
  email: 'student@codeexplain.edu',
};

export const INITIAL_DAILY_GOALS: DailyGoal[] = [
  { id: 'g1', label: 'Complete one concept lesson', target: '1 lesson', completed: true },
  { id: 'g2', label: 'Trace code line by line', target: '1 example', completed: false },
  { id: 'g3', label: 'Solve a practice challenge', target: '1 problem', completed: false },
  { id: 'g4', label: 'Review 3 revision flashcards', target: '3 cards', completed: false },
];

export const LESSONS: Lesson[] = [
  {
    id: 'py-variables-types',
    title: 'Variables, Data Types, and Memory Labels',
    category: 'Foundations',
    language: 'Python',
    difficulty: 'Beginner',
    durationMin: 12,
    summary: 'Understand how Python binds names to values in memory without explicit type declarations.',
    objectives: [
      'Distinguish between integers, floats, strings, and booleans.',
      'Reassign variables safely and inspect types with type().',
      'Avoid common naming collisions with built-in keywords.',
    ],
    exampleId: 'ex-py-grade-calc',
    sections: [
      {
        heading: 'Labels, not boxes',
        body: 'Beginners often picture variables as locked boxes that only hold one shape. In Python, a variable behaves like a sticky note attached to a value living in memory. Reassigning simply moves the label to a new object.',
        code: 'score = 88\nscore = score + 7\nstudent_name = "Amina"\nis_passing = score >= 60',
        language: 'Python',
        takeaway: 'Use descriptive snake_case names so another reader can infer the value purpose immediately.',
      },
      {
        heading: 'Checking types before combining',
        body: 'Mixing strings and numbers directly raises a TypeError. Explicit conversion with int(), float(), or str() keeps calculations predictable when reading user input.',
        code: 'raw_input = "92"\nnumeric_score = int(raw_input)\nmessage = f"Final score: {numeric_score}"',
        language: 'Python',
        takeaway: 'Formatted strings (f-strings) convert values cleanly without manual concatenation.',
      },
    ],
  },
  {
    id: 'py-loops-iteration',
    title: 'For Loops, Ranges, and Accumulator Patterns',
    category: 'Control Flow',
    language: 'Python',
    difficulty: 'Beginner',
    durationMin: 18,
    summary: 'Iterate reliably over lists and numeric ranges using clean accumulator and guard patterns.',
    objectives: [
      'Trace loop start, stop, and step boundaries without off-by-one bugs.',
      'Accumulate sums, averages, and filtered results across sequences.',
      'Choose enumerate() when both index and value are required.',
    ],
    exampleId: 'ex-py-grade-calc',
    sections: [
      {
        heading: 'The accumulator pattern',
        body: 'Start a running total before the loop begins, update it once per element inside the loop body, and read the final result only after the loop finishes.',
        code: 'scores = [78, 92, 85, 91]\ntotal = 0\nfor value in scores:\n    total += value\naverage = total / len(scores)',
        language: 'Python',
        takeaway: 'Initialize accumulators outside the loop; resetting inside erases previous iterations.',
      },
      {
        heading: 'Avoiding index mistakes',
        body: 'Use range(len(items)) only when mutating elements by index. Otherwise, iterate directly over elements or use enumerate(items) for readable pairing.',
        code: 'for idx, value in enumerate(scores, start=1):\n    print(f"Quiz {idx}: {value}")',
        language: 'Python',
      },
    ],
  },
  {
    id: 'js-array-methods',
    title: 'Transforming Data with map, filter, and reduce',
    category: 'Data Structures',
    language: 'JavaScript',
    difficulty: 'Intermediate',
    durationMin: 20,
    summary: 'Replace verbose loops with readable, non-mutating array pipelines in modern JavaScript.',
    objectives: [
      'Keep original arrays unchanged while producing derived lists.',
      'Chain filter() and map() for clear step-by-step transformations.',
      'Recognize when a classic for loop is still clearer than reduce().',
    ],
    exampleId: 'ex-js-filter-scores',
    sections: [
      {
        heading: 'Selecting with filter()',
        body: 'filter() tests every item against a boolean predicate and returns a fresh array containing only matching elements.',
        code: 'const passing = scores.filter((s) => s >= 70);\nconsole.log(passing);',
        language: 'JavaScript',
      },
      {
        heading: 'Reshaping with map()',
        body: 'map() guarantees a 1-to-1 length match: five inputs always produce five outputs. Use it for transforming shape, never for side effects.',
        code: 'const curved = passing.map((s) => Math.min(100, s + 5));',
        language: 'JavaScript',
        takeaway: 'Prefer chaining filter then map so you do less work on discarded items.',
      },
    ],
  },
  {
    id: 'cpp-binary-search',
    title: 'Binary Search and Logarithmic Thinking',
    category: 'Algorithms',
    language: 'C++',
    difficulty: 'Intermediate',
    durationMin: 25,
    summary: 'Cut the search space in half at every step and prevent integer overflow in midpoint math.',
    objectives: [
      'Verify the sorted-input precondition before running binary search.',
      'Maintain loop invariant left <= right safely.',
      'Compute mid as left + (right - left) / 2 to avoid overflow.',
    ],
    exampleId: 'ex-cpp-binary-search',
    sections: [
      {
        heading: 'Shrinking the search window',
        body: 'Compare the target against the middle element. If the target is smaller, discard the entire right half; if larger, discard the left half. One comparison eliminates half of the remaining items.',
        code: 'int left = 0, right = n - 1;\nwhile (left <= right) {\n    int mid = left + (right - left) / 2;\n    if (arr[mid] == target) return mid;\n    if (arr[mid] < target) left = mid + 1;\n    else right = mid - 1;\n}',
        language: 'C++',
        takeaway: 'Returning -1 after the loop clearly signals that no matching element exists.',
      },
    ],
  },
  {
    id: 'java-oop-classes',
    title: 'Classes, Constructors, and Encapsulation',
    category: 'Object-Oriented',
    language: 'Java',
    difficulty: 'Beginner',
    durationMin: 22,
    summary: 'Model real-world entities cleanly by grouping state and behavior behind validated methods.',
    objectives: [
      'Separate private fields from public behavior methods.',
      'Initialize valid object state inside constructors.',
      'Use this keyword clearly when parameter names match fields.',
    ],
    exampleId: 'ex-java-student-class',
    sections: [
      {
        heading: 'Protecting invariants',
        body: 'Making fields private prevents external code from setting impossible values like a negative credit count. Methods validate changes before saving them.',
        code: 'public class Student {\n    private final String name;\n    private int credits;\n\n    public Student(String name) {\n        this.name = name;\n        this.credits = 0;\n    }\n}',
        language: 'Java',
      },
    ],
  },
  {
    id: 'py-recursion-basics',
    title: 'Recursion: Base Cases and Call Frames',
    category: 'Algorithms',
    language: 'Python',
    difficulty: 'Advanced',
    durationMin: 24,
    summary: 'Break self-similar problems into smaller calls while guaranteeing every path terminates.',
    objectives: [
      'Write a reachable base case before adding the recursive call.',
      'Trace each function frame pushed onto and popped from the call stack.',
      'Identify redundant recomputation in naive recursion.',
    ],
    exampleId: 'ex-py-factorial',
    sections: [
      {
        heading: 'Two required ingredients',
        body: 'Every valid recursive function defines a stopping condition (base case) and a recursive step that moves measurably closer to that condition.',
        code: 'def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)',
        language: 'Python',
        takeaway: 'Missing or unreachable base cases cause a RecursionError when stack memory runs out.',
      },
    ],
  },
];

export const CODE_EXAMPLES: CodeExample[] = [
  {
    id: 'ex-py-grade-calc',
    title: 'Average Grade Calculator with Threshold',
    category: 'Control Flow',
    language: 'Python',
    difficulty: 'Beginner',
    description: 'Calculates the mean of student quiz scores and returns both the numeric average and letter status.',
    explanationSummary: 'Demonstrates function definition, guard clause for empty input, accumulator summation, and conditional branching.',
    expectedOutput: 'Average: 86.5\nStatus: Merit',
    simulatedError: {
      line: 5,
      message: 'ZeroDivisionError: division by zero',
      hint: 'Check `if not scores:` before dividing by `len(scores)` so an empty list never crashes the function.',
    },
    code: `def evaluate_grades(scores):
    if not scores:
        return 0.0, "No Data"
    total = sum(scores)
    avg = total / len(scores)
    if avg >= 85:
        status = "Merit"
    else:
        status = "Pass"
    return round(avg, 1), status

average, label = evaluate_grades([78, 92, 85, 91])
print(f"Average: {average}")
print(f"Status: {label}")`,
    lines: [
      { lineNumber: 1, text: 'def evaluate_grades(scores):', title: 'Function Signature', explanation: 'Declares a reusable function named evaluate_grades accepting one list parameter called scores.', concept: 'Functions' },
      { lineNumber: 2, text: '    if not scores:', title: 'Empty-List Guard', explanation: 'Checks whether scores is empty before doing any division. In Python, an empty list evaluates to False.', concept: 'Guard Clauses', pitfall: 'Skipping this check triggers ZeroDivisionError when an empty list is passed.' },
      { lineNumber: 3, text: '        return 0.0, "No Data"', title: 'Early Return Tuple', explanation: 'Immediately exits the function returning a consistent two-item tuple matching the normal return shape.', concept: 'Return Values' },
      { lineNumber: 4, text: '    total = sum(scores)', title: 'Built-in Summation', explanation: 'Uses Python built-in sum() to add every numeric value in scores into total.', concept: 'Built-in Functions' },
      { lineNumber: 5, text: '    avg = total / len(scores)', title: 'Arithmetic Mean', explanation: 'Divides the accumulated sum by the count of elements. In Python 3, / always returns a float.', concept: 'Division' },
      { lineNumber: 6, text: '    if avg >= 85:', title: 'Merit Condition', explanation: 'Tests whether the computed average meets or exceeds the 85 threshold.', concept: 'Conditionals' },
      { lineNumber: 7, text: '        status = "Merit"', title: 'High-Score Label', explanation: 'Assigns the string "Merit" when the threshold test evaluates to True.', concept: 'Variable Assignment' },
      { lineNumber: 8, text: '    else:', title: 'Fallback Branch', explanation: 'Runs when avg is strictly less than 85.', concept: 'Conditionals' },
      { lineNumber: 9, text: '        status = "Pass"', title: 'Standard Label', explanation: 'Assigns "Pass" so status is always defined before the return statement.', concept: 'Variable Scope' },
      { lineNumber: 10, text: '    return round(avg, 1), status', title: 'Rounded Tuple Return', explanation: 'Rounds avg to 1 decimal place for readable display and returns both results together.', concept: 'Tuples' },
      { lineNumber: 11, text: '', title: 'Visual Separator', explanation: 'Blank lines separate function definitions from top-level execution code for readability.', concept: 'Code Style' },
      { lineNumber: 12, text: 'average, label = evaluate_grades([78, 92, 85, 91])', title: 'Call & Unpack', explanation: 'Calls evaluate_grades with four numbers and unpacks the returned tuple into two variables.', concept: 'Tuple Unpacking' },
      { lineNumber: 13, text: 'print(f"Average: {average}")', title: 'Formatted Output', explanation: 'Prints the calculated average using an f-string placeholder.', concept: 'String Formatting' },
      { lineNumber: 14, text: 'print(f"Status: {label}")', title: 'Status Output', explanation: 'Displays the corresponding grade classification on the second output line.', concept: 'Output' },
    ],
  },
  {
    id: 'ex-js-filter-scores',
    title: 'Filter & Curve Passing Quiz Scores',
    category: 'Data Structures',
    language: 'JavaScript',
    difficulty: 'Intermediate',
    description: 'Uses filter and map to retain passing scores and apply a capped bonus curve without mutating input data.',
    explanationSummary: 'Clean functional data pipeline showing arrow callbacks, upper-bound capping with Math.min, and readable chaining.',
    expectedOutput: '[ 83, 97, 90, 96 ]',
    simulatedError: {
      line: 3,
      message: 'TypeError: scores.filtre is not a function',
      hint: 'Check spelling of the array method name: `filter` instead of `filtre`.',
    },
    code: `const scores = [54, 78, 92, 85, 91];

const curved = scores
  .filter((score) => score >= 60)
  .map((score) => Math.min(100, score + 5));

console.log(curved);`,
    lines: [
      { lineNumber: 1, text: 'const scores = [54, 78, 92, 85, 91];', title: 'Input Dataset', explanation: 'Declares an immutable reference to an array of five student quiz scores.', concept: 'Arrays' },
      { lineNumber: 2, text: '', title: 'Section Break', explanation: 'Separates data declaration from the transformation pipeline.', concept: 'Code Style' },
      { lineNumber: 3, text: 'const curved = scores', title: 'Pipeline Start', explanation: 'Begins building a new derived array while leaving scores completely unmodified.', concept: 'Immutability' },
      { lineNumber: 4, text: '  .filter((score) => score >= 60)', title: 'Predicate Filtering', explanation: 'Drops 54 because it is below 60, keeping [78, 92, 85, 91].', concept: 'Array.filter' },
      { lineNumber: 5, text: '  .map((score) => Math.min(100, score + 5));', title: 'Capped Mapping', explanation: 'Adds 5 to each passing score and uses Math.min so no score exceeds 100.', concept: 'Array.map', pitfall: 'Forgetting Math.min lets a score like 98 become 103.' },
      { lineNumber: 6, text: '', title: 'Whitespace', explanation: 'Improves scannability before logging output.', concept: 'Code Style' },
      { lineNumber: 7, text: 'console.log(curved);', title: 'Inspect Result', explanation: 'Prints the newly transformed array to the console.', concept: 'Output' },
    ],
  },
  {
    id: 'ex-py-factorial',
    title: 'Recursive Factorial Function',
    category: 'Algorithms',
    language: 'Python',
    difficulty: 'Intermediate',
    description: 'Computes n! recursively by reducing the problem until hitting the base case n <= 1.',
    explanationSummary: 'Illustrates how recursive calls stack up while waiting for the base case before multiplying on unwind.',
    expectedOutput: 'Factorial of 4 is 24',
    simulatedError: {
      line: 4,
      message: 'RecursionError: maximum recursion depth exceeded',
      hint: 'Verify the base case is reachable and each recursive call passes a strictly smaller number (`n - 1`).',
    },
    code: `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

result = factorial(4)
print(f"Factorial of 4 is {result}")`,
    lines: [
      { lineNumber: 1, text: 'def factorial(n):', title: 'Recursive Definition', explanation: 'Defines factorial with a single non-negative integer parameter n.', concept: 'Recursion' },
      { lineNumber: 2, text: '    if n <= 1:', title: 'Base Case Test', explanation: 'Stops recursion for both 0 and 1 because 0! and 1! are equal to 1.', concept: 'Base Case', pitfall: 'Without this guard, the function calls itself forever.' },
      { lineNumber: 3, text: '        return 1', title: 'Stopping Value', explanation: 'Returns the concrete value 1 so waiting stack frames can begin multiplying.', concept: 'Return Values' },
      { lineNumber: 4, text: '    return n * factorial(n - 1)', title: 'Recursive Step', explanation: 'Pauses the current frame until factorial(n - 1) resolves, then multiplies by n.', concept: 'Call Stack' },
      { lineNumber: 5, text: '', title: 'Separator', explanation: 'Separates helper definition from the demonstration call.', concept: 'Code Style' },
      { lineNumber: 6, text: 'result = factorial(4)', title: 'Top-Level Call', explanation: 'Triggers 4 * factorial(3) -> 3 * factorial(2) -> 2 * factorial(1) -> 24.', concept: 'Invocation' },
      { lineNumber: 7, text: 'print(f"Factorial of 4 is {result}")', title: 'Display Result', explanation: 'Outputs the final computed factorial value.', concept: 'Output' },
    ],
  },
  {
    id: 'ex-cpp-binary-search',
    title: 'Iterative Binary Search',
    category: 'Algorithms',
    language: 'C++',
    difficulty: 'Intermediate',
    description: 'Finds a target value index inside a sorted vector in O(log n) time with safe midpoint math.',
    explanationSummary: 'Maintains left and right search bounds, eliminating half of the remaining range on every iteration.',
    expectedOutput: 'Found target 19 at index 4',
    simulatedError: {
      line: 5,
      message: 'error: expected ";" before "}" token',
      hint: 'Every C++ statement inside the loop must end with a semicolon.',
    },
    code: `int binarySearch(const vector<int>& arr, int target) {
    int left = 0;
    int right = static_cast<int>(arr.size()) - 1;
    while (left <= right) {
        int mid = left + (right - left) / 2;
        if (arr[mid] == target) return mid;
        if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}`,
    lines: [
      { lineNumber: 1, text: 'int binarySearch(const vector<int>& arr, int target) {', title: 'Signature by Reference', explanation: 'Passes arr as a const reference to avoid copying the entire vector in memory.', concept: 'References' },
      { lineNumber: 2, text: '    int left = 0;', title: 'Left Boundary', explanation: 'Marks the start index of the active search window.', concept: 'Pointers & Indices' },
      { lineNumber: 3, text: '    int right = static_cast<int>(arr.size()) - 1;', title: 'Right Boundary', explanation: 'Marks the last valid index safely using a signed integer.', concept: 'Type Safety' },
      { lineNumber: 4, text: '    while (left <= right) {', title: 'Active Window Loop', explanation: 'Continues while at least one candidate element remains inside [left, right].', concept: 'Loop Invariants' },
      { lineNumber: 5, text: '        int mid = left + (right - left) / 2;', title: 'Overflow-Safe Midpoint', explanation: 'Computes the midpoint without summing left + right directly.', concept: 'Arithmetic Safety', pitfall: '(left + right) / 2 can overflow for very large arrays.' },
      { lineNumber: 6, text: '        if (arr[mid] == target) return mid;', title: 'Match Check', explanation: 'Immediately returns the index if the middle element equals target.', concept: 'Conditionals' },
      { lineNumber: 7, text: '        if (arr[mid] < target) left = mid + 1;', title: 'Discard Left Half', explanation: 'Moves left past mid when target must reside in the upper half.', concept: 'Divide & Conquer' },
      { lineNumber: 8, text: '        else right = mid - 1;', title: 'Discard Right Half', explanation: 'Moves right before mid when target must reside in the lower half.', concept: 'Divide & Conquer' },
      { lineNumber: 9, text: '    }', title: 'Loop Close', explanation: 'Ends the search iteration block.', concept: 'Blocks' },
      { lineNumber: 10, text: '    return -1;', title: 'Not-Found Sentinel', explanation: 'Returns -1 when the search window closes without finding target.', concept: 'Error Signals' },
      { lineNumber: 11, text: '}', title: 'Function Close', explanation: 'Ends binarySearch definition.', concept: 'Blocks' },
    ],
  },
  {
    id: 'ex-java-student-class',
    title: 'Encapsulated Student Record Class',
    category: 'Object-Oriented',
    language: 'Java',
    difficulty: 'Beginner',
    description: 'Defines a clean Java class with private fields, constructor initialization, and validated credit updates.',
    explanationSummary: 'Demonstrates encapsulation so invalid state mutations are rejected inside the object boundary.',
    expectedOutput: 'Nadia Patel · 16 credits',
    simulatedError: {
      line: 10,
      message: 'error: cannot find symbol variable credit',
      hint: 'Check field spelling: the declared private field is named `credits` (plural).',
    },
    code: `public class Student {
    private final String name;
    private int credits;

    public Student(String name) {
        this.name = name;
        this.credits = 0;
    }

    public void addCredits(int amount) {
        if (amount > 0) this.credits += amount;
    }

    public String summary() {
        return name + " · " + credits + " credits";
    }
}`,
    lines: [
      { lineNumber: 1, text: 'public class Student {', title: 'Class Declaration', explanation: 'Creates a public blueprint named Student.', concept: 'OOP' },
      { lineNumber: 2, text: '    private final String name;', title: 'Immutable Name Field', explanation: 'Marks name private and final so it is set once during construction.', concept: 'Encapsulation' },
      { lineNumber: 3, text: '    private int credits;', title: 'Mutable Credit Count', explanation: 'Hides credits behind class methods to guard against negative values.', concept: 'Access Modifiers' },
      { lineNumber: 5, text: '    public Student(String name) {', title: 'Constructor', explanation: 'Runs whenever new Student(...) is created.', concept: 'Constructors' },
      { lineNumber: 6, text: '        this.name = name;', title: 'Field Assignment', explanation: 'Uses this.name to distinguish the object field from the constructor parameter.', concept: 'this Keyword' },
      { lineNumber: 7, text: '        this.credits = 0;', title: 'Default State', explanation: 'Initializes credits to a predictable starting value of zero.', concept: 'Initialization' },
      { lineNumber: 10, text: '    public void addCredits(int amount) {', title: 'Validated Mutator', explanation: 'Exposes a controlled way to increase earned credits.', concept: 'Methods' },
      { lineNumber: 11, text: '        if (amount > 0) this.credits += amount;', title: 'Positive Check', explanation: 'Ignores non-positive inputs so total credits never decrease accidentally.', concept: 'Input Validation' },
      { lineNumber: 14, text: '    public String summary() {', title: 'Display Formatter', explanation: 'Returns a concise human-readable summary string.', concept: 'Methods' },
      { lineNumber: 15, text: '        return name + " · " + credits + " credits";', title: 'String Assembly', explanation: 'Combines fields cleanly without printing directly inside the model class.', concept: 'Separation of Concerns' },
    ],
  },
];

export const VISUAL_TRACES: VisualTrace[] = [
  {
    id: 'trace-binary-search',
    title: 'Binary Search Window Narrowing',
    language: 'Python',
    description: 'Watch left, mid, and right pointers converge onto target value 19 in a sorted 7-element list.',
    code: [
      'nums = [3, 7, 11, 15, 19, 24, 31]',
      'left, right = 0, len(nums) - 1',
      'target = 19',
      'while left <= right:',
      '    mid = (left + right) // 2',
      '    if nums[mid] == target:',
      '        return mid',
      '    elif nums[mid] < target:',
      '        left = mid + 1',
      '    else:',
      '        right = mid - 1',
    ],
    steps: [
      {
        step: 1,
        lineNumber: 1,
        action: 'Allocate sorted list nums with 7 elements (indices 0 through 6).',
        variables: { nums: '[3, 7, 11, 15, 19, 24, 31]' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [] },
        output: [],
      },
      {
        step: 2,
        lineNumber: 2,
        action: 'Initialize search boundaries: left = 0, right = 6.',
        variables: { left: '0', right: '6' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [0, 6], pointerLabels: { 0: 'L', 6: 'R' } },
        output: [],
      },
      {
        step: 3,
        lineNumber: 3,
        action: 'Set search target to 19.',
        variables: { left: '0', right: '6', target: '19' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [0, 6], pointerLabels: { 0: 'L', 6: 'R' } },
        output: [],
      },
      {
        step: 4,
        lineNumber: 5,
        action: 'Compute midpoint mid = (0 + 6) // 2 = 3. nums[3] is 15.',
        variables: { left: '0', right: '6', mid: '3', 'nums[mid]': '15', target: '19' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [0, 3, 6], pointerLabels: { 0: 'L', 3: 'M', 6: 'R' } },
        output: ['Checking index 3 (value 15)'],
      },
      {
        step: 5,
        lineNumber: 9,
        action: '15 < 19, so discard left half by setting left = mid + 1 = 4.',
        variables: { left: '4', right: '6', mid: '3', target: '19' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [4, 6], pointerLabels: { 4: 'L', 6: 'R' } },
        output: ['Checking index 3 (value 15)', 'Moving left boundary -> 4'],
      },
      {
        step: 6,
        lineNumber: 5,
        action: 'Compute midpoint mid = (4 + 6) // 2 = 5. nums[5] is 24.',
        variables: { left: '4', right: '6', mid: '5', 'nums[mid]': '24', target: '19' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [4, 5, 6], pointerLabels: { 4: 'L', 5: 'M', 6: 'R' } },
        output: ['Checking index 3 (value 15)', 'Moving left boundary -> 4', 'Checking index 5 (value 24)'],
      },
      {
        step: 7,
        lineNumber: 11,
        action: '24 > 19, so discard right half by setting right = mid - 1 = 4.',
        variables: { left: '4', right: '4', mid: '5', target: '19' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [4], pointerLabels: { 4: 'L,R' } },
        output: ['Checking index 3 (value 15)', 'Moving left boundary -> 4', 'Checking index 5 (value 24)', 'Moving right boundary -> 4'],
      },
      {
        step: 8,
        lineNumber: 7,
        action: 'mid = 4 and nums[4] == 19. Target found! Returning index 4.',
        variables: { left: '4', right: '4', mid: '4', 'nums[mid]': '19', result: '4' },
        callStack: ['<module>'],
        arrayState: { label: 'nums', values: [3, 7, 11, 15, 19, 24, 31], activeIndices: [4], pointerLabels: { 4: 'FOUND' } },
        output: ['Checking index 3 (value 15)', 'Moving left boundary -> 4', 'Checking index 5 (value 24)', 'Moving right boundary -> 4', 'Returned index 4'],
      },
    ],
  },
  {
    id: 'trace-recursion-stack',
    title: 'Factorial Call Stack Unwinding',
    language: 'Python',
    description: 'Observe how recursive calls push onto the call stack and resolve values from bottom to top.',
    code: [
      'def factorial(n):',
      '    if n <= 1:',
      '        return 1',
      '    return n * factorial(n - 1)',
      '',
      'answer = factorial(3)',
      'print(answer)',
    ],
    steps: [
      {
        step: 1,
        lineNumber: 6,
        action: 'Invoke factorial(3) from top-level module.',
        variables: { n: '3' },
        callStack: ['<module>', 'factorial(3)'],
        output: [],
      },
      {
        step: 2,
        lineNumber: 4,
        action: '3 <= 1 is False. Pause frame and call factorial(2).',
        variables: { n: '2', waiting: '3 * ?' },
        callStack: ['<module>', 'factorial(3)', 'factorial(2)'],
        output: [],
      },
      {
        step: 3,
        lineNumber: 4,
        action: '2 <= 1 is False. Pause frame and call factorial(1).',
        variables: { n: '1', waiting: '3 * (2 * ?)' },
        callStack: ['<module>', 'factorial(3)', 'factorial(2)', 'factorial(1)'],
        output: [],
      },
      {
        step: 4,
        lineNumber: 3,
        action: 'Base case hit! factorial(1) returns 1 and pops off stack.',
        variables: { returnVal: '1' },
        callStack: ['<module>', 'factorial(3)', 'factorial(2)'],
        output: ['factorial(1) -> 1'],
      },
      {
        step: 5,
        lineNumber: 4,
        action: 'Resume factorial(2): 2 * 1 = 2. Pop factorial(2).',
        variables: { n: '2', returnVal: '2' },
        callStack: ['<module>', 'factorial(3)'],
        output: ['factorial(1) -> 1', 'factorial(2) -> 2'],
      },
      {
        step: 6,
        lineNumber: 4,
        action: 'Resume factorial(3): 3 * 2 = 6. Pop factorial(3).',
        variables: { n: '3', answer: '6' },
        callStack: ['<module>'],
        output: ['factorial(1) -> 1', 'factorial(2) -> 2', 'factorial(3) -> 6'],
      },
      {
        step: 7,
        lineNumber: 7,
        action: 'Print final answer value 6 to console.',
        variables: { answer: '6' },
        callStack: ['<module>'],
        output: ['factorial(1) -> 1', 'factorial(2) -> 2', 'factorial(3) -> 6', '6'],
      },
    ],
  },
];

export const PRACTICE_CHALLENGES: PracticeChallenge[] = [
  {
    id: 'ch-sum-even',
    title: 'Sum of Even Numbers',
    language: 'Python',
    difficulty: 'Beginner',
    category: 'Loops',
    timeEstimate: '10 min',
    prompt: 'Write a function sum_even(nums) that returns the sum of all even integers in the provided list. Return 0 if the list is empty or contains no even numbers.',
    constraints: [
      '0 <= len(nums) <= 10,000',
      'Numbers may be negative, zero, or positive integers.',
    ],
    hints: [
      'An integer n is even when n % 2 == 0.',
      'Start with total = 0 and add matching elements inside a loop.',
    ],
    starterCode: `def sum_even(nums):\n    # Write your solution here\n    total = 0\n    for n in nums:\n        if n % 2 == 0:\n            total += n\n    return total`,
    solutionPreview: `def sum_even(nums):\n    return sum(n for n in nums if n % 2 == 0)`,
    testCases: [
      { id: 't1', input: '[2, 5, 8, 3, 10]', expected: '20', explanation: '2 + 8 + 10 = 20' },
      { id: 't2', input: '[1, 3, 5]', expected: '0', explanation: 'No even values present' },
      { id: 't3', input: '[-4, 2, 7]', expected: '-2', explanation: '-4 + 2 = -2' },
    ],
  },
  {
    id: 'ch-palindrome',
    title: 'Case-Insensitive Palindrome Check',
    language: 'JavaScript',
    difficulty: 'Beginner',
    category: 'Strings',
    timeEstimate: '12 min',
    prompt: 'Implement isPalindrome(text) returning true if text reads the same forward and backward ignoring letter case and spaces.',
    constraints: [
      'Treat uppercase and lowercase characters as equal.',
      'Ignore space characters during comparison.',
    ],
    hints: [
      'Normalize with text.toLowerCase().replaceAll(" ", "").',
      'Compare characters using two pointers from left and right.',
    ],
    starterCode: `function isPalindrome(text) {\n  const clean = text.toLowerCase().replaceAll(" ", "");\n  let left = 0, right = clean.length - 1;\n  while (left < right) {\n    if (clean[left] !== clean[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`,
    solutionPreview: `const isPalindrome = (s) => {\n  const c = s.toLowerCase().replaceAll(" ", "");\n  return c === [...c].reverse().join("");\n};`,
    testCases: [
      { id: 't1', input: '"Race Car"', expected: 'true', explanation: 'Normalized to "racecar"' },
      { id: 't2', input: '"CodeExplain"', expected: 'false', explanation: 'c !== n' },
      { id: 't3', input: '"a"', expected: 'true', explanation: 'Single character is always a palindrome' },
    ],
  },
  {
    id: 'ch-two-sum',
    title: 'Find Two Indices Summing to Target',
    language: 'C++',
    difficulty: 'Intermediate',
    category: 'Hash Maps',
    timeEstimate: '20 min',
    prompt: 'Given an integer array and a target sum, return the pair of distinct indices whose values add up to target. Aim for single-pass O(n) time.',
    constraints: [
      'Exactly one valid pair exists for each test input.',
      'You may not use the same index twice.',
    ],
    hints: [
      'Store each visited value and its index inside an unordered_map.',
      'Before inserting nums[i], look up (target - nums[i]).',
    ],
    starterCode: `pair<int,int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int,int> seen;\n    for (int i = 0; i < nums.size(); ++i) {\n        int need = target - nums[i];\n        if (seen.count(need)) return {seen[need], i};\n        seen[nums[i]] = i;\n    }\n    return {-1, -1};\n}`,
    solutionPreview: `// Single-pass hash map lookup runs in O(n) average time and O(n) space.`,
    testCases: [
      { id: 't1', input: 'nums=[2,7,11,15], target=9', expected: '{0, 1}', explanation: '2 + 7 = 9' },
      { id: 't2', input: 'nums=[3,2,4], target=6', expected: '{1, 2}', explanation: '2 + 4 = 6' },
    ],
  },
  {
    id: 'ch-grade-stats',
    title: 'Safely Compute Average Rating',
    language: 'Java',
    difficulty: 'Intermediate',
    category: 'Validation',
    timeEstimate: '15 min',
    prompt: 'Write average(int[] values) that returns 0.0 for null or empty arrays, and otherwise returns a double representing the arithmetic mean.',
    constraints: [
      'Watch out for integer division truncating decimals.',
      'Guard against null input.',
    ],
    hints: [
      'Check if (values == null || values.length == 0) return 0.0;',
      'Cast sum to (double) before dividing.',
    ],
    starterCode: `public static double average(int[] values) {\n    if (values == null || values.length == 0) return 0.0;\n    long sum = 0;\n    for (int v : values) sum += v;\n    return (double) sum / values.length;\n}`,
    solutionPreview: `// Casting sum to double prevents integer division truncation.`,
    testCases: [
      { id: 't1', input: '[4, 5, 4]', expected: '4.333', explanation: '13.0 / 3' },
      { id: 't2', input: '[]', expected: '0.0', explanation: 'Empty guard returns 0.0' },
    ],
  },
];

export const QUIZ_DECKS: QuizDeck[] = [
  {
    id: 'quiz-py-basics',
    title: 'Python Control Flow & Data Types',
    topic: 'Foundations',
    language: 'Python',
    difficulty: 'Beginner',
    durationMin: 6,
    questions: [
      {
        id: 'q1',
        prompt: 'What does this expression evaluate to in Python 3?',
        code: '7 / 2',
        options: ['3', '3.5', '3.0', 'TypeError'],
        correctIndex: 1,
        explanation: 'Single slash `/` always performs true floating-point division in Python 3, returning 3.5. Floor division uses `//`.',
      },
      {
        id: 'q2',
        prompt: 'Why should you write `if not scores:` before `sum(scores) / len(scores)`?',
        options: [
          'It sorts the list automatically',
          'It avoids ZeroDivisionError when scores is empty',
          'It converts strings into integers',
          'It doubles execution speed',
        ],
        correctIndex: 1,
        explanation: 'When `scores` is empty, `len(scores)` is 0, so dividing raises a ZeroDivisionError unless guarded.',
      },
      {
        id: 'q3',
        prompt: 'Which output is printed by the following loop?',
        code: 'for i in range(1, 4):\n    print(i, end=" ")',
        options: ['1 2 3 4', '0 1 2 3', '1 2 3', '2 3 4'],
        correctIndex: 2,
        explanation: '`range(start, stop)` includes `start` (1) and stops strictly before `stop` (4).',
      },
    ],
  },
  {
    id: 'quiz-js-arrays',
    title: 'JavaScript Arrays & Immutability',
    topic: 'Data Structures',
    language: 'JavaScript',
    difficulty: 'Intermediate',
    durationMin: 5,
    questions: [
      {
        id: 'jq1',
        prompt: 'Which statement about `Array.prototype.map()` is true?',
        options: [
          'It mutates the original array in place',
          'It returns a new array of the same length',
          'It removes elements that return false',
          'It only works on numbers',
        ],
        correctIndex: 1,
        explanation: '`map()` transforms every element and always returns a brand-new array with identical length.',
      },
      {
        id: 'jq2',
        prompt: 'What is the value of `result`?',
        code: 'const nums = [40, 70, 90];\nconst result = nums.filter((n) => n >= 60).length;',
        options: ['1', '2', '3', '70'],
        correctIndex: 1,
        explanation: '70 and 90 satisfy `n >= 60`, so the filtered array has length 2.',
      },
    ],
  },
  {
    id: 'quiz-algo-complexity',
    title: 'Binary Search & Time Complexity',
    topic: 'Algorithms',
    language: 'C++',
    difficulty: 'Intermediate',
    durationMin: 6,
    questions: [
      {
        id: 'aq1',
        prompt: 'What precondition must hold for binary search to return accurate results?',
        options: [
          'All values must be positive',
          'The array length must be a power of two',
          'The input sequence must be sorted',
          'No duplicate values may exist anywhere in memory',
        ],
        correctIndex: 2,
        explanation: 'Discarding half the search space only works when elements are ordered.',
      },
      {
        id: 'aq2',
        prompt: 'Why is `left + (right - left) / 2` preferred over `(left + right) / 2`?',
        options: [
          'It uses fewer CPU registers',
          'It prevents signed integer overflow on very large indices',
          'It automatically handles unsorted arrays',
          'It skips negative values',
        ],
        correctIndex: 1,
        explanation: 'Subtracting first keeps intermediate values within bounds of `int`.',
      },
    ],
  },
];

export const INITIAL_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: 'Why Python guard clauses save debugging time',
    topic: 'Control Flow',
    language: 'Python',
    updatedAt: 'Today, 10:15 AM',
    content: 'Always validate edge inputs (empty lists, zero denominators, negative counts) at the top of a function.\n\nExample pattern:\nif not scores:\n    return 0.0, "No Data"\n\nReturning early keeps the main logic flat and easier to read during exams.',
  },
  {
    id: 'note-2',
    title: 'Binary search midpoint invariant',
    topic: 'Algorithms',
    language: 'C++',
    updatedAt: 'Yesterday',
    content: 'Remember three rules:\n1. Loop condition is left <= right (inclusive).\n2. Move left = mid + 1 and right = mid - 1 so the loop always shrinks.\n3. Compute mid = left + (right - left) / 2 to avoid overflow.',
  },
  {
    id: 'note-3',
    title: 'filter() vs map() quick rule',
    topic: 'Data Structures',
    language: 'JavaScript',
    updatedAt: '3 days ago',
    content: 'Use filter() when you want fewer items matching a condition.\nUse map() when you want the exact same number of items in a new shape.\nChain filter first so map does less work.',
  },
];

export const INITIAL_BOOKMARKS: BookmarkItem[] = [
  {
    id: 'bm-1',
    itemId: 'py-loops-iteration',
    type: 'lesson',
    title: 'For Loops, Ranges, and Accumulator Patterns',
    language: 'Python',
    subtitle: 'Control Flow · 18 min lesson',
    savedAt: 'Today',
  },
  {
    id: 'bm-2',
    itemId: 'ex-py-grade-calc',
    type: 'example',
    title: 'Average Grade Calculator with Threshold',
    language: 'Python',
    subtitle: '14 lines · Includes error-state preview',
    savedAt: 'Yesterday',
  },
  {
    id: 'bm-3',
    itemId: 'ex-cpp-binary-search',
    type: 'explanation',
    title: 'Iterative Binary Search',
    language: 'C++',
    subtitle: 'Line-by-line walkthrough · O(log n)',
    savedAt: '2 days ago',
  },
];

export const INITIAL_REVISION_CARDS: RevisionCard[] = [
  {
    id: 'rc-1',
    topic: 'Control Flow',
    language: 'Python',
    question: 'What happens if you divide by len(scores) when scores is an empty list?',
    codeSnippet: 'avg = sum([]) / len([])',
    answer: 'Python raises a ZeroDivisionError because len([]) evaluates to 0. Guard with `if not scores:` before dividing.',
    dueLabel: 'Due today',
  },
  {
    id: 'rc-2',
    topic: 'Algorithms',
    language: 'C++',
    question: 'In binary search, why do we update left = mid + 1 instead of left = mid?',
    answer: 'We already checked arr[mid] and confirmed it is not the target. Keeping mid in the active window risks an infinite loop when left and right are adjacent.',
    dueLabel: 'Due today',
  },
  {
    id: 'rc-3',
    topic: 'Data Structures',
    language: 'JavaScript',
    question: 'Does chaining .filter().map() modify the original array?',
    answer: 'No. Both filter() and map() allocate and return new arrays, leaving the source array intact.',
    dueLabel: 'Due today',
  },
  {
    id: 'rc-4',
    topic: 'Recursion',
    language: 'Python',
    question: 'What are the two essential parts of every terminating recursive function?',
    answer: 'A reachable base case that stops further calls, and a recursive step that strictly reduces the problem size toward that base case.',
    dueLabel: 'Review soon',
  },
  {
    id: 'rc-5',
    topic: 'OOP',
    language: 'Java',
    question: 'Why declare object fields as private instead of public?',
    answer: 'Private fields enforce encapsulation: callers must use methods that validate invariants (like preventing negative credit counts).',
    dueLabel: 'Review soon',
  },
];

export const INITIAL_ACHIEVEMENTS: Achievement[] = [
  { id: 'ac-1', title: 'First Trace Completed', category: 'Mastery', description: 'Walked through a complete line-by-line explanation from start to finish.', progress: 1, target: 1, unit: 'example', unlocked: true, unlockedDate: 'Dec 22, 2026' },
  { id: 'ac-2', title: 'Consistent Study Week', category: 'Consistency', description: 'Logged study activity on 5 consecutive days.', progress: 5, target: 5, unit: 'days', unlocked: true, unlockedDate: 'Dec 27, 2026' },
  { id: 'ac-3', title: 'Organized Thinker', category: 'Organization', description: 'Saved 3 or more structured study notes linked to topics.', progress: 3, target: 3, unit: 'notes', unlocked: true, unlockedDate: 'Dec 28, 2026' },
  { id: 'ac-4', title: 'Loop Specialist', category: 'Practice', description: 'Complete 4 guided coding challenges in any language.', progress: 2, target: 4, unit: 'challenges', unlocked: false },
  { id: 'ac-5', title: 'Quiz Precision', category: 'Mastery', description: 'Score 100% on 3 different topic quiz decks.', progress: 1, target: 3, unit: 'quizzes', unlocked: false },
  { id: 'ac-6', title: 'Visual Debugger', category: 'Practice', description: 'Step through 5 full visual execution simulations.', progress: 2, target: 5, unit: 'traces', unlocked: false },
];

export const ASSISTANT_THREADS: AssistantThread[] = [
  {
    id: 'th-1',
    title: 'Explain binary search off-by-one bug',
    topic: 'Algorithms',
    updatedAt: 'Today',
    messages: [
      {
        id: 'm1',
        role: 'user',
        content: 'Why did my binary search loop forever when the target was missing?',
        timestamp: '10:04 AM',
      },
      {
        id: 'm2',
        role: 'assistant',
        content: 'An infinite loop almost always happens when the search window stops shrinking. In binary search, leaving `mid` inside the next range keeps `left == right == mid` forever.',
        codeBlock: 'if arr[mid] < target:\n    left = mid + 1   # exclude mid\nelse:\n    right = mid - 1  # exclude mid',
        language: 'Python',
        bullets: [
          'Double-check your loop condition is `left <= right`.',
          'Always move past `mid` (+1 or -1) because `arr[mid]` was just tested.',
          'Return `-1` right after the loop terminates.',
        ],
        timestamp: '10:04 AM',
      },
    ],
  },
  {
    id: 'th-2',
    title: 'When to choose map vs for loop',
    topic: 'JavaScript',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'm3',
        role: 'user',
        content: 'Should I always replace for loops with map and filter in JavaScript?',
        timestamp: '4:18 PM',
      },
      {
        id: 'm4',
        role: 'assistant',
        content: 'No. Choose whichever makes intent clearest to the next reader. Use `map` and `filter` when deriving a new array without side effects, and use `for...of` when you need early `break`, `await`, or simple counting.',
        bullets: [
          'Use `filter()` to select a subset.',
          'Use `map()` to transform each item 1-to-1.',
          'Use `for...of` when exiting early or mutating external state.',
        ],
        timestamp: '4:18 PM',
      },
    ],
  },
];

export const WEEKLY_ACTIVITY = [
  { day: 'Mon', minutes: 35, lessons: 1 },
  { day: 'Tue', minutes: 50, lessons: 2 },
  { day: 'Wed', minutes: 28, lessons: 1 },
  { day: 'Thu', minutes: 62, lessons: 2 },
  { day: 'Fri', minutes: 44, lessons: 1 },
  { day: 'Sat', minutes: 55, lessons: 2 },
  { day: 'Sun', minutes: 30, lessons: 1 },
];

export const ASSISTANT_PRESET_PROMPTS: Record<string, { content: string; codeBlock?: string; language?: 'Python' | 'JavaScript'; bullets: string[] }> = {
  'Explain recursion with a simple analogy': {
    content: 'Think of looking up a word in a dictionary where every definition references a simpler word. You hold your finger on each open page until you reach a word you already know—that is your base case. Then you read back upward in reverse order.',
    codeBlock: 'def countdown(n):\n    if n == 0:        # Base case\n        return "Go!"\n    return countdown(n - 1)',
    language: 'Python',
    bullets: [
      'Base case: stops further calls.',
      'Recursive step: shrinks the input toward the base case.',
      'Call stack: remembers paused frames until they return.',
    ],
  },
  'Spot common beginner loop mistakes': {
    content: 'Three loop mistakes cause most early bugs: resetting accumulators inside the loop, off-by-one boundary tests, and modifying a list while iterating over it.',
    bullets: [
      'Initialize `total = 0` above the `for` header, never inside.',
      'Remember `range(0, n)` stops at `n - 1`.',
      'Build a new list or iterate over a copy when filtering items.',
    ],
  },
  'How do I plan a 30-minute study session?': {
    content: 'Split 30 minutes into three focused blocks so you practice recall instead of passive reading.',
    bullets: [
      '0–10 min: Read one concept lesson and bookmark key lines.',
      '10–22 min: Step through its matching example in the Line-by-Line view.',
      '22–30 min: Answer 2 revision cards and write a 3-line summary note.',
    ],
  },
};
