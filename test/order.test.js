import { describe, test, mock } from "node:test";
import { processOrder } from "../app.js";
import assert from "node:assert";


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

describe('Order feature', () => {
  test("that is process the order correctly", () => {
    // AAA
    // Arrange
    const mockedProcessPayment = mock.fn((amount) => {
        // don't call any api or No side-effects
        console.log("I am mocked...")
        return {id: '123', amount: amount};
    })

    // Act
    const expected = {id: '123', amount: 100};

    // A.K.A. SPY to check that fucniton is called
    assert.strictEqual(mockedProcessPayment.mock.callCount(), 0); // check for mockProcessPayment method called (logically is should be zero times) as this is not called yet intentionally.
    const result = processOrder({amount: 100}, {processPayment: mockedProcessPayment});

    // Assert
    assert.deepStrictEqual(expected, result);
    assert.strictEqual(mockedProcessPayment.mock.callCount(), 1);  // check for mockProcessPayment method called (logically is should be one time)

    const call = mockedProcessPayment.mock.calls[0];
    assert.deepStrictEqual(call.arguments, [100])

  })
})
