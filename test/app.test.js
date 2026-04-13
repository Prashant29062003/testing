import { describe, suite, test } from "node:test";
import assert from "node:assert";
import { greet, greetInGerman } from "../app.js";

// 1. unit tests
test("greet retrun the correct greeting", () => {
  /*
   **
   * AAA
   * Arrange
   * Act
   * Asert
   **
   */

  // Arrange
  const expected = "Hello, World!";

  // Act ==> or call the function
  const actual = greet("World");

  // Assert
  assert.strictEqual(actual, expected);
});

test("german greet retruns the german greetings", () => {
  const expected = "Hallo, leute!";

  const actual = greetInGerman("leute");

  assert.strictEqual(actual, expected);
});

// 2. test suite ==> A.K.A. Gouped testing i.e. multiple unti tests in one group like above two are in one go...
// suite("Greeting function", () => {   
describe("Greeting function", () => {   // we can do both suite OR describe (this is alias for suite)
  test("greet retrun the correct greeting", () => {
    /*
     **
     * AAA
     * Arrange
     * Act
     * Asert
     **
     */

    // Arrange
    const expected = "Hello, World!";

    // Act ==> or call the function
    const actual = greet("World");

    // Assert
    assert.strictEqual(actual, expected);
  });

  test("german greet retruns the german greetings", () => {
    const expected = "Hallo, leute!";

    const actual = greetInGerman("leute");

    assert.strictEqual(actual, expected);
  });
});


// 3. Mocking
/*
**
func processOrder(data) {
    _ _ _ _ _ _
    processPayment(); // fake version (retruns mock data as real fucntion retruns)

    // when we try to call another third pary API OR creating any query in DB or doing any side-effects we have to use mock data to test this function to data which this function returns like payment data

    // And we don't want any side-effect in unit test as unit testing has fundamental principle i.e. do testing in isolation(test)
}
**
*/
