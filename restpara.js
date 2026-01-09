// restpara.js

function testParam(...params) {
  console.log(params[2])
  console.log(...params)
}
const arr = [12,3,45,6]
const spreadedArr = [...arr]
console.log(spreadedArr)
testParam(2,3,4,5,'string')