import "server-only";
import { Pool } from "pg";
import { readFileSync } from "node:fs";

/*
 * Pool은 DB 연결을 재사용하는 객체입니다.
 * pool.query()는 연결을 가져와 SQL을 실행한 뒤 풀에 반환합니다.
 * 모듈 수준에 한 번 만들고 요청마다 새 Pool을 만들지 않습니다.
 * max는 이 Pool에서 유지할 수 있는 최대 연결 개수입니다.
 */
const connectionString = process.env.DATABASE_URL;
const caPath = process.env.DATABASE_CA_PATH;
if (!connectionString || !caPath) {
  throw new Error("DATABASE_URL과 DATABASE_CA_PATH를 확인하세요.");
}

export const pool = new Pool({
  connectionString,
  ssl: {
    // Supabase CA로 서버 인증서를 검증합니다. 검증을 끄지 않습니다.
    rejectUnauthorized: true,
    ca: readFileSync(caPath, "utf8"),
  },
  max: 5,
  connectionTimeoutMillis: 10000,
});

// 사용하지 않는 연결에서 발생한 오류도 서버에서 처리합니다.
pool.on("error", (error) => console.error("DB pool 오류:", error.message));
