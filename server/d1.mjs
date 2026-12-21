// Minimal Cloudflare D1-compatible API over plain SQLite.
// Driver: node:sqlite (Node >= 22.13) with better-sqlite3 as fallback.
import fs from "node:fs";
import path from "node:path";

const norm = v => (v === undefined ? null : v === true ? 1 : v === false ? 0 : v);

class D1Stmt {
  constructor(h, sql, args = []) { this.h = h; this.sql = sql; this.args = args; }
  bind(...a) { return new D1Stmt(this.h, this.sql, a.map(norm)); }
  async all() {
    const rows = this.h.prepare(this.sql).all(...this.args);
    return { results: rows, success: true, meta: { duration: 0, changes: 0, rows_read: rows.length, rows_written: 0 } };
  }
  async first(col) {
    const r = this.h.prepare(this.sql).get(...this.args) ?? null;
    if (col === undefined || col === null) return r;
    return r ? (r[col] ?? null) : null;
  }
  async raw() {
    const rows = this.h.prepare(this.sql).all(...this.args);
    return rows.length ? Object.keys(rows[0]).map(k => rows.map(r => r[k])) : [];
  }
  async run() {
    const i = this.h.prepare(this.sql).run(...this.args);
    return { success: true, results: [], meta: { last_row_id: Number(i.lastInsertRowid ?? 0), changes: Number(i.changes ?? 0), duration: 0 } };
  }
}

export async function openD1(file) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  let h, driver;
  try {
    const { DatabaseSync } = await import("node:sqlite");
    h = new DatabaseSync(file);
    driver = "node:sqlite";
  } catch (e) {
    const mod = await import("better-sqlite3").catch(() => null);
    if (!mod || !mod.default) throw new Error("no SQLite driver available (need Node >= 22.13 for node:sqlite, or better-sqlite3 installed): " + e.message);
    h = new mod.default(file);
    driver = "better-sqlite3";
  }
  try { h.exec("PRAGMA journal_mode = WAL;"); } catch {}
  try { h.exec("PRAGMA busy_timeout = 5000;"); } catch {}

  class D1 {
    prepare(sql) { return new D1Stmt(h, sql); }
    async batch(stmts) {
      const out = [];
      h.exec("BEGIN IMMEDIATE");
      try {
        for (const s of stmts) {
          const t = String(s.sql || "").trim().toUpperCase();
          out.push(t.startsWith("SELECT") || t.startsWith("WITH") || t.startsWith("PRAGMA") ? await s.all() : await s.run());
        }
        h.exec("COMMIT");
      } catch (e) { try { h.exec("ROLLBACK"); } catch {} throw e; }
      return out;
    }
    async exec(sql) { h.exec(sql); return { success: true, count: 0, duration: 0 }; }
    async dump() { return new ArrayBuffer(0); }
  }
  return { db: new D1(), driver, file };
}
