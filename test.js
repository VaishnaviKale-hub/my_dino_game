const d = require("./dino");

const testData = [
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 370, y: 200, width: 32, height: 48 },
    title: "Left collision",
    expectedResult: true,
  },
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 430, y: 200, width: 32, height: 48 },
    title: "Right collision",
    expectedResult: true,
  },
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 400, y: 240, width: 32, height: 48 },
    title: "top collision",
    expectedResult: true,
  },
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 370, y: 160, width: 32, height: 48 },
    title: "top left corner collision",
    expectedResult: true,
  },
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 430, y: 160, width: 32, height: 48 },
    title: "top right corner collision",
    expectedResult: true,
  },
  {
    rec1: { x: 400, y: 200, width: 32, height: 48 },
    rec2: { x: 600, y: 200, width: 32, height: 48 },
    title: "No collision",
    expectedResult: false,
  },
];

for (const obs in testData) {
  test(
    d.checkCollisionRecs(testData[obs].rec1, testData[obs].rec2),
    testData[obs].expectedResult,
    testData[obs].title,
  );
}

function test(result, expected, title) {
  if (result === expected) {
    console.log("✅ Passed: ", title);
  } else {
    console.log("❌ Failed");
    console.log("Expected:", expected);
    console.log("Received:", result);
  }
}

/* for (const obs in testData) {
  testFn(
    d.areOverlapping(testData[obs].rec1, testData[obs].rec2),
    testData[obs].expectedResult,
    testData[obs].title,
  );
}

function testFn(result, expected, title) {
  const isPassed = result === expected;
  const statusSymbol = isPassed ? "✅" : "❌";
  const message = isPassed
    ? ""
    : "\nExpected: " + expected + "\nReceived: " + result;
  console.log(statusSymbol + title, message);
} */

//expected resultc
// true
// true
// true
// true
// true
// flase
