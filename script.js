/* ===================================================================
   AYUSH NAMBALLA / PORTFOLIO INTERACTIONS
   Real GitHub data, interactive project browser, live DSA sync
   =================================================================== */

const GITHUB_USER = "AYUSH0607-ux";
const DSA_REPO = "AYUSH0607-ux/dsa-leetcode-solutions";
const PY_REPO = "AYUSH0607-ux/python-mini-projects";
const EMAIL_ADDRESS = "namballaayus@gmail.com";

const PYTHON_PROJECTS = [
  {
    name: "Live Weather Desktop App",
    file: "weather app.py",
    category: "gui",
    catLabel: "GUI",
    stack: "PyQt5, Requests, OpenWeatherMap API",
    desc: "Fetches live city weather conditions and temperature from the OpenWeatherMap REST API with HTTP error handling inside a PyQt5 window."
  },
  {
    name: "Digital Clock",
    file: "Digital clock.py",
    category: "gui",
    catLabel: "GUI",
    stack: "PyQt5, QTimer, QDate",
    desc: "Live-updating desktop clock using a 1000ms QTimer with 12-hour formatting and current calendar date."
  },
  {
    name: "Stopwatch",
    file: "stop watch.py",
    category: "gui",
    catLabel: "GUI",
    stack: "PyQt5, QTimer",
    desc: "Real-time desktop stopwatch with 10ms timer resolution and Start, Stop, and Reset controls."
  },
  {
    name: "QR Code Generator",
    file: "Qr code Generator.py",
    category: "util",
    catLabel: "Utility",
    stack: "Python, qrcode, Pillow",
    desc: "Encodes text or URLs into scannable PNG QR codes saved directly to local storage."
  },
  {
    name: "Banking Program",
    file: "Banking Program.py",
    category: "util",
    catLabel: "Utility",
    stack: "Python 3.10+ match-case",
    desc: "Console banking simulator supporting deposits, withdrawals, balance checks, and overdraft validation."
  },
  {
    name: "To Do List",
    file: "To Do List.py",
    category: "util",
    catLabel: "Utility",
    stack: "Python, Lists, CRUD",
    desc: "Interactive CLI task manager to add, inspect, complete, and remove tasks with boundary checks."
  },
  {
    name: "Shopping Cart",
    file: "Shopping Cart.py",
    category: "util",
    catLabel: "Utility",
    stack: "Python, Dictionaries",
    desc: "Calculates multi-item cart totals using dictionary lookups, quantity multipliers, and itemized output."
  },
  {
    name: "Password Generator",
    file: "Password Generator.py",
    category: "util",
    catLabel: "Utility",
    stack: "Python, string, random",
    desc: "Generates random passwords combining uppercase, lowercase, digits, and punctuation characters."
  },
  {
    name: "Slot Machine",
    file: "Slot Machine.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, random, Loops",
    desc: "Console slot machine simulation with balance tracking, bet validation, and payout multipliers."
  },
  {
    name: "Rock Paper Scissors",
    file: "Rock Paper Scissors.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, Conditionals",
    desc: "Classic game against randomized computer choices with normalized input handling and replay loop."
  },
  {
    name: "Quiz App",
    file: "quiz.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, Lists, Scoring",
    desc: "Interactive multiple-choice quiz with immediate answer checks, score accumulation, and percentage results."
  },
  {
    name: "Number Guessing Game",
    file: "Number Guessing.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, random.randint",
    desc: "Random number guessing game with input validation, higher/lower feedback, and attempt counting."
  },
  {
    name: "Countdown Timer",
    file: "Timer.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, time.sleep",
    desc: "Console countdown timer formatting remaining seconds as zero-padded HH:MM:SS timestamps."
  },
  {
    name: "Calculator",
    file: "Calculator.py",
    category: "game",
    catLabel: "Game",
    stack: "Python, Arithmetic",
    desc: "Basic arithmetic calculator handling addition, subtraction, multiplication, and division with zero-division checks."
  }
];

let dsaProblems = [
  {
    "num": 1,
    "title": "Two Sum",
    "topic": "array",
    "path": "array/1.Two Sum"
  },
  {
    "num": 3,
    "title": "Longest Substring Without Repeating Characters",
    "topic": "String",
    "path": "String/3. Longest Substring Without Repeating Characters"
  },
  {
    "num": 4,
    "title": "Median of Two Sorted Arrays",
    "topic": "array",
    "path": "array/4.Median of Two Sorted Arrays"
  },
  {
    "num": 5,
    "title": "Longest Palindromic Substring",
    "topic": "String",
    "path": "String/5. Longest Palindromic Substring"
  },
  {
    "num": 6,
    "title": "Zigzag Conversion",
    "topic": "String",
    "path": "String/6. Zigzag Conversion"
  },
  {
    "num": 8,
    "title": "String to Integer (atoi)",
    "topic": "String",
    "path": "String/8. String to Integer (atoi)"
  },
  {
    "num": 11,
    "title": "Container With Most Water",
    "topic": "array",
    "path": "array/11.Container With Most Water"
  },
  {
    "num": 12,
    "title": "Integer to Roman",
    "topic": "String",
    "path": "String/12. Integer to Roman"
  },
  {
    "num": 14,
    "title": "Longest Common Prefix",
    "topic": "String",
    "path": "String/14. Longest Common Prefix"
  },
  {
    "num": 14,
    "title": "Longest Common Prefix",
    "topic": "array",
    "path": "array/14.Longest Common Prefix"
  },
  {
    "num": 15,
    "title": "3Sum",
    "topic": "array",
    "path": "array/15.3Sum"
  },
  {
    "num": 16,
    "title": "3Sum Closest",
    "topic": "array",
    "path": "array/16.3Sum Closest"
  },
  {
    "num": 18,
    "title": "4Sum",
    "topic": "array",
    "path": "array/18.4Sum"
  },
  {
    "num": 19,
    "title": "Remove Nth Node From End of List",
    "topic": "Linked List",
    "path": "Linked List/19. Remove Nth Node From End of List"
  },
  {
    "num": 20,
    "title": "Valid Parentheses",
    "topic": "String",
    "path": "String/20. Valid Parentheses"
  },
  {
    "num": 22,
    "title": "Generate Parentheses",
    "topic": "String",
    "path": "String/22. Generate Parentheses"
  },
  {
    "num": 26,
    "title": "Remove Duplicates from Sorted Array",
    "topic": "array",
    "path": "array/26.Remove Duplicates from Sorted Array"
  },
  {
    "num": 27,
    "title": "Remove Element",
    "topic": "array",
    "path": "array/27.Remove Element"
  },
  {
    "num": 28,
    "title": "Find the Index of the First Occurrence in a String",
    "topic": "String",
    "path": "String/28. Find the Index of the First Occurrence in a String"
  },
  {
    "num": 31,
    "title": "Next Permutation",
    "topic": "array",
    "path": "array/31.Next Permutation"
  },
  {
    "num": 33,
    "title": "Search in Rotated Sorted Array",
    "topic": "array",
    "path": "array/33. Search in Rotated Sorted Array"
  },
  {
    "num": 34,
    "title": "find-first-and-last-position-of-element-in-sorted-array",
    "topic": "array",
    "path": "array/34.find-first-and-last-position-of-element-in-sorted-array"
  },
  {
    "num": 35,
    "title": "Search Insert Position",
    "topic": "array",
    "path": "array/35. Search Insert Position"
  },
  {
    "num": 36,
    "title": "Valid Sudoku",
    "topic": "array",
    "path": "array/36. Valid Sudoku"
  },
  {
    "num": 41,
    "title": "First Missing Positive",
    "topic": "array",
    "path": "array/41.First Missing Positive"
  },
  {
    "num": 48,
    "title": "Rotate Image",
    "topic": "array",
    "path": "array/48.Rotate Image"
  },
  {
    "num": 49,
    "title": "Group Anagrams",
    "topic": "String",
    "path": "String/49. Group Anagrams"
  },
  {
    "num": 56,
    "title": "Merge Intervals",
    "topic": "array",
    "path": "array/56.Merge Intervals"
  },
  {
    "num": 57,
    "title": "Insert Interval",
    "topic": "array",
    "path": "array/57.Insert Interval"
  },
  {
    "num": 58,
    "title": "Length of Last Word",
    "topic": "String",
    "path": "String/58. Length of Last Word"
  },
  {
    "num": 71,
    "title": "Simplify Path",
    "topic": "String",
    "path": "String/71. Simplify Path"
  },
  {
    "num": 74,
    "title": "Search a 2D Matrix",
    "topic": "array",
    "path": "array/74. Search a 2D Matrix"
  },
  {
    "num": 75,
    "title": "Sort Colors",
    "topic": "array",
    "path": "array/75. Sort Colors"
  },
  {
    "num": 76,
    "title": "Minimum Window Substring",
    "topic": "String",
    "path": "String/76. Minimum Window Substring"
  },
  {
    "num": 80,
    "title": "Remove Duplicates From Sorted Array ii",
    "topic": "array",
    "path": "array/80.Remove Duplicates From Sorted Array ii"
  },
  {
    "num": 81,
    "title": "Search in Rotated Sorted Array II",
    "topic": "array",
    "path": "array/81. Search in Rotated Sorted Array II"
  },
  {
    "num": 88,
    "title": "Merge Sorted Array",
    "topic": "array",
    "path": "array/88.Merge Sorted Array"
  },
  {
    "num": 118,
    "title": "Pascals Triangle",
    "topic": "array",
    "path": "array/118.Pascals Triangle"
  },
  {
    "num": 119,
    "title": "Pascal's Triangle II",
    "topic": "array",
    "path": "array/119. Pascal's Triangle II"
  },
  {
    "num": 120,
    "title": "Triangle",
    "topic": "array",
    "path": "array/120. Triangle"
  },
  {
    "num": 121,
    "title": "Best Time To Buy And Sell Stock",
    "topic": "array",
    "path": "array/121.Best Time To Buy And Sell Stock"
  },
  {
    "num": 122,
    "title": "Best Time To Buy And Sell Stock II",
    "topic": "array",
    "path": "array/122.Best Time To Buy And Sell Stock II"
  },
  {
    "num": 125,
    "title": "Valid Palindrome",
    "topic": "String",
    "path": "String/125. Valid Palindrome"
  },
  {
    "num": 136,
    "title": "Single Number",
    "topic": "array",
    "path": "array/136.Single Number"
  },
  {
    "num": 137,
    "title": "Single Number ii",
    "topic": "array",
    "path": "array/137.Single Number ii"
  },
  {
    "num": 141,
    "title": "Linked List Cycle",
    "topic": "Linked List",
    "path": "Linked List/141. Linked List Cycle"
  },
  {
    "num": 142,
    "title": "Linked List Cycle II",
    "topic": "Linked List",
    "path": "Linked List/142. Linked List Cycle II"
  },
  {
    "num": 202,
    "title": "Happy Number",
    "topic": "Hashing",
    "path": "Hashing/202. Happy Number"
  },
  {
    "num": 205,
    "title": "Isomorphic Strings",
    "topic": "String",
    "path": "String/205. Isomorphic Strings"
  },
  {
    "num": 209,
    "title": "Minimum Size Subarray Sum",
    "topic": "array",
    "path": "array/209. Minimum Size Subarray Sum"
  },
  {
    "num": 234,
    "title": "Palindrome Linked List",
    "topic": "Linked List",
    "path": "Linked List/234. Palindrome Linked List"
  },
  {
    "num": 238,
    "title": "Product of Array Except Self",
    "topic": "array",
    "path": "array/238. Product of Array Except Self"
  },
  {
    "num": 242,
    "title": "Valid Anagram",
    "topic": "String",
    "path": "String/242. Valid Anagram"
  },
  {
    "num": 287,
    "title": "Find the Duplicate Number",
    "topic": "array",
    "path": "array/287. Find the Duplicate Number"
  },
  {
    "num": 290,
    "title": "Word Pattern",
    "topic": "String",
    "path": "String/290. Word Pattern"
  },
  {
    "num": 303,
    "title": "Range Sum Query - Immutable",
    "topic": "array",
    "path": "array/303. Range Sum Query - Immutable"
  },
  {
    "num": 344,
    "title": "Reverse String",
    "topic": "String",
    "path": "String/344. Reverse String"
  },
  {
    "num": 345,
    "title": "Reverse Vowels of a String",
    "topic": "String",
    "path": "String/345. Reverse Vowels of a String"
  },
  {
    "num": 383,
    "title": "Ransom Note",
    "topic": "String",
    "path": "String/383. Ransom Note"
  },
  {
    "num": 387,
    "title": "First Unique Character in a String",
    "topic": "String",
    "path": "String/387. First Unique Character in a String"
  },
  {
    "num": 392,
    "title": "Is Subsequence",
    "topic": "String",
    "path": "String/392. Is Subsequence"
  },
  {
    "num": 415,
    "title": "Add Strings",
    "topic": "String",
    "path": "String/415. Add Strings"
  },
  {
    "num": 424,
    "title": "Longest Repeating Character Replacement",
    "topic": "String",
    "path": "String/424. Longest Repeating Character Replacement"
  },
  {
    "num": 438,
    "title": "Find All Anagrams in a String",
    "topic": "String",
    "path": "String/438. Find All Anagrams in a String"
  },
  {
    "num": 459,
    "title": "Repeated Substring Pattern",
    "topic": "String",
    "path": "String/459. Repeated Substring Pattern"
  },
  {
    "num": 520,
    "title": "Detect Capital",
    "topic": "String",
    "path": "String/520. Detect Capital"
  },
  {
    "num": 523,
    "title": "Continuous Subarray Sum",
    "topic": "array",
    "path": "array/523. Continuous Subarray Sum"
  },
  {
    "num": 525,
    "title": "Contiguous Array",
    "topic": "array",
    "path": "array/525. Contiguous Array"
  },
  {
    "num": 541,
    "title": "Reverse String II",
    "topic": "String",
    "path": "String/541. Reverse String II"
  },
  {
    "num": 557,
    "title": "Reverse Words in a String III",
    "topic": "String",
    "path": "String/557. Reverse Words in a String III"
  },
  {
    "num": 560,
    "title": "Subarray Sum Equals K",
    "topic": "array",
    "path": "array/560. Subarray Sum Equals K"
  },
  {
    "num": 567,
    "title": "Permutation in String",
    "topic": "String",
    "path": "String/567. Permutation in String"
  },
  {
    "num": 643,
    "title": "Maximum Average Subarray I",
    "topic": "array",
    "path": "array/643. Maximum Average Subarray I"
  },
  {
    "num": 657,
    "title": "Robot Return to Origin",
    "topic": "String",
    "path": "String/657. Robot Return to Origin"
  },
  {
    "num": 709,
    "title": "To Lower Case",
    "topic": "String",
    "path": "String/709. To Lower Case"
  },
  {
    "num": 724,
    "title": "Find Pivot Index",
    "topic": "array",
    "path": "array/724. Find Pivot Index"
  },
  {
    "num": 771,
    "title": "Jewels and Stones",
    "topic": "String",
    "path": "String/771. Jewels and Stones"
  },
  {
    "num": 796,
    "title": "Rotate String",
    "topic": "String",
    "path": "String/796. Rotate String"
  },
  {
    "num": 844,
    "title": "Backspace String Compare",
    "topic": "String",
    "path": "String/844. Backspace String Compare"
  },
  {
    "num": 876,
    "title": "Middle of the Linked List",
    "topic": "Linked List",
    "path": "Linked List/876. Middle of the Linked List"
  },
  {
    "num": 881,
    "title": "Boats to Save People",
    "topic": "array",
    "path": "array/881. Boats to Save People"
  },
  {
    "num": 904,
    "title": "Fruit Into Baskets",
    "topic": "array",
    "path": "array/904. Fruit Into Baskets"
  },
  {
    "num": 930,
    "title": "Binary Subarrays With Sum",
    "topic": "array",
    "path": "array/930. Binary Subarrays With Sum"
  },
  {
    "num": 974,
    "title": "Subarray Sums Divisible by K",
    "topic": "array",
    "path": "array/974. Subarray Sums Divisible by K"
  },
  {
    "num": 984,
    "title": "String Without AAA or BBB",
    "topic": "String",
    "path": "String/984. String Without AAA or BBB"
  },
  {
    "num": 984,
    "title": "String Without AAA or BBB",
    "topic": "array",
    "path": "array/984. String Without AAA or BBB"
  },
  {
    "num": 1004,
    "title": "Max Consecutive Ones III",
    "topic": "array",
    "path": "array/1004. Max Consecutive Ones III"
  },
  {
    "num": 1071,
    "title": "Greatest Common Divisor of Strings",
    "topic": "String",
    "path": "String/1071. Greatest Common Divisor of Strings"
  },
  {
    "num": 1208,
    "title": "Get Equal Substrings Within Budget",
    "topic": "String",
    "path": "String/1208. Get Equal Substrings Within Budget"
  },
  {
    "num": 1314,
    "title": "Matrix Block Sum",
    "topic": "array",
    "path": "array/1314. Matrix Block Sum"
  },
  {
    "num": 1343,
    "title": "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold",
    "topic": "array",
    "path": "array/1343. Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold"
  },
  {
    "num": 1413,
    "title": "Minimum Value to Get Positive Step by Step Sum",
    "topic": "array",
    "path": "array/1413. Minimum Value to Get Positive Step by Step Sum"
  },
  {
    "num": 1456,
    "title": "Maximum Number of Vowels in a Substring of Given Length",
    "topic": "String",
    "path": "String/1456. Maximum Number of Vowels in a Substring of Given Length"
  },
  {
    "num": 1480,
    "title": "Running Sum of 1d Array",
    "topic": "array",
    "path": "array/1480. Running Sum of 1d Array"
  },
  {
    "num": 1493,
    "title": "Longest Subarray of 1's After Deleting One Element",
    "topic": "array",
    "path": "array/1493. Longest Subarray of 1's After Deleting One Element"
  },
  {
    "num": 1524,
    "title": "Number of Sub-arrays With Odd Sum",
    "topic": "array",
    "path": "array/1524. Number of Sub-arrays With Odd Sum"
  },
  {
    "num": 1588,
    "title": "Sum of All Odd Length Subarrays",
    "topic": "array",
    "path": "array/1588. Sum of All Odd Length Subarrays"
  },
  {
    "num": 1590,
    "title": "Make Sum Divisible by P",
    "topic": "array",
    "path": "array/1590. Make Sum Divisible by P"
  },
  {
    "num": 1662,
    "title": "Check If Two String Arrays are Equivalent",
    "topic": "String",
    "path": "String/1662. Check If Two String Arrays are Equivalent"
  },
  {
    "num": 1664,
    "title": "Ways to Make a Fair Array",
    "topic": "array",
    "path": "array/1664. Ways to Make a Fair Array"
  },
  {
    "num": 1685,
    "title": "Sum of Absolute Differences in a Sorted Array",
    "topic": "array",
    "path": "array/1685. Sum of Absolute Differences in a Sorted Array"
  },
  {
    "num": 1695,
    "title": "Maximum Erasure Value",
    "topic": "array",
    "path": "array/1695. Maximum Erasure Value"
  },
  {
    "num": 1732,
    "title": "Find the Highest Altitude",
    "topic": "array",
    "path": "array/1732. Find the Highest Altitude"
  },
  {
    "num": 1738,
    "title": "Find Kth Largest XOR Coordinate Value",
    "topic": "array",
    "path": "array/1738. Find Kth Largest XOR Coordinate Value"
  },
  {
    "num": 1876,
    "title": "Substrings of Size Three with Distinct Characters",
    "topic": "String",
    "path": "String/1876. Substrings of Size Three with Distinct Characters"
  },
  {
    "num": 1984,
    "title": "Minimum Difference Between Highest and Lowest of K Scores",
    "topic": "array",
    "path": "array/1984. Minimum Difference Between Highest and Lowest of K Scores"
  },
  {
    "num": 1991,
    "title": "Find the Middle Index in Array",
    "topic": "array",
    "path": "array/1991. Find the Middle Index in Array"
  },
  {
    "num": 2161,
    "title": "Partition Array According to Given Pivot",
    "topic": "array",
    "path": "array/2161. Partition Array According to Given Pivot"
  },
  {
    "num": 2270,
    "title": "Number of Ways to Split Array",
    "topic": "array",
    "path": "array/2270. Number of Ways to Split Array"
  },
  {
    "num": 2461,
    "title": "Maximum Sum of Distinct Subarrays With Length K",
    "topic": "array",
    "path": "array/2461. Maximum Sum of Distinct Subarrays With Length K"
  },
  {
    "num": 2485,
    "title": "Find the Pivot Integer",
    "topic": "Math",
    "path": "Math/2485. Find the Pivot Integer"
  },
  {
    "num": 2574,
    "title": "Left and Right Sum Differences",
    "topic": "array",
    "path": "array/2574. Left and Right Sum Differences"
  }
];

const TOPIC_ORDER = ["array", "String", "Linked List", "Hashing", "Math"];
const TOPIC_LABELS = {
  "array": "Array",
  "String": "String",
  "Linked List": "Linked List",
  "Hashing": "Hashing",
  "Math": "Math"
};

let currentPyCat = "all";
let selectedPyFile = PYTHON_PROJECTS[0].file;
let currentDsaTopic = "all";
let currentDsaQuery = "";
let showAllDsa = false;

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy",
    html: `
      <p>Effective date: December 25, 2026.</p>
      <h3>Information collected</h3>
      <p>This static portfolio site does not use tracking cookies, analytics scripts, or user accounts. Information you enter into the contact form (name, email, and message) is sent directly to ${EMAIL_ADDRESS} through FormSubmit solely so I can reply to your inquiry.</p>
      <h3>Third-party requests</h3>
      <p>Your browser loads web fonts from Google Fonts and, when you click Sync from GitHub, requests public repository metadata from the GitHub REST API (api.github.com).</p>
      <h3>Contact</h3>
      <p>For questions about any message you submitted, email <a href="mailto:${EMAIL_ADDRESS}" class="text-link">${EMAIL_ADDRESS}</a>.</p>
    `
  },
  terms: {
    title: "Terms of Use",
    html: `
      <p>Effective date: December 25, 2026.</p>
      <h3>Content and code</h3>
      <p>All portfolio text, layout, and custom code belong to Ayush Namballa unless otherwise stated. Public project repositories linked from this site are governed by their respective GitHub repository contents.</p>
      <h3>Accuracy</h3>
      <p>Project counts and repository metadata are kept accurate to the public GitHub profile (${GITHUB_USER}) and may be refreshed live from the GitHub API.</p>
      <h3>No warranty</h3>
      <p>This website is provided as is for informational and portfolio purposes without warranties of any kind.</p>
    `
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initLiveClock();
  initMobileMenu();
  initScrollSpy();
  initCollapsiblePanels();
  initPythonExplorer();
  renderTopicChart();
  initDsaIndex();
  initCopyEmail();
  initContactForm();
  initLegalModal();
  initGithubSyncButton();
});

function initCurrentYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = String(new Date().getFullYear());
}

function initLiveClock() {
  const el = document.getElementById("liveClock");
  if (!el) return;

  function tick() {
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `${formatted} IST`;
    } catch {
      const d = new Date();
      el.textContent = d.toTimeString().slice(0, 8);
    }
  }

  tick();
  setInterval(tick, 1000);
}

function initMobileMenu() {
  const btn = document.getElementById("menuToggle");
  const nav = document.getElementById("siteNav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "Menu";
    });
  });
}

function initScrollSpy() {
  const links = document.querySelectorAll(".site-nav a[href^='#']");
  const sections = document.querySelectorAll("main section[id]");
  if (!links.length || !sections.length) return;

  function update() {
    const y = window.scrollY + 120;
    let activeId = "";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
        activeId = sec.id;
      }
    });
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
    });
  }

  window.addEventListener("scroll", update, { passive: true });
  update();
}

/* Collapsible Project Panels (closed by default, open on button click) */
function initCollapsiblePanels() {
  const toggleProjectsBtn = document.getElementById("toggleProjectsBtn");
  const projectsPanel = document.getElementById("projectsPanel");
  const toggleDsaPanelBtn = document.getElementById("toggleDsaPanelBtn");
  const dsaPanel = document.getElementById("dsaPanel");
  const jumpToDsaLink = document.getElementById("jumpToDsaLink");

  if (toggleProjectsBtn && projectsPanel) {
    toggleProjectsBtn.addEventListener("click", () => {
      const willOpen = projectsPanel.hidden;
      projectsPanel.hidden = !willOpen;
      toggleProjectsBtn.setAttribute("aria-expanded", String(willOpen));
      toggleProjectsBtn.textContent = willOpen ? "Hide projects" : "Show projects";
    });
  }

  if (toggleDsaPanelBtn && dsaPanel) {
    toggleDsaPanelBtn.addEventListener("click", () => {
      const willOpen = dsaPanel.hidden;
      dsaPanel.hidden = !willOpen;
      toggleDsaPanelBtn.setAttribute("aria-expanded", String(willOpen));
      toggleDsaPanelBtn.textContent = willOpen ? "Hide solutions" : `Show ${dsaProblems.length} solutions`;
    });
  }

  if (jumpToDsaLink && dsaPanel && toggleDsaPanelBtn) {
    jumpToDsaLink.addEventListener("click", () => {
      if (dsaPanel.hidden) {
        dsaPanel.hidden = false;
        toggleDsaPanelBtn.setAttribute("aria-expanded", "true");
        toggleDsaPanelBtn.textContent = "Hide solutions";
      }
    });
  }

  document.querySelectorAll("[data-toggle-target]").forEach((btn) => {
    const targetId = btn.getAttribute("data-toggle-target");
    const panel = targetId ? document.getElementById(targetId) : null;
    if (!panel) return;
    const showLabel = btn.getAttribute("data-show-label") || "Show";
    const hideLabel = btn.getAttribute("data-hide-label") || "Hide";

    btn.addEventListener("click", () => {
      const willOpen = panel.hidden;
      panel.hidden = !willOpen;
      btn.setAttribute("aria-expanded", String(willOpen));
      btn.textContent = willOpen ? hideLabel : showLabel;
    });
  });
}

/* Python Mini-Projects Interactive Explorer */
function initPythonExplorer() {
  const tabs = document.querySelectorAll("[data-pycat]");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentPyCat = tab.getAttribute("data-pycat") || "all";
      tabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      const visible = getFilteredPython();
      if (visible.length && !visible.some((p) => p.file === selectedPyFile)) {
        selectedPyFile = visible[0].file;
      }
      renderPythonExplorer();
    });
  });

  renderPythonExplorer();
}

function getFilteredPython() {
  if (currentPyCat === "all") return PYTHON_PROJECTS;
  return PYTHON_PROJECTS.filter((p) => p.category === currentPyCat);
}

function renderPythonExplorer() {
  const listEl = document.getElementById("pythonFileList");
  const detailEl = document.getElementById("pythonFileDetail");
  if (!listEl || !detailEl) return;

  const items = getFilteredPython();
  listEl.innerHTML = items.map((p) => `
    <li class="file-item">
      <button type="button" data-file="${escapeAttr(p.file)}" class="${p.file === selectedPyFile ? "active" : ""}">
        <span class="mono">${escapeHtml(p.file)}</span>
        <span class="file-cat">${escapeHtml(p.catLabel)}</span>
      </button>
    </li>
  `).join("");

  listEl.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPyFile = btn.getAttribute("data-file") || "";
      renderPythonExplorer();
    });
  });

  const active = items.find((p) => p.file === selectedPyFile) || items[0];
  if (!active) return;

  const blobUrl = `https://github.com/${PY_REPO}/blob/main/${encodeURIComponent(active.file)}`;
  detailEl.innerHTML = `
    <div class="file-detail-head">
      <span class="file-detail-title">${escapeHtml(active.name)}</span>
      <span class="mono muted">${escapeHtml(active.file)}</span>
    </div>
    <p class="file-detail-desc">${escapeHtml(active.desc)}</p>
    <div class="file-detail-meta">
      <span class="mono muted">${escapeHtml(active.stack)}</span>
      <a href="${blobUrl}" target="_blank" rel="noopener noreferrer" class="text-link">Open on GitHub</a>
    </div>
  `;
}

/* Topic Distribution Bar Chart */
function renderTopicChart() {
  const container = document.getElementById("topicBarChart");
  if (!container) return;

  const counts = {};
  dsaProblems.forEach((p) => {
    counts[p.topic] = (counts[p.topic] || 0) + 1;
  });

  const maxCount = Math.max(1, ...Object.values(counts));
  const topics = [...new Set([...TOPIC_ORDER, ...Object.keys(counts)])].filter((t) => counts[t] > 0);

  container.innerHTML = topics.map((topic) => {
    const count = counts[topic] || 0;
    const pct = Math.max(2, Math.round((count / maxCount) * 100));
    const label = TOPIC_LABELS[topic] || topic;
    return `
      <div class="bar-row">
        <span class="bar-name">${escapeHtml(label)}</span>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="bar-count">${count}</span>
      </div>
    `;
  }).join("");
}

/* DSA Searchable Table */
function initDsaIndex() {
  const searchInput = document.getElementById("dsaSearch");
  const topicTabs = document.querySelectorAll("#dsaTopicTabs .seg-tab");
  const toggleBtn = document.getElementById("toggleAllDsaBtn");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      currentDsaQuery = searchInput.value.trim().toLowerCase();
      renderDsaTable();
    });
  }

  topicTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      currentDsaTopic = tab.getAttribute("data-topic") || "all";
      topicTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle("active", isActive);
        t.setAttribute("aria-selected", String(isActive));
      });
      renderDsaTable();
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      showAllDsa = !showAllDsa;
      renderDsaTable();
    });
  }

  renderDsaTable();
}

function getFilteredDsa() {
  return dsaProblems.filter((p) => {
    const topicMatch = currentDsaTopic === "all" || p.topic === currentDsaTopic;
    if (!topicMatch) return false;
    if (!currentDsaQuery) return true;
    const haystack = `${p.num} ${p.title} ${p.topic} ${p.path}`.toLowerCase();
    return haystack.includes(currentDsaQuery);
  });
}

function renderDsaTable() {
  const tbody = document.getElementById("dsaTableBody");
  const countEl = document.getElementById("dsaResultCount");
  const uniqueEl = document.getElementById("dsaUniqueNote");
  const toggleBtn = document.getElementById("toggleAllDsaBtn");
  if (!tbody) return;

  const filtered = getFilteredDsa();
  const limit = showAllDsa || currentDsaQuery || currentDsaTopic !== "all" ? filtered.length : 24;
  const visible = filtered.slice(0, limit);

  if (countEl) {
    countEl.textContent = `Showing ${visible.length} of ${filtered.length} files`;
  }

  if (uniqueEl) {
    const uniqueCount = new Set(dsaProblems.map((p) => p.num).filter((n) => n > 0)).size;
    uniqueEl.textContent = `${uniqueCount} unique problems`;
  }

  if (toggleBtn) {
    if (currentDsaQuery || currentDsaTopic !== "all" || filtered.length <= 24) {
      toggleBtn.style.display = "none";
    } else {
      toggleBtn.style.display = "inline-flex";
      toggleBtn.textContent = showAllDsa ? "Show first 24 files" : `Show all ${filtered.length} files`;
    }
  }

  if (!visible.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty-cell">No matching solution files found.</td></tr>`;
    return;
  }

  tbody.innerHTML = visible.map((p) => {
    const encodedPath = p.path.split("/").map(encodeURIComponent).join("/");
    const url = `https://github.com/${DSA_REPO}/blob/main/${encodedPath}`;
    const label = TOPIC_LABELS[p.topic] || p.topic;
    return `
      <tr>
        <td class="col-num">${p.num || "-"}</td>
        <td>${escapeHtml(p.title)}</td>
        <td class="col-topic">${escapeHtml(label)}</td>
        <td class="col-link"><a href="${url}" target="_blank" rel="noopener noreferrer" class="text-link">View</a></td>
      </tr>
    `;
  }).join("");
}

function renderDsaSkeleton(rows = 6) {
  const tbody = document.getElementById("dsaTableBody");
  if (!tbody) return;
  let html = "";
  for (let i = 0; i < rows; i++) {
    html += `
      <tr aria-hidden="true">
        <td class="col-num"><span class="skeleton-line skeleton-short"></span></td>
        <td><span class="skeleton-line skeleton-long"></span></td>
        <td class="col-topic"><span class="skeleton-line skeleton-med"></span></td>
        <td class="col-link"><span class="skeleton-line skeleton-short" style="margin-left:auto;"></span></td>
      </tr>
    `;
  }
  tbody.innerHTML = html;
}

/* Live GitHub API Sync with Skeleton Loading State */
function initGithubSyncButton() {
  const btn = document.getElementById("refreshGithubBtn");
  if (!btn) return;
  btn.addEventListener("click", () => syncFromGithub(btn));
}

async function syncFromGithub(btn) {
  const statusEl = document.getElementById("syncStatus");
  const lastPushEl = document.getElementById("dsaLastPush");
  const dsaPanel = document.getElementById("dsaPanel");
  const toggleDsaPanelBtn = document.getElementById("toggleDsaPanelBtn");
  if (dsaPanel && dsaPanel.hidden) {
    dsaPanel.hidden = false;
    if (toggleDsaPanelBtn) {
      toggleDsaPanelBtn.setAttribute("aria-expanded", "true");
      toggleDsaPanelBtn.textContent = "Hide solutions";
    }
  }
  btn.disabled = true;
  btn.textContent = "Syncing...";
  if (statusEl) statusEl.textContent = "Syncing from GitHub";
  renderDsaSkeleton(8);

  try {
    const [userRes, repoRes, treeRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/repos/${DSA_REPO}`),
      fetch(`https://api.github.com/repos/${DSA_REPO}/git/trees/main?recursive=1`)
    ]);

    if (!userRes.ok || !repoRes.ok || !treeRes.ok) {
      throw new Error("GitHub API rate limit or network error");
    }

    const userData = await userRes.json();
    const repoData = await repoRes.json();
    const treeData = await treeRes.json();

    const parsed = (treeData.tree || [])
      .filter((item) => item.type === "blob" && item.path.includes("/"))
      .map((item) => {
        const idx = item.path.indexOf("/");
        const topic = item.path.slice(0, idx);
        const fname = item.path.slice(idx + 1);
        const m = fname.match(/^(\d+)\s*\.\s*(.+)$/);
        return {
          num: m ? parseInt(m[1], 10) : 0,
          title: m ? m[2].trim() : fname,
          topic,
          path: item.path
        };
      })
      .sort((a, b) => (a.num - b.num) || a.topic.localeCompare(b.topic));

    if (parsed.length) {
      dsaProblems = parsed;
      const uniqueCount = new Set(parsed.map((p) => p.num).filter((n) => n > 0)).size;
      setText("metricUnique", uniqueCount);
      setText("metricFiles", parsed.length);
    }

    if (typeof userData.public_repos === "number") {
      setText("metricRepos", userData.public_repos);
    }

    if (repoData.pushed_at && lastPushEl) {
      const dt = new Date(repoData.pushed_at);
      lastPushEl.textContent = dt.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
      });
    }

    renderTopicChart();
    renderDsaTable();
    if (statusEl) statusEl.textContent = "Live from GitHub API";
    showToast("Synced latest data from GitHub.");
  } catch (err) {
    renderDsaTable();
    if (statusEl) statusEl.textContent = "Using saved snapshot";
    showToast("Could not reach GitHub API. Showing saved snapshot.");
  } finally {
    btn.disabled = false;
    btn.textContent = "Sync from GitHub";
  }
}

/* Clipboard Copy */
function initCopyEmail() {
  const btn = document.getElementById("copyEmailBtn");
  const emailEl = document.getElementById("emailDisplay");
  if (!btn || !emailEl) return;

  btn.addEventListener("click", async () => {
    const email = emailEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied";
      showToast("Email copied to clipboard.");
      setTimeout(() => { btn.textContent = "Copy"; }, 1800);
    } catch {
      showToast(`Email: ${email}`);
    }
  });
}

/* Contact Form */
function initContactForm() {
  const form = document.getElementById("contactForm");
  const statusEl = document.getElementById("formStatusMsg");
  const submitBtn = document.getElementById("submitBtn");
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    statusEl.className = "form-status mono";
    statusEl.textContent = "";

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL_ADDRESS}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      statusEl.className = "form-status mono success";
      statusEl.textContent = "Message sent. I will reply soon.";
      showToast("Message sent successfully.");
    } catch {
      statusEl.className = "form-status mono error";
      statusEl.textContent = `Could not send automatically. Please email ${EMAIL_ADDRESS}.`;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });
}

/* Legal Modal (Privacy Policy & Terms of Use) */
function initLegalModal() {
  const modal = document.getElementById("legalModal");
  const titleEl = document.getElementById("legalModalTitle");
  const bodyEl = document.getElementById("legalModalBody");
  const closeBtn = document.getElementById("legalModalClose");
  if (!modal || !titleEl || !bodyEl || !closeBtn) return;

  function openLegal(key) {
    const entry = LEGAL_CONTENT[key];
    if (!entry) return;
    titleEl.textContent = entry.title;
    bodyEl.innerHTML = entry.html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLegal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-legal]").forEach((trigger) => {
    trigger.addEventListener("click", () => openLegal(trigger.getAttribute("data-legal")));
  });

  closeBtn.addEventListener("click", closeLegal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLegal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeLegal();
  });
}

/* Helpers */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = String(value);
}

function showToast(msg) {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  region.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}
