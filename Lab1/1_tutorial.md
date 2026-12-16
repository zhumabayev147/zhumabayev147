# Lab 1. Дерекқор құру: кодты өзің жазуды үйрену

Бұл нұсқаулық Lab 1 тақырыбының кодын **өзіңіз** жазуды үйретеді: дерекқорды жобалау, `CREATE TABLE`, шектеулер, `INSERT` және қарапайым `SELECT`. Мұндағы барлық мысал Oracle 21c және 23ai/26ai нұсқаларында іске қосылып тексерілген.

**Қалай оқу керек:** бөлімдерді ретімен оқыңыз. Әр мысалды SQL Developer-де (немесе [Oracle Live SQL](https://livesql.oracle.com)-да) **өзіңіз теріп** іске қосыңыз: көшіріп қойғанша, қолмен терген әлдеқайда жақсы есте қалады. Соңындағы жаттығуларды өзіңіз орындаңыз, жауаппен содан кейін ғана салыстырыңыз.

Бұл — сессияға дайындықтың 1-қадамы. Қалған материалдар мен дайындық жоспары [README](README.md) файлында.

| Файл | Не үшін |
|---|---|
| `1_tutorial.md` | осы нұсқаулық |
| [`answers/tutorial_exercises.txt`](answers/tutorial_exercises.txt) | 10-бөлімдегі жаттығулардың жауаптары |
| [`example/online_store.txt`](example/online_store.txt) + [`.md`](example/online_store.md) | толық үлгі: 7 кестелі онлайн-дүкен (өз жұмысыңызды тексеру үшін) |

## Мазмұны
0. [Жол картасы](#0-жол-картасы)
1. [Жобалау: мәтіннен кестеге](#1-жобалау-мәтіннен-кестеге)
2. [CREATE TABLE шаблоны](#2-create-table-шаблоны)
3. [Деректер типтері](#3-деректер-типтері)
4. [Шектеулер (constraints)](#4-шектеулер-constraints)
5. [Толық мысал: университет](#5-толық-мысал-университет-4-кесте)
6. [Құру және өшіру реті](#6-құру-және-өшіру-реті)
7. [INSERT](#7-insert)
8. [SELECT: сұрау құру логикасы](#8-select-сұрау-құру-логикасы)
9. [Жиі кездесетін қателер](#9-жиі-кездесетін-қателер)
10. [Жаттығулар](#10-жаттығулар-кітапхана)
11. [Өз лабыңызға чек-лист](#11-өз-лабыңызға-чек-лист)

---

## 0. Жол картасы

Кодты бірден жазбаңыз. Қадамдар реті мынадай:

```
1. Пәндік сала        → база не туралы? (кітапхана, дүкен, университет...)
2. Кестелер (entity)  → қандай "заттар" туралы дерек сақталады?
3. Бағандар           → әр зат туралы не білу керек?
4. Бастапқы кілт (PK) → әр жолды не бірегей анықтайды?
5. Байланыстар        → кестелер қалай байланысқан (1:N, M:N)? → сыртқы кілт (FK)
6. Нормализация       → қайталану мен аномалия жоқ па? (1NF → 2NF → 3NF)
7. CREATE TABLE       → жобаны кодқа айналдыру
8. INSERT             → деректерді енгізу
9. SELECT             → тексеру және сұраулар
```

1–6-қадамдар қағазда немесе ER-диаграммада жасалады. Код тек 7-қадамнан басталады. Жобасы дұрыс болса, кодты жазу оңай.

---

## 1. Жобалау: мәтіннен кестеге

### Ереже: зат есім → кесте немесе баған, етістік → байланыс

Мысал мәтін:

> Университетте студенттер **топтарда** оқиды. Әр студент бір топта болады, бір топта көп студент болады. Студент бірнеше **пәнге** жазылады, бір пәнге де көп студент жазылады. Әр пән бойынша студент **баға** алады.

| Мәтінде | Нені білдіреді | Кодта |
|---|---|---|
| студент, топ, пән | маңызды зат (entity) | кесте: `STUDENTS`, `STUDENT_GROUPS`, `COURSES` |
| аты, тегі, email | заттың қасиеті | баған |
| "студент топта оқиды" (бір топта көп студент) | **1:N** байланыс | `STUDENTS` кестесіндегі `group_id` (FK) |
| "студент пәнге жазылады" (көпке-көп) | **M:N** байланыс | аралық кесте `ENROLLMENTS` |
| баға | студент пен пән **жұбына** тиесілі | `ENROLLMENTS` кестесіндегі баған |

### Байланысты кодқа айналдыру

| Байланыс | Не істеу керек | Мысал |
|---|---|---|
| **1:N** (бірге-көп) | "көп" жақтағы кестеге FK бағанын қосу | `students.group_id → student_groups.group_id` |
| **M:N** (көпке-көп) | жаңа аралық кесте: екі FK, PK — екеуі бірге | `enrollments (student_id, course_id)` |
| **1:1** (бірге-бір) | FK + UNIQUE | `passports.student_id` бағаны UNIQUE |
| **Өзіне-өзі** | FK сол кестенің өз PK-сына сілтейді | `employees.manager_id → employees.employee_id` |

Есте сақтаңыз: **FK әрқашан "көп" жақта тұрады.** "Бір топта көп студент" дегенде студенттің жолында топтың нөмірі сақталады. Топтың жолында студенттер тізімі сақталмайды.

### Нормализацияны тексеретін 3 сұрақ

| Сұрақ | Жауабы "иә" болса | Қалыпты форма |
|---|---|---|
| Бір ұяшықта бірнеше мән (тізім) бар ма? | тізімді жеке кестеге шығару | 1NF |
| Кілт құрама болса, баған кілттің **тек бір бөлігіне** тәуелді ме? | бағанды сол бөлік PK болатын кестеге көшіру | 2NF |
| Баған кілтке емес, **басқа кілттік емес бағанға** тәуелді ме? | бағанды жеке кестеге шығару | 3NF |

Нашар жобаланған кесте:

| student_id | name | group_name | year_of_study | courses |
|---|---|---|---|---|
| 1 | Aigerim | SE-2401 | 2 | Databases, Algorithms |
| 2 | Daniyar | SE-2401 | 2 | Databases |

- `courses` бағанында тізім тұр, яғни **1NF бұзылған**. Шешімі: `ENROLLMENTS` кестесі, әр пән жеке жолда.
- `year_of_study` студентке емес, топқа тәуелді (`student_id → group_name → year_of_study`), яғни **3NF бұзылған**. Топ келесі курсқа өткенде, сол топтың әр студентінің жолын өзгерту керек болады (update anomaly). Шешімі: `STUDENT_GROUPS` кестесі.
- **2NF:** `ENROLLMENTS`-те кілт — (`student_id`, `course_id`). Онда `course_name` сақтасақ, ол тек `course_id`-ге тәуелді болады, яғни 2NF бұзылады. Сондықтан `course_name` тек `COURSES` кестесінде тұрады.

---

## 2. CREATE TABLE шаблоны

```sql
CREATE TABLE кесте_аты (
    баған_1   ТИП   [DEFAULT мән]   [CONSTRAINT атау шектеу],
    баған_2   ТИП   ...,
    ...
    CONSTRAINT атау  ШЕКТЕУ (баған, ...)     -- кесте деңгейіндегі шектеу
);
```

**Синтаксис ережелері:**
- Бағандар мен шектеулер **үтірмен** бөлінеді. **Ең соңғысынан кейін үтір қойылмайды.**
- `VARCHAR2`-нің ұзындығы міндетті: `VARCHAR2(50)`. Жай `VARCHAR2` деп жазсаңыз, ORA-00906 қатесі шығады.
- Бағанның ішіндегі рет: **атау → тип → DEFAULT → шектеулер**. `DEFAULT SYSDATE NOT NULL` дұрыс, ал `NOT NULL DEFAULT SYSDATE` қате береді (21c: ORA-00907).
- Барлығы жақша `( )` ішінде жазылады, соңында нүктелі үтір `;` қойылады.
- Атауда бос орын болмайды: `first_name` дұрыс, `first name` қате. Атау әріптен басталады. Ұзындығы 30 таңбадан аспауы керек (Oracle 12.2-ден бастап 128).
- Oracle атауларды үлкен әріпке айналдырады: `students` пен `STUDENTS` — бір кесте.
- **Резервтелген сөздерді** атау ретінде қолдануға болмайды: `ORDER`, `GROUP`, `DATE`, `USER`, `LEVEL`, `NUMBER`, `SIZE`, `COMMENT`. Сондықтан `orders`, `student_groups`, `order_date` деп жазамыз.
- Келісім (міндетті емес): кесте аты көпше түрде (`students`), баған аты жекеше түрде (`first_name`).
- Комментарий `--` белгісімен басталып, жолдың соңына дейін жалғасады. **`;` белгісінен кейін сол жолға комментарий жазбаңыз.** SQL\*Plus-та (және F5 арқылы іске қосылатын скриптте) команда аяқталмай қалады да, келесі команда қате береді (21c: ORA-00933). Комментарийді команданың алдындағы бөлек жолға жазыңыз.

Ең қарапайым мысал:

```sql
CREATE TABLE courses (
    course_id    NUMBER(4)       CONSTRAINT pk_courses PRIMARY KEY,
    course_name  VARCHAR2(100)   CONSTRAINT nn_courses_name NOT NULL,
    credits      NUMBER(2)       DEFAULT 5,
    CONSTRAINT chk_courses_credits CHECK (credits > 0)
);
```

Жол-жолымен түсіндірмесі:
- `course_id NUMBER(4)` — 4 цифрға дейінгі бүтін сан. `CONSTRAINT pk_courses PRIMARY KEY` — бұл баған бастапқы кілт, шектеудің аты `pk_courses`.
- `course_name VARCHAR2(100) ... NOT NULL` — 100 таңбаға дейінгі мәтін, бос қалдыруға болмайды.
- `credits NUMBER(2) DEFAULT 5` — мән берілмесе, 5 қойылады.
- `CONSTRAINT chk_courses_credits CHECK (credits > 0)` — кесте деңгейіндегі шектеу: кредит саны оң болуы керек.

---

## 3. Деректер типтері

| Тип | Не сақтайды | Мысал | Қай жерде қолданылады |
|---|---|---|---|
| `NUMBER(p)` | p цифрға дейінгі бүтін сан | `NUMBER(6)` → 999999-ға дейін | ID, саны, жыл |
| `NUMBER(p,s)` | бөлшек сан: барлығы p цифр, оның s-і үтірден кейін | `NUMBER(10,2)` → 12345678.90 | ақша, баға, жалақы |
| `VARCHAR2(n)` | n таңбаға дейінгі мәтін | `VARCHAR2(50)` | аты, email, мекенжай, телефон |
| `CHAR(n)` | дәл n таңбалы мәтін | `CHAR(2)` → `'KZ'` | ұзындығы тұрақты кодтар |
| `DATE` | күн және уақыт (секундқа дейін) | `DATE '2026-01-05'` | туған күн, тапсырыс күні |
| `TIMESTAMP` | секундтың бөлігіне дейінгі уақыт | | уақытты дәл сақтау керек болса |

**Типті таңдау кеңестері:**
- **Телефон, ЖСН (ИИН), пошта индексі** `VARCHAR2` болуы керек, `NUMBER` емес. Оларға арифметика қолданылмайды, ал ішінде `+`, бос орын немесе басында `0` болуы мүмкін.
- **Ақша** үшін `NUMBER(10,2)` қолданыңыз, `FLOAT` емес: `FLOAT`-та жуықтау қатесі болады.
- **Күн** әрқашан `DATE` болуы керек. Күнді `VARCHAR2`-де сақтасаңыз, салыстыру, сұрыптау және `BETWEEN` дұрыс жұмыс істемейді.
- Oracle-да `VARCHAR` емес, **`VARCHAR2`** деп жазыңыз (Oracle осыны ұсынады).
- `BOOLEAN` баған типі Oracle-да тек 23ai нұсқасынан бастап бар. Ескі нұсқаларда оның орнына `NUMBER(1) CHECK (is_active IN (0, 1))` жазылады.
- **FK бағанының типі** ол сілтейтін PK бағанының типімен бірдей болуы керек.

---

## 4. Шектеулер (constraints)

| Шектеу | Мағынасы | Атау префиксі |
|---|---|---|
| `PRIMARY KEY` | жолды бірегей анықтайды: NULL болмайды, қайталанбайды. Кестеде біреу ғана болады | `pk_` |
| `FOREIGN KEY ... REFERENCES` | мән басқа кестенің PK-сында бар болуы керек | `fk_` |
| `NOT NULL` | бос (NULL) қалдыруға болмайды | `nn_` |
| `UNIQUE` | мән қайталанбайды (NULL-ға рұқсат етіледі) | `uq_` |
| `CHECK (шарт)` | мән шартқа сай болуы керек | `chk_` |
| `DEFAULT мән` | мән берілмесе осы қойылады (шектеу емес, бірақ жиі бірге жазылады) | — |

### Екі жазу тәсілі

**1) Баған деңгейінде (inline)** — шектеу бағанның жанына жазылады:
```sql
email  VARCHAR2(100)  CONSTRAINT uq_students_email UNIQUE
```

**2) Кесте деңгейінде (out-of-line)** — шектеу барлық бағандардан кейін жазылады:
```sql
CONSTRAINT uq_students_email UNIQUE (email)
```

Қайсысын қашан қолдану керек:
- `NOT NULL` **тек** баған деңгейінде жазылады.
- **Құрама** кілт (екі не одан көп баған) **тек** кесте деңгейінде жазылады: `CONSTRAINT pk_enrollments PRIMARY KEY (student_id, course_id)`.
- Қалғандарын екі тәсілмен де жазуға болады. Кеңес: PK мен NOT NULL бағанның жанына, ал FK, UNIQUE және CHECK кестенің соңына жазылсын. Сонда кесте оқуға оңай болады.

### Шектеуге неге ат беру керек

`CONSTRAINT атау` бөлігінсіз де жазуға болады (`email VARCHAR2(100) UNIQUE`). Бірақ онда Oracle шектеуге `SYS_C008123` сияқты ат береді. Қате шыққанда айырмашылығы көрінеді:

```
ORA-02291: integrity constraint (LAB.SYS_C008123) violated        ← не бұзылғаны түсініксіз
ORA-02291: integrity constraint (LAB.FK_STUDENTS_GROUP) violated  ← бірден түсінікті
```

Атау үлгісі: `префикс_кесте_баған`. Мысалы: `fk_students_group`, `chk_enr_grade`.

### FOREIGN KEY толығырақ

```sql
CONSTRAINT fk_students_group FOREIGN KEY (group_id)   -- осы кестедегі баған
    REFERENCES student_groups (group_id)              -- қай кестенің қай PK-сына сілтейді
    [ON DELETE CASCADE | ON DELETE SET NULL]          -- ата-жол өшірілгенде не болады
```

| Нұсқа | Ата-жол (мысалы, топ) өшірілгенде не болады | Қашан қолданылады |
|---|---|---|
| ештеңе жазылмаса | балалары бар болса өшіруге **болмайды** (ORA-02292) | әдепкі нұсқа, ең қауіпсізі |
| `ON DELETE CASCADE` | бала-жолдар да бірге өшеді | ата-жолсыз баланың мағынасы жоқ: тапсырыс жолдары, бағалар |
| `ON DELETE SET NULL` | бала-жолдардағы FK мәні NULL болады | бала-жол өз бетінше сақтала алады (FK бағаны NULL-ға рұқсат етуі керек) |

FK тек **PRIMARY KEY немесе UNIQUE** бағанға сілтей алады, әйтпесе ORA-02270 қатесі шығады.

### CHECK мысалдары

```sql
CHECK (price > 0)
CHECK (grade BETWEEN 0 AND 100)
CHECK (status IN ('NEW', 'PAID', 'CANCELLED'))
CHECK (email LIKE '%@%')
CHECK (end_date >= start_date)        -- бір жолдағы екі бағанды салыстыру
CHECK (gender IN ('M', 'F'))
```

- CHECK ішінде `SYSDATE`-ті, ішкі сұрауды немесе басқа кестенің бағанын қолдануға болмайды (`SYSDATE` үшін ORA-02436 шығады).
- Шарттағы баған NULL болса, CHECK оны **өткізеді**, себебі шарттың нәтижесі UNKNOWN болады. NULL-ға тыйым салу керек болса, бөлек `NOT NULL` қосыңыз.

---

## 5. Толық мысал: университет (4 кесте)

```mermaid
erDiagram
    STUDENT_GROUPS ||--o{ STUDENTS : "has"
    STUDENTS       ||--o{ ENROLLMENTS : "enrolls in"
    COURSES        ||--o{ ENROLLMENTS : "has"
```

```sql
-- 1) Топтар: ешқандай кестеге сілтемейді, сондықтан бірінші құрылады
CREATE TABLE student_groups (
    group_id       NUMBER(4)      CONSTRAINT pk_groups PRIMARY KEY,
    group_name     VARCHAR2(20)   CONSTRAINT nn_groups_name NOT NULL,
    year_of_study  NUMBER(1),
    CONSTRAINT uq_groups_name  UNIQUE (group_name),
    CONSTRAINT chk_groups_year CHECK (year_of_study BETWEEN 1 AND 4)
);

-- 2) Студенттер: топқа сілтейді (1:N, FK "көп" жақта)
CREATE TABLE students (
    student_id   NUMBER(6)       CONSTRAINT pk_students PRIMARY KEY,
    first_name   VARCHAR2(50)    CONSTRAINT nn_students_fname NOT NULL,
    last_name    VARCHAR2(50)    CONSTRAINT nn_students_lname NOT NULL,
    email        VARCHAR2(100),
    birth_date   DATE,
    group_id     NUMBER(4)       CONSTRAINT nn_students_group NOT NULL,
    CONSTRAINT uq_students_email UNIQUE (email),
    CONSTRAINT fk_students_group FOREIGN KEY (group_id)
        REFERENCES student_groups (group_id)
);

-- 3) Пәндер
CREATE TABLE courses (
    course_id    NUMBER(4)       CONSTRAINT pk_courses PRIMARY KEY,
    course_name  VARCHAR2(100)   CONSTRAINT nn_courses_name NOT NULL,
    credits      NUMBER(2)       DEFAULT 5,
    CONSTRAINT chk_courses_credits CHECK (credits > 0)
);

-- 4) Аралық кесте (M:N): студент <-> пән
CREATE TABLE enrollments (
    student_id   NUMBER(6),
    course_id    NUMBER(4),
    grade        NUMBER(3),
    CONSTRAINT pk_enrollments PRIMARY KEY (student_id, course_id),
    CONSTRAINT fk_enr_student FOREIGN KEY (student_id)
        REFERENCES students (student_id) ON DELETE CASCADE,
    CONSTRAINT fk_enr_course FOREIGN KEY (course_id)
        REFERENCES courses (course_id),
    CONSTRAINT chk_enr_grade CHECK (grade BETWEEN 0 AND 100)
);
```

**Неге дәл осылай жазылған:**
- `students.group_id` бағаны `NOT NULL`: әр студент міндетті түрде бір топта болады.
- `email` NULL бола алады (міндетті емес), бірақ `UNIQUE`: екі студентте бірдей email болмайды.
- `enrollments` кестесінде PK **құрама**: бір студент бір пәнге тек бір рет жазыла алады. PK бағандары автоматты түрде NOT NULL болады.
- `ON DELETE CASCADE`: студент өшірілсе, оның пәндерге жазылуы да өшеді.
- `grade` бағанында NOT NULL жоқ: студент пәнге жазылды, бірақ бағасы әлі қойылмаған болуы мүмкін.

Кестенің құрылымын және шектеулерін тексеру:
```sql
DESC students;

-- constraint_type: P = PK, R = FK, U = UNIQUE, C = CHECK немесе NOT NULL
-- кесте аты тырнақша ішінде үлкен әріппен жазылады
SELECT constraint_name, constraint_type
  FROM user_constraints
 WHERE table_name = 'STUDENTS';
```

---

## 6. Құру және өшіру реті

**Құру реті: ата → бала.** FK сілтейтін кесте бұрын құрылған болуы керек:
`student_groups → students → courses → enrollments`.
Ретін шатастырсаңыз, `ORA-00942: table or view does not exist` қатесі шығады.

**Өшіру реті: бала → ата.** Немесе `CASCADE CONSTRAINTS` қосылады:
```sql
DROP TABLE enrollments;
DROP TABLE students;
DROP TABLE courses;
DROP TABLE student_groups;

-- немесе кез келген ретпен:
DROP TABLE student_groups CASCADE CONSTRAINTS;
```
Ата кестені бірінші өшірсеңіз, ORA-02449 қатесі шығады.

**Скриптті қайта-қайта іске қосу үшін** оның басына мына блокты қойыңыз:
```sql
BEGIN
    FOR t IN (SELECT table_name FROM user_tables
               WHERE table_name IN ('ENROLLMENTS', 'STUDENTS', 'COURSES', 'STUDENT_GROUPS'))
    LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS';
    END LOOP;
END;
/
```
Бұл — PL/SQL блогы. Кесте бар болса өшіреді, жоқ болса қате бермейді. Соңындағы `/` белгісі міндетті. Oracle 23ai-да мұны қысқаша жазуға болады: `DROP TABLE IF EXISTS students CASCADE CONSTRAINTS;`.

---

## 7. INSERT

Шаблоны:
```sql
INSERT INTO кесте (баған_1, баған_2, ...)
VALUES (мән_1, мән_2, ...);
```

Баған тізімін жазбай да енгізуге болады: `INSERT INTO courses VALUES (1, 'Database Systems', 5);`. Бірақ онда мәндер кестедегі **барлық** бағандарға және **дәл сол ретпен** берілуі керек. Баған тізімін жазу сенімдірек: ретін өзіңіз көресіз, ал көрсетілмеген бағандарға DEFAULT немесе NULL қойылады.

**Мәндерді жазу ережелері:**

| Тип | Қалай жазылады | Мысал |
|---|---|---|
| сан | тырнақшасыз | `95`, `449990.50` |
| мәтін | **бір** тырнақшада | `'Aigerim'` (`"Aigerim"` деп жазу — қате: INSERT-те ORA-00984, WHERE-де ORA-00904) |
| мәтін ішіндегі апостроф | екі рет жазылады | `'Kazakhstan''s History'` |
| күн | `DATE 'ЖЖЖЖ-АА-КК'` немесе `TO_DATE` | `DATE '2005-03-14'`, `TO_DATE('14.03.2005', 'DD.MM.YYYY')` |
| бүгінгі күн | `SYSDATE` | |
| бос мән | `NULL` (тырнақшасыз) | |

Күнді `'2005-03-14'` деп жай мәтінмен жазсаңыз, ол Oracle-дың әдепкі күн форматына сәйкес келмейді де, ORA-01861 қатесі шығады. Сондықтан әрқашан `DATE '...'` немесе `TO_DATE` қолданыңыз.

```sql
-- Алдымен ата-кесте
INSERT INTO student_groups (group_id, group_name, year_of_study) VALUES (1, 'SE-2401', 2);
INSERT INTO student_groups (group_id, group_name, year_of_study) VALUES (2, 'IT-2402', 2);

-- Содан кейін бала-кесте: group_id мәні student_groups кестесінде бар болуы керек
INSERT INTO students (student_id, first_name, last_name, email, birth_date, group_id)
VALUES (1, 'Aigerim', 'Nurlanova', 'aigerim@example.com', DATE '2005-03-14', 1);
INSERT INTO students (student_id, first_name, last_name, email, birth_date, group_id)
VALUES (2, 'Daniyar', 'Seitkali', 'daniyar@example.com', DATE '2004-11-02', 1);
INSERT INTO students (student_id, first_name, last_name, email, birth_date, group_id)
VALUES (3, 'Madina', 'Sultanova', NULL, TO_DATE('25.07.2005', 'DD.MM.YYYY'), 2);

-- credits көрсетілмеді, сондықтан DEFAULT 5 қойылады
INSERT INTO courses (course_id, course_name) VALUES (1, 'Database Systems');
INSERT INTO courses (course_id, course_name, credits) VALUES (2, 'Algorithms', 6);
INSERT INTO courses (course_id, course_name, credits) VALUES (3, 'Web Development', 4);

INSERT INTO enrollments (student_id, course_id, grade) VALUES (1, 1, 95);
INSERT INTO enrollments (student_id, course_id, grade) VALUES (1, 2, 88);
INSERT INTO enrollments (student_id, course_id, grade) VALUES (2, 1, 72);
-- Madina-ның бағасы әлі қойылмаған
INSERT INTO enrollments (student_id, course_id, grade) VALUES (3, 2, NULL);

COMMIT;
```

**Ережелер:**
- **Рет:** алдымен ата-кестеге, содан кейін бала-кестеге енгізіңіз. Әйтпесе ORA-02291 қатесі шығады.
- FK мәні ата-кестеде **бар** нөмір болуы керек. INSERT жазып отырғанда ата-кестенің ID тізімін көз алдыңызда ұстаңыз.
- Соңында **`COMMIT;`** жазыңыз. Онсыз деректер тек өз сессияңызда көрінеді, ал SQL Developer-ді жапқанда жоғалып кетуі мүмкін.
- `ROLLBACK;` соңғы COMMIT-тен кейінгі өзгерістерді болдырмайды.

**20 жолды тез жазу:** бір INSERT жазып, іске қосып тексеріңіз. Содан кейін оны көшіріп, тек мәндерін өзгертіңіз. Деректер бір-бірімен байланысты болсын: бір клиентте бірнеше тапсырыс болсын, ал кей клиентте мүлде болмасын. Сонда `LEFT JOIN` сұрауларын көрсетуге болады.

---

## 8. SELECT: сұрау құру логикасы

### Жазылу реті мен орындалу реті

```
Жазылу реті:              Oracle-дың орындау реті:
SELECT   бағандар         1. FROM / JOIN  — қай кестелерден алынады
FROM     кесте            2. WHERE        — қай жолдар қалады (сүзу)
JOIN ... ON ...           3. GROUP BY     — жолдар топталады
WHERE    шарт             4. HAVING       — топтар сүзіледі
GROUP BY бағандар         5. SELECT       — қандай бағандар шығарылады
HAVING   шарт             6. ORDER BY     — нәтиже сұрыпталады
ORDER BY бағандар
```

Осыдан шығатын екі маңызды салдар:
- `SELECT`-те берілген бүркеншік атты (alias) `WHERE`-де қолдануға **болмайды**, себебі WHERE одан бұрын орындалады (ORA-00904). Ал `ORDER BY`-да қолдануға болады.
- `WHERE`-де `SUM`, `AVG`, `COUNT` қолдануға **болмайды**, себебі ол кезде топтар әлі жоқ (ORA-00934). Оның орнына `HAVING` жазылады.

### Сұрау құрудың 5 сұрағы

1. Қандай деректер керек және олар қай кестелерде? → `FROM` + `JOIN`
2. Қандай жолдар керек? → `WHERE`
3. Тапсырмада "әр ... үшін" деген сөз бар ма? → `GROUP BY`
4. Топтарға шарт қойылған ба ("...-дан көп", "кемінде ...")? → `HAVING`
5. Нені және қандай ретпен шығару керек? → `SELECT`, `ORDER BY`

**Мысал:** "Орташа бағасы 85-тен жоғары әр пәннің атауы мен орташа бағасын шығар."
1. Пән атауы `COURSES`-те, баға `ENROLLMENTS`-те, демек екеуін JOIN арқылы біріктіреміз.
2. Барлық жол керек, сондықтан WHERE жоқ.
3. "Әр пән" дегендіктен `GROUP BY c.course_name`.
4. "Орташа > 85" — топқа қойылған шарт, сондықтан `HAVING AVG(e.grade) > 85`.
5. Шығаратынымыз: `course_name` және `AVG(grade)`.

```sql
SELECT c.course_name, ROUND(AVG(e.grade), 1) AS avg_grade
  FROM courses c
  JOIN enrollments e ON e.course_id = c.course_id
 GROUP BY c.course_name
HAVING AVG(e.grade) > 85;
-- Нәтиже: Algorithms 88. Database Systems-тің орташасы 83.5, сондықтан ол сүзіліп қалды
```

### 8.1 Сүзу операторлары (WHERE)

| Оператор | Мысал |
|---|---|
| `=`, `<>`, `>`, `<`, `>=`, `<=` | `grade >= 90` |
| `AND`, `OR`, `NOT` | `group_id = 1 AND grade > 80` |
| `BETWEEN a AND b` (шеткі мәндер де кіреді) | `grade BETWEEN 70 AND 89` |
| `IN (...)` | `status IN ('NEW', 'PAID')` |
| `LIKE`: `%` — кез келген таңбалар, `_` — дәл бір таңба | `last_name LIKE 'A%'`, `group_name LIKE 'SE-24__'` |
| `IS NULL` / `IS NOT NULL` | `email IS NULL` (`email = NULL` деп жазса **жұмыс істемейді**) |

`AND` пен `OR` бірге жазылса, жақша қойыңыз: `WHERE (a = 1 OR a = 2) AND b = 3`.

```sql
SELECT first_name, last_name FROM students WHERE group_id = 1 ORDER BY last_name;
-- Нәтиже: Madina
SELECT first_name, last_name FROM students WHERE email IS NULL;
```

### 8.2 JOIN: "FK = PK" ережесі

```sql
-- s мен g — кестелердің қысқа аттары (alias); ON шарты: ата.PK = бала.FK
SELECT s.first_name, s.last_name, g.group_name
  FROM students s
  JOIN student_groups g ON g.group_id = s.group_id;
```

- `ON` шартында бір кестенің PK-сы екінші кестенің FK-сына теңестіріледі.
- N кестені біріктіру үшін N−1 рет JOIN керек.
- Екі кестеде аттас баған болса, кесте атын көрсетіңіз (`s.group_id`), әйтпесе ORA-00918 қатесі шығады.
- `ON` шартын ұмытсаңыз, әр жол екінші кестенің әр жолымен қосылады (декарттық көбейтінді). 3 студент пен 2 топтан 6 жол шығады, яғни нәтиже қате болады.

Үш кестені біріктіру (M:N байланыс аралық кесте арқылы):
```sql
SELECT s.first_name, c.course_name, e.grade
  FROM enrollments e
  JOIN students s ON s.student_id = e.student_id
  JOIN courses  c ON c.course_id  = e.course_id;
```

| JOIN түрі | Нәтижесі |
|---|---|
| `JOIN` (`INNER JOIN`) | тек екі кестеде де жұбы бар жолдар |
| `LEFT JOIN` | сол жақ кестенің **барлық** жолдары + оң жақтағы жұбы (жұбы болмаса NULL) |

"...жоқ", "ешқашан ...", "бірде-бір ..." деген тапсырмалардың үлгісі — **`LEFT JOIN` + `IS NULL`**:
```sql
-- Ешбір студент жазылмаған пәндер (нәтиже: Web Development)
SELECT c.course_name
  FROM courses c
  LEFT JOIN enrollments e ON e.course_id = c.course_id
 WHERE e.course_id IS NULL;
```

### 8.3 Агрегат функциялар және GROUP BY

| Функция | Не есептейді |
|---|---|
| `COUNT(*)` | жолдар санын |
| `COUNT(баған)` | осы бағандағы NULL емес мәндер санын |
| `SUM`, `AVG`, `MIN`, `MAX` | қосындыны, орташаны, ең кіші және ең үлкен мәнді (NULL ескерілмейді) |

```sql
SELECT COUNT(*), COUNT(grade), AVG(grade) FROM enrollments;
-- 4, 3, 85: Madina-ның бағасы NULL, сондықтан AVG = (95 + 88 + 72) / 3
```

**Басты ереже:** SELECT-те агрегат функцияның ішінде тұрмаған **әр баған** GROUP BY-да да болуы керек. Әйтпесе ORA-00979 немесе ORA-00937 қатесі шығады.

```sql
-- ҚАТЕ (ORA-00937): first_name топталмаған
SELECT first_name, COUNT(*) FROM students;

-- ДҰРЫС: әр топтағы студенттер саны
SELECT g.group_name, COUNT(*) AS students_count
  FROM students s
  JOIN student_groups g ON g.group_id = s.group_id
 GROUP BY g.group_name;
```

**WHERE мен HAVING айырмашылығы:** `WHERE` жеке жолдарды топтауға **дейін** сүзеді. `HAVING` топтаудан **кейін** топтарды сүзеді, сондықтан онда агрегат функция қолданылады.

### 8.4 Ішкі сұрау (subquery)

```sql
-- 90 және одан жоғары баға алған студенттер
SELECT first_name, last_name
  FROM students
 WHERE student_id IN (SELECT student_id FROM enrollments WHERE grade >= 90);
```

Ішкі сұрау бірінші орындалады деп ойлаңыз: ол ID тізімін (мұнда тек `1`) береді, ал сыртқы сұрау сол тізім бойынша сүзеді.

---

## 9. Жиі кездесетін қателер

Oracle қатенің орнын `*` белгісімен және жол нөмірімен көрсетеді (`ERROR at line 6`). Сол жолды және **оның алдындағы** жолды қараңыз: жетіспейтін үтір көбінесе алдыңғы жолда болады.

| Қате | Мағынасы | Әдеттегі себебі | Не істеу керек |
|---|---|---|---|
| ORA-00942 | кесте табылмады | атауында қате бар; кесте әлі құрылмаған; FK ата-кестесі кейінірек құрылады | атауын тексеріңіз, құру ретін түзетіңіз |
| ORA-00904 | баған атауы жарамсыз | атауында қате бар; WHERE-де мәтін `"..."` қос тырнақшада жазылған; alias WHERE-де қолданылған | `DESC кесте;` арқылы атауларды қараңыз; мәтінді `'...'` ішіне жазыңыз |
| ORA-00984 | бағанға бұл жерде рұқсат жоқ | INSERT VALUES ішінде мәтін `"..."` қос тырнақшада жазылған | мәтінді `'...'` ішіне жазыңыз |
| ORA-00907 / ORA-00904 (23ai-да ORA-03062, ORA-03078, ORA-03076) | жақша немесе үтір қатесі | үтір жетіспейді (21c: ORA-00907); соңғы бағаннан кейін артық үтір тұр (21c: ORA-00904); `NOT NULL DEFAULT` деп кері ретпен жазылған (21c: ORA-00907) | әр жолдың соңындағы үтірді тексеріңіз; DEFAULT-ты шектеуден бұрын жазыңыз |
| ORA-00906 | сол жақ жақша жоқ | `VARCHAR2` ұзындығысыз жазылған | `VARCHAR2(50)` деп жазыңыз |
| ORA-02260 | кестеде PK біреу ғана болады | екі бағанның әрқайсысына PRIMARY KEY жазылған | құрама кілтті кесте соңына жазыңыз: `PRIMARY KEY (a, b)` |
| ORA-00933 | команда дұрыс аяқталмады | `;` белгісінен кейін сол жолда комментарий бар; команданың соңында артық сөз бар | комментарийді бөлек жолға жазыңыз |
| ORA-00903 / ORA-00904 (23ai-да ORA-03050) | атау жарамсыз | резервтелген сөз қолданылған (`ORDER`, `DATE`, `GROUP`) | `orders`, `order_date` деп атаңыз |
| ORA-00955 | атау бос емес | кесте бұрын құрылған | алдымен DROP жасаңыз немесе 6-бөлімдегі блокты қолданыңыз |
| ORA-00001 | UNIQUE немесе PK бұзылды | бірдей ID немесе email екі рет енгізілген | ID мен мәндерді тексеріңіз |
| ORA-01400 | NULL қоюға болмайды | NOT NULL бағанға мән берілмеген | мәнін қосыңыз |
| ORA-02290 | CHECK бұзылды | мән шартқа сай емес | мәнін түзетіңіз |
| ORA-02291 | ата-жол табылмады | FK мәні ата-кестеде жоқ; INSERT реті қате | алдымен ата-кестеге енгізіңіз |
| ORA-02292 | бала-жолдар бар | балалары бар ата-жол өшірілмек болды | алдымен балаларын өшіріңіз немесе `ON DELETE CASCADE` қолданыңыз |
| ORA-02449 | кестеге FK сілтейді | ата-кестеге DROP жасалды | бала → ата ретімен өшіріңіз немесе `CASCADE CONSTRAINTS` қосыңыз |
| ORA-02270 | сәйкес PK немесе UNIQUE жоқ | FK кілт емес бағанға сілтеп тұр | REFERENCES-те PK бағанын көрсетіңіз |
| ORA-02267 | FK мен PK типтері сәйкес емес | мысалы, NUMBER баған VARCHAR2 бағанға сілтейді | типтерін бірдей етіңіз |
| ORA-02436 | CHECK ішінде SYSDATE | `CHECK (d <= SYSDATE)` | бұл шартты CHECK-ке жазуға болмайды |
| ORA-01722 | сан емес | сан бағанына мәтін берілген | санды тырнақшасыз жазыңыз |
| ORA-01861 | күн форматы сәйкес емес | күн `'2005-03-14'` деп жай мәтінмен жазылған | `DATE '2005-03-14'` деп жазыңыз |
| ORA-12899 | мән тым ұзын | `VARCHAR2(20)` бағанға 30 таңба берілген | бағанды үлкейтіңіз немесе мәнді қысқартыңыз |
| ORA-00913 / ORA-00947 | мән тым көп / жетіспейді | VALUES-тегі мән саны бағандар санымен сәйкес емес | INSERT-те баған тізімін жазыңыз |
| ORA-00918 | баған екіұшты | JOIN-да аттас баған кесте атынсыз жазылған | `s.group_id` деп жазыңыз |
| ORA-00979 / ORA-00937 | GROUP BY қатесі | SELECT-тегі баған GROUP BY-да жоқ | бағанды GROUP BY-ға қосыңыз |
| ORA-00934 | агрегат функция WHERE-де | `WHERE AVG(...) > ...` | шартты HAVING-ке көшіріңіз |

Синтаксистік қателердің коды нұсқаға байланысты өзгереді. Oracle 23ai/26ai нақтырақ код береді (ORA-03062, ORA-03050), ал 21c және одан ескі нұсқалар көбінесе ORA-00907 немесе ORA-00904 береді.

---

## 10. Жаттығулар (кітапхана)

Жауаптары: [`answers/tutorial_exercises.txt`](answers/tutorial_exercises.txt). Алдымен өзіңіз жазыңыз! Жауаптағы деректер — бір ғана мүмкін нұсқа, сондықтан сіздің деректеріңізбен сұрау нәтижелері басқаша болуы мүмкін.

### Ж1. Жобалау
> Кітапханада кітаптар бар. Әр кітаптың бір авторы бар, ал бір автор бірнеше кітап жазуы мүмкін. Оқырмандар кітапты алып, кейін қайтарады. Бір оқырман бір кітапты бірнеше рет алуы мүмкін.

1. Қандай кестелер керек?
2. Кестелер арасында қандай байланыстар бар (1:N, M:N)?
3. Әр кестенің PK-сы мен FK-сы қандай?
4. Неге кітап алу кестесінде PK ретінде (`book_id`, `reader_id`) жұбын алуға болмайды?

### Ж2. CREATE TABLE
Мына талаптар бойынша 4 кесте құрыңыз. Барлық шектеуге ат беріңіз.
- **AUTHORS:** `author_id` (PK), `full_name` (міндетті), `country`.
- **BOOKS:** `book_id` (PK), `title` (міндетті), `author_id` (міндетті, FK), `publish_year` (1450-ден үлкен), `isbn` (қайталанбайды), `copies` (әдепкі мәні 1, теріс болмайды).
- **READERS:** `reader_id` (PK), `full_name` (міндетті), `phone` (қайталанбайды), `reg_date` (міндетті, әдепкі мәні — бүгінгі күн).
- **LOANS:** `loan_id` (PK), `book_id` (міндетті, FK), `reader_id` (міндетті, FK), `loan_date` (міндетті, әдепкі мәні — бүгінгі күн), `return_date` (бос болуы мүмкін, бірақ `loan_date`-тен ерте болмауы керек).

### Ж3. Қатені табыңыз
Бұл кодта **4 қате** бар. Оларды тауып, түзетіңіз:
```sql
CREATE TABLE loans (
    loan_id      NUMBER(8) PRIMARY KEY
    book_id      NUMBER(6) NOT NULL REFERENCES books(book_id),
    reader_id    NUMBER(6) NOT NULL REFERENCES reader(reader_id),
    loan_date    DATE DEFAULT SYSDATE NOT NULL,
    return_date  DATE CHECK (return_date >= SYSDATE),
);
```
Қосымша сұрақ: бұл кодта шектеулерге ат берілмеген. Бұл қате емес, бірақ неге жаман?

### Ж4. INSERT
3 автор, 5 кітап, 4 оқырман және 6 кітап алу жазбасын енгізіңіз. Деректер мына шарттарға сай болсын:
- бір оқырман бір кітапты екі рет алсын;
- кемінде бір кітап ешқашан алынбасын;
- кемінде бір оқырман ештеңе алмасын;
- 2–3 кітап әлі қайтарылмасын (`return_date` = NULL);
- бір INSERT-те `copies` пен `reg_date` бағандарын көрсетпеңіз де, DEFAULT мәні қойылғанын тексеріңіз.

Тағы екі INSERT жазыңыз: біреуі FK-ны, екіншісі CHECK-ті бұзсын. Қандай қате шығатынын **іске қоспай тұрып** болжап көріңіз.

### Ж5. Сұраулар
- a) Барлық кітаптардың атауы мен шыққан жылы, ең жаңасынан бастап.
- b) 1940 жылдан кейін шыққан кітаптар.
- c) Әр кітап және оның авторының аты.
- d) Әлі қайтарылмаған кітаптар: оқырманның аты, кітаптың атауы, алған күні.
- e) Әр оқырманның кітап алған саны, оның ішінде ештеңе алмағандары **0**-мен шықсын (кеңес: `LEFT JOIN` және `COUNT(*)` емес, `COUNT(баған)`).
- f) Ешқашан алынбаған кітаптар (екі тәсілмен: `LEFT JOIN` және `NOT EXISTS`).
- g) Кемінде 2 кітабы бар авторлар.

---

## 11. Өз лабыңызға чек-лист

- [ ] Пәндік сала таңдалды, кемінде 6 кесте бар
- [ ] ER-диаграмма сызылды (қағазда немесе draw.io, dbdiagram.io сияқты құралда)
- [ ] Әр кестеде PK бар
- [ ] Әр 1:N байланыс үшін "көп" жақта FK бар
- [ ] Әр M:N байланыс үшін аралық кесте бар
- [ ] 1NF, 2NF және 3NF тексерілді (1-бөлімдегі 3 сұрақ)
- [ ] Типтер дұрыс: ақша — `NUMBER(10,2)`, күн — `DATE`, телефон — `VARCHAR2`
- [ ] NOT NULL, UNIQUE, CHECK шектеулері қойылды, бәріне ат берілді
- [ ] Кестелер ата → бала ретімен құрылды
- [ ] Негізгі кестелерде кемінде 20 жол бар, FK мәндері ата-кестеде бар
- [ ] `COMMIT` жазылды
- [ ] 10–15 сұрау бар: WHERE, ORDER BY, JOIN, GROUP BY, HAVING, LEFT JOIN, subquery
- [ ] Шектеулерді көрсететін 2–3 қате INSERT бар (комментарий ретінде)
- [ ] Скрипт `.txt` файлына сақталды және бос базада басынан аяғына дейін қатесіз орындалды

Толық үлгіні [`example/online_store.txt`](example/online_store.txt) файлынан көре аласыз. Бірақ алдымен кодты өзіңіз жазыңыз.

**Келесі қадам:** [2_cheatsheet.md](2_cheatsheet.md) — жаттауға арналған шпаргалка.
