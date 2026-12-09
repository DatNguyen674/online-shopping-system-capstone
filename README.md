# Online Shopping System Capstone

## Project Overview

This project compares two AI-generated implementations of an online shopping system. The purpose is to evaluate how different programming approaches handle the same requirements and determine which implementation is more reliable, understandable, and maintainable.

The project focuses on areas such as data validation, correctness, memory usage, error handling, and testing.

## Project Goals

The main goals of this project are:

- Build two implementations of an online shopping system.
- Compare different programming approaches.
- Check how each implementation handles valid and invalid input.
- Test prices and quantities to make sure they follow the requirements.
- Identify possible errors and weaknesses.
- Decide which implementation is the better choice based on testing and evaluation.

## System Requirements

The online shopping system should handle basic shopping operations while checking that the information entered by users is valid.

Important requirements include:

- Product prices must be valid whole numbers.
- Product quantities must be valid whole numbers.
- Negative prices and quantities must be rejected.
- Boolean values such as `True` and `False` must not be accepted as prices or quantities.
- Invalid input should be handled without causing unexpected program errors.
- The system should produce correct results when processing shopping information.

## Repository Structure

```text
online-shopping-system-capstone/
│
├── candidate_a/
│   └── First implementation
│
├── candidate_b/
│   └── Second implementation
│
├── prompts/
│   └── AI prompts used to generate the implementations
│
├── results/
│   └── Testing and evaluation results
│
├── tests/
│   └── Test cases for the implementations
│
└── README.md
```

## Candidate Comparison

### Candidate A

Candidate A is the first implementation of the online shopping system. It is evaluated based on how well it follows the project requirements, handles input, and produces correct results.

### Candidate B

Candidate B is the second implementation. It is evaluated using the same requirements and tests as Candidate A so that the results can be compared fairly.

## Testing and Evaluation

Both implementations are evaluated using the same testing requirements.

The evaluation focuses on:

1. **Correctness:** Does the program produce the expected results?
2. **Types:** Does it handle different data types correctly?
3. **Memory:** Does it use memory appropriately?
4. **Error Handling:** Does it reject invalid information?
5. **Testing:** Can the implementation be checked and verified?
6. **Maintainability:** Is the code understandable and easy to update?

## AI Assistance

AI tools were used to help generate and develop the candidate implementations.

The prompts used during development are saved in the `prompts/` folder. Both implementations are compared through testing rather than assuming that AI-generated code is automatically correct.

## Results

The results of the testing and comparison are stored in the `results/` folder.

The final recommendation will be based on the testing evidence, how well each candidate follows the requirements, and the strengths and weaknesses discovered during evaluation.

## Conclusion

This project demonstrates that generating code with AI is only one part of software development. The code still needs to be tested, checked, and evaluated to make sure it works correctly.

By comparing two implementations of the same online shopping system, this project helps show why correctness, validation, and maintainability are important when choosing a programming approach.
