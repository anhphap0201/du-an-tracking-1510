// Kiem thu ham findUser va chong SQL Injection
const assert = require('assert');
const { findUser } = require('./userService');

const mockDb = {
  calls: [],
  execute(sql, params) {
    this.calls.push({ sql, params });
    return { rows: [] };
  }
};

findUser(mockDb, "admin");
assert.strictEqual(mockDb.calls[0].sql, "SELECT * FROM users WHERE username = ?");
assert.deepStrictEqual(mockDb.calls[0].params, ["admin"]);

const maliciousInput = "' OR '1'='1";
findUser(mockDb, maliciousInput);
assert.strictEqual(mockDb.calls[1].sql, "SELECT * FROM users WHERE username = ?");
assert.deepStrictEqual(mockDb.calls[1].params, [maliciousInput]);

console.log("PASS: findUser su dung Parameterized Query an toan.");
