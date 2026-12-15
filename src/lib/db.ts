import { Pool } from "pg";
import { DB_USERNAME, DB_PASSWORD, DB_HOST, DB_PORT, DB_NAME } from "$app/env/private";

const db = new Pool({
	user: DB_USERNAME,
	password: DB_PASSWORD,
	host: DB_HOST || "localhost",
	port: Number(DB_PORT) || 5432,
	database: DB_NAME || "edenculverdb",
});

export default db;
