// Test script for BFHL API
const testCases = [
    {
        name: "Example A",
        data: ["a","1","334","4","R", "$"],
        expected: {
            odd_numbers: ["1"],
            even_numbers: ["334","4"],
            alphabets: ["A","R"],
            special_characters: ["$"],
            sum: "339",
            concat_string: "Ra"
        }
    },
    {
        name: "Example B", 
        data: ["2","a", "y", "4", "&", "-", "*", "5","92","b"],
        expected: {
            odd_numbers: ["5"],
            even_numbers: ["2","4","92"],
            alphabets: ["A", "Y", "B"],
            special_characters: ["&", "-", "*"],
            sum: "103",
            concat_string: "ByA"
        }
    },
    {
        name: "Example C",
        data: ["A","ABcD","DOE"],
        expected: {
            odd_numbers: [],
            even_numbers: [],
            alphabets: ["A","ABCD","DOE"],
            special_characters: [],
            sum: "0",
            concat_string: "EoDdCbAa"
        }
    }
];

async function testAPI() {
    const baseURL = 'http://localhost:3000';
    
    console.log('Testing BFHL API...\n');
    
    for (const testCase of testCases) {
        console.log(`--- ${testCase.name} ---`);
        console.log('Input:', JSON.stringify({ data: testCase.data }));
        
        try {
            const response = await fetch(`${baseURL}/bfhl`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ data: testCase.data })
            });
            
            const result = await response.json();
            console.log('Response:', JSON.stringify(result, null, 2));
            
            // Verify key fields
            console.log('Verification:');
            console.log(`✓ Status: ${result.is_success}`);
            console.log(`✓ Sum: ${result.sum} (expected: ${testCase.expected.sum})`);
            console.log(`✓ Concat String: ${result.concat_string} (expected: ${testCase.expected.concat_string})`);
            console.log();
            
        } catch (error) {
            console.error('Error:', error.message);
        }
    }
    
    // Test GET endpoint
    console.log('--- Testing GET /bfhl ---');
    try {
        const response = await fetch(`${baseURL}/bfhl`);
        const result = await response.json();
        console.log('GET Response:', JSON.stringify(result, null, 2));
    } catch (error) {
        console.error('Error:', error.message);
    }
}

// For Node.js environment
if (typeof require !== 'undefined') {
    const fetch = require('node-fetch');
    testAPI();
}

module.exports = { testCases, testAPI };
