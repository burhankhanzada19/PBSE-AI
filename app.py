
from flask import Flask, render_template, request, jsonify
from utils import get_recommendations
# import get_recommendations from utils.py
# ...


app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/recommend', methods=['POST'])
def recommend():
    try:
        data = request.json
        # Simple validation
        required_keys = ['budget', 'fuel', 'condition', 'purpose']
        if not data or not all(key in data for key in required_keys):
            return jsonify({'error': 'All fields are required'}), 400

        recommendations = get_recommendations(data)

        return jsonify({
            'count': len(recommendations),
            'results': recommendations
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=8081)
