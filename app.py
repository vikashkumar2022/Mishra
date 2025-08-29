from flask import Flask, request, jsonify
from flask_cors import CORS
import re

app = Flask(__name__)
CORS(app)

# User details
USER_DETAILS = {
    "user_id": "akshat_mishra_28122003",
    "email": "akshatmishra2022@vitbhopal.ac.in", 
    "roll_number": "22BCE10217"
}

def is_number(s):
    try:
        int(s)
        return True
    except ValueError:
        return False

def is_alphabet(s):
    return s.isalpha()

def create_alternating_caps(alphabets):
    # Extract all alphabetic characters
    all_chars = ""
    for item in alphabets:
        for char in str(item):
            if char.isalpha():
                all_chars += char.lower()
    
    # Reverse the string
    reversed_chars = all_chars[::-1]
    
    # Apply alternating caps
    result = ""
    for i, char in enumerate(reversed_chars):
        if i % 2 == 0:
            result += char.lower()
        else:
            result += char.upper()
    
    return result

@app.route('/bfhl', methods=['POST'])
def process_data():
    try:
        data = request.json.get('data', [])
        
        if not isinstance(data, list):
            return jsonify({
                "is_success": False,
                "error": "Invalid input: 'data' should be an array"
            }), 400
        
        odd_numbers = []
        even_numbers = []
        alphabets = []
        special_characters = []
        total_sum = 0
        
        for item in data:
            str_item = str(item)
            
            if is_number(str_item):
                num = int(str_item)
                total_sum += num
                
                if num % 2 == 0:
                    even_numbers.append(str_item)
                else:
                    odd_numbers.append(str_item)
            elif is_alphabet(str_item):
                alphabets.append(str_item.upper())
            else:
                # Check if it contains alphabetic characters
                has_alpha = any(c.isalpha() for c in str_item)
                has_special = any(not c.isalnum() for c in str_item)
                
                if has_alpha and not has_special:
                    alphabets.append(str_item.upper())
                else:
                    special_characters.append(str_item)
        
        concat_string = create_alternating_caps(alphabets)
        
        response = {
            "is_success": True,
            "user_id": USER_DETAILS["user_id"],
            "email": USER_DETAILS["email"],
            "roll_number": USER_DETAILS["roll_number"],
            "odd_numbers": odd_numbers,
            "even_numbers": even_numbers,
            "alphabets": alphabets,
            "special_characters": special_characters,
            "sum": str(total_sum),
            "concat_string": concat_string
        }
        
        return jsonify(response), 200
        
    except Exception as e:
        return jsonify({
            "is_success": False,
            "error": str(e)
        }), 500

@app.route('/bfhl', methods=['GET'])
def get_operation_code():
    return jsonify({"operation_code": 1}), 200

@app.route('/health', methods=['GET'])
def health_check():
    return jsonify({
        "status": "OK",
        "message": "Server is running"
    }), 200

if __name__ == '__main__':
    print("Starting BFHL API server...")
    print("Test the API at: http://localhost:5000/bfhl")
    app.run(host='0.0.0.0', port=5000, debug=True)
