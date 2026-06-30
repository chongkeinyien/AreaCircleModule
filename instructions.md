**Objective:** Create a simple program that calculates the area of different shapes using the concept of modules.

## Steps
1. Create a file named `shapes.js` and define three functions in it, named `areaOfCircle`, `areaOfRectangle`, and `areaOfTriangle`. These functions will calculate the area of respective shapes based on the input parameters.

```javascript
// shapes.js
function areaOfCircle(radius) {
  return Math.PI * radius * radius;
}

function areaOfRectangle(length, width) {
  return length * width;
}

function areaOfTriangle(base, height) {
  return 0.5 * base * height;
}

module.exports = {areaOfCircle, areaOfRectangle, areaOfTriangle};
```

2. Create the `index.js` file, and import the functions from `shapes.js`.

```javascript
// index.js
const {areaOfCircle, areaOfRectangle, areaOfTriangle} = require('./shapes');
```

3. In `index.js`, use the imported functions to calculate the area of different shapes by passing the required parameters.

```javascript
const circleArea = areaOfCircle(5);
const rectangleArea = areaOfRectangle(10, 20);
const triangleArea = areaOfTriangle(6, 8);
```

4. Use template literals with `console.log` to output the calculated areas.

```javascript
console.log(`Area of circle: ${circleArea}`);
console.log(`Area of rectangle: ${rectangleArea}`);
console.log(`Area of triangle: ${triangleArea}`);
```

5. Now run the program (`index.js`) and see the output.

Output:

```
Area of circle: 78.53981633974483
Area of rectangle: 200
Area of triangle: 24
```

<details>
<summary>Full Code</summary>

Here is the code for `shapes.js`:

```javascript
function areaOfCircle(radius) {
  return Math.PI * radius * radius;
}

function areaOfRectangle(length, width) {
  return length * width;
}

function areaOfTriangle(base, height) {
  return 0.5 * base * height;
}

module.exports = {areaOfCircle, areaOfRectangle, areaOfTriangle};
```

And here is the code for `index.js`:

```javascript
const {areaOfCircle, areaOfRectangle, areaOfTriangle} = require('./shapes');

const circleArea = areaOfCircle(5);
const rectangleArea = areaOfRectangle(10, 20);
const triangleArea = areaOfTriangle(6, 8);

console.log(`Area of circle: ${circleArea}`);
console.log(`Area of rectangle: ${rectangleArea}`);
console.log(`Area of triangle: ${triangleArea}`);
```
</details>