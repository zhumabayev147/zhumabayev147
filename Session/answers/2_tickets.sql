-- =====================================================================
-- Session/answers/2_tickets.sql : 2_tickets.md билеттерінің жауаптары
-- ---------------------------------------------------------------------
-- Алдымен 0_setup.sql іске қосылған болуы керек.
-- Әр тапсырма соңында ROLLBACK жасалады, триггерлер өшіріледі.
-- "Нәтиже:" деген түсініктемелер Oracle 21c және 23ai-да тексерілген.
-- =====================================================================

SET SERVEROUTPUT ON


-- #####################################################################
-- БИЛЕТ 1
-- #####################################################################

-- ---------------------------------------------------------------------
-- 1.1 Студенттерді INDEX BY кестесіне жүктеу (кілт = student_id),
--     үздіктерді (>= 90) шығару, орташа бағаны коллекциядан есептеу
-- ---------------------------------------------------------------------
DECLARE
    TYPE stud_tab_t IS TABLE OF students%ROWTYPE INDEX BY PLS_INTEGER;
    t_st   stud_tab_t;
    v_id   PLS_INTEGER;
    v_sum  NUMBER := 0;
BEGIN
    FOR r IN (SELECT * FROM students) LOOP
        t_st(r.student_id) := r;
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Excellent students:');
    v_id := t_st.FIRST;
    WHILE v_id IS NOT NULL LOOP
        IF t_st(v_id).grade >= 90 THEN
            DBMS_OUTPUT.PUT_LINE(t_st(v_id).first_name || ' ' || t_st(v_id).last_name
                                 || ' - ' || t_st(v_id).grade);
        END IF;
        v_sum := v_sum + t_st(v_id).grade;
        v_id := t_st.NEXT(v_id);
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Average: ' || ROUND(v_sum / t_st.COUNT, 2));
END;
/
-- Нәтиже:
-- Excellent students:
-- Arman Serikov - 95
-- Aruzhan Nurpeisova - 91
-- Average: 74.17


-- ---------------------------------------------------------------------
-- 1.2 GET_EMP_COUNT_BY_JOB: лауазым бойынша қызметкер саны,
--     лауазым JOBS-та жоқ болса қате
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION get_emp_count_by_job (
    p_job_id  IN jobs.job_id%TYPE
) RETURN NUMBER
IS
    v_job_cnt  NUMBER;
    v_emp_cnt  NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_job_cnt
    FROM jobs
    WHERE job_id = p_job_id;

    IF v_job_cnt = 0 THEN
        RAISE_APPLICATION_ERROR(-20101, 'Job ' || p_job_id || ' does not exist');
    END IF;

    SELECT COUNT(*) INTO v_emp_cnt
    FROM employees
    WHERE job_id = p_job_id;

    RETURN v_emp_cnt;
END get_emp_count_by_job;
/

SELECT job_id, job_title, get_emp_count_by_job(job_id) AS emp_count
FROM jobs
ORDER BY emp_count DESC, job_id;
-- Нәтиже: IT_PROG 3, SA_REP 3, FI_ACCOUNT 2, ST_CLERK 2, қалғандары 1

BEGIN
    DBMS_OUTPUT.PUT_LINE('SA_REP: ' || get_emp_count_by_job('SA_REP'));
    DBMS_OUTPUT.PUT_LINE('XX_YY: '  || get_emp_count_by_job('XX_YY'));
EXCEPTION
    WHEN OTHERS THEN
        DBMS_OUTPUT.PUT_LINE(SQLERRM);
END;
/
-- Нәтиже:
-- SA_REP: 3
-- ORA-20101: Job XX_YY does not exist


-- ---------------------------------------------------------------------
-- 1.3 Комиссияны тек SA_REP пен SA_MAN лауазымдарына қоюға болады
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_commission
BEFORE INSERT OR UPDATE OF commission_pct, job_id ON employees
FOR EACH ROW
WHEN (NEW.commission_pct IS NOT NULL)
BEGIN
    IF :NEW.job_id NOT IN ('SA_REP', 'SA_MAN') THEN
        RAISE_APPLICATION_ERROR(-20102,
            'Commission is allowed only for SA_REP and SA_MAN, not for ' || :NEW.job_id);
    END IF;
END;
/

UPDATE employees SET commission_pct = 0.1 WHERE employee_id = 103;

UPDATE employees SET commission_pct = 0.2 WHERE employee_id = 108;

UPDATE employees SET job_id = 'IT_PROG' WHERE employee_id = 107;
-- Нәтиже:
-- 103: ORA-20102: Commission is allowed only for SA_REP and SA_MAN, not for IT_PROG
-- 108: 1 row updated.
-- 107: ORA-20102 (комиссиясы 0.3, ал жаңа лауазымы IT_PROG)
ROLLBACK;
DROP TRIGGER trg_emp_commission;


-- #####################################################################
-- БИЛЕТ 2
-- #####################################################################

-- ---------------------------------------------------------------------
-- 2.1 Record: бөлімнің атауы, қызметкер саны, жалақы қосындысы мен
--     орташасы. Қызметкері жоқ бөлімде де жұмыс істесін (LEFT JOIN).
-- ---------------------------------------------------------------------
DECLARE
    TYPE dept_stat_t IS RECORD (
        dept_name  departments.department_name%TYPE,
        emp_count  NUMBER,
        total_sal  NUMBER,
        avg_sal    NUMBER
    );
    v_stat  dept_stat_t;
BEGIN
    FOR d IN (SELECT 80 AS id FROM dual
              UNION ALL
              SELECT 70 FROM dual) LOOP
        SELECT dp.department_name, COUNT(e.employee_id),
               NVL(SUM(e.salary), 0), NVL(ROUND(AVG(e.salary), 2), 0)
        INTO   v_stat
        FROM   departments dp
        LEFT JOIN employees e ON e.department_id = dp.department_id
        WHERE  dp.department_id = d.id
        GROUP BY dp.department_name;

        DBMS_OUTPUT.PUT_LINE(v_stat.dept_name || ': ' || v_stat.emp_count
                             || ' employees, total ' || v_stat.total_sal
                             || ', average ' || v_stat.avg_sal);
    END LOOP;
END;
/
-- Нәтиже:
-- Sales: 3 employees, total 31000, average 10333.33
-- Public Relations: 0 employees, total 0, average 0


-- ---------------------------------------------------------------------
-- 2.2 SALARY_PKG: raise_dept (private valid_pct тексереді), total_salary
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE salary_pkg IS
    PROCEDURE raise_dept (p_dept IN departments.department_id%TYPE,
                          p_pct  IN NUMBER);

    FUNCTION  total_salary (p_dept IN departments.department_id%TYPE) RETURN NUMBER;
END salary_pkg;
/

CREATE OR REPLACE PACKAGE BODY salary_pkg IS

    FUNCTION valid_pct (p_pct IN NUMBER) RETURN BOOLEAN IS
    BEGIN
        RETURN p_pct > 0 AND p_pct <= 50;
    END valid_pct;

    PROCEDURE raise_dept (p_dept IN departments.department_id%TYPE,
                          p_pct  IN NUMBER) IS
    BEGIN
        IF NOT valid_pct(p_pct) THEN
            RAISE_APPLICATION_ERROR(-20201, 'Percent must be between 1 and 50');
        END IF;

        UPDATE employees
        SET salary = salary * (1 + p_pct / 100)
        WHERE department_id = p_dept;

        IF SQL%ROWCOUNT = 0 THEN
            DBMS_OUTPUT.PUT_LINE('No employees in department ' || p_dept);
        ELSE
            DBMS_OUTPUT.PUT_LINE(SQL%ROWCOUNT || ' salaries raised in department ' || p_dept);
        END IF;
    END raise_dept;

    FUNCTION total_salary (p_dept IN departments.department_id%TYPE) RETURN NUMBER IS
        v_total  NUMBER;
    BEGIN
        SELECT NVL(SUM(salary), 0) INTO v_total
        FROM employees
        WHERE department_id = p_dept;

        RETURN v_total;
    END total_salary;

END salary_pkg;
/

EXEC DBMS_OUTPUT.PUT_LINE('Before: ' || salary_pkg.total_salary(60))
EXEC salary_pkg.raise_dept(60, 10)
EXEC DBMS_OUTPUT.PUT_LINE('After: ' || salary_pkg.total_salary(60))
EXEC salary_pkg.raise_dept(70, 10)
EXEC salary_pkg.raise_dept(60, 80)
-- Нәтиже:
-- Before: 19800
-- 3 salaries raised in department 60
-- After: 21780
-- No employees in department 70
-- ORA-20201: Percent must be between 1 and 50
ROLLBACK;


-- ---------------------------------------------------------------------
-- 2.3 Шығарылған (EXPELLED) студенттің бағасын өзгертуге болмайды
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_student_expelled_grade
BEFORE UPDATE OF grade ON students
FOR EACH ROW
WHEN (OLD.status = 'EXPELLED')
BEGIN
    RAISE_APPLICATION_ERROR(-20202,
        'Student ' || :OLD.first_name || ' is expelled, grade cannot be changed');
END;
/

UPDATE students SET status = 'EXPELLED' WHERE student_id = 2;

UPDATE students SET grade = 80 WHERE student_id = 2;

UPDATE students SET grade = 65 WHERE student_id = 3;
-- Нәтиже:
-- 1 row updated.
-- ORA-20202: Student Dina is expelled, grade cannot be changed
-- 1 row updated.
ROLLBACK;
DROP TRIGGER trg_student_expelled_grade;


-- #####################################################################
-- БИЛЕТ 3
-- #####################################################################

-- ---------------------------------------------------------------------
-- 3.1 2018 жылға дейін жұмысқа алынғандардың аттары: INDEX BY кестесіне
--     жүктеп, кері ретпен (LAST / PRIOR) шығару
-- ---------------------------------------------------------------------
DECLARE
    TYPE name_tab_t IS TABLE OF VARCHAR2(50) INDEX BY PLS_INTEGER;
    t_names  name_tab_t;
    v_i      PLS_INTEGER := 0;
BEGIN
    FOR r IN (SELECT first_name, last_name
              FROM employees
              WHERE hire_date < DATE '2018-01-01'
              ORDER BY hire_date) LOOP
        v_i := v_i + 1;
        t_names(v_i) := r.first_name || ' ' || r.last_name;
    END LOOP;

    DBMS_OUTPUT.PUT_LINE('Count: ' || t_names.COUNT);

    v_i := t_names.LAST;
    WHILE v_i IS NOT NULL LOOP
        DBMS_OUTPUT.PUT_LINE(v_i || '. ' || t_names(v_i));
        v_i := t_names.PRIOR(v_i);
    END LOOP;
END;
/
-- Нәтиже:
-- Count: 5
-- 5. Zarina Aitkulova
-- 4. Aigerim Sadykova
-- 3. Erlan Tulegenov
-- 2. Bolat Ermekov
-- 1. Askar Nurlanov


-- ---------------------------------------------------------------------
-- 3.2 IS_MANAGER (BOOLEAN): қызметкердің бағыныштылары бар ма
--     BOOLEAN функцияны 21c-де SELECT ішінде шақыруға болмайды,
--     тек PL/SQL ішінде (IF) қолданамыз.
-- ---------------------------------------------------------------------
CREATE OR REPLACE FUNCTION is_manager (
    p_emp_id  IN employees.employee_id%TYPE
) RETURN BOOLEAN
IS
    v_cnt  NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_cnt
    FROM employees
    WHERE manager_id = p_emp_id;

    RETURN v_cnt > 0;
END is_manager;
/

BEGIN
    FOR r IN (SELECT employee_id, first_name, last_name
              FROM employees
              WHERE department_id IN (60, 80)
              ORDER BY employee_id) LOOP
        IF is_manager(r.employee_id) THEN
            DBMS_OUTPUT.PUT_LINE(r.first_name || ' ' || r.last_name || ' - manager');
        ELSE
            DBMS_OUTPUT.PUT_LINE(r.first_name || ' ' || r.last_name || ' - not manager');
        END IF;
    END LOOP;
END;
/
-- Нәтиже:
-- Aigerim Sadykova - manager
-- Nurlan Abenov - not manager
-- Madina Karimova - not manager
-- Erlan Tulegenov - manager
-- Saule Omarova - not manager
-- Timur Bekov - not manager


-- ---------------------------------------------------------------------
-- 3.3 Лауазым ауысқанда жалақы жаңа лауазымның min_salary-нен кем
--     болса, триггер жалақыны min_salary-ге дейін өзі көтереді
-- ---------------------------------------------------------------------
CREATE OR REPLACE TRIGGER trg_emp_job_change
BEFORE UPDATE OF job_id ON employees
FOR EACH ROW
DECLARE
    v_min  jobs.min_salary%TYPE;
BEGIN
    SELECT min_salary INTO v_min
    FROM jobs
    WHERE job_id = :NEW.job_id;

    IF :NEW.salary < v_min THEN
        DBMS_OUTPUT.PUT_LINE(:OLD.last_name || ': salary ' || :NEW.salary
                             || ' raised to ' || v_min);
        :NEW.salary := v_min;
    END IF;
END;
/

UPDATE employees SET job_id = 'SA_MAN' WHERE employee_id = 108;

UPDATE employees SET job_id = 'FI_ACCOUNT' WHERE employee_id = 105;

SELECT employee_id, last_name, job_id, salary
FROM employees
WHERE employee_id IN (105, 108)
ORDER BY employee_id;
-- Нәтиже:
-- Bekov: salary 7000 raised to 10000
-- 105 Karimova FI_ACCOUNT  4800  (4800 >= 4000, өзгермеді)
-- 108 Bekov    SA_MAN     10000
ROLLBACK;
DROP TRIGGER trg_emp_job_change;


-- #####################################################################
-- БИЛЕТ 4
-- #####################################################################

-- ---------------------------------------------------------------------
-- 4.1 Explicit курсор + record: бағасы ең жоғары 3 студент
-- ---------------------------------------------------------------------
DECLARE
    CURSOR c_top IS
        SELECT first_name, last_name, grade
        FROM students
        ORDER BY grade DESC;

    v_st  c_top%ROWTYPE;
BEGIN
    OPEN c_top;
    LOOP
        FETCH c_top INTO v_st;
        EXIT WHEN c_top%NOTFOUND OR c_top%ROWCOUNT > 3;

        DBMS_OUTPUT.PUT_LINE(c_top%ROWCOUNT || '. ' || v_st.first_name || ' '
                             || v_st.last_name || ' ' || v_st.grade);
    END LOOP;
    CLOSE c_top;
END;
/
-- Нәтиже:
-- 1. Arman Serikov 95
-- 2. Aruzhan Nurpeisova 91
-- 3. Samat Iskakov 84


-- ---------------------------------------------------------------------
-- 4.2 GRADE_PKG: overloading (avg_grade параметрсіз және топ бойынша),
--     print_group private letter функциясын қолданады
-- ---------------------------------------------------------------------
CREATE OR REPLACE PACKAGE grade_pkg IS
    FUNCTION  avg_grade RETURN NUMBER;
    FUNCTION  avg_grade (p_group IN students.group_name%TYPE) RETURN NUMBER;
    PROCEDURE print_group (p_group IN students.group_name%TYPE);
END grade_pkg;
/

CREATE OR REPLACE PACKAGE BODY grade_pkg IS

    FUNCTION letter (p_grade IN NUMBER) RETURN VARCHAR2 IS
    BEGIN
        RETURN CASE
                   WHEN p_grade >= 90 THEN 'A'
                   WHEN p_grade >= 75 THEN 'B'
                   WHEN p_grade >= 60 THEN 'C'
                   ELSE 'F'
               END;
    END letter;

    FUNCTION avg_grade RETURN NUMBER IS
        v_avg  NUMBER;
    BEGIN
        SELECT ROUND(AVG(grade), 2) INTO v_avg
        FROM students;

        RETURN v_avg;
    END avg_grade;

    FUNCTION avg_grade (p_group IN students.group_name%TYPE) RETURN NUMBER IS
        v_avg  NUMBER;
    BEGIN
        SELECT ROUND(AVG(grade), 2) INTO v_avg
        FROM students
        WHERE group_name = p_group;

        RETURN v_avg;
    END avg_grade;

    PROCEDURE print_group (p_group IN students.group_name%TYPE) IS
    BEGIN
        DBMS_OUTPUT.PUT_LINE('Group ' || p_group || ', average ' || avg_grade(p_group));
        FOR r IN (SELECT first_name, last_name, grade
                  FROM students
                  WHERE group_name = p_group
                  ORDER BY grade DESC) LOOP
            DBMS_OUTPUT.PUT_LINE(r.first_name || ' ' || r.last_name || ' '
                                 || r.grade || ' ' || letter(r.grade));
        END LOOP;
    END print_group;

END grade_pkg;
/

BEGIN
    DBMS_OUTPUT.PUT_LINE('All: ' || grade_pkg.avg_grade);
    grade_pkg.print_group('IS-22');
END;
/
-- Нәтиже:
-- All: 74.17
-- Group IS-22, average 64.67
-- Aruzhan Nurpeisova 91 A
-- Yerbol Zhaksylykov 58 F
-- Kamila Utegenova 45 F


-- ---------------------------------------------------------------------
-- 4.3 Баға өзгергенде STUDENT_LOG кестесіне жазу (тек шын өзгергенде)
-- ---------------------------------------------------------------------
CREATE TABLE student_log (
    student_id  NUMBER(6),
    old_grade   NUMBER(3),
    new_grade   NUMBER(3),
    changed_at  DATE
);

CREATE OR REPLACE TRIGGER trg_student_log
AFTER UPDATE OF grade ON students
FOR EACH ROW
WHEN (NEW.grade <> OLD.grade)
BEGIN
    INSERT INTO student_log (student_id, old_grade, new_grade, changed_at)
    VALUES (:OLD.student_id, :OLD.grade, :NEW.grade, SYSDATE);
END;
/

UPDATE students SET grade = grade WHERE group_name = 'IS-21';

UPDATE students SET grade = grade + 3 WHERE student_id IN (2, 3);

SELECT student_id, old_grade, new_grade
FROM student_log
ORDER BY student_id;
-- Нәтиже:
-- 1-UPDATE: 3 rows updated, бірақ лог жазылмайды (баға өзгерген жоқ)
-- 2 72 75
-- 3 58 61
ROLLBACK;
DROP TRIGGER trg_student_log;
DROP TABLE student_log;
