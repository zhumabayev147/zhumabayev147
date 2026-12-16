# Lab 2, 1-бөлім: PL/SQL негіздері

Мұнда кейінгі тақырыптардың бәріне (record, INDEX BY, функция, пакет, триггер) керек негіз берілген:
- блоктың құрылымы;
- айнымалылар;
- `SELECT INTO`;
- `IF` / `CASE`;
- циклдар;
- PL/SQL ішіндегі DML.

Мысалдар [Session/0_setup.sql](../Session/0_setup.sql) базасында жұмыс істейді. Барлық код Oracle 21c және 23ai-да тексерілген.

---

## 1. Блоктың құрылымы

Қаңқасы (бұл тек құрылымы, өздігінен іске қосылмайды):

```sql
DECLARE
    -- айнымалылар (міндетті емес)
BEGIN
    -- орындалатын код (міндетті)
EXCEPTION
    -- қателерді өңдеу (міндетті емес)
END;
/
```

- Тек `BEGIN ... END;` міндетті.
- Әр оператордың соңына `;` қойылады. `DECLARE`, `BEGIN`, `EXCEPTION` сөздерінен кейін `;` **қойылмайды**.
- `/` "блокты орында" деген белгі (SQL Developer мен SQL*Plus-та).
- Блок түрлері:
  - **anonymous**: атсыз, базада сақталмайды (осы бөлімде жазатынымыз);
  - **procedure** мен **function**: аты бар, базада сақталады (Lab 4–5).

```sql
SET SERVEROUTPUT ON

BEGIN
    DBMS_OUTPUT.PUT_LINE('Hello, PL/SQL');
END;
/
```

`SET SERVEROUTPUT ON` сессияға бір рет жазылады. Онсыз `DBMS_OUTPUT.PUT_LINE` ештеңе шығармайды. Мәтіндерді `||` арқылы жалғайсың: `'Salary: ' || v_salary`.

---

## 2. Айнымалылар

```sql
DECLARE
    v_name    VARCHAR2(50);
    v_salary  NUMBER(8,2) := 0;
    v_today   DATE        := SYSDATE;
    v_count   NUMBER      NOT NULL := 0;
    c_tax     CONSTANT NUMBER := 0.1;
    v_ok      BOOLEAN     := TRUE;
    v_last    employees.last_name%TYPE;
    v_bonus   v_salary%TYPE;
BEGIN
    v_salary := 5000;
    v_bonus  := v_salary * c_tax;
    DBMS_OUTPUT.PUT_LINE('Bonus: ' || v_bonus);
END;
/
```

**Жариялау ережелері** (теория сұрағы: *The rules to declare variables*):
- Жазылу реті: `аты тип [NOT NULL] [:= мән];`.
- Бір жолда бір айнымалы жарияланады.
- `NOT NULL` пен `CONSTANT` айнымалыға міндетті түрде бастапқы мән беріледі.
- Мән беру `:=` арқылы, салыстыру `=` арқылы.
- Мән берілмеген айнымалы NULL болады.
- Атауларға префикс қосу әдеті бар: айнымалыға `v_`, тұрақтыға `c_`, параметрге `p_`. Айнымалыны баған атымен бірдей атама: `WHERE last_name = last_name` әрқашан TRUE болады.

**`%TYPE`** типті кестенің бағанынан немесе басқа айнымалыдан алады: `employees.last_name%TYPE`. Бағанның типі өзгерсе, кодың бұзылмайды.

**BOOLEAN-ді** `PUT_LINE`-мен тікелей шығаруға болмайды, `IF` арқылы шығарасың.

---

## 3. SELECT INTO

```sql
SELECT first_name, salary
INTO   v_name, v_salary
FROM   employees
WHERE  employee_id = 103;
```

- PL/SQL ішіндегі SELECT-те `INTO` міндетті. Онсыз PLS-00428 қатесі шығады.
- Сұраныс **тура бір жол** қайтаруы керек:
  - 0 жол болса → `NO_DATA_FOUND` қатесі;
  - 1-ден көп жол болса → `TOO_MANY_ROWS` қатесі.
- `COUNT`, `SUM`, `AVG`, `MAX` жол болмаса да әрқашан бір жол қайтарады: `COUNT` 0 береді, ал `SUM`/`AVG` NULL береді.
- SELECT-тегі бағандар саны мен реті `INTO`-дағы айнымалылармен бірдей болуы керек.

---

## 4. IF және CASE

```sql
IF v_salary > 10000 THEN
    v_level := 'High';
ELSIF v_salary >= 5000 THEN
    v_level := 'Medium';
ELSE
    v_level := 'Low';
END IF;
```

- `ELSIF` деп жазылады (`ELSEIF` те, `ELSE IF` те емес). Соңында `END IF;` болады.
- Шарт NULL болса, ол FALSE сияқты есептеліп, `ELSE`-ке өтеді. NULL-ды `IS NULL` арқылы тексер.

**CASE өрнегі** мән қайтарады, сондықтан соңы `END` болады:
```sql
v_level := CASE
               WHEN v_salary > 10000 THEN 'High'
               WHEN v_salary >= 5000 THEN 'Medium'
               ELSE 'Low'
           END;
```

**CASE операторы** әрекет орындайды, сондықтан соңы `END CASE;` болады:
```sql
CASE v_job
    WHEN 'IT_PROG' THEN DBMS_OUTPUT.PUT_LINE('Programmer');
    WHEN 'SA_REP'  THEN DBMS_OUTPUT.PUT_LINE('Sales');
    ELSE DBMS_OUTPUT.PUT_LINE('Other');
END CASE;
```

Теория (*The types of CASE*): CASE-тің екі түрі бар:
- **simple** түрі бір мәнді салыстырады: `CASE v_job WHEN 'IT_PROG' ...`;
- **searched** түрі әр жолда өз шартын тексереді: `CASE WHEN v_salary > 10000 ...`.

Екеуі де өрнек ретінде де, оператор ретінде де жазылады. CASE операторында `ELSE` болмаса және ешбір шарт сай келмесе, `CASE_NOT_FOUND` қатесі шығады.

---

## 5. Циклдар

```sql
-- 1) Basic LOOP: кемінде бір рет орындалады
v_i := 1;
LOOP
    DBMS_OUTPUT.PUT_LINE(v_i);
    v_i := v_i + 1;
    EXIT WHEN v_i > 5;
END LOOP;

-- 2) WHILE: шарт басында тексеріледі, бір рет те орындалмауы мүмкін
v_i := 1;
WHILE v_i <= 5 LOOP
    DBMS_OUTPUT.PUT_LINE(v_i);
    v_i := v_i + 1;
END LOOP;

-- 3) FOR: санауышты өзі жариялайды және өзі арттырады
FOR i IN 1..5 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
END LOOP;

FOR i IN REVERSE 1..5 LOOP
    DBMS_OUTPUT.PUT_LINE(i);
END LOOP;
```

| Цикл | Қашан қолданасың |
|---|---|
| `LOOP ... EXIT WHEN` | Кемінде бір рет орындалуы керек болса |
| `WHILE` | Қанша рет айналатыны белгісіз, тек шарты белгілі болса |
| `FOR` | Қанша рет айналатыны белгілі болса (1..n) |

Есте сақта:
- `FOR` санауышын `DECLARE`-де жарияламайсың. Оған мән бере алмайсың, ол тек цикл ішінде бар.
- Кері санау `REVERSE 1..5` деп жазылады. `5..1` деп жазсаң, цикл бір рет те орындалмайды.
- `LOOP`-та `EXIT` болмаса, цикл шексіз айналады.

---

## 6. PL/SQL ішіндегі DML және SQL% атрибуттары

```sql
UPDATE employees
SET salary = salary * 1.1
WHERE department_id = v_dept;

IF SQL%NOTFOUND THEN
    DBMS_OUTPUT.PUT_LINE('No employees in department ' || v_dept);
ELSE
    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' rows updated');
END IF;
```

Теория (*Implicit cursors and their attributes*): Oracle әр DML пен `SELECT INTO` үшін implicit cursor ашады. Оның атрибуттары:

| Атрибут | Мәні |
|---|---|
| `SQL%ROWCOUNT` | Соңғы оператор неше жолға әсер етті |
| `SQL%FOUND` | Кемінде бір жолға әсер етсе TRUE |
| `SQL%NOTFOUND` | Ешбір жолға әсер етпесе TRUE |
| `SQL%ISOPEN` | Әрқашан FALSE (Oracle курсорды өзі жабады) |

**Маңызды:** ешбір жолды өзгертпеген UPDATE немесе DELETE қате **емес**, `NO_DATA_FOUND` шықпайды. Сондықтан "ештеңе жаңармаса, хабар шығар" деген тапсырмада (Practice 8 №2, №3) `SQL%NOTFOUND`-ты тексересің. Атрибутты DML-ден кейін бірден тексер, себебі ол ең соңғы операторға қатысты.

---

## 7. Бәрін біріктіретін мысал

```sql
SET SERVEROUTPUT ON

DECLARE
    v_dept_id  departments.department_id%TYPE := 60;
    v_name     departments.department_name%TYPE;
    v_cnt      NUMBER;
    v_avg      NUMBER;
BEGIN
    SELECT department_name INTO v_name
    FROM departments
    WHERE department_id = v_dept_id;

    SELECT COUNT(*), ROUND(AVG(salary))
    INTO   v_cnt, v_avg
    FROM   employees
    WHERE  department_id = v_dept_id;

    IF v_cnt = 0 THEN
        DBMS_OUTPUT.PUT_LINE(v_name || ': no employees');
    ELSE
        DBMS_OUTPUT.PUT_LINE(v_name || ': ' || v_cnt
                             || ' employees, average salary ' || v_avg);
    END IF;

    UPDATE employees
    SET salary = salary + 100
    WHERE department_id = v_dept_id;

    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' salaries raised');

    ROLLBACK;
END;
/
```

Нәтиже:
```
IT: 3 employees, average salary 6600
3 salaries raised
```

---

## 8. Қағазда жиі кететін қателер

| Қате | Дұрысы |
|---|---|
| `v_sum = v_sum + 1;` | `v_sum := v_sum + 1;` |
| `ELSEIF`, `ELSE IF` | `ELSIF` |
| `END IF` пен `END LOOP` жазылмай қалады | Әр `IF`-ті `END IF;`, әр циклды `END LOOP;` жабады |
| PL/SQL ішінде INTO-сыз `SELECT ... FROM` | `SELECT ... INTO ... FROM` |
| `DECLARE;`, `BEGIN;` | Бұл сөздерден кейін `;` жоқ |
| `"text"` | `'text'` (мәтін тек бір тырнақшада) |
| Айнымалы аты баған атымен бірдей | `v_` префиксін қос |
| `FOR i IN 5..1` | `FOR i IN REVERSE 1..5` |
| `PUT_LINE(v_boolean)` | `IF v_boolean THEN PUT_LINE('TRUE') ...` |
| Блоктың соңында `/` жоқ | `END;` кейін жаңа жолға `/` |

---

## Тапсырмалар

Шешімді Oracle-да жазып, іске қос, содан кейін кодыңды маған жібер. Күтілетін нәтиже әр тапсырманың астында берілген.

**Т1 ★** (айнымалылар, `%TYPE`, `SELECT INTO`, `IF`)

107-қызметкердің аты-жөні мен жалақысын `%TYPE` арқылы жарияланған айнымалыларға оқы. Жалақы деңгейін анықта:
- 10000-нан жоғары болса, `High`;
- 5000-нан 10000-ға дейін болса, `Medium`;
- 5000-нан төмен болса, `Low`.

Нәтижені `Saule Omarova: 10000 (Medium)` түрінде шығар. Содан кейін id-ді 111 мен 100-ге ауыстырып тексер:
```
Saule Omarova: 10000 (Medium)
Gulnar Mukhanova: 2700 (Low)
Askar Nurlanov: 24000 (High)
```

**Т2 ★** (циклдар)
- а) 1-ден 10-ға дейінгі жұп сандарды үш түрлі цикл арқылы шығар: `LOOP`, `WHILE`, `FOR`. Әрқайсысы `2 4 6 8 10` шығаруы керек (бір жолға немесе әр санды жеке жолға).
- ә) `WHILE` арқылы 1 + 2 + 3 + ... қосындысы 100-ден асатын ең кіші n-ді тап:
  ```
  n = 14, sum = 105
  ```

**Т3 ★★** (`SELECT INTO`, `CASE`, NULL)

Бөлім нөмірі `v_dept` айнымалысында тұрсын. Бөлімнің атауын, қызметкер санын және орташа жалақысын тап (орташа жалақыны бүтінге дейін дөңгелекте). Бөлімнің өлшемін `CASE` арқылы анықта:
- 0 қызметкер болса, `Empty`;
- 1–2 қызметкер болса, `Small`;
- 3 және одан көп болса, `Large`.

60 және 70-бөлімдер үшін тексер. 70-бөлімде орташа жалақы NULL болады, оны 0 деп шығар.
```
IT: 3 employees, avg 6600, Large
Public Relations: 0 employees, avg 0, Empty
```

**Т4 ★★** (DML, `SQL%ROWCOUNT`, `SQL%NOTFOUND`)

`v_dept` бөліміндегі барлық қызметкердің жалақысын 10%-ке көтер.
- Неше жол жаңарғанын шығар.
- Ешкім жаңармаса, `No employees in department 70` деп шығар.
- Соңында `ROLLBACK` жаса.

60 және 70-бөлімдер үшін тексер:
```
3 rows updated in department 60
No employees in department 70
```

**Т5 ★★** (алғашқы exception)
- а) `v_id` айнымалысындағы қызметкердің фамилиясын оқып, шығар. Қызметкер жоқ болса (мысалы, 999), `Employee 999 not found` деп шығар. Кеңес: `EXCEPTION WHEN NO_DATA_FOUND THEN`.
- ә) `WHERE employee_id = v_id` орнына `WHERE department_id = 60` деп жазсақ не болады? Бұл қатені де ұстап, `More than one employee in department 60` деп шығар.

Жауаптары сен шешімдеріңді жібергеннен кейін осы жерге қосылады.
