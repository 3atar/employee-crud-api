import { Pool } from "pg";

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "company_db",
    password: "Atar2007",
    port: 5432,
});

export default pool;