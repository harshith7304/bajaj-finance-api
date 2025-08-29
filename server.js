const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Helper function to categorize array elements
function processData(inputArray) {
    const evenNumbers = [];
    const oddNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    let sum = 0;
    
    inputArray.forEach(item => {
        // Check if it's a number
        if (!isNaN(item) && !isNaN(parseFloat(item))) {
            const num = parseInt(item);
            sum += num;
            
            if (num % 2 === 0) {
                evenNumbers.push(item); // Keep as string
            } else {
                oddNumbers.push(item); // Keep as string
            }
        }
        // Check if it's alphabetic
        else if (/^[a-zA-Z]+$/.test(item)) {
            alphabets.push(item.toUpperCase());
        }
        // Everything else is considered special character
        else {
            specialCharacters.push(item);
        }
    });
    
    return {
        evenNumbers,
        oddNumbers,
        alphabets,
        specialCharacters,
        sum: sum.toString() // Return sum as string
    };
}

// Helper function to create concatenated string in reverse order with alternating caps
function createConcatString(alphabets) {
    // Join all alphabets and reverse
    const allChars = alphabets.join('').split('').reverse();
    
    let result = '';
    allChars.forEach((char, index) => {
        if (index % 2 === 0) {
            result += char.toLowerCase();
        } else {
            result += char.toUpperCase();
        }
    });
    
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
                error: "Invalid input: 'data' must be an array"
            });
        }
        
        // Process the data
        const processed = processData(data);
        
        // Create concatenated string
        const concatString = createConcatString(processed.alphabets);
        
        // Response object
        const response = {
            is_success: true,
            user_id: "harsh_sharma_29082003", // Replace with your actual details
            email: "harsh.sharma@example.com", // Replace with your actual email
            roll_number: "21BCE1234", // Replace with your actual roll number
            odd_numbers: processed.oddNumbers,
            even_numbers: processed.evenNumbers,
            alphabets: processed.alphabets,
            special_characters: processed.specialCharacters,
            sum: processed.sum,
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

// GET /bfhl endpoint (for testing)
app.get('/bfhl', (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({
        status: 'OK',
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/bfhl`);
});

module.exports = app;
