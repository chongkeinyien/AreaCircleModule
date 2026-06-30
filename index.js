// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const {areaOfCircle,areaOfRectangle,areaOfTriangle} = require("./shape")

console.log(areaOfCircle(5))
console.log(areaOfRectangle(10,20))
console.log(areaOfTriangle(6,8))


