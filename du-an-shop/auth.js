// Module xac thuc da duoc refactor theo review
function login(username, password) {
  const secretKey = process.env.JWT_SECRET || "default-secret-key";
  if (username === "admin" && password === "admin123") {
    return { success: true, token: secretKey };
  }
  return { success: false, message: "Sai thong tin" };
}

module.exports = { login };
