# Lab 1 шпаргалка: жатқа білу керек минимум

Бұл бетті жатқа біліңіз. Тексеру тәсілі: таза қағазға 2, 6 және 7-бөлімдерді есіңізден жазыңыз, содан кейін осымен салыстырыңыз. Қай жерде қателессеңіз, сол жерді қайталаңыз.

Мұндағы кодтың бәрі Oracle 21c және 23ai/26ai нұсқаларында тексерілген.

---

## 1. Жобалаудың 4 ережесі

1. **Зат есім** кесте немесе баған болады, **етістік** байланысты білдіреді.
2. Байланысты кодқа айналдыру:
   - **1:N** — FK "көп" жақтағы кестеге қойылады;
   - **M:N** — аралық кесте жасалады: екі FK, ал PK не екеуі бірге, не жеке `id`;
   - **1:1** — FK + UNIQUE;
   - **өзіне-өзі** — FK сол кестенің өз PK-сына сілтейді.
3. **Есептелетін мән** (сома, жас, күн саны) сақталмайды, ол сұрауда есептеледі.
4. **3NF тексеру:** ұяшықта тізім жоқ па (1NF)? Кілттің тек бір бөлігіне тәуелді баған жоқ па (2NF)? Кілттік емес бағанға тәуелді баған жоқ па (3NF)?

---

## 2. CREATE TABLE: бәрі бір мысалда

```sql
CREATE TABLE employees (
    emp_id      NUMBER(6)      CONSTRAINT pk_employees PRIMARY KEY,
    full_name   VARCHAR2(100)  CONSTRAINT nn_employees_name NOT NULL,
    email       VARCHAR2(100),
    salary      NUMBER(10,2),
    status      VARCHAR2(10)   DEFAULT 'ACTIVE',
    hire_date   DATE           DEFAULT SYSDATE CONSTRAINT nn_employees_hire NOT NULL,
    dept_id     NUMBER(4)      CONSTRAINT nn_employees_dept NOT NULL,
    manager_id  NUMBER(6),
    CONSTRAINT uq_employees_email   UNIQUE (email),
    CONSTRAINT chk_employees_salary CHECK (salary > 0),
    CONSTRAINT chk_employees_status CHECK (status IN ('ACTIVE', 'FIRED')),
    CONSTRAINT fk_employees_dept    FOREIGN KEY (dept_id)
        REFERENCES departments (dept_id),
    CONSTRAINT fk_employees_manager FOREIGN KEY (manager_id)
        REFERENCES employees (emp_id) ON DELETE SET NULL
);

-- M:N аралық кесте: құрама PK тек кесте деңгейінде жазылады
CREATE TABLE emp_projects (
    emp_id      NUMBER(6),
    project_id  NUMBER(4),
    hours       NUMBER(4),
    CONSTRAINT pk_emp_projects PRIMARY KEY (emp_id, project_id),
    CONSTRAINT fk_ep_emp     FOREIGN KEY (emp_id)     REFERENCES employees (emp_id) ON DELETE CASCADE,
    CONSTRAINT fk_ep_project FOREIGN KEY (project_id) REFERENCES projects (project_id)
);
```

**Синтаксис тұзақтары:**
- Соңғы бағаннан немесе шектеуден кейін **үтір қойылмайды**.
- `VARCHAR2(n)`: ұзындық **міндетті**.
- Бағандағы рет: **атау → тип → DEFAULT → шектеу**. `DEFAULT SYSDATE NOT NULL` дұрыс, ал `NOT NULL DEFAULT SYSDATE` қате.
- `NOT NULL` тек бағанның жанында жазылады. **Құрама** PK немесе UNIQUE тек кестенің соңында жазылады.
- Кестеде PRIMARY KEY **біреу** ғана болады.
- `CHECK` ішінде `SYSDATE`, ішкі сұрау немесе басқа кестенің бағаны болмайды.
- Резервтелген сөздер атау бола алмайды: `ORDER`, `GROUP`, `DATE`, `USER`, `LEVEL`, `COMMENT`, `SIZE`, `NUMBER`, `TABLE`.
- FK бағанының **типі** PK бағанының типімен бірдей болуы керек. FK тек PK немесе UNIQUE бағанға сілтей алады.
- `;` белгісінен кейін **сол жолға** комментарий жазбаңыз (21c: ORA-00933).

**ON DELETE:** ештеңе жазылмаса, балалары бар ата-жолды өшіруге болмайды. `CASCADE` — балалары бірге өшеді. `SET NULL` — балалардағы FK мәні NULL болады.

---

## 3. Деректер типтері

| Не сақталады | Тип |
|---|---|
| ID, саны, жыл | `NUMBER(6)` |
| ақша, баға, жалақы | `NUMBER(10,2)` |
| аты, email, **телефон, ЖСН** | `VARCHAR2(n)` |
| ұзындығы тұрақты код | `CHAR(n)` (`CHAR(12)` ЖСН үшін, `CHAR(3)` әуежай коды үшін) |
| күн, күн + уақыт | `DATE` |
| иә/жоқ (21c және ескі нұсқаларда) | `NUMBER(1) CHECK (x IN (0, 1))` |

---

## 4. Реті

- **CREATE TABLE және INSERT:** ата → бала.
- **DROP:** бала → ата, немесе `DROP TABLE ата CASCADE CONSTRAINTS;`.
- INSERT-тердің соңында `COMMIT;` жазылады.
- **DDL** (`CREATE`, `ALTER`, `DROP`) алдындағы өзгерістерді **автоматты түрде COMMIT** жасайды. Сондықтан одан кейін ROLLBACK бұрынғы INSERT-терді қайтармайды.

Скриптті қайта іске қосуға арналған өшіру блогы (`/` міндетті):
```sql
BEGIN
    FOR t IN (SELECT table_name FROM user_tables
               WHERE table_name IN ('EMP_PROJECTS', 'EMPLOYEES', 'PROJECTS', 'DEPARTMENTS'))
    LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS';
    END LOOP;
END;
/
```

---

## 5. INSERT, UPDATE, DELETE, ALTER

```sql
INSERT INTO employees (emp_id, full_name, email, salary, hire_date, dept_id)
VALUES (1, 'Shon O''Connor', NULL, 540000, DATE '2024-09-15', 1);
```

| Мән | Қалай жазылады |
|---|---|
| сан | `540000`, `12.5` (тырнақшасыз) |
| мәтін | `'Aigerim'` (тек **бір** тырнақша) |
| мәтін ішіндегі апостроф | `'O''Connor'` |
| күн | `DATE '2024-09-15'` немесе `TO_DATE('15.09.2024', 'DD.MM.YYYY')` |
| күн + уақыт | `TO_DATE('2026-03-01 08:30', 'YYYY-MM-DD HH24:MI')` |
| бүгін | `SYSDATE` |
| бос мән | `NULL` |
| әдепкі мән (DEFAULT) | бағанды тізімге мүлде жазбау |

```sql
UPDATE employees SET salary = 600000 WHERE emp_id = 1;
DELETE FROM employees WHERE emp_id = 1;
ALTER TABLE employees ADD phone VARCHAR2(20);
ALTER TABLE employees ADD CONSTRAINT uq_employees_phone UNIQUE (phone);
```

UPDATE мен DELETE-те **WHERE-ді ұмытпаңыз**, әйтпесе барлық жол өзгереді немесе өшеді.

---

## 6. SELECT қаңқасы

```sql
SELECT   [DISTINCT] бағандар, агрегаттар
  FROM   кесте a
  JOIN   кесте b ON b.pk = a.fk
  LEFT JOIN кесте c ON c.fk = a.pk
 WHERE   жолдарға қойылатын шарт
 GROUP BY агрегат емес бағандардың БӘРІ
HAVING   агрегатқа қойылатын шарт
 ORDER BY баған [DESC];
```

**Орындалу реті:** FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY.
- Сондықтан SELECT-тегі alias WHERE-де **жұмыс істемейді**, бірақ ORDER BY-да жұмыс істейді.
- Агрегат функция (`SUM`, `AVG`, `COUNT`...) WHERE-де болмайды, ол HAVING-ке жазылады.

**Сұрауды құрудың 5 сұрағы:**
1. Қай кестелер керек? → FROM, JOIN
2. Қай жолдар керек? → WHERE
3. "Әр ... үшін" бар ма? → GROUP BY
4. Топқа шарт бар ма? → HAVING
5. Не шығару керек және қандай ретпен? → SELECT, ORDER BY

---

## 7. Тапсырма түрлері және шешу үлгілері

| Тапсырмада не жазылған | Шешу үлгісі |
|---|---|
| "...-сы **жоқ**", "**ешқашан**", "**бірде-бір**" | `LEFT JOIN b ON ... WHERE b.id IS NULL` немесе `NOT EXISTS (...)` |
| "**әр** ... саны", **0-дер** де шықсын | `LEFT JOIN` + `COUNT(b.id)` (`COUNT(*)` емес) |
| LEFT JOIN-ның оң жақ кестесіне шарт бар | шартты **ON**-ға жазу (`ON ... AND b.status <> 'X'`), WHERE-ге емес |
| "**ең** қымбат", "ең көп" | `WHERE x = (SELECT MAX(x) FROM ...)` |
| "**орташадан** жоғары" | `WHERE x > (SELECT AVG(x) FROM ...)` |
| "...-дан көп" (топ туралы) | `GROUP BY ... HAVING COUNT(*) > n` |
| бір кесте **екі рөлде** (ұшатын/қонатын, үй/қонақ) | екі alias: `JOIN teams h ON ... JOIN teams a ON ...` |
| "**басшысы**", "ата-санаты" | self join: `LEFT JOIN employees m ON m.emp_id = e.manager_id` |
| "**алғашқы 3**", "топ-3" | `ORDER BY ... FETCH FIRST 3 ROWS ONLY` (12c+) |
| топ-3, Oracle 11g | `SELECT * FROM (SELECT ... ORDER BY ...) WHERE ROWNUM <= 3` |
| "қайталанбасын" | `SELECT DISTINCT` |
| "аты-жөні бір бағанда" | `first_name \|\| ' ' \|\| last_name AS full_name` |
| "NULL орнына 0" | `NVL(x, 0)` |
| "белгілі бір күні" (уақыты бар DATE) | `WHERE TRUNC(d) = DATE '2026-03-08'` |
| "неше күн", "ұзақтығы" | `d2 - d1` = күн саны; `* 24 * 60` = минут |
| "жасы" | `TRUNC(MONTHS_BETWEEN(SYSDATE, birth_date) / 12)` |

---

## 8. Пайдалы функциялар

| Функция | Мысал → нәтиже |
|---|---|
| `UPPER`, `LOWER`, `INITCAP` | `INITCAP('aigerim nurlanova')` → `Aigerim Nurlanova` |
| `LENGTH` | `LENGTH('Almaty')` → `6` |
| `SUBSTR(s, басы, ұзындығы)` | `SUBSTR('Kazakhstan', 1, 5)` → `Kazak` |
| `ROUND`, `TRUNC` (сан) | `ROUND(85.456, 1)` → `85.5`; `TRUNC(85.9)` → `85` |
| `MOD` | `MOD(10, 3)` → `1` |
| `NVL(x, y)` | x NULL болса, y қайтарады |
| `TO_CHAR(күн, формат)` | `TO_CHAR(d, 'DD.MM.YYYY HH24:MI')` |
| `EXTRACT(YEAR FROM d)` | `2026` |
| `ADD_MONTHS(d, n)` | `ADD_MONTHS(DATE '2026-01-31', 1)` → 28.02.2026 |
| `MONTHS_BETWEEN(d1, d2)` | айлар саны (бөлшек болуы мүмкін) |
| `TRUNC(d)` (күн) | уақытты 00:00-ге түсіреді |
| `d + 7`, `d2 - d1` | 7 күн қосу; күндер айырмасы |

---

## 9. NULL ережелері

- `= NULL` ешқашан орындалмайды, сондықтан **`IS NULL`** / **`IS NOT NULL`** жазылады.
- Агрегаттар NULL-ды елемейді: `COUNT(баған)` NULL-ды санамайды, ал `COUNT(*)` барлық жолды санайды.
- `NULL + 5` = NULL. Бірақ Oracle-да `'abc' || NULL` = `'abc'`.
- Oracle-да бос жол `''` — NULL-мен бірдей.
- CHECK шарты NULL мәнді **өткізеді**. NULL-ға тыйым салу үшін NOT NULL керек.
- `NOT IN (ішкі сұрау)` ішінде бір NULL болса, нәтиже **бос** болады. Сондықтан `NOT EXISTS` қауіпсіз.

---

## 10. Негізгі қате кодтары

| Код | Себебі |
|---|---|
| ORA-00942 | кесте жоқ (атауы қате немесе құру реті қате) |
| ORA-00904 | баған атауы қате; alias WHERE-де; 21c-де артық үтір |
| ORA-00907 | 21c: үтір жетіспейді; `NOT NULL DEFAULT` кері ретпен жазылған |
| ORA-00906 | `VARCHAR2` ұзындығысыз |
| ORA-00903 | кесте аты резервтелген сөз (`order`) |
| ORA-00933 | `;`-тен кейін комментарий немесе артық мәтін |
| ORA-00984 | INSERT-те мәтін `"..."` қос тырнақшада |
| ORA-00001 | UNIQUE немесе PK қайталанды |
| ORA-01400 | NOT NULL бағанға мән берілмеді |
| ORA-02290 | CHECK бұзылды |
| ORA-02291 | FK: ата-жол жоқ |
| ORA-02292 | FK: балалары бар ата-жолды өшіру |
| ORA-02449 | ата-кестені DROP (CASCADE CONSTRAINTS керек) |
| ORA-02260 | кестеде екі PRIMARY KEY |
| ORA-02270 | FK кілт емес бағанға сілтеп тұр |
| ORA-01861 | күн жай мәтінмен жазылған (`DATE '...'` керек) |
| ORA-01722 | сан бағанына мәтін берілген |
| ORA-12899 | мән бағанға сыймайды |
| ORA-00937, ORA-00979 | GROUP BY-да баған жетіспейді |
| ORA-00934 | агрегат функция WHERE-де |
| ORA-00918 | JOIN-дағы аттас баған alias-сыз жазылған |

---

## 11. Тапсырар алдында 3 минуттық тексеру

- [ ] Әр CREATE TABLE `);` белгісімен аяқталады, соңғы бағаннан кейін үтір жоқ
- [ ] Әр `VARCHAR2`-де ұзындық бар
- [ ] Әр кестеде PK бар, кестелер ата → бала ретімен құрылған
- [ ] FK бағанының типі PK-мен бірдей
- [ ] INSERT-те мәтін `'...'` ішінде, күн `DATE '...'` түрінде
- [ ] FK мәндері ата-кестеде бар, соңында `COMMIT;` тұр
- [ ] GROUP BY-да SELECT-тегі агрегат емес бағандардың бәрі бар
- [ ] Әр JOIN-да ON шарты бар, аттас бағандарда alias қолданылған

---

## 12. Теориялық сұрақтар (қысқа жауаптары)

1. **ДҚБЖ (СУБД)** — дерекқорды құруға, сақтауға және басқаруға арналған бағдарлама (Oracle, PostgreSQL, MySQL).
2. **Кесте, жол, баған** — қатынас (relation), кортеж (tuple), атрибут (attribute).
3. **PRIMARY KEY** жолды бірегей анықтайды, NULL болмайды, кестеде біреу ғана. **UNIQUE** қайталануға тыйым салады, NULL-ға рұқсат береді, бірнешеу болуы мүмкін. **FOREIGN KEY** басқа кестенің PK-сына сілтейді.
4. **Табиғи кілт** — нақты өмірдегі мән (ЖСН, ISBN). **Сурогат кілт** — жасанды нөмір (`id`). Сурогат кілт ыңғайлы: ол өзгермейді әрі қысқа.
5. **Құрама кілт** — екі не одан көп бағаннан тұратын кілт. Әдетте M:N аралық кестесінде қолданылады.
6. **Сілтемелік тұтастық (referential integrity)** — FK мәні ата-кестеде міндетті түрде бар болуы керек.
7. **1NF:** мәндер атомарлы, қайталанатын топтар жоқ. **2NF:** 1NF + кілттік емес баған толық кілтке тәуелді. **3NF:** 2NF + транзитивті тәуелділік жоқ.
8. **Аномалиялар** (нормализацияланбаған кестеде пайда болады): insert — деректі енгізу мүмкін емес; update — бір дерек көп жерде өзгертілуі керек; delete — бір жолмен бірге керекті дерек те жоғалады.
9. **DDL:** CREATE, ALTER, DROP, TRUNCATE. **DML:** INSERT, UPDATE, DELETE (SELECT-ті кейде DQL деп бөлек атайды). **DCL:** GRANT, REVOKE. **TCL:** COMMIT, ROLLBACK, SAVEPOINT.
10. **DELETE** жолдарды өшіреді (WHERE қолдануға болады, ROLLBACK жасауға болады). **TRUNCATE** барлық жолды тез өшіреді (DDL, ROLLBACK жоқ). **DROP** кестені құрылымымен бірге өшіреді.
11. **CHAR(n)** ұзындығы тұрақты, мәнді бос орынмен толтырады. **VARCHAR2(n)** ұзындығы өзгермелі.
12. **NULL** — мән белгісіз. Ол 0-ге де, бос жолға да тең емес (Oracle-да `''` NULL ретінде сақталады).
13. **WHERE** жолдарды топтауға дейін сүзеді, **HAVING** топтарды топтаудан кейін сүзеді.
14. **INNER JOIN** — тек жұбы бар жолдар. **LEFT JOIN** — сол жақ кестенің барлық жолы, жұбы болмаса оң жақ бағандары NULL.
15. **Транзакция** — бір бүтін ретінде орындалатын операциялар тобы. **ACID:** атомарлық, келісімділік, оқшаулық, беріктік.
16. **ER-диаграмма** — сущностар, атрибуттар және олардың байланыстары (1:1, 1:N, M:N) бейнеленген сызба.

**Келесі қадам:** [3_drills.md](3_drills.md) — жылдам жаттығулар.
