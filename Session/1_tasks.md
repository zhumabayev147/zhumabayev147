# Сессия тапсырмалары: тақырып бойынша

Тапсырмалар Practice 5, 8, 9, 10, 11 мен лаб қорғауда берілетін тапсырмалардың үлгісімен құрылды. Сессияда кесте мен шарт басқаша болуы мүмкін, бірақ логикасы осындай болады.

- Кестелер: [0_setup.sql](0_setup.sql). Атаулары Oracle HR схемасындағыдай.
- Жауаптар: [answers/1_tasks.sql](answers/1_tasks.sql). Әр жауаптың астында күтілетін нәтиже жазылған.
- Қиындығы: ★ жеңіл, ★★ орташа, ★★★ қиын.

Алдымен өзің жаз, содан кейін ғана жауапқа қара.

## Кестелер

| Кесте | Бағандары |
|---|---|
| `departments` | department_id, department_name, city |
| `jobs` | job_id, job_title, min_salary, max_salary |
| `employees` | employee_id, first_name, last_name, email, hire_date, job_id, salary, commission_pct, manager_id, department_id |
| `students` | student_id, first_name, last_name, group_name, grade, status |
| `emp_audit` | action, employee_id, old_salary, new_salary, changed_by, changed_at |

Тізбек (sequence): `employees_seq` (200-ден басталады).

Деректер туралы бірнеше дерек:
- 60-бөлімде (IT) 3 қызметкер бар;
- 70-бөлім (Public Relations) бос;
- 109-қызметкердің бөлімі NULL;
- студенттердің екеуінің бағасы 90-нан жоғары: Arman 95, Aruzhan 91.

---

## A. RECORD

**Шаблон:**
```sql
DECLARE
    TYPE emp_rec_t IS RECORD (
        name    VARCHAR2(50),
        salary  employees.salary%TYPE
    );
    v_emp  emp_rec_t;
    v_row  employees%ROWTYPE;
BEGIN
    SELECT first_name, salary INTO v_emp FROM employees WHERE employee_id = 100;
    SELECT * INTO v_row FROM employees WHERE employee_id = 100;
    DBMS_OUTPUT.PUT_LINE(v_emp.name || ' ' || v_row.salary);
END;
/
```
Record жасаудың 2 тәсілі бар: өз типіңді `TYPE ... IS RECORD` арқылы жариялау немесе `кесте%ROWTYPE` қолдану. Өрістерге `айнымалы.өріс` деп қатынайсың.

**A1 ★** Өз RECORD типіңді жарияла: аты-жөні (`full_name`), жалақысы, бөлім атауы. 103-қызметкердің деректерін бір SELECT-пен (JOIN) осы record-қа оқы. Нәтижені `Aigerim Sadykova | 9000 | IT` түрінде шығар.

**A2 ★** `departments%ROWTYPE` айнымалысын жарияла. Бөлім нөмірін айнымалыдан ал немесе пайдаланушыдан `&dept_id` арқылы сұра. Бөлімнің бүкіл жолын оқып, `Department 60: IT, city: Almaty` түрінде шығар. *(Practice 5 №2 сияқты.)*

**A3 ★★** 104 және 999 қызметкерлерін цикл ішінде кезекпен `employees%ROWTYPE`-қа оқы.
- Табылса, `Nurlan Abenov earns 6000` деп шығар.
- Табылмаса, `Employee 999 not found` деп шығарып, циклды жалғастыр.

Кеңес: цикл ішінде ішкі `BEGIN ... EXCEPTION ... END;` блогын қолдан.

**A4 ★★** Record арқылы DML:
- а) 105-қызметкердің жолын `employees%ROWTYPE`-қа оқы. Record-та мыналарды өзгерт:
  - id-ді `employees_seq`-тен ал;
  - email-ді `MKARIMOVA2` қыл;
  - жалақыны 10%-ке көбейт;
  - hire_date-ке бүгінгі күнді қой.

  Содан кейін `INSERT INTO employees VALUES v_emp` арқылы жаңа қызметкер қос.
- ә) 104-қызметкерді record-қа оқып, жалақысын 6500 қыл, сосын `UPDATE employees SET ROW = v_emp` арқылы жаңарт.

Соңында `ROLLBACK` жаса.

---

## B. INDEX BY TABLE

**Шаблон:**
```sql
DECLARE
    TYPE num_tab_t IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    TYPE emp_tab_t IS TABLE OF employees%ROWTYPE INDEX BY PLS_INTEGER;
    t  num_tab_t;
    i  PLS_INTEGER;
BEGIN
    t(1) := 10;
    t(5) := 50;

    i := t.FIRST;
    WHILE i IS NOT NULL LOOP
        DBMS_OUTPUT.PUT_LINE(i || ' = ' || t(i));
        i := t.NEXT(i);
    END LOOP;
END;
/
```
Әдістері: `COUNT`, `FIRST`, `LAST`, `NEXT(i)`, `PRIOR(i)`, `EXISTS(i)`, `DELETE`, `DELETE(i)`.

Кілттер 1, 2, 3 болып қатар тұрмаса (мысалы, 10, 20, 30), `FOR i IN 1..t.COUNT` қолданба: `FIRST`/`NEXT` арқылы жүр.

**B1 ★** 1-ден 10-ға дейінгі сандардың квадраттарын INDEX BY кестесіне сал. Оларды кері ретпен (10-нан 1-ге дейін) `10^2 = 100` түрінде шығар, соңында қосындысын шығар.

**B2 ★★** 10, 20, ..., 100 бөлімдерінің атауларын INDEX BY кестесіне жүкте, кілт ретінде `department_id`-ді қолдан. Алдымен элементтер санын (`COUNT`) шығар. Содан кейін бәрін `FIRST`/`NEXT` арқылы `60 - IT` түрінде шығар. Неге мұнда `FOR i IN 1..COUNT` жарамайды? *(Practice 5 №4 сияқты.)*

**B3 ★★** `employees%ROWTYPE` элементтерінен тұратын INDEX BY кестесін жарияла. 60-бөлімнің қызметкерлерін курсор циклымен жүкте. Әрқайсысын `Aigerim Sadykova - 9000` түрінде шығар. Содан кейін ең жоғары жалақы алатын қызметкерді `MAX`-сыз, коллекцияны аралап тап.

**B4 ★★** Кестеге `t(1..5) = 10, 20, 30, 40, 50` мәндерін сал, сосын `t.DELETE(3)` жаса. `COUNT`, `FIRST`, `LAST`, `PRIOR(4)`, `NEXT(2)`, `EXISTS(3)` мәндерін шығар, содан кейін қалған элементтерді шығар.
- ә) Осы кестені `FOR k IN 1..t.COUNT` деп аралап шықсақ не болады және неге?

**B5 ★★★** Кілті VARCHAR2 болатын кесте (`INDEX BY VARCHAR2(10)`) арқылы әр `job_id` бойынша қызметкер санын есепте. `GROUP BY` қолданба: әр қызметкер үшін `EXISTS` арқылы тексеріп, санды бірге арттыр. Нәтижені кілт ретімен шығар, соңында жалпы санды шығар.

---

## C. FUNCTION

**Шаблон:**
```sql
CREATE OR REPLACE FUNCTION get_salary (p_id IN employees.employee_id%TYPE)
RETURN NUMBER
IS
    v_sal  employees.salary%TYPE;
BEGIN
    SELECT salary INTO v_sal FROM employees WHERE employee_id = p_id;
    RETURN v_sal;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN NULL;
END get_salary;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE(get_salary(100));
END;
/

SELECT last_name, get_salary(employee_id) FROM employees;
```
Функция міндетті түрде `RETURN` арқылы мән қайтарады. Оны блокта, өрнекте немесе SELECT ішінде шақыруға болады. Тек BOOLEAN қайтаратын функцияны 21c-де SELECT ішінде шақыруға болмайды.

**C1 ★** `GET_DEPT_NAME(p_dept_id)` функциясы бөлім атауын қайтарсын, бөлім жоқ болса `'Unknown'` қайтарсын.
- Блоктан 60 және 999 үшін шақыр.
- Содан кейін SELECT ішінде барлық SA_REP қызметкерлерінің аты мен бөлім атауын шығар. Aliya-ның бөлімі NULL: оған не шығады?

**C2 ★** *(Practice 9 №2)* `GET_ANNUAL_COMP(p_sal, p_comm)` жылдық табысты қайтарсын: `salary*12 + commission_pct*salary*12`. Параметрдің біреуі немесе екеуі де NULL болса да, функция NULL қайтармауы керек. Оны 80-бөлім үшін SELECT ішінде қолдан, `(5000, NULL)` және `(NULL, NULL)` үшін тексер.

**C3 ★★** `COUNT_EMP(p_dept_id)` бөлімдегі қызметкер санын қайтарсын.
- SELECT ішінде әр бөлімнің қызметкер санын шығар.
- Функцияны WHERE ішінде қолданып, қызметкері жоқ бөлімдерді тап.

Сұрақ: мұнда `NO_DATA_FOUND`-ты өңдеу керек пе?

**C4 ★★** `GRADE_LETTER(p_grade)` бағаны әріпке айналдырсын: 90 және жоғары → `'A'`, 75–89 → `'B'`, 60–74 → `'C'`, қалғаны → `'F'`, NULL → `'N/A'`. Баға 0-ден кіші немесе 100-ден үлкен болса, `RAISE_APPLICATION_ERROR(-20010, ...)` шығарсын.
- Студенттер кестесімен SELECT-те қолдан.
- 150 үшін блокта шақырып, қатені ұста.

**C5 ★★** *(Practice 9 №3)* Функция мен процедура жаз.
- `VALID_DEPTID(p_dept_id) RETURN BOOLEAN`: бөлім бар болса TRUE қайтарады.
- `ADD_EMPLOYEE` процедурасының параметрлері:
  - first_name, last_name, email;
  - job: default `'SA_REP'`;
  - mgr: default 106;
  - sal: default 6000;
  - comm: default 0;
  - dept: default 80.

  id-ді `employees_seq`-тен ал, hire_date-ке `TRUNC(SYSDATE)` қой. `VALID_DEPTID` FALSE қайтарса, қызметкерді қоспай, хабар шығар.

Jane Harris-ті 15-бөлімге, Joe Harris-ті 80-бөлімге қос, қалған параметрлер default болсын. Әрқайсысының нәтижесі қандай?

**C6 ★★** `GET_EMP(p_id) RETURN employees%ROWTYPE`: функция қызметкердің бүкіл жолын record ретінде қайтарсын. 107 үшін шақырып, қызметкердің аты-жөнін, лауазымын, жалақысын шығар.
- ә) `get_emp(999)` шақырсақ не болады? Қатені қай жерде ұстауға болады?

---

## D. PACKAGE

**Шаблон:**
```sql
CREATE OR REPLACE PACKAGE pkg_name IS
    g_counter  NUMBER := 0;
    PROCEDURE proc1 (p_id IN NUMBER);
    FUNCTION  func1 (p_id IN NUMBER) RETURN NUMBER;
END pkg_name;
/

CREATE OR REPLACE PACKAGE BODY pkg_name IS

    FUNCTION helper (p_x IN NUMBER) RETURN BOOLEAN IS
    BEGIN
        RETURN p_x > 0;
    END helper;

    PROCEDURE proc1 (p_id IN NUMBER) IS
    BEGIN
        IF helper(p_id) THEN
            g_counter := g_counter + 1;
        END IF;
    END proc1;

    FUNCTION func1 (p_id IN NUMBER) RETURN NUMBER IS
    BEGIN
        RETURN p_id * 2;
    END func1;

END pkg_name;
/

EXEC pkg_name.proc1(10)
```
- **Spec** (`PACKAGE`): сырттан көрінетін (public) бөлік. **Body** (`PACKAGE BODY`): іске асыру.
- Spec-те жоқ, тек body-де жазылған функция **private** болады (мысалдағы `helper`). Оны сырттан шақыруға болмайды.
- Private функцияны оны қолданатын процедурадан **жоғары** жаз. Әйтпесе forward declaration керек.
- Spec-тегі тақырып body-дегімен дәл бірдей болуы керек.

**D1 ★★** `DEPT_PKG` пакеті:
- `get_name(p_id) RETURN VARCHAR2`: бөлім атауын қайтарады (жоқ болса NULL);
- `add_dept(p_name, p_city)`: жаңа бөлімнің id-і = ең үлкен id + 10;
- `del_dept(p_id)`: бөлімде қызметкер болса `RAISE_APPLICATION_ERROR(-20020, ...)`; ештеңе өшпесе, `not found` хабарын шығарады (`SQL%NOTFOUND`).

Тексер:
1. `'Security'` (Astana) бөлімін қос.
2. Оның атын `get_name` арқылы шығар.
3. Сол бөлімді өшір.
4. 999 мен 60 бөлімдерін өшіріп көр.

**D2 ★★** *(Practice 10)* `EMP_PKG` пакеті:
- `add_employee(p_first, p_last, p_sal, p_job DEFAULT 'SA_REP', p_dept DEFAULT 80)`:
  - email = атының бірінші әрпі + фамилиясының алғашқы 7 әрпі, бас әріппен;
  - бөлімді **private** `valid_dept` функциясы тексерсін, бөлім жоқ болса `-20030`;
- `get_salary(p_id) RETURN NUMBER`;
- `raise_salary(p_id, p_pct)`: жалақыны `p_pct` пайызға көтереді; қызметкер табылмаса, хабар шығарады.

Тексер:
1. Ayan Mukhamediyarov-ты (7000) қос.
2. Бір қызметкерді 15-бөлімге қосып көр.
3. 108-қызметкердің жалақысын 10%-ке көтеріп, жаңа жалақысын шығар.

Сұрақ: `emp_pkg.valid_dept(80)`-ті сырттан шақырсақ не болады?

**D3 ★★★** *(Practice 10, overloading)* `EMP_INFO_PKG` пакетінде екі `get_employee` функциясы болсын. Біреуі id бойынша, екіншісі фамилия бойынша іздейді, екеуі де `employees%ROWTYPE` қайтарады. `print_employee(p_emp employees%ROWTYPE)` процедурасы жолды бір жолға шығарсын. 103 және `'Bekov'` үшін тексер.

**D4 ★★** `STUDENT_PKG` пакеті:
- `add_student(p_first, p_last, p_group, p_grade)`: баға 0..100 аралығында болмаса `-20040`; id = ең үлкен id + 1;
- `expel_student(p_id)`:
  - бағасы 90-нан жоғары болса `-20041` (шығаруға болмайды);
  - әйтпесе `status = 'EXPELLED'` қояды;
  - студент жоқ болса, хабар шығарады;
- `avg_grade(p_group) RETURN NUMBER`;
- `expelled_count RETURN NUMBER`: осы сессияда неше студент шығарылғанын қайтарады (body ішіндегі глобал айнымалы).

Тексер:
1. 1, 2, 99 студенттерін шығарып көр.
2. Бағасы 120 болатын студентті, содан кейін бағасы 77 болатын студентті қос.
3. IS-21 тобының орташа бағасын шығар.
4. `expelled_count` мәнін шығар.

Сұрақ: `ROLLBACK`-тен кейін `expelled_count` неше болады және неге?

**D5 ★** Body-сыз `COMPANY_RULES` пакеті:
- тұрақтылар: `c_min_salary = 1000`, `c_max_salary = 50000`, `c_bonus_pct = 0.1`;
- exception: `e_bad_salary`.

Блокта:
1. 103-қызметкердің бонусын есепте.
2. 60000 жалақыны шекпен салыстыр.
3. Шектен тыс болса, `e_bad_salary` шығарып, оны ұста.

---

## E. TRIGGER

**Шаблон:**
```sql
CREATE OR REPLACE TRIGGER trg_name
BEFORE INSERT OR UPDATE OF salary ON employees
FOR EACH ROW
WHEN (NEW.salary IS NOT NULL)
DECLARE
    v_cnt  NUMBER;
BEGIN
    IF :NEW.salary < 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'message');
    END IF;
END;
/
```
- **Операцияны тапсырманың сөзінен анықта:**
  - "енгізуге болмайды" → `BEFORE INSERT`;
  - "өзгертуге болмайды" → `BEFORE UPDATE OF баған`;
  - "өшіруге / шығаруға болмайды" → `BEFORE DELETE`.
- **`:NEW` пен `:OLD`:** INSERT-те тек `:NEW` бар, DELETE-те тек `:OLD` бар, UPDATE-те екеуі де бар.
- **Қос нүкте:** `WHEN` ішінде `NEW` / `OLD` қос нүктесіз жазылады, ал `BEGIN` ішінде `:NEW` / `:OLD` деп жазылады.
- **Тыйым салу:** тек `BEFORE` триггерімен. Қате нөмірі -20000 мен -20999 аралығында болуы керек.
- **:NEW-ді өзгерту:** тек `BEFORE ... FOR EACH ROW` триггерінде болады.
- **DECLARE:** триггерде айнымалы керек болса ғана жазылады.

**E1 ★** Жалақы минус болса, INSERT пен UPDATE-ке рұқсат берме (`-20001`).

**E2 ★** Бағасы 90-нан жоғары студентті өшіруге болмайды (`-20002`). Қате хабарында студенттің аты мен бағасы болсын. `WHEN` бөлімін қолдан.
- ә) IS-22 тобын түгел өшірсек не болады?

**E3 ★** Жалақыны азайтуға болмайды (`-20003`). Қате хабарында ескі және жаңа жалақы болсын.

**E4 ★★** Жалақы JOBS кестесіндегі сол лауазымның `min_salary` мен `max_salary` аралығында болсын (`-20004`). Тексеріс INSERT кезінде де, salary немесе job_id өзгергенде де орындалсын. *(Practice 11 №2-нің жалпы нұсқасы.)*

**E5 ★★** Аудит: employees кестесіне INSERT, salary-ге UPDATE немесе DELETE жасалғанда `EMP_AUDIT` кестесіне жол жаз:
- action: `'INSERT'`, `'UPDATE'` немесе `'DELETE'`;
- employee_id;
- ескі және жаңа жалақы;
- `USER`, `SYSDATE`.

**E6 ★★** BEFORE INSERT триггері бос бағандарды өзі толтырсын:
- `employee_id` бос болса, `employees_seq`-тен алсын;
- `email` бос болса, атының бірінші әрпі + фамилия, бас әріппен;
- `hire_date` бос болса, бүгінгі күн;
- фамилия әрқашан `INITCAP` болсын.

Тек first_name, last_name, job_id, salary, department_id беріп тексер.

**E7 ★★** *(Practice 11 №4)* Қызметкері бар бөлімді өшіруге болмайды (`-20007`). Қате хабарында бөлімнің атауы мен қызметкер саны болсын.

**E8 ★★** *(Practice 11 №1)* Бөлім өшірілгенде оның қызметкерлері де өшсін. Неше қызметкер өшкенін шығар.

**E9 ★** *(Practice 11 №6)* students кестесіне INSERT, UPDATE немесе DELETE жасалғанда операцияға қарай хабар шығар:
- `Student Ali is added`;
- `Student Arman: grade 95 -> 100`;
- `Student Ali is deleted`.

**E10 ★★** students кестесіне триггер:
- баға 0..100 аралығынан шықса, қате шығарсын (`-20010`);
- баға 90 және одан жоғары болса, `status = 'EXCELLENT'` өзі қойылсын;
- баға 50-ден төмен болса, `'RISK'` қойылсын;
- қалған жағдайда `'ACTIVE'` қойылсын.

Сұрақ: неге бұл тек BEFORE триггерінде жұмыс істейді?

**E11 ★★** employees кестесіне бір statement-level және бір row-level `BEFORE UPDATE` триггерін жаса, әрқайсысы өз хабарын шығарсын. 60-бөлімнің, содан кейін 70-бөлімнің жалақысын жаңарт. Әр триггер неше рет іске қосылды?

**E12 ★★** *(Oracle курсындағы SECURE_EMP)* employees кестесін тек жұмыс күндері 08:00–18:00 аралығында өзгертуге болсын (statement-level триггер, `-20012`).

**E13 ★★★** Бір бөлімде 5-тен көп қызметкер болмасын (`-20013`). Сұрақтар:
- Неге row-level триггер мұнда ORA-04091 (mutating table) береді?
- Оның орнына не қолдану керек?

**E14 ★★★** `emp_dept_v` view-ін жаса: employees JOIN departments (employee_id, first_name, last_name, job_id, salary, department_name).
- Триггерсіз view арқылы INSERT жасап көр: не болады?
- View-ге `INSTEAD OF INSERT` триггерін жаз: ол бөлім атауы бойынша `department_id`-ді тауып, employees кестесіне жол қоссын.
- Бөлім табылмаса, `-20014` шығарсын.

---

## Тапсырма сөзінен кодқа

| Тапсырмада жазылғаны | Кодта не жазасың |
|---|---|
| raise an error / рұқсат берме / болмайды | `RAISE_APPLICATION_ERROR(-20xxx, '...')` |
| before insert / енгізуге болмайды | `BEFORE INSERT ... FOR EACH ROW` |
| cannot be changed / өзгертуге болмайды | `BEFORE UPDATE OF баған` |
| cannot be deleted / өшіруге, шығаруға болмайды | `BEFORE DELETE` |
| if no update/delete occurs | `IF SQL%NOTFOUND THEN` немесе `SQL%ROWCOUNT = 0` |
| employee does not exist | `EXCEPTION WHEN NO_DATA_FOUND` |
| already exists / duplicate | `WHEN DUP_VAL_ON_INDEX` |
| return / қайтарсын | `FUNCTION ... RETURN тип` |
| check if exists, TRUE / FALSE | `RETURN BOOLEAN` функциясы |
| display / output / шығар | `DBMS_OUTPUT.PUT_LINE` |
| depending on the operation | `IF INSERTING ... ELSIF UPDATING ... ELSIF DELETING` |
| use ... as the default | параметрде `DEFAULT` |
| private | тек package body-де жазылады |
| same name, different parameters | overloading |
| for each department / employee | курсор циклы `FOR r IN (SELECT ...) LOOP` |
