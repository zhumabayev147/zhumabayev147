# Сессияға дайындық: PL/SQL тапсырмалары

Сессияда келетін тақырыптар: **Record, INDEX BY table, Function, Package, Trigger**. Курсор мен exception бұл тапсырмалардың ішінде қолданылады.

Тапсырмалар Practice 5, 8, 9, 10, 11 мен лаб қорғауда берілетін тапсырмалардың үлгісімен құрылды. Мысалы:
- "жалақысы минус жұмысшыны енгізуге болмайды";
- "бағасы 90-нан жоғары студентті шығаруға болмайды".

| Файл | Не бар |
|---|---|
| [0_setup.sql](0_setup.sql) | Шағын база: departments, jobs, employees, students, emp_audit. Атаулары HR схемасындағыдай. |
| [1_tasks.md](1_tasks.md) | Тақырып бойынша 34 тапсырма, әр бөлімнің басында шаблон бар. Соңында "тапсырма сөзінен кодқа" кестесі. |
| [2_tickets.md](2_tickets.md) | 4 билет: 3 код тапсырмасы + 2 теория сұрағы, 60 минут, өзіңді бағалау кестесі. |
| [answers/1_tasks.sql](answers/1_tasks.sql) | 1_tasks.md жауаптары және күтілетін нәтиже. |
| [answers/2_tickets.sql](answers/2_tickets.sql) | Билеттердің код жауаптары. |
| [answers/theory.md](answers/theory.md) | Билеттердегі теория сұрақтарының жауаптары. |

Барлық жауап Oracle 21c және 23ai/26ai нұсқаларында іске қосылып тексерілген.

## Ноутбукте бір рет дайындау

### 1. Жаттығуға арналған пайдаланушы жаса

SQL Developer-де SYSTEM ретінде қосылым (connection) аш. Oracle нұсқаңа қарай Service name:

| Oracle | Service name |
|---|---|
| 18c / 21c XE | `XEPDB1` |
| 23ai Free | `FREEPDB1` |
| 11g XE | SID: `XE` |

Содан кейін мына командаларды бір рет орында:

```sql
CREATE USER student IDENTIFIED BY student123;
GRANT CREATE SESSION, CREATE TABLE, CREATE VIEW, CREATE SEQUENCE,
      CREATE PROCEDURE, CREATE TRIGGER TO student;
ALTER USER student QUOTA UNLIMITED ON USERS;
```

`ORA-65096: invalid common user or role name` қатесі шықса, сен XEPDB1-ге емес, XE-ге (CDB) қосылғансың. Service name-ді `XEPDB1` қылып, қайта қосыл.

### 2. Базаны толтыр

1. Сол Service name-мен `student` / `student123` болып жаңа қосылым аш.
2. **File → Open** арқылы `0_setup.sql`-ды аш.
3. **Run Script** (F5) бас. Ctrl+Enter емес: ол тек бір операторды орындайды.
4. Script Output терезесінің соңында `Setup dayyn: departments 10, jobs 10, employees 16, students 6.` деген жол шығуы керек.

Ескертулер:
- HR схемасының ішінде іске қоспа: скрипт мұны байқап, тоқтайды.
- Деректер бұзылса, скриптті қайта іске қос: ол бәрін бастапқы күйге қайтарады.

## Қалай дайындалу керек

1. **Базаны дайында:** жоғарыдағы екі қадам.
2. **Тақырып бойынша жаттық.** `1_tasks.md`-дағы әр бөлімде алдымен шаблонды оқы, сосын ★ тапсырмадан баста.
   - Кодты өзің жазып, Oracle-да іске қос. Жұмыс парағының бірінші жолына `SET SERVEROUTPUT ON` жаз, әйтпесе `DBMS_OUTPUT` ештеңе шығармайды. Іске қосу үшін F5 бас.
   - Содан кейін ғана `answers/1_tasks.sql`-мен салыстыр: сол тапсырманы (мысалы, `A1.`) тауып, логикасын және `Нәтиже:` түсініктемесін өзіңдікімен салыстыр.
3. **Сессияны симуляциялап көр.** Тақырыптардың бәрі шыққанда, `2_tickets.md`-ны **қағазға** 60 минутта жаз.
   - Біткен соң, жазғаныңды Oracle-ға өзгертпей теріп тексер.
   - Бағалау кестесімен өзіңе балл қой.

## Practice-пен байланысы

| Practice | Тақырыбы | 1_tasks.md-дағы ұқсас тапсырмалар |
|---|---|---|
| 5 | Record, INDEX BY | A2, B1, B2, B3 |
| 8 | Procedures, exception | C5, D1 (SQL%NOTFOUND), A3 (NO_DATA_FOUND) |
| 9 | Functions | C2, C5 |
| 10 | Packages | D2, D3 |
| 11 | Triggers | E4 (№2), E7 (№4), E8 (№1), E9 (№6), E1–E3 (ереже түріндегі тапсырмалар) |
