# Online Shopping System Capstone

## About the Project

This is my capstone project for comparing two different programming languages and seeing how they handle the same problem.

I decided to make a simple online shopping system because it involves things like products, prices, inventory, and shopping carts.

The program lets a customer:
- View available products
- Add products to a cart
- Change cart quantities
- Calculate the total price
- Complete an order

It also checks for invalid quantities and products that are out of stock.

## The Two Versions

**Candidate A - Python**

This version uses functions, dictionaries, and lists. I wanted to see how a procedural approach would work for this type of program.

**Candidate B - JavaScript**

This version uses a class to organize the shopping system. It does mostly the same things as the Python version, but the code is organized differently.

## Testing

I created separate test files for both versions.

The tests check things like:
- Adding products to a cart
- Invalid quantities
- Calculating totals
- Checking inventory
- Completing purchases

There are currently 10 tests in each test suite, and both passed when I ran them.

## Things I Could Improve

There are still some things missing from this project.

- It does not save information after the program closes.
- There is no real payment system.
- It does not support multiple customers shopping at once.
- Adding products needs to be implemented.
- There is an issue with adding the same product multiple times and temporarily exceeding inventory.

I would like to improve these things if I had more time.

## AI Assistance

I used ChatGPT to help make sure the two versions of the program work and come up with test cases. I then reviewed the code and ran tests to see if the programs actually followed my requirements.

The main goal was to compare the two approaches instead of just assuming the generated code was correct.
