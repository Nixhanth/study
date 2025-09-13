import jwt from "jsonwebtoken";

const token = jwt.sign({ id: 1, name: "Srinika" }, "testkey", {
  expiresIn: "2s",
});

console.log("Token :", token);

const expiredToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MSwibmFtZSI6IlNyaW5pa2EiLCJpYXQiOjE3NDk4NzY1MDYsImV4cCI6MTc0OTg3NjUwOH0.YLhzYSs4OXyQ4tY9V9KcV40FPngxiDNUqKlDzqf7v-E";

try {
  const data = jwt.verify(expiredToken, "testkey");
  console.log("Decoded :", data);
} catch (e) {
  console.log("Token Expired...!");
}
