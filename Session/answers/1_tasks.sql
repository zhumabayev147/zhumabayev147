-- =====================================================================
-- Session/answers/1_tasks.sql : 1_tasks.md тапсырмаларының жауаптары
-- ---------------------------------------------------------------------
-- Алдымен 0_setup.sql іске қосылған болуы керек.
-- Әр тапсырма бір-біріне тәуелсіз: деректерді өзгертетін тапсырма
-- соңында ROLLBACK жасайды, триггер тапсырмалары триггерін өшіреді.
-- "Нәтиже:" деген түсініктемелер Oracle 21c және 23ai-да тексерілген.
-- =====================================================================

SET SERVEROUTPUT ON


-- =====================================================================
-- A. RECORD
-- =====================================================================

-- ---------------------------------------------------------------------
-- A1. Өз RECORD типің: 103-қызметкердің аты-жөні, жалақысы, бөлімі
-- ---------------------------------------------------------------------
DECLARE
    TYPE emp_info_t IS RECORD (
        full_name  VARCHAR2(50),
        salary     employees.salary%TYPE,
        dept_name  departments.department_name%TYPE
    );
    v_emp  emp_info_t;
BEGIN
    SELECT e.first_name || ' ' || e.last_name, e.salary, d.department_name
    INTO   v_emp
    FROM   employees e
    JOIN   departments d ON d.department_id = e.department_id
    WHERE  e.employee_id = 103;

    DBMS_OUTPUT.PUT_LINE(v_emp.full_name || ' | ' || v_emp.salary || ' | ' || v_emp.dept_name);
END;
/
-- Нәтиже:
-- Aigerim Sadykova | 9000 | IT


-- ---------------------------------------------------------------------
-- A2. %ROWTYPE: бөлімнің бүкіл жолын бір айнымалыға оқу
-- ---------------------------------------------------------------------
DECLARE
    v_dept  departments%ROWTYPE;
    v_id    departments.department_id%TYPE := 60;
    -- 60 орнына мәнді пайдаланушыдан сұрауға да болады
    -- (substitution variable, 1_tasks.md A2 қара)
BEGIN
    SELECT * INTO v_dept
    FROM departments
    WHERE department_id = v_id;

    DBMS_OUTPUT.PUT_LINE('Department ' || v_dept.department_id || ': '
                         || v_dept.department_name || ', city: ' || v_dept.city);
END;
/
-- Нәтиже:
-- Department 60: IT, city: Almaty


-- ---------------------------------------------------------------------
-- A3. Record + NO_DATA_FOUND: 104 және 999 қызметкерлері
--     Цикл ішіндегі ішкі блок: қате циклды тоқтатпайды.
-- ---------------------------------------------------------------------
DECLARE
    v_emp  employees%ROWTYPE;
BEGIN
    FOR r IN (SELECT 104 AS id FROM dual
              UNION ALL
              SELECT 999 FROM dual) LOOP
        BEGIN
            SELECT * INTO v_emp
            FROM employees
            WHERE employee_id = r.id;

            DBMS_OUTPUT.PUT_LINE(v_emp.first_name || ' ' || v_emp.last_name
                                 || ' earns ' || v_emp.salary);
        EXCEPTION
            WHEN NO_DATA_FOUND THEN
                DBMS_OUTPUT.PUT_LINE('Employee ' || r.id || ' not found');
        END;
    END LOOP;
END;
/
-- Нәтиже:
-- Nurlan Abenov earns 6000
-- Employee 999 not found


-- ---------------------------------------------------------------------
-- A4. Record арқылы INSERT және UPDATE ... SET ROW
-- ---------------------------------------------------------------------
-- а) 105-қызметкерді көшіріп, жаңа қызметкер қосу
DECLARE
    v_emp  employees%ROWTYPE;
BEGIN
    SELECT * INTO v_emp
    FROM employees
    WHERE employee_id = 105;

    v_emp.employee_id := employees_seq.NEXTVAL;
    v_emp.email       := v_emp.email || '2';
    v_emp.salary      := v_emp.salary * 1.1;
    v_emp.hire_date   := TRUNC(SYSDATE);

    INSERT INTO employees VALUES v_emp;

    DBMS_OUTPUT.PUT_LINE('New employee ' || v_emp.employee_id
                         || ', email ' || v_emp.email || ', salary ' || v_emp.salary);
END;
/
-- Нәтиже (id тізбектен алынады, 200 немесе одан үлкен сан болады):
-- New employee 200, email MKARIMOVA2, salary 5280

-- ә) 104-қызметкердің жалақысын record арқылы 6500 қылу
DECLARE
    v_emp  employees%ROWTYPE;
BEGIN
    SELECT * INTO v_emp
    FROM employees
    WHERE employee_id = 104;

    v_emp.salary := 6500;

    UPDATE employees
    SET ROW = v_emp
    WHERE employee_id = v_emp.employee_id;

    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' row updated');
END;
/
-- Нәтиже:
-- 1 row updated

SELECT employee_id, last_name, email, salary
FROM employees
WHERE employee_id = 104 OR last_name = 'Karimova'
ORDER BY employee_id;
ROLLBACK;


-- =====================================================================
-- B. INDEX BY TABLE
-- =====================================================================

-- ---------------------------------------------------------------------
-- B1. 1..10 сандарының квадраттары, кері ретпен және қосындысы
-- ---------------------------------------------------------------------
DECLARE
    TYPE num_tab_t IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    t_sq   num_tab_t;
    v_sum  NUMBER := 0;
BEGIN
    FOR i IN 1..10 LOOP
        t_sq(i) := i * i;
    END LOOP;

    FOR i IN REVERSE 1..10 LOOP
        DBMS_OUTPUT.PUT_LINE(i || '^2 = ' || t_sq(i));
        v_sum := v_sum + t_sq(i);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Sum = ' || v_sum);
END;
/
-- Нәтиже:
-- 10^2 = 100
-- 9^2 = 81
-- ...
-- 1^2 = 1
-- Sum = 385


-- ---------------------------------------------------------------------
-- B2. Бөлім атаулары, кілт = department_id (10, 20, ..., 100)
--     Кілттер 1,2,3 емес, сондықтан FOR i IN 1..COUNT жарамайды:
--     FIRST / NEXT арқылы жүреміз.
-- ---------------------------------------------------------------------
DECLARE
    TYPE dept_tab_t IS TABLE OF departments.department_name%TYPE
        INDEX BY PLS_INTEGER;
    t_dept  dept_tab_t;
    v_id    PLS_INTEGER;
BEGIN
    FOR i IN 1..10 LOOP
        v_id := i * 10;
        SELECT department_name INTO t_dept(v_id)
        FROM departments
        WHERE department_id = v_id;
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Count = ' || t_dept.COUNT);

    v_id := t_dept.FIRST;
    WHILE v_id IS NOT NULL LOOP
        DBMS_OUTPUT.PUT_LINE(v_id || ' - ' || t_dept(v_id));
        v_id := t_dept.NEXT(v_id);
    END LOOP;
END;
/
-- Нәтиже:
-- Count = 10
-- 10 - Administration
-- 20 - Marketing
-- ...
-- 100 - Finance


-- ---------------------------------------------------------------------
-- B3. Record-тар кестесі: 60-бөлімнің қызметкерлері және ең жоғары жалақы
--     (MAX-сыз, коллекцияны аралап табамыз)
-- ---------------------------------------------------------------------
DECLARE
    TYPE emp_tab_t IS TABLE OF employees%ROWTYPE INDEX BY PLS_INTEGER;
    t_emp   emp_tab_t;
    v_i     PLS_INTEGER := 0;
    v_best  PLS_INTEGER := 1;
BEGIN
    FOR r IN (SELECT * FROM employees
              WHERE department_id = 60
              ORDER BY employee_id) LOOP
        v_i := v_i + 1;
        t_emp(v_i) := r;
    END LOOP;

    FOR i IN 1..t_emp.COUNT LOOP
        DBMS_OUTPUT.PUT_LINE(t_emp(i).first_name || ' ' || t_emp(i).last_name
                             || ' - ' || t_emp(i).salary);
        IF t_emp(i).salary > t_emp(v_best).salary THEN
            v_best := i;
        END IF;
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Highest: ' || t_emp(v_best).first_name || ' '
                         || t_emp(v_best).last_name || ' ' || t_emp(v_best).salary);
END;
/
-- Нәтиже:
-- Aigerim Sadykova - 9000
-- Nurlan Abenov - 6000
-- Madina Karimova - 4800
-- Highest: Aigerim Sadykova 9000


-- ---------------------------------------------------------------------
-- B4. Коллекция әдістері: DELETE, COUNT, FIRST, LAST, PRIOR, NEXT, EXISTS
-- ---------------------------------------------------------------------
DECLARE
    TYPE num_tab_t IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    t  num_tab_t;
    i  PLS_INTEGER;
BEGIN
    FOR k IN 1..5 LOOP
        t(k) := k * 10;
    END LOOP;

    t.DELETE(3);

    DBMS_OUTPUT.PUT_LINE('COUNT    = ' || t.COUNT);
    DBMS_OUTPUT.PUT_LINE('FIRST    = ' || t.FIRST);
    DBMS_OUTPUT.PUT_LINE('LAST     = ' || t.LAST);
    DBMS_OUTPUT.PUT_LINE('PRIOR(4) = ' || t.PRIOR(4));
    DBMS_OUTPUT.PUT_LINE('NEXT(2)  = ' || t.NEXT(2));

    IF t.EXISTS(3) THEN
        DBMS_OUTPUT.PUT_LINE('EXISTS(3) = yes');
    ELSE
        DBMS_OUTPUT.PUT_LINE('EXISTS(3) = no');
    END IF;

    i := t.FIRST;
    WHILE i IS NOT NULL LOOP
        DBMS_OUTPUT.PUT_LINE('t(' || i || ') = ' || t(i));
        i := t.NEXT(i);
    END LOOP;
END;
/
-- Нәтиже:
-- COUNT    = 4
-- FIRST    = 1
-- LAST     = 5
-- PRIOR(4) = 2
-- NEXT(2)  = 4
-- EXISTS(3) = no
-- t(1) = 10
-- t(2) = 20
-- t(4) = 40
-- t(5) = 50

-- ә) FOR k IN 1..t.COUNT деп аралап шықсақ не болады?
DECLARE
    TYPE num_tab_t IS TABLE OF NUMBER INDEX BY PLS_INTEGER;
    t  num_tab_t;
BEGIN
    FOR k IN 1..5 LOOP
        t(k) := k * 10;
    END LOOP;
    t.DELETE(3);

    FOR k IN 1..t.COUNT LOOP
        DBMS_OUTPUT.PUT_LINE('t(' || k || ') = ' || t(k));
    END LOOP;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('ORA-01403: t(3) does not exist');
END;
/
-- Нәтиже:
-- t(1) = 10
-- t(2) = 20
-- ORA-01403: t(3) does not exist
-- Себебі: COUNT = 4, цикл 1,2,3,4 болып жүреді, ал t(3) өшірілген.
-- Тағы бір қате: t(5) мүлде шықпайды.


-- ---------------------------------------------------------------------
-- B5. Кілті VARCHAR2 кесте: әр job_id бойынша қызметкер саны
--     GROUP BY-сыз, тек коллекция арқылы санаймыз.
-- ---------------------------------------------------------------------
DECLARE
    TYPE cnt_tab_t IS TABLE OF NUMBER INDEX BY VARCHAR2(10);
    t_cnt    cnt_tab_t;
    v_key    VARCHAR2(10);
    v_total  NUMBER := 0;
BEGIN
    FOR r IN (SELECT job_id FROM employees) LOOP
        IF t_cnt.EXISTS(r.job_id) THEN
            t_cnt(r.job_id) := t_cnt(r.job_id) + 1;
        ELSE
            t_cnt(r.job_id) := 1;
        END IF;
    END LOOP;

    -- VARCHAR2 кілттер алфавит ретімен сақталады
    v_key := t_cnt.FIRST;
    WHILE v_key IS NOT NULL LOOP
        DBMS_OUTPUT.PUT_LINE(RPAD(v_key, 12) || t_cnt(v_key));
        v_total := v_total + t_cnt(v_key);
        v_key := t_cnt.NEXT(v_key);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Total: ' || v_total);
    DBMS_OUTPUT.PUT_LINE('SA_REP: ' || t_cnt('SA_REP'));
END;
/
-- Нәтиже:
-- AD_ASST     1
-- AD_PRES     1
-- FI_ACCOUNT  2
-- HR_REP      1
-- IT_PROG     3
-- MK_MAN      1
-- PU_CLERK    1
-- SA_MAN      1
-- SA_REP      3
-- ST_CLERK    2
-- Total: 16
-- SA_REP: 3


-- =====================================================================
-- C. FUNCTION
-- =====================================================================

-- ---------------------------------------------------------------------
-- C1. GET_DEPT_NAME: бөлім атауы, жоқ болса 'Unknown'
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_dept_name (
    p_dept_id  IN departments.department_id%TYPE
) RETURN VARCHAR2
IS
    v_name  departments.department_name%TYPE;
BEGIN
    SELECT department_name INTO v_name
    FROM departments
    WHERE department_id = p_dept_id;

    RETURN v_name;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN 'Unknown';
END get_dept_name;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE(get_dept_name(60));
    DBMS_OUTPUT.PUT_LINE(get_dept_name(999));
END;
/
-- Нәтиже:
-- IT
-- Unknown

SELECT first_name, last_name, get_dept_name(department_id) AS dept
FROM employees
WHERE job_id = 'SA_REP'
ORDER BY employee_id;
-- Нәтиже: Saule Sales, Timur Sales, Aliya Unknown (бөлімі NULL)


-- ---------------------------------------------------------------------
-- C2. GET_ANNUAL_COMP (Practice 9 №2): NULL келсе де NULL қайтармайды
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_annual_comp (
    p_sal   IN employees.salary%TYPE,
    p_comm  IN employees.commission_pct%TYPE
) RETURN NUMBER
IS
BEGIN
    RETURN (NVL(p_sal, 0) * 12) + (NVL(p_comm, 0) * NVL(p_sal, 0) * 12);
END get_annual_comp;
/

SELECT employee_id, last_name, salary, commission_pct,
       get_annual_comp(salary, commission_pct) AS annual_comp
FROM employees
WHERE department_id = 80
ORDER BY employee_id;
-- Нәтиже:
-- 106 Tulegenov 14000 .4   235200
-- 107 Omarova   10000 .3   156000
-- 108 Bekov      7000 .15   96600

BEGIN
    DBMS_OUTPUT.PUT_LINE(get_annual_comp(5000, NULL));
    DBMS_OUTPUT.PUT_LINE(get_annual_comp(NULL, NULL));
END;
/
-- Нәтиже:
-- 60000
-- 0


-- ---------------------------------------------------------------------
-- C3. COUNT_EMP: бөлімдегі қызметкер саны, SELECT ішінде қолдану
--     COUNT(*) ешқашан NO_DATA_FOUND бермейді: жол болмаса 0 қайтарады.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION count_emp (
    p_dept_id  IN departments.department_id%TYPE
) RETURN NUMBER
IS
    v_cnt  NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_cnt
    FROM employees
    WHERE department_id = p_dept_id;

    RETURN v_cnt;
END count_emp;
/

SELECT department_id, department_name, count_emp(department_id) AS emp_count
FROM departments
ORDER BY department_id;
-- Нәтиже: 10→1, 20→1, 30→1, 40→1, 50→2, 60→3, 70→0, 80→3, 90→1, 100→2

SELECT department_name
FROM departments
WHERE count_emp(department_id) = 0;
-- Нәтиже: Public Relations


-- ---------------------------------------------------------------------
-- C4. GRADE_LETTER: бағаны әріпке айналдыру, қате бағаға қате шығару
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION grade_letter (
    p_grade  IN NUMBER
) RETURN VARCHAR2
IS
BEGIN
    IF p_grade IS NULL THEN
        RETURN 'N/A';
    ELSIF p_grade < 0 OR p_grade > 100 THEN
        RAISE_APPLICATION_ERROR(-20010, 'Invalid grade: ' || p_grade);
    END IF;

    RETURN CASE
               WHEN p_grade >= 90 THEN 'A'
               WHEN p_grade >= 75 THEN 'B'
               WHEN p_grade >= 60 THEN 'C'
               ELSE 'F'
           END;
END grade_letter;
/

SELECT first_name, last_name, grade, grade_letter(grade) AS letter
FROM students
ORDER BY student_id;
-- Нәтиже: Arman 95 A, Dina 72 C, Yerbol 58 F, Aruzhan 91 A, Samat 84 B, Kamila 45 F

BEGIN
    DBMS_OUTPUT.PUT_LINE(grade_letter(150));
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE('Error: ' || SQLERRM);
END;
/
-- Нәтиже:
-- Error: ORA-20010: Invalid grade: 150


-- ---------------------------------------------------------------------
-- C5. VALID_DEPTID (BOOLEAN) + ADD_EMPLOYEE (Practice 9 №3)
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION valid_deptid (
    p_dept_id  IN departments.department_id%TYPE
) RETURN BOOLEAN
IS
    v_dummy  NUMBER;
BEGIN
    SELECT 1 INTO v_dummy
    FROM departments
    WHERE department_id = p_dept_id;

    RETURN TRUE;
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RETURN FALSE;
END valid_deptid;
/

CREATE OR REPLACE PROCEDURE add_employee (
    p_first  IN employees.first_name%TYPE,
    p_last   IN employees.last_name%TYPE,
    p_email  IN employees.email%TYPE,
    p_job    IN employees.job_id%TYPE         DEFAULT 'SA_REP',
    p_mgr    IN employees.manager_id%TYPE     DEFAULT 106,
    p_sal    IN employees.salary%TYPE         DEFAULT 6000,
    p_comm   IN employees.commission_pct%TYPE DEFAULT 0,
    p_dept   IN employees.department_id%TYPE  DEFAULT 80
) IS
BEGIN
    IF valid_deptid(p_dept) THEN
        INSERT INTO employees (employee_id, first_name, last_name, email, hire_date,
                               job_id, salary, commission_pct, manager_id, department_id)
        VALUES (employees_seq.NEXTVAL, p_first, p_last, p_email, TRUNC(SYSDATE),
                p_job, p_sal, p_comm, p_mgr, p_dept);

        DBMS_OUTPUT.PUT_LINE('Employee ' || p_first || ' ' || p_last || ' added');
    ELSE
        DBMS_OUTPUT.PUT_LINE('Invalid department ' || p_dept || '. Try again.');
    END IF;
END add_employee;
/

EXEC add_employee('Jane', 'Harris', 'JHARRIS', p_dept => 15)
EXEC add_employee('Joe', 'Harris', 'JOHARRIS', p_dept => 80)
-- Нәтиже:
-- Invalid department 15. Try again.
-- Employee Joe Harris added

SELECT first_name, last_name, job_id, salary, department_id
FROM employees
WHERE last_name = 'Harris';
ROLLBACK;


-- ---------------------------------------------------------------------
-- C6. GET_EMP: функция бүкіл жолды record ретінде қайтарады
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_emp (
    p_id  IN employees.employee_id%TYPE
) RETURN employees%ROWTYPE
IS
    v_emp  employees%ROWTYPE;
BEGIN
    SELECT * INTO v_emp
    FROM employees
    WHERE employee_id = p_id;

    RETURN v_emp;
END get_emp;
/

DECLARE
    v_emp  employees%ROWTYPE;
BEGIN
    v_emp := get_emp(107);
    DBMS_OUTPUT.PUT_LINE(v_emp.first_name || ' ' || v_emp.last_name || ', '
                         || v_emp.job_id || ', ' || v_emp.salary);
END;
/
-- Нәтиже:
-- Saule Omarova, SA_REP, 10000

-- ә) get_emp(999) не береді? Функцияда EXCEPTION жоқ, сондықтан қате
--    шақырған блокқа шығады: ORA-01403: no data found.
DECLARE
    v_emp  employees%ROWTYPE;
BEGIN
    v_emp := get_emp(999);
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        DBMS_OUTPUT.PUT_LINE('Caught in the caller: no employee 999');
END;
/
-- Нәтиже:
-- Caught in the caller: no employee 999


-- =====================================================================
-- D. PACKAGE
-- =====================================================================

-- ---------------------------------------------------------------------
-- D1. DEPT_PKG: get_name, add_dept, del_dept
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE dept_pkg IS
    FUNCTION  get_name (p_id IN departments.department_id%TYPE) RETURN VARCHAR2;

    PROCEDURE add_dept (p_name IN departments.department_name%TYPE,
                        p_city IN departments.city%TYPE);

    PROCEDURE del_dept (p_id IN departments.department_id%TYPE);
END dept_pkg;
/

CREATE OR REPLACE PACKAGE BODY dept_pkg IS

    FUNCTION get_name (p_id IN departments.department_id%TYPE) RETURN VARCHAR2 IS
        v_name  departments.department_name%TYPE;
    BEGIN
        SELECT department_name INTO v_name
        FROM departments
        WHERE department_id = p_id;

        RETURN v_name;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN NULL;
    END get_name;

    PROCEDURE add_dept (p_name IN departments.department_name%TYPE,
                        p_city IN departments.city%TYPE) IS
        v_id  departments.department_id%TYPE;
    BEGIN
        SELECT NVL(MAX(department_id), 0) + 10 INTO v_id
        FROM departments;

        INSERT INTO departments VALUES (v_id, p_name, p_city);
        DBMS_OUTPUT.PUT_LINE('Department ' || v_id || ' added');
    END add_dept;

    PROCEDURE del_dept (p_id IN departments.department_id%TYPE) IS
        v_cnt  NUMBER;
    BEGIN
        SELECT COUNT(*) INTO v_cnt
        FROM employees
        WHERE department_id = p_id;

        IF v_cnt > 0 THEN
            RAISE_APPLICATION_ERROR(-20020,
                'Department ' || p_id || ' has ' || v_cnt || ' employees');
        END IF;

        DELETE FROM departments WHERE department_id = p_id;

        IF SQL%NOTFOUND THEN
            DBMS_OUTPUT.PUT_LINE('Department ' || p_id || ' not found');
        ELSE
            DBMS_OUTPUT.PUT_LINE('Department ' || p_id || ' deleted');
        END IF;
    END del_dept;

END dept_pkg;
/

EXEC dept_pkg.add_dept('Security', 'Astana')
EXEC DBMS_OUTPUT.PUT_LINE('Name of 110: ' || dept_pkg.get_name(110))
EXEC dept_pkg.del_dept(110)
EXEC dept_pkg.del_dept(999)
EXEC dept_pkg.del_dept(60)
-- Нәтиже:
-- Department 110 added
-- Name of 110: Security
-- Department 110 deleted
-- Department 999 not found
-- ORA-20020: Department 60 has 3 employees
ROLLBACK;


-- ---------------------------------------------------------------------
-- D2. EMP_PKG: public және private бөліктер (Practice 10 сияқты)
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE emp_pkg IS
    PROCEDURE add_employee (
        p_first  IN employees.first_name%TYPE,
        p_last   IN employees.last_name%TYPE,
        p_sal    IN employees.salary%TYPE,
        p_job    IN employees.job_id%TYPE        DEFAULT 'SA_REP',
        p_dept   IN employees.department_id%TYPE DEFAULT 80);

    FUNCTION  get_salary   (p_id IN employees.employee_id%TYPE) RETURN NUMBER;

    PROCEDURE raise_salary (p_id  IN employees.employee_id%TYPE,
                            p_pct IN NUMBER);
END emp_pkg;
/

CREATE OR REPLACE PACKAGE BODY emp_pkg IS

    -- private функция: spec-те жоқ, тек осы body ішінде көрінеді.
    -- Оны қолданатын процедурадан ЖОҒАРЫ жазамыз.
    FUNCTION valid_dept (p_id IN departments.department_id%TYPE) RETURN BOOLEAN IS
        v_cnt  NUMBER;
    BEGIN
        SELECT COUNT(*) INTO v_cnt
        FROM departments
        WHERE department_id = p_id;

        RETURN v_cnt > 0;
    END valid_dept;

    PROCEDURE add_employee (
        p_first  IN employees.first_name%TYPE,
        p_last   IN employees.last_name%TYPE,
        p_sal    IN employees.salary%TYPE,
        p_job    IN employees.job_id%TYPE        DEFAULT 'SA_REP',
        p_dept   IN employees.department_id%TYPE DEFAULT 80)
    IS
        v_email  employees.email%TYPE;
    BEGIN
        IF NOT valid_dept(p_dept) THEN
            RAISE_APPLICATION_ERROR(-20030, 'Invalid department: ' || p_dept);
        END IF;

        v_email := UPPER(SUBSTR(p_first, 1, 1) || SUBSTR(p_last, 1, 7));

        INSERT INTO employees (employee_id, first_name, last_name, email,
                               hire_date, job_id, salary, department_id)
        VALUES (employees_seq.NEXTVAL, p_first, p_last, v_email,
                TRUNC(SYSDATE), p_job, p_sal, p_dept);

        DBMS_OUTPUT.PUT_LINE('Added: ' || p_first || ' ' || p_last || ', email ' || v_email);
    END add_employee;

    FUNCTION get_salary (p_id IN employees.employee_id%TYPE) RETURN NUMBER IS
        v_sal  employees.salary%TYPE;
    BEGIN
        SELECT salary INTO v_sal
        FROM employees
        WHERE employee_id = p_id;

        RETURN v_sal;
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            RETURN NULL;
    END get_salary;

    PROCEDURE raise_salary (p_id  IN employees.employee_id%TYPE,
                            p_pct IN NUMBER) IS
    BEGIN
        UPDATE employees
        SET salary = salary * (1 + p_pct / 100)
        WHERE employee_id = p_id;

        IF SQL%ROWCOUNT = 0 THEN
            DBMS_OUTPUT.PUT_LINE('Employee ' || p_id || ' not found');
        END IF;
    END raise_salary;

END emp_pkg;
/

EXEC emp_pkg.add_employee('Ayan', 'Mukhamediyarov', 7000)
EXEC emp_pkg.add_employee('Test', 'User', 5000, 'SA_REP', 15)
EXEC emp_pkg.raise_salary(108, 10)
EXEC DBMS_OUTPUT.PUT_LINE('108 salary: ' || emp_pkg.get_salary(108))
EXEC emp_pkg.raise_salary(999, 10)
-- Нәтиже:
-- Added: Ayan Mukhamediyarov, email AMUKHAME
-- ORA-20030: Invalid department: 15
-- 108 salary: 7700
-- Employee 999 not found

-- ә) Private функцияны сырттан шақыруға бола ма? Жоқ:
BEGIN
    IF emp_pkg.valid_dept(80) THEN
        DBMS_OUTPUT.PUT_LINE('ok');
    END IF;
END;
/
-- Нәтиже: PLS-00302: component 'VALID_DEPT' must be declared
ROLLBACK;


-- ---------------------------------------------------------------------
-- D3. Overloading: GET_EMPLOYEE id бойынша да, фамилия бойынша да
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE emp_info_pkg IS
    FUNCTION  get_employee (p_id   IN employees.employee_id%TYPE)
        RETURN employees%ROWTYPE;

    FUNCTION  get_employee (p_last IN employees.last_name%TYPE)
        RETURN employees%ROWTYPE;

    PROCEDURE print_employee (p_emp IN employees%ROWTYPE);
END emp_info_pkg;
/

CREATE OR REPLACE PACKAGE BODY emp_info_pkg IS

    FUNCTION get_employee (p_id IN employees.employee_id%TYPE)
        RETURN employees%ROWTYPE
    IS
        v_emp  employees%ROWTYPE;
    BEGIN
        SELECT * INTO v_emp
        FROM employees
        WHERE employee_id = p_id;

        RETURN v_emp;
    END get_employee;

    FUNCTION get_employee (p_last IN employees.last_name%TYPE)
        RETURN employees%ROWTYPE
    IS
        v_emp  employees%ROWTYPE;
    BEGIN
        SELECT * INTO v_emp
        FROM employees
        WHERE last_name = p_last;

        RETURN v_emp;
    END get_employee;

    PROCEDURE print_employee (p_emp IN employees%ROWTYPE) IS
    BEGIN
        DBMS_OUTPUT.PUT_LINE(p_emp.employee_id || ' ' || p_emp.first_name || ' '
                             || p_emp.last_name || ' ' || p_emp.job_id || ' '
                             || p_emp.salary || ' dept ' || p_emp.department_id);
    END print_employee;

END emp_info_pkg;
/

BEGIN
    emp_info_pkg.print_employee(emp_info_pkg.get_employee(103));
    emp_info_pkg.print_employee(emp_info_pkg.get_employee('Bekov'));
END;
/
-- Нәтиже:
-- 103 Aigerim Sadykova IT_PROG 9000 dept 60
-- 108 Timur Bekov SA_REP 7000 dept 80


-- ---------------------------------------------------------------------
-- D4. STUDENT_PKG: "бағасы 90-нан жоғары студентті шығаруға болмайды"
--     ережесі пакет ішінде + пакеттің глобал айнымалысы (state)
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE student_pkg IS
    PROCEDURE add_student (p_first IN students.first_name%TYPE,
                           p_last  IN students.last_name%TYPE,
                           p_group IN students.group_name%TYPE,
                           p_grade IN students.grade%TYPE);

    PROCEDURE expel_student (p_id IN students.student_id%TYPE);

    FUNCTION  avg_grade (p_group IN students.group_name%TYPE) RETURN NUMBER;

    FUNCTION  expelled_count RETURN NUMBER;
END student_pkg;
/

CREATE OR REPLACE PACKAGE BODY student_pkg IS

    -- private глобал айнымалы: сессия бойы мәнін сақтайды
    g_expelled  NUMBER := 0;

    PROCEDURE add_student (p_first IN students.first_name%TYPE,
                           p_last  IN students.last_name%TYPE,
                           p_group IN students.group_name%TYPE,
                           p_grade IN students.grade%TYPE)
    IS
        v_id  students.student_id%TYPE;
    BEGIN
        IF p_grade NOT BETWEEN 0 AND 100 THEN
            RAISE_APPLICATION_ERROR(-20040, 'Grade must be between 0 and 100');
        END IF;

        SELECT NVL(MAX(student_id), 0) + 1 INTO v_id
        FROM students;

        INSERT INTO students (student_id, first_name, last_name, group_name, grade, status)
        VALUES (v_id, p_first, p_last, p_group, p_grade, 'ACTIVE');

        DBMS_OUTPUT.PUT_LINE('Student ' || v_id || ' added');
    END add_student;

    PROCEDURE expel_student (p_id IN students.student_id%TYPE) IS
        v_grade  students.grade%TYPE;
    BEGIN
        SELECT grade INTO v_grade
        FROM students
        WHERE student_id = p_id;

        IF v_grade > 90 THEN
            RAISE_APPLICATION_ERROR(-20041,
                'Cannot expel student ' || p_id || ': grade ' || v_grade);
        END IF;

        UPDATE students
        SET status = 'EXPELLED'
        WHERE student_id = p_id;

        g_expelled := g_expelled + 1;
        DBMS_OUTPUT.PUT_LINE('Student ' || p_id || ' expelled');
    EXCEPTION
        WHEN NO_DATA_FOUND THEN
            DBMS_OUTPUT.PUT_LINE('Student ' || p_id || ' not found');
    END expel_student;

    FUNCTION avg_grade (p_group IN students.group_name%TYPE) RETURN NUMBER IS
        v_avg  NUMBER;
    BEGIN
        SELECT ROUND(AVG(grade), 2) INTO v_avg
        FROM students
        WHERE group_name = p_group;

        RETURN v_avg;
    END avg_grade;

    FUNCTION expelled_count RETURN NUMBER IS
    BEGIN
        RETURN g_expelled;
    END expelled_count;

END student_pkg;
/

EXEC student_pkg.expel_student(1)
EXEC student_pkg.expel_student(2)
EXEC student_pkg.expel_student(99)
EXEC student_pkg.add_student('Ali', 'Bekov', 'IS-22', 120)
EXEC student_pkg.add_student('Ali', 'Bekov', 'IS-22', 77)
EXEC DBMS_OUTPUT.PUT_LINE('Avg IS-21: ' || student_pkg.avg_grade('IS-21'))
EXEC DBMS_OUTPUT.PUT_LINE('Expelled: ' || student_pkg.expelled_count)
-- Нәтиже:
-- ORA-20041: Cannot expel student 1: grade 95
-- Student 2 expelled
-- Student 99 not found
-- ORA-20040: Grade must be between 0 and 100
-- Student 7 added
-- Avg IS-21: 83.67
-- Expelled: 1

ROLLBACK;
EXEC DBMS_OUTPUT.PUT_LINE('Expelled after ROLLBACK: ' || student_pkg.expelled_count)
-- Нәтиже: Expelled after ROLLBACK: 1
-- ROLLBACK кестені қайтарады, бірақ пакет айнымалысын қайтармайды.


-- ---------------------------------------------------------------------
-- D5. Body-сыз пакет: тұрақтылар мен exception
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE company_rules IS
    c_min_salary  CONSTANT NUMBER := 1000;
    c_max_salary  CONSTANT NUMBER := 50000;
    c_bonus_pct   CONSTANT NUMBER := 0.1;
    e_bad_salary  EXCEPTION;
END company_rules;
/

DECLARE
    v_sal  employees.salary%TYPE;
BEGIN
    SELECT salary INTO v_sal
    FROM employees
    WHERE employee_id = 103;

    DBMS_OUTPUT.PUT_LINE('Bonus of 103: ' || v_sal * company_rules.c_bonus_pct);

    v_sal := 60000;
    IF v_sal NOT BETWEEN company_rules.c_min_salary AND company_rules.c_max_salary THEN
        RAISE company_rules.e_bad_salary;
    END IF;
EXCEPTION
    WHEN company_rules.e_bad_salary THEN
        DBMS_OUTPUT.PUT_LINE('Salary ' || v_sal || ' is out of range');
END;
/
-- Нәтиже:
-- Bonus of 103: 900
-- Salary 60000 is out of range


-- =====================================================================
-- E. TRIGGER
-- =====================================================================

-- ---------------------------------------------------------------------
-- E1. Минус жалақы енгізуге болмайды
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_no_negative
BEFORE INSERT OR UPDATE OF salary ON employees
FOR EACH ROW
BEGIN
    IF :NEW.salary < 0 THEN
        RAISE_APPLICATION_ERROR(-20001, 'Salary cannot be negative');
    END IF;
END;
/

INSERT INTO employees (employee_id, last_name, email, hire_date, job_id, salary)
VALUES (300, 'Test', 'TEST', SYSDATE, 'IT_PROG', -500);

UPDATE employees SET salary = -1 WHERE employee_id = 104;

UPDATE employees SET salary = 6500 WHERE employee_id = 104;
-- Нәтиже: алғашқы екеуі ORA-20001, үшіншісі "1 row updated"
ROLLBACK;
DROP TRIGGER trg_emp_no_negative;


-- ---------------------------------------------------------------------
-- E2. Бағасы 90-нан жоғары студентті шығаруға (өшіруге) болмайды
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_student_no_expel
BEFORE DELETE ON students
FOR EACH ROW
WHEN (OLD.grade > 90)
BEGIN
    RAISE_APPLICATION_ERROR(-20002,
        'Cannot expel ' || :OLD.first_name || ': grade ' || :OLD.grade);
END;
/

DELETE FROM students WHERE student_id = 1;

DELETE FROM students WHERE student_id = 2;

-- ә) IS-22 тобын түгел өшірсек не болады?
DELETE FROM students WHERE group_name = 'IS-22';

SELECT student_id, first_name, group_name, grade
FROM students
ORDER BY student_id;
-- Нәтиже:
-- 1: ORA-20002: Cannot expel Arman: grade 95
-- 2: 1 row deleted
-- IS-22: ORA-20002 (Aruzhan, 91). Бүкіл DELETE орындалмайды:
--        Yerbol мен Kamila да кестеде қалады. Бір жолдағы қате
--        бүкіл операторды жоққа шығарады.
ROLLBACK;
DROP TRIGGER trg_student_no_expel;


-- ---------------------------------------------------------------------
-- E3. Жалақыны азайтуға болмайды
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_no_decrease
BEFORE UPDATE OF salary ON employees
FOR EACH ROW
WHEN (NEW.salary < OLD.salary)
BEGIN
    RAISE_APPLICATION_ERROR(-20003,
        'Salary of ' || :OLD.last_name || ' cannot decrease: '
        || :OLD.salary || ' -> ' || :NEW.salary);
END;
/

UPDATE employees SET salary = 5000 WHERE employee_id = 104;

UPDATE employees SET salary = 6500 WHERE employee_id = 104;
-- Нәтиже:
-- ORA-20003: Salary of Abenov cannot decrease: 6000 -> 5000
-- 1 row updated.
ROLLBACK;
DROP TRIGGER trg_emp_no_decrease;


-- ---------------------------------------------------------------------
-- E4. Жалақы JOBS кестесіндегі min_salary..max_salary аралығында болсын
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_salary_range
BEFORE INSERT OR UPDATE OF salary, job_id ON employees
FOR EACH ROW
DECLARE
    v_min  jobs.min_salary%TYPE;
    v_max  jobs.max_salary%TYPE;
BEGIN
    SELECT min_salary, max_salary INTO v_min, v_max
    FROM jobs
    WHERE job_id = :NEW.job_id;

    IF :NEW.salary NOT BETWEEN v_min AND v_max THEN
        RAISE_APPLICATION_ERROR(-20004,
            'Salary for ' || :NEW.job_id || ' must be between '
            || v_min || ' and ' || v_max);
    END IF;
END;
/

UPDATE employees SET salary = 6000 WHERE employee_id = 110;

UPDATE employees SET salary = 4500 WHERE employee_id = 110;

UPDATE employees SET job_id = 'SA_MAN' WHERE employee_id = 108;
-- Нәтиже:
-- ORA-20004: Salary for ST_CLERK must be between 2000 and 5000
-- 1 row updated.
-- ORA-20004: Salary for SA_MAN must be between 10000 and 20000
ROLLBACK;
DROP TRIGGER trg_emp_salary_range;


-- ---------------------------------------------------------------------
-- E5. Аудит: әр өзгерісті EMP_AUDIT кестесіне жазу
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_audit
AFTER INSERT OR UPDATE OF salary OR DELETE ON employees
FOR EACH ROW
DECLARE
    v_action  VARCHAR2(10);
BEGIN
    IF INSERTING THEN
        v_action := 'INSERT';
    ELSIF UPDATING THEN
        v_action := 'UPDATE';
    ELSE
        v_action := 'DELETE';
    END IF;

    INSERT INTO emp_audit (action, employee_id, old_salary, new_salary,
                           changed_by, changed_at)
    VALUES (v_action, NVL(:NEW.employee_id, :OLD.employee_id),
            :OLD.salary, :NEW.salary, USER, SYSDATE);
END;
/

INSERT INTO employees (employee_id, last_name, email, hire_date, job_id, salary, department_id)
VALUES (301, 'Audit', 'AUDIT', SYSDATE, 'IT_PROG', 5000, 60);

UPDATE employees SET salary = salary + 500 WHERE department_id = 60;

DELETE FROM employees WHERE employee_id = 301;

SELECT action, employee_id, old_salary, new_salary
FROM emp_audit
ORDER BY action, employee_id;
-- Нәтиже (6 жол):
-- DELETE 301 5500  -
-- INSERT 301  -    5000
-- UPDATE 103 9000  9500
-- UPDATE 104 6000  6500
-- UPDATE 105 4800  5300
-- UPDATE 301 5000  5500
ROLLBACK;
DROP TRIGGER trg_emp_audit;


-- ---------------------------------------------------------------------
-- E6. BEFORE INSERT триггері бос бағандарды өзі толтырады
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_defaults
BEFORE INSERT ON employees
FOR EACH ROW
BEGIN
    IF :NEW.employee_id IS NULL THEN
        :NEW.employee_id := employees_seq.NEXTVAL;
    END IF;

    IF :NEW.email IS NULL THEN
        :NEW.email := UPPER(SUBSTR(:NEW.first_name, 1, 1) || :NEW.last_name);
    END IF;

    IF :NEW.hire_date IS NULL THEN
        :NEW.hire_date := TRUNC(SYSDATE);
    END IF;

    :NEW.last_name := INITCAP(:NEW.last_name);
END;
/

INSERT INTO employees (first_name, last_name, job_id, salary, department_id)
VALUES ('Ayan', 'OSPANOV', 'IT_PROG', 5000, 60);

SELECT first_name, last_name, email,
       CASE WHEN hire_date = TRUNC(SYSDATE) THEN 'today' END AS hired
FROM employees
WHERE first_name = 'Ayan';
-- Нәтиже: Ayan Ospanov AOSPANOV today  (employee_id тізбектен алынды)
ROLLBACK;
DROP TRIGGER trg_emp_defaults;


-- ---------------------------------------------------------------------
-- E7. Қызметкері бар бөлімді өшіруге болмайды (Practice 11 №4)
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_dept_no_delete
BEFORE DELETE ON departments
FOR EACH ROW
DECLARE
    v_cnt  NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_cnt
    FROM employees
    WHERE department_id = :OLD.department_id;

    IF v_cnt > 0 THEN
        RAISE_APPLICATION_ERROR(-20007,
            'Department ' || :OLD.department_name || ' has ' || v_cnt || ' employees');
    END IF;
END;
/

DELETE FROM departments WHERE department_id = 60;

DELETE FROM departments WHERE department_id = 70;
-- Нәтиже:
-- ORA-20007: Department IT has 3 employees
-- 1 row deleted.
ROLLBACK;
DROP TRIGGER trg_dept_no_delete;


-- ---------------------------------------------------------------------
-- E8. Бөлім өшсе, оның қызметкерлерін де өшіру (Practice 11 №1)
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_dept_cascade
AFTER DELETE ON departments
FOR EACH ROW
BEGIN
    DELETE FROM employees
    WHERE department_id = :OLD.department_id;

    DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' employees of department '
                         || :OLD.department_id || ' deleted');
END;
/

DELETE FROM departments WHERE department_id = 50;

SELECT COUNT(*) AS left_in_50 FROM employees WHERE department_id = 50;
-- Нәтиже:
-- 2 employees of department 50 deleted
-- 1 row deleted.
-- LEFT_IN_50 = 0
ROLLBACK;
DROP TRIGGER trg_dept_cascade;


-- ---------------------------------------------------------------------
-- E9. Операцияға қарай хабар шығару (Practice 11 №6)
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_student_msg
BEFORE INSERT OR UPDATE OR DELETE ON students
FOR EACH ROW
BEGIN
    IF INSERTING THEN
        DBMS_OUTPUT.PUT_LINE('Student ' || :NEW.first_name || ' is added');
    ELSIF UPDATING THEN
        DBMS_OUTPUT.PUT_LINE('Student ' || :OLD.first_name || ': grade '
                             || :OLD.grade || ' -> ' || :NEW.grade);
    ELSIF DELETING THEN
        DBMS_OUTPUT.PUT_LINE('Student ' || :OLD.first_name || ' is deleted');
    END IF;
END;
/

INSERT INTO students VALUES (7, 'Ali', 'Bekov', 'IS-22', 77, 'ACTIVE');

UPDATE students SET grade = grade + 5 WHERE group_name = 'IS-21';

DELETE FROM students WHERE student_id = 7;
-- Нәтиже:
-- Student Ali is added
-- Student Arman: grade 95 -> 100
-- Student Dina: grade 72 -> 77
-- Student Samat: grade 84 -> 89
-- Student Ali is deleted
ROLLBACK;
DROP TRIGGER trg_student_msg;


-- ---------------------------------------------------------------------
-- E10. Баға 0..100 аралығында болсын, статус бағаға қарай өзі қойылсын
--      :NEW-ді өзгертуге тек BEFORE триггерінде болады
--      (AFTER-де ORA-04084 шығады).
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_student_status
BEFORE INSERT OR UPDATE OF grade ON students
FOR EACH ROW
BEGIN
    IF :NEW.grade < 0 OR :NEW.grade > 100 THEN
        RAISE_APPLICATION_ERROR(-20010, 'Grade must be between 0 and 100');
    END IF;

    IF :NEW.grade >= 90 THEN
        :NEW.status := 'EXCELLENT';
    ELSIF :NEW.grade < 50 THEN
        :NEW.status := 'RISK';
    ELSE
        :NEW.status := 'ACTIVE';
    END IF;
END;
/

UPDATE students SET grade = 92 WHERE student_id = 3;

UPDATE students SET grade = 40 WHERE student_id = 2;

INSERT INTO students (student_id, first_name, last_name, group_name, grade)
VALUES (8, 'Test', 'Testov', 'IS-21', 105);

SELECT student_id, first_name, grade, status
FROM students
ORDER BY student_id;
-- Нәтиже:
-- INSERT (105): ORA-20010
-- 2 Dina   40 RISK
-- 3 Yerbol 92 EXCELLENT
-- қалғандары ACTIVE күйінде қалады (оларды өзгертпедік)
ROLLBACK;
DROP TRIGGER trg_student_status;


-- ---------------------------------------------------------------------
-- E11. Statement-level және row-level триггердің айырмасы
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_stmt
BEFORE UPDATE ON employees
BEGIN
    DBMS_OUTPUT.PUT_LINE('Statement trigger: UPDATE started');
END;
/

CREATE OR REPLACE TRIGGER trg_emp_row
BEFORE UPDATE ON employees
FOR EACH ROW
BEGIN
    DBMS_OUTPUT.PUT_LINE('Row trigger: ' || :OLD.last_name);
END;
/

UPDATE employees SET salary = salary + 100 WHERE department_id = 60;

UPDATE employees SET salary = salary + 100 WHERE department_id = 70;
-- Нәтиже:
-- Statement trigger: UPDATE started
-- Row trigger: Sadykova
-- Row trigger: Abenov
-- Row trigger: Karimova
-- 3 rows updated.
-- Statement trigger: UPDATE started
-- 0 rows updated.
-- (70-бөлімде ешкім жоқ: statement триггері бәрібір 1 рет іске қосылады,
--  ал row триггері бірде-бір рет іске қосылмайды)
ROLLBACK;
DROP TRIGGER trg_emp_stmt;
DROP TRIGGER trg_emp_row;


-- ---------------------------------------------------------------------
-- E12. Жұмыс уақытынан тыс employees кестесін өзгертуге болмайды
--      (Oracle курсындағы SECURE_EMP, statement-level)
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_secure_emp
BEFORE INSERT OR UPDATE OR DELETE ON employees
BEGIN
    IF TO_CHAR(SYSDATE, 'DY', 'NLS_DATE_LANGUAGE=ENGLISH') IN ('SAT', 'SUN')
       OR TO_CHAR(SYSDATE, 'HH24:MI') NOT BETWEEN '08:00' AND '18:00' THEN
        RAISE_APPLICATION_ERROR(-20012,
            'Changes to EMPLOYEES are allowed only on weekdays 08:00-18:00');
    END IF;
END;
/
-- Нәтижесі іске қосқан уақытыңа байланысты:
-- жұмыс уақытында UPDATE өтеді, түнде немесе демалыста ORA-20012 шығады.
DROP TRIGGER trg_secure_emp;


-- ---------------------------------------------------------------------
-- E13. Бір бөлімде 5-тен көп қызметкер болмауы керек
--      Row-level триггер employees-ті өзі оқыса, UPDATE кезінде
--      ORA-04091 (mutating table) шығады. Сондықтан statement-level
--      AFTER триггерін қолданамыз: оператор біткенде тексереміз.
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_dept_max_emp
AFTER INSERT OR UPDATE OF department_id ON employees
BEGIN
    FOR r IN (SELECT department_id, COUNT(*) AS cnt
              FROM employees
              WHERE department_id IS NOT NULL
              GROUP BY department_id
              HAVING COUNT(*) > 5) LOOP
        RAISE_APPLICATION_ERROR(-20013,
            'Department ' || r.department_id || ' would have '
            || r.cnt || ' employees (max 5)');
    END LOOP;
END;
/

INSERT INTO employees (employee_id, last_name, email, hire_date, job_id, salary, department_id)
VALUES (302, 'New1', 'NEW1', SYSDATE, 'IT_PROG', 5000, 60);

INSERT INTO employees (employee_id, last_name, email, hire_date, job_id, salary, department_id)
VALUES (303, 'New2', 'NEW2', SYSDATE, 'IT_PROG', 5000, 60);

INSERT INTO employees (employee_id, last_name, email, hire_date, job_id, salary, department_id)
VALUES (304, 'New3', 'NEW3', SYSDATE, 'IT_PROG', 5000, 60);

UPDATE employees SET department_id = 50 WHERE department_id = 80;

UPDATE employees SET department_id = 50 WHERE employee_id = 112;
-- Нәтиже:
-- 302: 1 row created (60-та 4 адам)
-- 303: 1 row created (60-та 5 адам)
-- 304: ORA-20013: Department 60 would have 6 employees (max 5)
-- 1-UPDATE: 3 rows updated (50-де 2 + 3 = 5 адам, шектен аспайды)
-- 2-UPDATE: ORA-20013: Department 50 would have 6 employees (max 5)
ROLLBACK;
DROP TRIGGER trg_dept_max_emp;


-- ---------------------------------------------------------------------
-- E14. INSTEAD OF триггері: JOIN view арқылы қызметкер қосу
-- ---------------------------------------------------------------------
CREATE OR REPLACE VIEW emp_dept_v AS
SELECT e.employee_id, e.first_name, e.last_name, e.job_id, e.salary,
       d.department_name
FROM employees e
JOIN departments d ON d.department_id = e.department_id;

-- Триггерсіз: ORA-01776 (JOIN view арқылы екі кестені бірден өзгертуге болмайды)
INSERT INTO emp_dept_v (first_name, last_name, job_id, salary, department_name)
VALUES ('Ayan', 'Serik', 'IT_PROG', 5000, 'IT');

CREATE OR REPLACE TRIGGER trg_emp_dept_v_ins
INSTEAD OF INSERT ON emp_dept_v
FOR EACH ROW
DECLARE
    v_dept_id  departments.department_id%TYPE;
BEGIN
    SELECT department_id INTO v_dept_id
    FROM departments
    WHERE department_name = :NEW.department_name;

    INSERT INTO employees (employee_id, first_name, last_name, email,
                           hire_date, job_id, salary, department_id)
    VALUES (employees_seq.NEXTVAL, :NEW.first_name, :NEW.last_name,
            UPPER(SUBSTR(:NEW.first_name, 1, 1) || :NEW.last_name),
            TRUNC(SYSDATE), :NEW.job_id, :NEW.salary, v_dept_id);
EXCEPTION
    WHEN NO_DATA_FOUND THEN
        RAISE_APPLICATION_ERROR(-20014,
            'Department ' || :NEW.department_name || ' not found');
END;
/

INSERT INTO emp_dept_v (first_name, last_name, job_id, salary, department_name)
VALUES ('Ayan', 'Serik', 'IT_PROG', 5000, 'IT');

INSERT INTO emp_dept_v (first_name, last_name, job_id, salary, department_name)
VALUES ('Test', 'Space', 'IT_PROG', 5000, 'Space');

SELECT first_name, last_name, salary, department_name
FROM emp_dept_v
WHERE department_name = 'IT'
ORDER BY employee_id;
-- Нәтиже:
-- триггерсіз INSERT: ORA-01776
-- 'IT': 1 row created
-- 'Space': ORA-20014: Department Space not found
-- IT бөлімінде 4 адам: Aigerim, Nurlan, Madina, Ayan
ROLLBACK;
DROP TRIGGER trg_emp_dept_v_ins;
DROP VIEW emp_dept_v;
