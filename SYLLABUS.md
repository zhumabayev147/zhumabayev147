# Курс мазмұны: Lab 1–6

Курс екі бөліктен тұрады: **SQL** (Lab 1) және **PL/SQL** (Lab 2–6). Барлық лаб бір дерекқорға (Lab 1-де құрылған базаға) сүйенеді. Әр келесі лаб алдыңғысының үстіне құрылады.

```
Lab 1  SQL: кестелер, шектеулер, деректер, сұраулар
  ↓
Lab 2  Анонимді блоктар: PL/SQL негіздері, курсорлар, record, INDEX BY table
  ↓
Lab 3  Exceptions: блоктағы қателерді ұстау
  ↓
Lab 4  Процедуралар: блокқа ат беріп, базада сақтау, параметрлер
  ↓
Lab 5  Функциялар және пакеттер
  ↓
Lab 6  Триггерлер: оқиға болғанда автоматты орындалатын код
```

Төмендегі тапсырма талаптары лаб құжаттарынан қысқартылып алынды. Теориялық сұрақтар түпнұсқадағыдай (ағылшынша) берілген. Олар сессиядағы теориялық бөлімнің негізі болуы мүмкін.

---

## Lab 1. Creating a database
**Тақырып:** жобалау, нормализация, `CREATE TABLE`, шектеулер, `INSERT`, қарапайым сұраулар.
**Тапсырма:** кемінде 6 кестелі база; дұрыс типтер мен шектеулер; негізгі кестелерде кемінде 20 жол; қарапайым сұраулар; скрипт txt файлында.
**Материалдар:** [Lab1](Lab1/)

---

## Lab 2. Creating anonymous blocks
**Тақырып:** PL/SQL блогының құрылымы, айнымалылар, `%TYPE`, `%ROWTYPE`, басқару құрылымдары (IF, CASE, циклдар), курсорлар, record, INDEX BY table.
**Тапсырма:**
- Lab 1 базасы үшін 6 анонимді блок.
- Кемінде 3 блокта explicit курсор: 2 рет дәстүрлі тәсілмен (OPEN–FETCH–CLOSE), 1 рет Cursor FOR Loop арқылы. Біреуі параметрлі курсор болуы керек. Курсорлар өз мақсатына сай қолданылуы керек.
- Кемінде бір record және бір INDEX BY table құрып, қолдану.
- IF, циклдар және CASE қолдану.

**Сұрақтар:**
1. Describe the structure of an anonymous block
2. What types of blocks exist in PL/SQL?
3. The rules to declare variables
4. What types of composite data types do you know?
5. What is the main difference between records and INDEX BY tables?
6. Show how to create records (2 ways)
7. Show how to create INDEX BY table
8. The use of %TYPE attribute
9. The use of %ROWTYPE attribute
10. The types of loops
11. The types of CASE
12. Implicit cursors and their attributes
13. Explicit cursors
14. The attributes of explicit cursors
15. What happens when we declare an explicit cursor?
16. What happens when we open the explicit cursor?
17. What happens when we fetch the explicit cursor?
18. What happens when we close the explicit cursor?

---

## Lab 3. Handling exceptions
**Тақырып:** exception түрлері және оларды ұстау.
**Тапсырма:** Lab 2 блоктарына (немесе жаңа блоктарға) кемінде 3 exception бөлімін қосу. Үш түрдің бәрі болуы керек: pre-defined, non-predefined, user-defined.

**Сұрақтар:**
1. What is an exception?
2. What types of exceptions exist in PL/SQL?
3. How are exceptions handled?
4. Describe the structure of the exception handling section.
5. What are predefined Oracle server errors and how are they handled?
6. What are non-predefined Oracle server errors and how are they handled?
7. What are user-defined exceptions and how are they handled?

---

## Lab 4. Creating procedures
**Тақырып:** процедуралар, IN / OUT / IN OUT параметрлері, параметр беру тәсілдері.
**Тапсырма:**
- Кемінде 4 процедура (Lab 2 блоктарын негіз ретінде алуға болады).
- Кемінде 3-еуі параметрлі болуы керек, параметрлердің барлық түрі (IN, OUT, IN OUT) қолданылуы керек.
- Әр процедурада мыналардың кемінде біреуі болуы керек: explicit курсор, record, INDEX BY table, exception.
- Қорғауда процедуралардың орындалуын көрсету.

**Сұрақтар:**
1. Define a procedure in PL/SQL
2. Describe the functionality of procedures
3. What types of parameters exist?
4. Explain the functionality of IN parameters
5. Explain the functionality of OUT parameters
6. Explain the functionality of IN OUT parameters
7. What are formal parameters?
8. What are actual parameters?
9. What types of notations for passing actual parameters exist in PL/SQL?
10. Describe positional notation for passing actual parameters
11. Describe named notation for passing actual parameters
12. Describe mixed notation for passing actual parameters

---

## Lab 5. Creating functions and packages
**Тақырып:** функциялар; пакеттер (спецификация және денесі), public және private компоненттер, forward declaration, overloading, пакеттің күйі (package state).
**Тапсырма:**
- Кемінде 3 параметрлі функция.
- Lab 4 процедуралары мен Lab 5 функцияларын кемінде 2 пакетке біріктіру. Бір пакеттің ішіндегілер логикалық тұрғыдан байланысты болуы керек.
- Қорғауда процедуралар мен функциялардың орындалуын көрсету.

**Сұрақтар:**
1. Define a function in PL/SQL.
2. Different ways of invoking functions.
3. Packages and their structure.
4. The purpose of creating packages.
5. Private and public components of the package.
6. What is package specification?
7. What is a package body?
8. What is the difference between a procedure declared in the package specification and a procedure declared only in the package body?
9. Explain the notion of the forward declaration.
10. In which cases must the forward declaration be used?
11. What is overloading? And what are its limitations?
12. What is the package state?
13. How is a package created?
14. Is it allowed to initialize variables in the package specification?
15. How are methods invoked inside the package where it is declared?
16. How are methods invoked outside of the package where it is declared?
17. Define the notion of bodiless packages.
18. Describe the BEGIN section in a package.

---

## Lab 6. Creating triggers
**Тақырып:** триггер түрлері (BEFORE / AFTER / INSTEAD OF, statement және row level), `:NEW` және `:OLD`, WHEN, mutating table, compound trigger.
**Тапсырма:**
- Пәндік салаға сай кемінде 4 триггер. Лекциядағы мысалдарды қолдануға болмайды.
- Триггер бар кезде және жоқ кезде нәтиже қалай өзгеретінін көрсету.

**Сұрақтар:**
1. What are triggers for?
2. What are the types of triggers depending on the execution time?
3. What are the types of triggers depending on triggering events?
4. Describe statement level triggers with examples.
5. Describe row level triggers with examples.
6. What is the sequence of execution of statement and row triggers?
7. Describe new and old qualifiers, and their structure.
8. What is the section WHEN for?
9. How a trigger is created.
10. How the triggering events can be grouped?
11. When INSTEAD OF triggers are used?
12. How to create a disabled trigger?
13. How to enable or disable a trigger?
14. What is a mutating table?
15. What is a compound trigger?
16. In which sequence the sections in a compound trigger must be defined?
17. How to create a compound trigger?
18. For which database objects can a compound trigger be created?

---

**Барлығы:** Lab 2–6-да 73 теориялық сұрақ бар.
