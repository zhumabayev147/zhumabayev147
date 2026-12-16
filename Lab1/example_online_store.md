# Lab 1 — толық үлгі: Онлайн-дүкен (Online Store)

**Файлдар:**
- [`example_online_store.txt`](example_online_store.txt) — Oracle SQL скриптінің толық нұсқасы.
- `example_online_store.md` — осы түсіндірме. Бұл — толық үлгі. Алдымен [нұсқаулықты](README.md) оқып, өз кодыңызды жазыңыз.

Скрипт **Oracle Database 26ai Free (23.26)**-да тексерілді: барлық кестелер құрылады, 130 жол енгізіледі, 17 сұрау қатесіз орындалады. Скриптті қайта-қайта іске қосуға болады.

---

## 1. Тапсырма не талап етеді

| Талап | Біздің жұмыста |
|---|---|
| Кемінде 6 кесте | **7 кесте** |
| Нормализация | **3NF** (төменде түсіндірілген) |
| CREATE TABLE, дұрыс типтер, шектеулер | PRIMARY KEY, FOREIGN KEY, NOT NULL, UNIQUE, CHECK, DEFAULT |
| Негізгі кестелерде кемінде 20 жол, өзара байланысқан | PRODUCTS — 21, CUSTOMERS — 20, ORDERS — 25, ORDER_ITEMS — 42 |
| Қарапайым сұраулармен көрсету | 17 сұрау (Q0–Q17) + шектеулерді тексеру |
| Скриптті txt-ке сақтау | `example_online_store.txt` |

---

## 2. Пәндік сала (subject area)

Электроника, тұрмыстық техника және кітап сататын **онлайн-дүкен**:
- тауарлар **санаттарға** (categories) бөлінеді, оларды **жеткізушілер** (suppliers) әкеледі;
- **клиенттер** (customers) **тапсырыс** (orders) береді;
- бір тапсырыста бірнеше тауар болады → **тапсырыс жолдары** (order_items);
- тапсырысты **қызметкер** (employees) рәсімдейді, қызметкерлердің өз басшысы бар.

---

## 3. Кестелер

| № | Кесте | Мағынасы | Primary key | Foreign key |
|---|---|---|---|---|
| 1 | `CATEGORIES` | Тауар санаттары | `category_id` | — |
| 2 | `SUPPLIERS` | Жеткізушілер | `supplier_id` | — |
| 3 | `PRODUCTS` | Тауарлар | `product_id` | `category_id` → CATEGORIES, `supplier_id` → SUPPLIERS |
| 4 | `CUSTOMERS` | Клиенттер | `customer_id` | — |
| 5 | `EMPLOYEES` | Қызметкерлер | `employee_id` | `manager_id` → EMPLOYEES (өзіне-өзі сілтеме) |
| 6 | `ORDERS` | Тапсырыстар | `order_id` | `customer_id` → CUSTOMERS, `employee_id` → EMPLOYEES |
| 7 | `ORDER_ITEMS` | Тапсырыс жолдары | (`order_id`, `product_id`) — құрама кілт | `order_id` → ORDERS, `product_id` → PRODUCTS |

### ER-диаграмма

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : "contains"
    SUPPLIERS  ||--o{ PRODUCTS : "supplies"
    CUSTOMERS  ||--o{ ORDERS : "places"
    EMPLOYEES  |o--o{ ORDERS : "handles"
    EMPLOYEES  |o--o{ EMPLOYEES : "manages"
    ORDERS     ||--|{ ORDER_ITEMS : "includes"
    PRODUCTS   ||--o{ ORDER_ITEMS : "appears in"

    CATEGORIES {
        NUMBER category_id PK
        VARCHAR2 category_name
        VARCHAR2 description
    }
    SUPPLIERS {
        NUMBER supplier_id PK
        VARCHAR2 company_name
        VARCHAR2 contact_name
        VARCHAR2 phone
        VARCHAR2 email
        VARCHAR2 city
    }
    PRODUCTS {
        NUMBER product_id PK
        VARCHAR2 product_name
        NUMBER category_id FK
        NUMBER supplier_id FK
        NUMBER price
        NUMBER stock_qty
    }
    CUSTOMERS {
        NUMBER customer_id PK
        VARCHAR2 first_name
        VARCHAR2 last_name
        VARCHAR2 email
        VARCHAR2 phone
        VARCHAR2 city
        DATE registration_date
    }
    EMPLOYEES {
        NUMBER employee_id PK
        VARCHAR2 first_name
        VARCHAR2 last_name
        VARCHAR2 position
        DATE hire_date
        NUMBER salary
        NUMBER manager_id FK
    }
    ORDERS {
        NUMBER order_id PK
        NUMBER customer_id FK
        NUMBER employee_id FK
        DATE order_date
        VARCHAR2 status
    }
    ORDER_ITEMS {
        NUMBER order_id PK,FK
        NUMBER product_id PK,FK
        NUMBER quantity
        NUMBER unit_price
    }
```

### Байланыс түрлері
- **1:N (бірге-көп):** бір санатта көп тауар, бір клиентте көп тапсырыс т.с.с.
- **M:N (көпке-көп):** ORDERS ↔ PRODUCTS. Бір тапсырыста көп тауар, бір тауар көп тапсырыста. Реляциялық базада M:N тікелей жасалмайды, сондықтан аралық кесте **ORDER_ITEMS** жасалды.
- **Рекурсивті (self-relationship):** EMPLOYEES.manager_id → EMPLOYEES.employee_id (қызметкердің басшысы да қызметкер).

---

## 4. Нормализация (неге 3NF)

**1NF** — әр ұяшықта бір ғана мән (атомарлық), қайталанатын топтар жоқ.
Мысалы, тапсырыстағы тауарларды `products = 'iPhone, AirPods'` деп бір бағанға жазбаймыз — олар ORDER_ITEMS-те жеке жолдар.

**2NF** — 1NF + кілттік емес әр баған **бүкіл** бастапқы кілтке тәуелді (құрама кілттің бір бөлігіне емес).
ORDER_ITEMS-те кілт (`order_id`, `product_id`). `quantity` пен `unit_price` екеуіне де тәуелді. Ал `product_name` тек `product_id`-ге тәуелді болар еді, сондықтан ол мұнда сақталмайды, PRODUCTS-та тұр.

**3NF** — 2NF + транзитивті тәуелділік жоқ (кілттік емес баған басқа кілттік емес бағанға тәуелді емес).
PRODUCTS-та `category_name` сақтамаймыз: `product_id → category_id → category_name` транзитивті болар еді. Сондықтан санат атауы жеке CATEGORIES кестесінде.

**Қорғауда сұрауы мүмкін екі нәзік жер:**
1. *ORDER_ITEMS.unit_price пен PRODUCTS.price қайталану емес пе?* — Жоқ. `price` — тауардың **қазіргі** бағасы, `unit_price` — **сатып алған сәттегі** баға. Баға өзгерсе, ескі тапсырыстардың сомасы өзгермеуі керек.
2. *Неге тапсырыстың жалпы сомасы (total) сақталмайды?* — Ол есептелетін (derived) мән: `SUM(quantity * unit_price)`. Оны сақтасақ, деректер сәйкессіздігі (anomaly) пайда болуы мүмкін. Q8 сұрауы оны есептейді.

---

## 5. Деректер типтері

| Тип | Қайда | Неге |
|---|---|---|
| `NUMBER(5)`, `NUMBER(6)`, `NUMBER(8)` | ID-лер | Бүтін сан, жақшада ең көп цифр саны |
| `NUMBER(10,2)` | `price`, `salary`, `unit_price` | Ақша: барлығы 10 цифр, оның 2-уі үтірден кейін |
| `VARCHAR2(n)` | аттар, email, телефон | Ұзындығы өзгермелі мәтін. Oracle-да `VARCHAR` емес, `VARCHAR2` қолданылады |
| `DATE` | `order_date`, `hire_date`, `registration_date` | Күн (+ уақыт). Мән `DATE '2026-01-05'` түрінде жазылады |

Телефон `VARCHAR2` болып тұр, `NUMBER` емес: онда `+` және бос орын бар, оған арифметика қолданылмайды, басындағы 0 жоғалмауы керек.

---

## 6. Шектеулер (constraints)

Барлық шектеулерге ат берілген (`pk_`, `fk_`, `nn_`, `uq_`, `chk_`), сонда қате шыққанда қай шектеу бұзылғаны бірден көрінеді.

| Шектеу | Не істейді | Мысал |
|---|---|---|
| `PRIMARY KEY` | Жолды бірегей анықтайды, NULL болмайды | `pk_products` |
| `FOREIGN KEY` | Басқа кестедегі бар жазбаға ғана сілтеме жасауға болады | `fk_products_category` |
| `NOT NULL` | Бос қалдыруға болмайды | `nn_customers_email` |
| `UNIQUE` | Қайталанбайды | `uq_customers_email` |
| `CHECK` | Шарт | `price > 0`, `status IN ('NEW', ...)` |
| `DEFAULT` | Мән берілмесе қойылады | `order_date DEFAULT SYSDATE` |

**ON DELETE ережелері:**
- `ORDER_ITEMS → ORDERS ... ON DELETE CASCADE` — тапсырыс өшірілсе, оның жолдары да өшеді.
- `ORDERS → EMPLOYEES ... ON DELETE SET NULL` — қызметкер жұмыстан кетсе, тапсырыс өшпейді, тек `employee_id = NULL` болады.
- Қалғандары әдепкі (restrict): мысалы, ішінде тауары бар санатты өшіруге болмайды (ORA-02292).

---

## 7. Скриптті қалай іске қосу

**Oracle SQL Developer:**
1. Пайдаланушымен қосылыңыз (connection).
2. `example_online_store.txt` мазмұнын worksheet-ке көшіріп қойыңыз.
3. **F5** (*Run Script*) басыңыз. Ctrl+Enter тек бір сұрауды орындайды.

**SQL\*Plus:** `@жол/example_online_store.txt`

**Oracle Live SQL (livesql.oracle.com):** скриптті SQL Worksheet-ке қойып, *Run* басыңыз.

**Скрипттің құрылымы:**
- **PART 0** — бар кестелерді өшіреді (скриптті қайта іске қосуға болады). Бұл PL/SQL блогы `/` белгісімен аяқталады.
- **PART 1** — `CREATE TABLE`. Алдымен ата-кестелер (parent), кейін балалары (child), әйтпесе FOREIGN KEY сілтейтін кесте әлі жоқ болады.
- **PART 2** — `INSERT`. Ретпен: CATEGORIES → SUPPLIERS → PRODUCTS → CUSTOMERS → EMPLOYEES → ORDERS → ORDER_ITEMS, соңында `COMMIT`.
- **PART 3** — көрсетуге арналған сұраулар.
- **PART 4** — шектеулердің жұмысын көрсету (комментарийде тұр, `--` алып тастап орындаса, қате шығады).

> Ескерту: Q14-тегі `FETCH FIRST 5 ROWS ONLY` Oracle 12c және жаңасында жұмыс істейді. Егер университетте **Oracle 11g** болса, оның орнына:
> ```sql
> SELECT * FROM ( ...сұрау ORDER BY ... ) WHERE ROWNUM <= 5;
> ```

---

## 8. Сұраулар (оқытушыға көрсету үшін)

| № | Не көрсетеді | SQL элементі |
|---|---|---|
| Q0 | Әр кестедегі жол саны | `COUNT(*)`, `UNION ALL` |
| Q1 | Барлық тауарлар | `SELECT *` |
| Q2 | 200 000 ₸-ден қымбат тауарлар | `WHERE`, `ORDER BY ... DESC` |
| Q3 | Алматыдағы, аты "A"-дан басталатын клиенттер | `LIKE 'A%'`, `AND` |
| Q4 | 2026 жылғы наурыздағы тапсырыстар | `BETWEEN` (күндер) |
| Q5 | NEW немесе PAID тапсырыстар | `IN` |
| Q6 | Тауар + санат + жеткізуші | 3 кестені `JOIN` |
| Q7 | Әр санаттағы тауар саны мен орташа баға | `GROUP BY`, `COUNT`, `AVG`, `ROUND` |
| Q8 | Әр тапсырыстың жалпы сомасы | `SUM(quantity * unit_price)`, `\|\|` (біріктіру) |
| Q9 | 500 000 ₸-ден көп жұмсаған клиенттер | `HAVING`, `COUNT(DISTINCT)` |
| Q10 | Орташа бағадан қымбат тауарлар | ішкі сұрау (subquery) |
| Q11 | Ешқашан тапсырыс бермеген клиенттер | `LEFT JOIN ... IS NULL` |
| Q12 | Ешқашан сатылмаған тауарлар | `NOT EXISTS` |
| Q13 | Қызметкер және оның басшысы | self join, `NVL` |
| Q14 | Ең көп сатылған 5 тауар | `FETCH FIRST 5 ROWS ONLY` |
| Q15 | Әр қызметкердің сатылымы | `JOIN` + `GROUP BY` |
| Q16 | Ай бойынша табыс | `TO_CHAR(date, 'YYYY-MM')` |
| Q17 | Статусты өзгерту | `UPDATE`, `ROLLBACK` |

**Күтілетін нәтижелерден мысалдар** (тексеру үшін):
- Q0: CATEGORIES 8, SUPPLIERS 6, PRODUCTS 21, CUSTOMERS 20, EMPLOYEES 8, ORDERS 25, ORDER_ITEMS 42.
- Q11: Akbota Serikova, Olzhas Baimukhanov (тапсырысы жоқ).
- Q12: Xiaomi Smart Band 8 (сатылмаған).
- Q9: ең көп жұмсаған — Kamila Omarova, 1 099 960 ₸.

### JOIN түрлері қысқаша
- `INNER JOIN` (немесе жай `JOIN`) — екі кестеде де сәйкесі бар жолдар ғана.
- `LEFT JOIN` — сол жақ кестенің **барлық** жолдары; оң жақта сәйкесі жоқ болса, оның бағандары NULL болады. Сондықтан Q11-де `WHERE o.order_id IS NULL` "тапсырысы жоқтарды" береді.
- **Self join** — кестені өзімен біріктіру (Q13: `employees e` және `employees m`).

### WHERE мен HAVING айырмашылығы
- `WHERE` — топтастыруға **дейін** жеке жолдарды сүзеді (агрегат функция қолдануға болмайды).
- `HAVING` — `GROUP BY`-дан **кейін** топтарды сүзеді (`SUM(...) > 500000`).

---

## 9. Шектеулерді көрсету (PART 4)

| Әрекет | Oracle қатесі | Себебі |
|---|---|---|
| Жоқ санатпен (99) тауар қосу | `ORA-02291` | FOREIGN KEY: parent key not found |
| Бағасы −50 тауар | `ORA-02290` | CHECK: `price > 0` |
| Бар email-мен клиент қосу | `ORA-00001` | UNIQUE |
| `status = 'LOST'` | `ORA-02290` | CHECK: тек рұқсат етілген мәндер |
| Ішінде тауары бар санатты өшіру | `ORA-02292` | FOREIGN KEY: child record found |

---

## 10. Қорғауда жиі қойылатын сұрақтар

1. **Primary key мен Unique айырмашылығы?** — PK кестеде біреу ғана және NULL болмайды; UNIQUE бірнешеу болуы мүмкін және NULL-ға рұқсат береді.
2. **Foreign key не үшін керек?** — Сілтемелік тұтастық (referential integrity): жоқ клиентке тапсырыс жазуға болмайды.
3. **Неге ORDER_ITEMS-те құрама кілт?** — Бір тапсырыста бір тауар бір рет кездеседі; жұп (order_id, product_id) бірегей.
4. **COMMIT пен ROLLBACK?** — COMMIT өзгерістерді біржола сақтайды, ROLLBACK соңғы COMMIT-тен кейінгі өзгерістерді болдырмайды. CREATE TABLE (DDL) автоматты түрде commit жасайды.
5. **DELETE, TRUNCATE, DROP айырмашылығы?** — DELETE жолдарды өшіреді (ROLLBACK болады, WHERE қолдануға болады); TRUNCATE барлық жолдарды тез өшіреді (DDL, ROLLBACK жоқ); DROP кестені құрылымымен бірге өшіреді.
6. **`CASCADE CONSTRAINTS` не істейді?** — Кестені өшіргенде оған сілтейтін foreign key-лерді де өшіреді, сонда ретке қарамай өшіруге болады.
7. **ID-лерді автоматты түрде жасауға бола ма?** — Иә: Oracle 12c+ `GENERATED ALWAYS AS IDENTITY`, ескі нұсқаларда `SEQUENCE` + `seq.NEXTVAL`. Мұнда ID-лер қолмен жазылды, сонда деректер арасындағы байланыс анық көрінеді.
