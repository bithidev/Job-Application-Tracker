### 1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?
Ans: Difference between getElementById, getElementsByClassName, querySelector, querySelectorAll
1. getElementById selects one element by ID.
2. getElementsByClassName selects multiple elements and returns HTMLCollection.
3. querySelector selects the first matching CSS selector.
4. querySelectorAll selects all matching CSS selectors and returns NodeList.

### 2. How do you create and insert a new element into the DOM?
Ans: Use document.createElement(), set content, then append using appendChild() or append().

### 3. What is Event Bubbling? And how does it work?
Ans: Event starts from target element and bubbles upward to parent elements.

### 4. What is Event Delegation in JavaScript? Why is it useful?
Ans: Attach event listener to parent instead of multiple children. It improves performance and works for dynamic elements.

### 5. What is the difference between preventDefault() and stopPropagation() methods?
Ans: preventDefault vs stopPropagation
1. preventDefault stops default browser behavior.
2. stopPropagation stops event from bubbling to parent.
