# Online Shopping System — Capstone Draft

Name: Dat Nguyen  
Solo or pair: Solo  
Repository link: https://github.com/DatNguyen674/online-shopping-system-capstone

## 1. The problem and its limits

Online shopping has become a common way for people to purchase products. However, an online store needs to keep track of products, prices, inventory, shopping carts, and customer orders. If these things are not managed correctly, customers might try to purchase products that are out of stock, receive incorrect totals, or have problems completing their orders. Stores also need to make sure that inventory is updated after a purchase so they do not sell more products than they actually have.

My solution is to create a small Online Shopping System. The purpose of this program is to help manage products, allow customers to add items to a shopping cart, calculate the total price, and complete purchases. This first version will focus on the main shopping and inventory tasks instead of trying to create a complete online shopping website.

The program has these requirements so I can check whether each candidate works correctly:

- **R1.** A worker can add a product with a unique ID, name, price in whole cents, and available quantity.
- **R2.** Each product must have a name that is not empty, a price that is a whole number of cents greater than or equal to zero, and an inventory quantity that is a whole number of zero or more. Invalid values should be rejected.
- **R3.** A customer can add a product to their shopping cart if the product exists and is available.
- **R4.** The program should prevent customers from adding more products to their cart than the store currently has available.
- **R5.** The program should calculate the shopping cart total using each product's price and quantity.
- **R6.** When a customer completes a purchase, the program should subtract the purchased quantities from the store's inventory.
- **R7.** The program should record completed orders with their products, quantities, and total price.
- **R8.** The program should reject invalid purchases, such as empty carts, invalid quantities, or products that are no longer available.

For the limits, this version uses unique product IDs, and product names cannot be empty. Prices are stored in whole cents to avoid problems with decimal calculations. Inventory quantities must be whole numbers of zero or more, while shopping cart quantities must be at least one. Both candidates will use the same sample products and test scenarios so their results can be compared under the same conditions. However, this version does not have a database, customer accounts, a payment system, shipping calculations, or a graphical website. The information is only stored while the program is running. It is meant to demonstrate the main shopping and inventory features rather than operate as a real online store.

## 2. The candidates and how they were generated

To compare two different programming approaches, I will use ChatGPT (GPT-6) to generate two candidates for the same online shopping problem. Candidate A uses Python and procedural programming, which means it uses separate functions to complete tasks such as adding products, updating shopping carts, calculating totals, and completing purchases. Candidate B uses JavaScript with object-oriented programming, which means it uses an `OnlineStore` class to organize the products, shopping carts, and order actions.

The prompts for both candidates will be saved in the `prompts` folder. The full prompts will be included in the project repository so the process can be reviewed. The candidate files will also be kept separate from the test files so the programs can be tested without mixing the original code with the test cases.

| | Candidate A | Candidate B |
|---|---|---|
| Language and approach | Python using procedural functions, dictionaries, and lists | JavaScript using an object-oriented `OnlineStore` class and `Map` objects |
| AI assistant | ChatGPT, GPT-6 | ChatGPT, GPT-6 |
| Prompt used | `prompts/candidate_a_prompt.md` | `prompts/candidate_b_prompt.md` |
| Candidate source file | `candidate_a/shopping_system.py` | `candidate_b/shopping_system.js` |
| Original generated version | `candidate_a/shopping_system.py` | `candidate_b/shopping_system.js` |
| Test status | Evidence pending; online-shopping tests have not yet been run | Evidence pending; online-shopping tests have not yet been run |

The prompts should ask both candidates to implement the same requirements. Neither program will have a graphical interface, a database, customer accounts, payment processing, or shipping calculations. These features could be added in the future, but for this comparison I want to focus on the main shopping and inventory requirements first.

## 3. Evaluation table

| Course dimension | Candidate A: Python | Candidate B: JavaScript | Evidence: what I ran and where the output is |
|---|---|---|---|
| **Types** | Python is dynamically typed, but the program should check that prices and quantities are valid whole numbers and reject negative values and Boolean values. | JavaScript is dynamically typed too. The program can use `Number.isInteger` to check prices and quantities and reject invalid values. | Functional tests were run for invalid prices, quantities, and product information. Both candidates passed their 11-test suites. Performance and memory evidence is still pending. |
| **Memory** | The program will store products, shopping carts, and orders in Python dictionaries and lists while it is running. When it closes, the information is lost. | The program will store products and orders in JavaScript `Map` objects and arrays while Node.js is running. The information is also lost when it closes. | Evidence pending: measure memory usage with the same number of products and orders. |
| **Evaluation model** | Python runs the functions through the Python runtime. The tests will check the results returned by the functions and whether invalid actions raise errors. | JavaScript runs through Node.js and its V8 engine. The tests will check the class methods, inventory changes, and whether invalid actions throw errors. | The Python `unittest` suite and JavaScript test script were run; each passed 11 tests. A timing comparison has not been completed. |
| **Correctness** | Candidate A should correctly add products, update shopping carts, calculate totals, and complete purchases. | Candidate B should complete the same shopping tasks using its class methods. | The functional test suites passed 11 tests for each candidate. The results are saved in `results/test_results.md`. Passing these tests does not prove that every possible input works. |
| **Concurrency** | The current design handles one action at a time and does not include locking or transaction handling for multiple customers. | Candidate B will also handle actions one at a time in this prototype and will not include locking or transaction handling. | Evidence pending: test two customers attempting to purchase the same limited inventory. Concurrency matters if the system is expanded for multiple customers. |
| **Verifiability** | The functions will be separated by task and tested using Python's built-in `unittest` tool. Test names should connect to the requirements. | The class methods will be tested using Node.js and its built-in `assert` tool. The test script can print a PASS line for each test. | The commands and test summaries are saved in `results/test_results.md` so the tests can be run again. |

## 4. Evidence so far

### Candidate A: Python test results

I plan to run the Python test file with this command:

```text
python -m unittest discover -s tests -p "test_shopping.py" -v
```

The tests should cover adding a product, checking product information and prices, adding products to a shopping cart, calculating the correct cart total, preventing customers from adding more than the available inventory, completing a purchase and updating inventory, recording completed orders, and rejecting invalid prices and quantities.

**Test result:** The Python suite was run and 11 tests passed with 0 failures. The test file is `tests/test_shopping.py`, and the result summary is saved in `results/test_results.md`.

### Candidate B: JavaScript test results

I plan to run the JavaScript test file with this command:

```text
node tests/test_shopping.js
```

The tests should cover the same main shopping scenarios as Candidate A, using the same sample products and expected results.

**Test result:** The JavaScript suite was run and 11 tests passed with 0 failures. The test file is `tests/test_shopping.js`, and the result summary is saved in `results/test_results.md`.

Both candidates should use the same sample products and test scenarios. This will make it easier to compare their results and see whether one candidate handles the requirements better than the other.

## 5. Labeled gaps

There are still areas that I need to investigate before making a final recommendation.

- **Evidence pending: functional testing.** I still need to run both candidates through the same test cases and check whether they correctly handle products, shopping carts, totals, and purchases.
- **Evidence pending: performance benchmark.** I still need to test both programs with the same inventory of 10,000 products and record how long the same operations take. I should repeat the test so one unusual run does not decide the result.
- **Evidence pending: memory usage.** I have not measured how much memory each program uses with the same amount of product and order data.
- **Evidence pending: price calculations.** I need to test different prices and quantities to make sure the shopping cart total is calculated correctly using whole cents.
- **Evidence pending: inventory limits.** I need to test what happens when a customer tries to purchase more than the available quantity and when two customers try to purchase the last available product.
- **Evidence pending: multiple customers.** I have not tested how the programs would handle multiple customers using the store at the same time. The current version is a single-user prototype.
- **Evidence pending: saving information.** The current programs do not save products or orders after they close. I would need to add file or database storage if the system were going to be used by an actual online store.
- **Evidence pending: outside review.** Another person should try the program and see whether the requirements make sense for a basic online shopping system.

## 6. Emerging recommendation

At this point, I would choose Candidate A, which uses Python, as my starting point. My main reason is that its functions and dictionaries make the different shopping tasks easier for me to follow. For example, adding a product, updating a shopping cart, and completing a purchase can each be handled by separate functions. This makes it easier to see what each part of the program is doing.

However, Candidate B is also a good option because its `OnlineStore` class keeps the products and shopping actions together. This could be useful if the system becomes larger and needs more features. I would change my recommendation if the performance tests show that JavaScript works noticeably better with a larger inventory, or if peer review shows that its class structure is easier to expand and maintain.

I also need to see how both candidates handle inventory updates and shopping cart calculations before making a final decision. If both candidates pass the same functional tests, that would show that they can complete the main tasks, but it would not automatically mean that one is better than the other.

For now, my recommendation is based more on how easy the code is for me to understand than on speed or memory usage. Those measurements and the new functional test results are still pending, so I do not want to make a final decision until I have more evidence.

## 7. AI disclosure

I used ChatGPT (GPT-6) to help plan the online shopping system, generate the two candidate programs, and organize the comparison. I asked it to create one online shopping system in Python using procedural programming and another in JavaScript using object-oriented programming. Both prompts focus on the same main features, including adding products, managing shopping carts, calculating totals, and completing purchases. I will save the prompts in the `prompts` folder so the instructions used to create each candidate can be reviewed.

I also used ChatGPT to help write the requirements and plan test cases for both candidates. I will review the generated code and make sure that both programs are tested using the same scenarios. I want to understand what the code is doing instead of only relying on the AI-generated answers.

The online-shopping test results, performance measurements, and memory comparisons still need to be completed. I will include the actual results in the repository instead of making up results that have not been tested.
