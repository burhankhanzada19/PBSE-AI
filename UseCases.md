# Use Cases – Smart Car Recommendation System

## Use Case 1: Enter Car Search Preferences

**Actor:** User

**Trigger:** User wants to see cars that fit their budget and needs

**Preconditions:** The user is logged in or has opened the web application

**Main Flow:**

1. User opens the “Car Search” form.
2. User fills out required fields: budget, fuel type, condition (new/used), purpose.
3. User submits the form.
4. System checks all inputs and confirms valid submission.

**Alternate Flow:**

- If any field is invalid (e.g., price contains letters), the system displays an error and asks the user to correct it.

| Scenario Type | Input                                            | Expected Result                                          | Actual Result                                                      |
| ------------- | ------------------------------------------------ | -------------------------------------------------------- | ------------------------------------------------------------------ |
| **Normal**    | Price: 2,000,000 — Fuel: Petrol — Condition: New | System accepts input and moves to recommendation stage   | System successfully validated input and moved to next step         |
| **Positive**  | All fields valid and within allowed ranges       | System validates and stores preferences                  | Preferences stored correctly and no errors appeared                |
| **Negative**  | Price = “abc”, Fuel = empty                      | System shows error asking user to correct invalid fields | System displayed: “Invalid price” and “Fuel type required”         |
| **Edge**      | Price = 0 or extremely high (100,000,000)        | System accepts values but warns about unrealistic ranges | System allowed submission but showed a warning about unusual price |

## Use Case 2: Show Recommended Cars

**Actor:** User

**Trigger:** User has completed preference submission

**Preconditions:** System has received and validated user inputs

**Main Flow:**

1. System calculates match scores for all cars in the catalog.
2. Top cars are displayed with a brief justification for selection.
3. User reviews and considers the suggested options.

**Alternate Flow:**

- If no cars meet the criteria, system suggests adjusting filters and shows closest matches.

| Scenario Type | Input                                                  | Expected Result                               | Actual Result                                                     |
| ------------- | ------------------------------------------------------ | --------------------------------------------- | ----------------------------------------------------------------- |
| **Normal**    | Valid saved preferences                                | System displays 3–10 recommended cars         | System displayed 5 recommended cars with short explanations       |
| **Positive**  | Preferences perfectly match multiple cars              | System ranks cars with clear explanations     | System provided ranked results, highest match at top              |
| **Negative**  | Impossible preferences (e.g., Budget 200k for new SUV) | System shows: “No cars match your criteria”   | System returned: “No matching cars found. Try adjusting filters.” |
| **Edge**      | Only 1 car matches                                     | System shows a single-car recommendation list | System displayed only one car with 82% match score                |

## Use Case 3: Update or Reset Search

**Actor:** User

**Trigger:** User wants to modify existing search parameters

**Preconditions:** User has previously completed a search

**Main Flow:**

1. User selects “Edit Search” or “Reset” option.
2. Current recommendations are cleared.
3. User enters new preferences.
4. User submits updated form.
5. System re-processes inputs and shows updated recommendations.

**Alternate Flow:**

- If the user cancels modifications, previous results remain visible.

| Scenario Type | Input                                        | Expected Result                             | Actual Result                                                          |
| ------------- | -------------------------------------------- | ------------------------------------------- | ---------------------------------------------------------------------- |
| **Normal**    | User clicks “Modify Search”                  | Form reopens with previous values filled in | Form reopened with all previous values intact                          |
| **Positive**  | User resets and enters new valid preferences | System refreshes recommendations            | System cleared old results and generated new recommendations correctly |
| **Negative**  | User clicks modify but leaves fields empty   | System warns: “Please fill required fields” | System displayed validation errors and prevented submission            |
| **Edge**      | User resets immediately after a reset        | System keeps form empty without errors      | System remained empty and did not show any unnecessary warnings        |

## High-Level Design / Data Flow

**User Input**: Preferences such as budget, fuel type, vehicle condition, and intended use are entered via the web form.

**Validation & Processing**: The system checks for valid inputs, evaluates each car in the catalog against the preferences, and calculates a match score for ranking.

**Recommendation Output**: Top matching cars are displayed with match percentages and brief explanations for the selection.

**Update/Reset Flow**: Users can edit or reset their preferences at any time, which triggers a fresh evaluation and updates the recommendations.


        +------------------+
        |    User Input     |
        | (Budget, Fuel,    |
        | Condition, Use)   |
        +------------------+
                 |
                 v
        +------------------+
        | Validation &     |
        | Processing       |
        | (Check inputs,   |
        | Evaluate cars,   |
        | Calculate score) |
        +------------------+
                 |
                 v
        +------------------+
        | Recommendation    |
        | Output            |
        | (Top cars with    |
        | match % & details)|
        +------------------+
                 |
                 v
        +------------------+
        | Update / Reset    |
        | Flow              |
        | (Edit/reset prefs |
        | → Recalculate)    |
        +------------------+
                 |
                 v
               +------+
               | User |
               +------+

