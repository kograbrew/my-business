#!/usr/bin/env python3
"""Створює базу заявок leads.db (SQLite). Безпечно запускати повторно:
якщо таблиця вже є, нічого не стирається.

    python3 init_db.py

Файл leads.db лежить у .gitignore: у ньому телефони людей, у git він не йде.
"""
import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).resolve().parent / "leads.db"

SCHEMA = """
CREATE TABLE IF NOT EXISTS leads (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    name       TEXT NOT NULL CHECK (length(trim(name)) > 0),
    phone      TEXT NOT NULL CHECK (length(trim(phone)) > 0),
    comment    TEXT,
    service    TEXT,  -- яку послугу вибрав клієнт (просто текст, необов'язково)
    source     TEXT NOT NULL DEFAULT 'сайт',
    status     TEXT NOT NULL DEFAULT 'нова'
               CHECK (status IN ('нова', 'в роботі', 'готово')),
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);
"""


def init_db(path: Path = DB_PATH) -> None:
    with sqlite3.connect(path) as conn:
        conn.executescript(SCHEMA)


if __name__ == "__main__":
    init_db()
    print(f"Базу створено: {DB_PATH}")
