import pkg from "pg";

const { Pool } = pkg;

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "student_db",
  password: "asdf1234",
  port: 5432,
});

export default pool;
