"""Construit index.html à partir de src/app.html et de questions/questions.csv (copie de secours intégrée)."""
import csv, json, pathlib
root = pathlib.Path(__file__).parent
rows = list(csv.DictReader(open(root / 'questions/questions.csv', encoding='utf-8')))
data = json.dumps(rows, ensure_ascii=False).replace('<', '\\u003c')
html = (root / 'src/app.html').read_text(encoding='utf-8').replace('__QUESTIONS__', data)
(root / 'index.html').write_text(html, encoding='utf-8')
print(len(rows), 'questions')
