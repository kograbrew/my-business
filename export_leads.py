#!/usr/bin/env python3
"""Вивантажує всі заявки з leads.db у leads-export.csv для Excel і Google Таблиць.

    python3 export_leads.py

Файл зберігається поруч зі скриптом. Він у .gitignore: там телефони людей.
Кодування UTF-8 з позначкою BOM (Excel тоді правильно читає українські літери),
роздільник «;» (так Excel з українськими налаштуваннями ділить на стовпчики;
Google Таблиці розпізнають його самі).
"""
import csv
import sqlite3
from pathlib import Path

ROOT = Path(__file__).resolve().parent
DB_PATH = ROOT / "leads.db"
CSV_PATH = ROOT / "leads-export.csv"

HEADERS = ["№", "Час заявки", "Ім'я", "Телефон", "Джерело", "Статус", "Послуга", "Коментар"]
QUERY = """
SELECT id, created_at, name, phone, source, status, service, comment
FROM leads
ORDER BY created_at DESC, id DESC
"""


def export(db_path: Path = DB_PATH, csv_path: Path = CSV_PATH) -> int:
    with sqlite3.connect(db_path) as conn:
        rows = conn.execute(QUERY).fetchall()
    with open(csv_path, "w", newline="", encoding="utf-8-sig") as f:
        writer = csv.writer(f, delimiter=";")
        writer.writerow(HEADERS)
        for row in rows:
            writer.writerow(["" if v is None else v for v in row])
    return len(rows)


if __name__ == "__main__":
    n = export()
    print(f"Вивантажено заявок: {n}\nФайл: {CSV_PATH}")
