// Chapter 14 — Extra curated NCERT Class 12 CS Python-MySQL & File Handling question
// Ensures Chapter 14 reaches exactly 200 unique verified questions after deduplication.

export const CH14_EXTRA = [
  {
    subChapter: 'Python & Programming Fundamentals (NCERT Class 11–12)',
    questionText: 'In Python using `mysql.connector` (NCERT Class 12 CS), after executing an `INSERT`, `UPDATE`, or `DELETE` SQL statement through `cursor.execute(...)`, which method MUST be called on the connection object so that the changes are permanently saved to the MySQL database?',
    correctText: '`conn.commit()`',
    distractors: [
      { text: '`cursor.fetchall()`', whyWrong: '`fetchall()` retrieves result rows from a `SELECT` query; it does not save DML modifications to disk.' },
      { text: '`conn.save()`', whyWrong: '`mysql.connector` connection objects have no `.save()` method; transactions are finalized with `.commit()`.' },
      { text: '`cursor.flush()`', whyWrong: '`flush()` is for buffered file I/O streams, not SQL transaction commits.' },
    ],
    explanation: 'By default in `mysql.connector` (PEP 249 DB-API 2.0), `autocommit` is `False`. Therefore, DML changes (`INSERT`, `UPDATE`, `DELETE`) remain pending inside an open transaction until `conn.commit()` is invoked on the connection object (otherwise they are rolled back when the connection closes).',
    conceptSummary: 'Python DB-API (`mysql.connector`): call `cursor.execute()` for SQL statements, `cursor.fetchone()`/`fetchall()` for `SELECT`, and `conn.commit()` to persist DML changes.',
    example: 'cur.execute("INSERT INTO student VALUES (101, \'Asha\', 92)")\nconn.commit()\nconn.close()',
    difficulty: 'Easy',
    category: 'Textbook-Based',
    sourceReference: 'NCERT Class 12 Computer Science – Interface of Python with an SQL Database',
    priority: 'High',
    conceptTag: 'python-mysql-connector-commit',
  },
  {
    subChapter: 'Python & Programming Fundamentals (NCERT Class 11–12)',
    questionText: 'In Python CSV file handling (`import csv`, NCERT Class 12 CS), why is `newline=""` passed when opening a CSV file for writing on Windows (`open("data.csv", "w", newline="")`)?',
    correctText: 'To prevent extra blank lines between CSV rows caused by double CRLF (`\\r\\r\\n`) newline translation',
    distractors: [
      { text: 'To delete all newline characters so every CSV row is merged onto a single line', whyWrong: '`csv.writer` still writes its own `lineterminator` (`\\r\\n`) after each row; `newline=""` only disables Python’s duplicate translation.' },
      { text: 'Because `csv.writer` raises a `TypeError` if the `newline` parameter is omitted', whyWrong: 'Omitting `newline=""` does not raise an error — it silently inserts blank lines between every two rows on Windows.' },
      { text: 'To open the CSV file in binary mode for `pickle.dump()`', whyWrong: '`csv` operates in text mode (`"w"` / `"r"`), whereas `pickle` requires binary mode (`"wb"` / `"rb"`).' },
    ],
    explanation: 'Python’s `csv.writer` writes `\\r\\n` by default at the end of every row. On Windows, if `open()` uses default newline translation, each `\\n` is translated again into `\\r\\n`, producing `\\r\\r\\n` (an unwanted blank row). Setting `newline=""` lets the `csv` module control line endings cleanly.',
    conceptSummary: 'Always open CSV files with `newline=""` in Python (`open("f.csv", "w", newline="")`) so `csv.writer` does not produce blank rows on Windows.',
    example: 'with open("marks.csv", "w", newline="") as f:\n    w = csv.writer(f)\n    w.writerow(["Roll", "Score"])',
    difficulty: 'Moderate',
    category: 'Textbook-Based',
    sourceReference: 'NCERT Class 12 Computer Science – Ch. 2 File Handling in Python (CSV Module)',
    priority: 'High',
    conceptTag: 'python-csv-newline-parameter',
  },
];
