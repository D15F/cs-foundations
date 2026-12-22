# Answers

Write each prediction before you run `snippets.js`. Then fill in the actual output and why.

## 1

**Prediction:**
[true, false, true, false]

**Actual output:** [true, false, true, false]

**Why:** "==" are treated as loose comparison, it only compares the values and not the type while "===" is used as strict comparison which checks both value and type. With "0", it converts its value to 0 which also reflects false as a boolean. I am not sure if it converts it to a number before its comparison or if it doesn't make a difference as a string.

## 2

**Prediction:** [true, false, true, false]

**Actual output:** [true, false, true, false]

**Why:** I was not sure if null's value is loosely equal to undefined but now I know that their value are equal but their types are different. Then 0 value as a boolean is treated as false while it's type is still a number that's why it satisfies the loose comparison but not strict comparison. 

## 3

**Prediction:** "81", 7, 0, 12, 0

**Actual output:** ["81", 7, 0, NaN, "null"]

**Why:** When you have a string and number as operands and "+" as a operator, it is treated as string concatenation, any other operator compares the operands to numbers and evaluate as expected. "" converts to false and false as a number is 0, I had strings with non numbers logic misunderstood, I thought it converted until it met the non digit characters so "12px" -> 12, but it seems that if there exists any other characters besides " ", escape, and tab characters or digits it gets converted to NaN. I read the last input wrong, I thought it was Number(null), but now I have a better understanding that null has its own type and value.

## 4

**Prediction:** [1, "0", "false"]

**Actual output:** [1, "0", "false"]

**Why:** 1 is a truthy value, any string with a character is treated as truth, even if it contains falsy values. Empty objects and the reserved keywords (false, null, undefined, NaN) are treated as falsy.
updated understanding: all empty objects and arrayrs are treated as true

## 5

**Prediction:** [true, false, true, false, true]

**Actual output:** [true, true, true, true, false]

**Why:** Empty objects are considered falsy, not sure why [] == ![] is true if !negated the value of things, is it that it is only treated as negation if it prefixes "=="? strings with no characters are treated as falsy and vice versa. Space characters are treated as falsy, and null is its own type and value.
new understanding: empty objects are true
[] -> true
![] -> !true -> false
[] == false
prediction: true
1. false is converted to a number which is 0
2. when == compares an object to a non object, it is converted to a primitive, [].toString() is "" (in this example, [] is the non object correct?)
3. "" converted to a number is 0
4. 0 == 0 is true

Boolean([])
empty arrays are truthy so [] converts to true
