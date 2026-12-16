# Билеттердегі теория сұрақтарының жауаптары

Қағазда әр сұраққа анықтама және бір шағын мысал жеткілікті.

---

## Билет 1

### 1. What is the main difference between records and INDEX BY tables?

| | RECORD | INDEX BY table |
|---|---|---|
| Құрамы | Типтері әртүрлі өрістер (бір "жол") | Типі бірдей көп элемент (бір "баған") |
| Өлшемі | Өрістер саны белгілі, өзгермейді | Элемент қосқан сайын өседі |
| Қатынау | Атымен: `v_emp.salary` | Кілтімен: `t(5)`, `t('SA_REP')` |
| Жасау | `TYPE ... IS RECORD (...)` немесе `%ROWTYPE` | `TYPE ... IS TABLE OF ... INDEX BY PLS_INTEGER` |

Екеуін біріктіруге болады: `TABLE OF employees%ROWTYPE INDEX BY PLS_INTEGER`. Бұл record-тардан тұратын кесте, `t(i).salary` деп қатынайсың.

### 2. Describe NEW and OLD qualifiers, and their structure.

`:NEW` пен `:OLD` row-level триггердегі псевдо-record-тар. Олардың құрылымы кестенің жолымен бірдей (`кесте%ROWTYPE`), сондықтан `:NEW.salary`, `:OLD.last_name` деп жазасың.

| Операция | `:OLD` | `:NEW` |
|---|---|---|
| INSERT | бәрі NULL | енгізіліп жатқан мән |
| UPDATE | өзгеріске дейінгі мән | өзгерістен кейінгі мән |
| DELETE | өшіріліп жатқан мән | бәрі NULL |

Есте сақта:
- `WHEN` ішінде қос нүктесіз (`NEW.salary`), ал триггер денесінде қос нүктемен (`:NEW.salary`) жазылады.
- `:NEW`-ді тек BEFORE row триггерінде өзгертуге болады.
- Statement-level триггерде `:NEW` пен `:OLD` жоқ.

---

## Билет 2

### 1. Private and public components of the package.

- **Public:** spec-те (`CREATE PACKAGE`) жарияланған компонент. Сырттан `пакет.ат` деп шақыруға болады, мысалы `emp_pkg.get_salary(100)`.
- **Private:** тек body-де (`CREATE PACKAGE BODY`) жазылған компонент. Ол тек осы пакеттің ішінде көрінеді. Сырттан шақырсаң, `PLS-00302: component must be declared` қатесі шығады.

Мақсаты: іске асыруды жасыру (encapsulation). Пайдаланушы тек керекті процедураларды көреді, ал көмекші функцияларды (мысалы, `valid_dept`) көрмейді. Private бөлікті өзгерткенде, spec пен оған тәуелді объектілерді қайта компиляциялау керек болмайды.

### 2. What is the section WHEN for?

`WHEN` row-level триггердің шарты. Шарт TRUE болса ғана триггердің денесі орындалады.

```sql
CREATE OR REPLACE TRIGGER trg_student_no_expel
BEFORE DELETE ON students
FOR EACH ROW
WHEN (OLD.grade > 90)
BEGIN
    RAISE_APPLICATION_ERROR(-20002, 'Cannot expel');
END;
/
```

Ережелері:
- тек `FOR EACH ROW` триггерінде қолданылады;
- `NEW` / `OLD` қос нүктесіз жазылады;
- шарт жақшада болады;
- ішкі сұраныс (subquery) жазуға болмайды.

---

## Билет 3

### 1. Different ways of invoking functions.

1. PL/SQL өрнегінде: `v_name := get_dept_name(60);`
2. Басқа процедураның параметрі ретінде: `DBMS_OUTPUT.PUT_LINE(get_dept_name(60));`
3. Шартта: `IF valid_deptid(15) THEN ...`
4. SQL ішінде: SELECT тізімінде, WHERE/HAVING, ORDER BY, INSERT ... VALUES, UPDATE ... SET.
   Мысалы: `SELECT last_name, get_annual_comp(salary, commission_pct) FROM employees;`
5. Host айнымалыға: `EXECUTE :g_name := get_dept_name(60)`

SQL ішінде шақыру шектеулері:
- функцияның тек IN параметрлері болуы керек;
- BOOLEAN қайтармауы керек (23ai-ға дейін);
- SELECT ішінен шақырылса, DML жасамауы керек.

### 2. What is the sequence of execution of statement and row triggers?

1. BEFORE statement триггері (бір рет)
2. Әр жол үшін:
   - BEFORE row триггері;
   - жолдың өзі өзгереді (DML);
   - AFTER row триггері.
3. AFTER statement триггері (бір рет)

Оператор бірде-бір жолды өзгертпесе, statement триггерлері бәрібір бір рет іске қосылады, ал row триггерлері мүлде іске қосылмайды. Бұл 1_tasks.md E11-де көрсетілген.

---

## Билет 4

### 1. What is overloading? And what are its limitations?

Overloading дегеніміз бір пакетте (немесе бір блокта) аттары бірдей, бірақ параметрлері әртүрлі бірнеше процедура не функция жариялау. Параметрлер санымен, ретімен немесе тип тобымен ерекшеленуі керек.

```sql
FUNCTION get_employee (p_id   IN NUMBER)   RETURN employees%ROWTYPE;
FUNCTION get_employee (p_last IN VARCHAR2) RETURN employees%ROWTYPE;
```

Шектеулері (мұндайда overload жасауға болмайды):
- параметрлер тек атымен немесе тек режимімен (IN / OUT) ерекшеленсе;
- типтер бір топта болса, мысалы NUMBER пен INTEGER, VARCHAR2 мен CHAR;
- функциялар тек қайтаратын типімен ерекшеленсе;
- процедура пакетте не блокта емес, standalone болса.

### 2. What is a mutating table?

Mutating table дегеніміз қазіргі DML оператор өзгертіп жатқан кесте. Row-level триггер сол кестені оқыса немесе өзгертсе, `ORA-04091: table is mutating` қатесі шығады. Себебі өзгеріс аяқталмаған, кесте "ортаңғы" күйде тұр.

Мысалы, employees кестесінің row триггері `SELECT COUNT(*) FROM employees` жасаса, UPDATE кезінде ORA-04091 шығады. Бір жолдық `INSERT ... VALUES` кезінде қате шықпайды, бірақ бұған сенуге болмайды.

Шешімдері:
- statement-level триггер (AFTER statement кезінде кестені еркін оқуға болады, 1_tasks.md E13-ті қара);
- compound trigger (row бөлігінде мәндерді жинап, AFTER STATEMENT бөлігінде тексеру).
