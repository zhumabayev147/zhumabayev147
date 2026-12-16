-- =====================================================================
-- 0_setup.sql : сессия тапсырмаларына арналған шағын база
-- ---------------------------------------------------------------------
-- Кесте мен баған атаулары Oracle HR схемасымен бірдей
-- (employees, departments, jobs, employee_id, salary, department_id...),
-- сондықтан жауаптардағы код HR схемасында да жұмыс істейді.
--
-- Бұл скриптті HR схемасының ішінде ІСКЕ ҚОСПА: ол employees,
-- departments, jobs кестелерін өшіріп, қайта жасайды.
-- Өз пайдаланушыңда іске қос. Скрипт HR-ды тауып алса, тоқтайды.
--
-- Скриптті қайта-қайта іске қосуға болады: бастапқы деректерді қайтарады.
-- =====================================================================

SET SERVEROUTPUT ON

WHENEVER SQLERROR EXIT
DECLARE
    v_cnt  NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_cnt
    FROM user_tables
    WHERE table_name IN ('JOB_HISTORY', 'LOCATIONS', 'REGIONS');

    IF v_cnt > 0 THEN
        RAISE_APPLICATION_ERROR(-20999,
            'Bul HR schemasy siyaqty. Setup-ty basqa paidalanushyda iske qos.');
    END IF;
END;
/
WHENEVER SQLERROR CONTINUE

-- Ескі объектілерді өшіру (DROP IF EXISTS 21c-де жоқ, сондықтан блокпен)
BEGIN
    FOR t IN (SELECT table_name FROM user_tables
              WHERE table_name IN ('EMP_AUDIT', 'STUDENT_LOG', 'STUDENTS',
                                   'EMPLOYEES', 'DEPARTMENTS', 'JOBS')) LOOP
        EXECUTE IMMEDIATE 'DROP TABLE ' || t.table_name || ' CASCADE CONSTRAINTS';
    END LOOP;

    FOR s IN (SELECT sequence_name FROM user_sequences
              WHERE sequence_name = 'EMPLOYEES_SEQ') LOOP
        EXECUTE IMMEDIATE 'DROP SEQUENCE ' || s.sequence_name;
    END LOOP;
END;
/

CREATE TABLE departments (
    department_id    NUMBER(4)    PRIMARY KEY,
    department_name  VARCHAR2(30) NOT NULL,
    city             VARCHAR2(30)
);

CREATE TABLE jobs (
    job_id      VARCHAR2(10) PRIMARY KEY,
    job_title   VARCHAR2(35) NOT NULL,
    min_salary  NUMBER(8),
    max_salary  NUMBER(8)
);

CREATE TABLE employees (
    employee_id     NUMBER(6)    PRIMARY KEY,
    first_name      VARCHAR2(20),
    last_name       VARCHAR2(25) NOT NULL,
    email           VARCHAR2(25) NOT NULL UNIQUE,
    hire_date       DATE         NOT NULL,
    job_id          VARCHAR2(10) NOT NULL REFERENCES jobs (job_id),
    salary          NUMBER(8,2),
    commission_pct  NUMBER(2,2),
    manager_id      NUMBER(6)    REFERENCES employees (employee_id),
    department_id   NUMBER(4)    REFERENCES departments (department_id)
);

CREATE TABLE students (
    student_id  NUMBER(6)    PRIMARY KEY,
    first_name  VARCHAR2(20) NOT NULL,
    last_name   VARCHAR2(25) NOT NULL,
    group_name  VARCHAR2(10),
    grade       NUMBER(3),
    status      VARCHAR2(15) DEFAULT 'ACTIVE'
);

-- Триггер тапсырмаларына (E5) арналған аудит кестесі
CREATE TABLE emp_audit (
    action       VARCHAR2(10),
    employee_id  NUMBER(6),
    old_salary   NUMBER(8,2),
    new_salary   NUMBER(8,2),
    changed_by   VARCHAR2(30),
    changed_at   DATE
);

CREATE SEQUENCE employees_seq START WITH 200;

INSERT INTO departments VALUES (10,  'Administration',   'Astana');
INSERT INTO departments VALUES (20,  'Marketing',        'Almaty');
INSERT INTO departments VALUES (30,  'Purchasing',       'Almaty');
INSERT INTO departments VALUES (40,  'Human Resources',  'Astana');
INSERT INTO departments VALUES (50,  'Shipping',         'Shymkent');
INSERT INTO departments VALUES (60,  'IT',               'Almaty');
INSERT INTO departments VALUES (70,  'Public Relations', 'Astana');
INSERT INTO departments VALUES (80,  'Sales',            'Almaty');
INSERT INTO departments VALUES (90,  'Executive',        'Astana');
INSERT INTO departments VALUES (100, 'Finance',          'Astana');

INSERT INTO jobs VALUES ('AD_PRES',    'President',                20000, 40000);
INSERT INTO jobs VALUES ('AD_ASST',    'Administration Assistant',  3000,  6000);
INSERT INTO jobs VALUES ('FI_ACCOUNT', 'Accountant',                4000,  9000);
INSERT INTO jobs VALUES ('MK_MAN',     'Marketing Manager',         9000, 15000);
INSERT INTO jobs VALUES ('HR_REP',     'Human Resources Representative', 4000, 9000);
INSERT INTO jobs VALUES ('IT_PROG',    'Programmer',                4000, 10000);
INSERT INTO jobs VALUES ('SA_MAN',     'Sales Manager',            10000, 20000);
INSERT INTO jobs VALUES ('SA_REP',     'Sales Representative',      6000, 12000);
INSERT INTO jobs VALUES ('ST_CLERK',   'Stock Clerk',               2000,  5000);
INSERT INTO jobs VALUES ('PU_CLERK',   'Purchasing Clerk',          2500,  5500);

INSERT INTO employees VALUES (100, 'Askar',   'Nurlanov',     'ANURLANOV',    DATE '2015-06-17', 'AD_PRES',    24000, NULL, NULL, 90);
INSERT INTO employees VALUES (101, 'Dana',    'Seitova',      'DSEITOVA',     DATE '2018-09-17', 'AD_ASST',     4400, NULL, 100,  10);
INSERT INTO employees VALUES (102, 'Bolat',   'Ermekov',      'BERMEKOV',     DATE '2016-02-17', 'MK_MAN',     13000, NULL, 100,  20);
INSERT INTO employees VALUES (103, 'Aigerim', 'Sadykova',     'ASADYKOVA',    DATE '2017-01-03', 'IT_PROG',     9000, NULL, 100,  60);
INSERT INTO employees VALUES (104, 'Nurlan',  'Abenov',       'NABENOV',      DATE '2019-05-21', 'IT_PROG',     6000, NULL, 103,  60);
INSERT INTO employees VALUES (105, 'Madina',  'Karimova',     'MKARIMOVA',    DATE '2021-06-25', 'IT_PROG',     4800, NULL, 103,  60);
INSERT INTO employees VALUES (106, 'Erlan',   'Tulegenov',    'ETULEGENOV',   DATE '2016-10-01', 'SA_MAN',     14000, 0.4,  100,  80);
INSERT INTO employees VALUES (107, 'Saule',   'Omarova',      'SOMAROVA',     DATE '2018-01-30', 'SA_REP',     10000, 0.3,  106,  80);
INSERT INTO employees VALUES (108, 'Timur',   'Bekov',        'TBEKOV',       DATE '2022-03-24', 'SA_REP',      7000, 0.15, 106,  80);
INSERT INTO employees VALUES (109, 'Aliya',   'Zhunusova',    'AZHUNUSOVA',   DATE '2023-05-24', 'SA_REP',      6200, 0.1,  106,  NULL);
INSERT INTO employees VALUES (110, 'Daniyar', 'Ospanov',      'DOSPANOV',     DATE '2020-07-14', 'ST_CLERK',    3200, NULL, 100,  50);
INSERT INTO employees VALUES (111, 'Gulnar',  'Mukhanova',    'GMUKHANOVA',   DATE '2023-11-16', 'ST_CLERK',    2700, NULL, 110,  50);
INSERT INTO employees VALUES (112, 'Ruslan',  'Kenzhebaev',   'RKENZHEBAEV',  DATE '2019-12-24', 'PU_CLERK',    3100, NULL, 100,  30);
INSERT INTO employees VALUES (113, 'Zarina',  'Aitkulova',    'ZAITKULOVA',   DATE '2017-06-07', 'HR_REP',      6500, NULL, 100,  40);
INSERT INTO employees VALUES (114, 'Kairat',  'Smagulov',     'KSMAGULOV',    DATE '2018-08-16', 'FI_ACCOUNT',  8200, NULL, 100,  100);
INSERT INTO employees VALUES (115, 'Asel',    'Baimukhanova', 'ABAIMUKHANOVA',DATE '2020-09-28', 'FI_ACCOUNT',  7700, NULL, 114,  100);

INSERT INTO students VALUES (1, 'Arman',   'Serikov',      'IS-21', 95, 'ACTIVE');
INSERT INTO students VALUES (2, 'Dina',    'Kassymova',    'IS-21', 72, 'ACTIVE');
INSERT INTO students VALUES (3, 'Yerbol',  'Zhaksylykov',  'IS-22', 58, 'ACTIVE');
INSERT INTO students VALUES (4, 'Aruzhan', 'Nurpeisova',   'IS-22', 91, 'ACTIVE');
INSERT INTO students VALUES (5, 'Samat',   'Iskakov',      'IS-21', 84, 'ACTIVE');
INSERT INTO students VALUES (6, 'Kamila',  'Utegenova',    'IS-22', 45, 'ACTIVE');

COMMIT;

PROMPT
PROMPT Setup dayyn: departments 10, jobs 10, employees 16, students 6.
