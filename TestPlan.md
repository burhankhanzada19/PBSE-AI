# **Test Plan – Find Car Recommendation Web App**

## **Test Plan Overview**
This testing document outlines 3 to 5 scenarios designed to validate the functionality of the Best-Fit Car Finder system. It includes normal, positive, negative, and boundary (edge) situations to ensure the application behaves correctly under various conditions.

## **Test Cases**

| Test Case ID | Description                              | Input                                                                               | Expected Result                                                                                                                                                           | Actual Result | Type     |
| ------------ | ---------------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- | -------- |
| TC01         | Submit valid preferences                 | Budget: 5,000,000, Fuel: Petrol, Condition: New, Purpose: Family                    | Top 4 car recommendations displayed based on match score                                                                                                                  | TBD           | Positive |
| TC02         | Submit preferences with no matching cars | Budget: 300,000, Fuel: Diesel, Condition: Used, Purpose: Off-road                   | Error message: “Car not available in this range. Minimum price is 500,000.”                                                                                               | TBD           | Negative |
| TC03         | Leave mandatory fields empty             | Budget: blank, Fuel: blank, Condition: blank, Purpose: blank                        | System shows error messages for all missing fields                                                                                                                        | TBD           | Negative |
| TC04         | Reset or modify search                   | User submits search and clicks Reset                                                | Previous recommendations cleared; form ready for new input                                                                                                                | TBD           | Normal   |
| TC05         | Submit extreme values / edge case        | Budget: 0 → 499,999 or 100,000,000; Fuel: Diesel; Condition: New; Purpose: Off-road | Budget < 500,000 → Error message: “Car not available in this range. Minimum price is 500,000.” <br> Budget extremely high → Top 4 car recommendations displayed correctly | TBD           | Edge     |
