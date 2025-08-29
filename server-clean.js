const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const USER_DETAILS = {
    user_id: "akshat_mishra_28122003",
    email: "akshatmishra2022@vitbhopal.ac.in",
    roll_number: "22BCE10217"
};

function isNumber(str) {
    return !isNaN(str) && !isNaN(parseFloat(str));
}

function isAlphabet(str) {
    return /^[a-zA-Z]+$/.test(str);
}

function createAlternatingCaps(alphabets) {
    let allChars = '';
    alphabets.forEach(item => {
        const str = String(item);
        for (let char of str) {
            if (/[a-zA-Z]/.test(char)) {
                allChars += char.toLowerCase();
            }
        }
    });
    
    let reversed = allChars.split('').reverse().join('');
    
    let result = '';
    for (let i = 0; i < reversed.length; i++) {
        if (i % 2 === 0) {
            result += reversed[i].toUpperCase();
        } else {
            result += reversed[i].toLowerCase();
        }
    }
    
    return result;
}

app.post('/bfhl', (req, res) => {
    try {
        const { data } = req.body;
        
        if (!data || !Array.isArray(data)) {
            return res.status(400).json({
                is_success: false,
                error: "Invalid input: 'data' should be an array"
            });
        }

        const oddNumbers = [];
        const evenNumbers = [];
        const alphabets = [];
        const specialCharacters = [];
        let sum = 0;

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
                    alphabets.push(str.toUpperCase());
                } else if (!hasAlpha) {
                    specialCharacters.push(str);
                } else {
                    specialCharacters.push(str);
                }
            }
        });

        const concatString = createAlternatingCaps(alphabets);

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
        res.status(500).json({
            is_success: false,
            error: "Internal server error"
        });
    }
});

app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'Server is running'
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

module.exports = app;
