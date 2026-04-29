### insertAdjacentElement(position, element)

> innerHTML vs textContent - textContent returns the text itself, while innerHTML returns the new html

## Data transformations with map, filter and reduce

### Map
Similar to forEach, but it creates a brand new array based on the original array

working:
takes an array, loop over it, at each element it applies a callback function on each element

### Filter
filter out the element based on the specified condition, and returns a new array with the filtered out elements


### Reduce
reduce boils (reduces) all array elements down to one single value
(snowball effect)

Takes a callback function where the first parameter is the accumulator, second is the initial value of the accumulator

![alt text](image.png)


> Note - A side effect in forEach (or in any function) means: The code changes something outside itself, instead of just computing and returning a value.
