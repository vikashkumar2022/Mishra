const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// User details (replace with your actual details)
const USER_DETAILS = {
    user_id: "akshat_mishra_28122003", // Replace with your actual name and DOB
    email: "akshatmishra2022@vitbhopal.ac.in", // Replace with your actual email
    roll_number: "22BCE10217" // Replace with your actual roll number
};

// Helper function to check if a string is a number
function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

// Helper function to check if a string contains only alphabets
function isAlphabet(str) {
    return /^[a-zA-Z]+$/.test(str);
}

// Helper function to check if a string contains special characters
function isSpecialCharacter(str) {
    return !/^[a-zA-Z0-9]+$/.test(str);
}

// Helper function to create alternating caps string
function createAlternatingCaps(alphabets) {
    // Extract all alphabetic characters from the alphabets array
    let allChars = '';
    alphabets.forEach(item => {
        // Convert to string and extract only alphabetic characters
        const str = String(item);
        for (let char of str) {
            if (/[a-zA-Z]/.test(char)) {
                allChars += char.toLowerCase();
            }
        }
    });
    
    // Reverse the string
    let reversed = allChars.split('').reverse().join('');
    
    // Apply alternating caps (starting with lowercase)
    let result = '';
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toLowerCase();
        } else {
            result += reversed[i].toUpperCase();
        }
    }
    
    return result;
}

// POST /bfhl endpoint
app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        // Validate input
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' should be an array"
            });
        }

        // Initialize arrays
        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;

        // Process each item in the data array
        data.forEach(item => {
            const str = String(item);
            
            if (isNumber(str)) {
                const num = parseInt(str);
                sum += num;
                
                if (num % 2 === 0) {
                    evenNumbers.push(str);
                } else {
                    oddNumbers.push(str);
                }
            } else if (isAlphabet(str)) {
                alphabets.push(str.toUpperCase());
            } else {
                // Check if it contains any alphabetic characters
                let hasAlpha = false;
                let hasSpecial = false;
                
                for (let char of str) {
                    if (/[a-zA-Z]/.test(char)) {
                        hasAlpha = true;
                    } else if (!/[0-9]/.test(char)) {
                        hasSpecial = true;
                    }
                }
                
                if (hasAlpha && !hasSpecial) {
                    // String with only letters (like "ABcD")
                    alphabets.push(str.toUpperCase());
                } else if (!hasAlpha) {
                    // String with only special characters
                    specialCharacters.push(str);
                } else {
                    // Mixed string - treat as special
                    specialCharacters.push(str);
                }
            }
        });

        // Create concatenated string with alternating caps
        const concatString = createAlternatingCaps(alphabets);

        // Prepare response
        const response = {
            is_success: true,
            user_id: USER_DETAILS.user_id,
            email: USER_DETAILS.email,
            roll_number: USER_DETAILS.roll_number,
            odd_numbers: oddNumbers,
            even_numbers: evenNumbers,
            alphabets: alphabets,
            special_characters: specialCharacters,
            sum: sum.toString(),
            concat_string: concatString
        };

        res.status(200).json(response);

    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

// GET /bfhl endpoint for testing
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Test the API at: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
