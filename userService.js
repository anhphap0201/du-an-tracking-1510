// Dich vu truy van nguoi dung (chua loi SQL Injection de thuc hanh review)
function findUser(db, query) {
  const sql = "SELECT * FROM users WHERE username = '" + query + "'";
  return db.execute(sql);
}

module.exports = { findUser };
