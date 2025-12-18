# Best-Fit Car Finder

## Description
This project is a simple Flask-based recommendation system that suggests the best matching cars based on the user’s input.
User enters: budget, fuel type, condition, purpose → system calculates a match score → top cars are returned as JSON results.The recommendations come from a local car catalog, evaluated using a custom scoring algorithm.

## Features
- Accepts user preferences: budget, fuel type, car condition (new/used), and purpose.

- Flask API that processes input and returns recommendations.

- Custom match scoring + ranking algorithm.

- JSON output containing: id, make, model, price, match_score.

- Input validation (missing/invalid values handled).

- Easy to modify input and fetch new results.

- Future roadmap includes: saved searches, improved scoring, UI front-end, advanced filters, dashboards, and multi-language support.

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project folder:
   ```
   cd Best-Fit-Car-Finder
   ```
3. Install required Python libraries:
   ```
   pip install -r requirements.txt
   ```
4. Run the Flask app:
   ```
   python app.py

   ```

## Usage
1. Start the Flask server — it will run on:
  http://127.0.0.1:8080

2. Send POST request to:
   /api/recommend

3. System returns ranked car recommendations as JSON.  
4. Modify input and request again anytime.
5. Use the **Reset button** to clear the form and start a new search.
## Test Cases
- TC01: Valid preferences → returns recommended cars.

- TC02: No matching cars → returns empty result.

- TC03: Missing or invalid fields → returns error message.

- TC04: Extreme or unrealistic budget → system handles gracefully.

- TC05: Multiple requests → API responds correctly and consistently.
## Dependencies
- Python 3.10+

- Flask

- utils.py (custom recommendation logic)

## Future Roadmap
- **3 Months:** Add UI, improved scoring algorithm, better validation.
- **1 Year:** Add search filters, real car data integration, comparison tools.
- **2 Years:** Smart AI predictions, finance calculator, dashboards, multi-language support
## AI Tools Used
- **CreateAnything.com:** For creating wireframes/UI sketches.
- **ChatGPT:** Documentation help and explanation.
- **Antigravity AI:** Assistance in scoring logic.

## Authors
- Burhan Khanzada

## License
This project is for educational purposes.
