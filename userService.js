// Dich vu truy van nguoi dung da khac phuc SQL Injection bang Parameterized Query
function findUser(db, query) {
  const sql = "SELECT * FROM users WHERE username = ?";
  return db.execute(sql, [query]);
}

module.exports = { findUser };
