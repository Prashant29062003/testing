import { describe, test, it } from "node:test";
import assert from "node:assert";
import { fetchData } from "../app.js";

describe("User feature", () => {
    it("fethes the data from server", (t) => {
        const data = fetchData(1);

        // to check this we have to use assert for every data in that object like
        // assert.strictEqual(data.id, 1)
        // assert.strictEqual(data.name, 'Prashant Kumar')
        // assert.strictEqual(data.roles, ['user', 'admin'])
        // ...

        // BUT this way it becomes so difficult to check the individual data from object
        // So, we use snapshots which introduces in Node vs. = 23 to compareand check the data

        
        t.assert.snapshot(data);


    })
})