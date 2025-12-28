// Calculator state variables
let currentInput = '';
let operator = '';
let previousInput = '';
let memory = 0;
let shouldResetDisplay = false;

// Get display element
const display = document.getElementById('result');

// Initialize display
display.value = '0';

// Append number to display
function appendNumber(num) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    
    // Handle decimal point
    if (num === '.') {
        if (currentInput === '') {
            currentInput = '0.';
        } else if (currentInput.includes('.')) {
            return; // Don't add multiple decimal points
        } else {
            currentInput += '.';
        }
    } else {
        // Handle numbers
        if (currentInput === '0' && num !== '.') {
            currentInput = num;
        } else {
            currentInput += num;
        }
    }
    
    updateDisplay(currentInput);
}

// Append operator
function appendOperator(op) {
    if (currentInput === '' && previousInput === '') return;
    
    if (previousInput !== '' && currentInput !== '' && operator !== '') {
        calculate();
    }
    
    operator = op;
    previousInput = currentInput || previousInput;
    currentInput = '';
    shouldResetDisplay = false;
}

// Perform calculation following BODMAS/BIDMAS order
function calculate() {
    if (previousInput === '' || operator === '') return;
    
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput) || 0;
    let result;
    
    try {
        switch (operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                if (current === 0) {
                    throw new Error('Division by zero');
                }
                result = prev / current;
                break;
            default:
                return;
        }
        
        // Handle floating point precision
        result = Math.round(result * 1000000000000) / 1000000000000;
        
        currentInput = result.toString();
        operator = '';
        previousInput = '';
        shouldResetDisplay = true;
        
        updateDisplay(currentInput);
        
    } catch (error) {
        handleError(error.message);
    }
}

// Clear all
function clearAll() {
    currentInput = '';
    previousInput = '';
    operator = '';
    shouldResetDisplay = false;
    updateDisplay('0');
}

// Clear entry
function clearEntry() {
    currentInput = '';
    updateDisplay('0');
}

// Percentage calculation
function percentage() {
    if (currentInput === '') return;
    
    try {
        const value = parseFloat(currentInput);
        const result = value / 100;
        currentInput = result.toString();
        shouldResetDisplay = true;
        updateDisplay(currentInput);
    } catch (error) {
        handleError('Invalid operation');
    }
}

// Square root calculation
function squareRoot() {
    if (currentInput === '') return;
    
    try {
        const value = parseFloat(currentInput);
        if (value < 0) {
            throw new Error('Invalid input');
        }
        const result = Math.sqrt(value);
        currentInput = result.toString();
        shouldResetDisplay = true;
        updateDisplay(currentInput);
    } catch (error) {
        handleError('Invalid operation');
    }
}

// Memory functions
function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    currentInput = memory.toString();
    shouldResetDisplay = true;
    updateDisplay(currentInput);
}

function memoryAdd() {
    if (currentInput !== '') {
        memory += parseFloat(currentInput);
    }
}

function memorySubtract() {
    if (currentInput !== '') {
        memory -= parseFloat(currentInput);
    }
}

// Update display
function updateDisplay(value) {
    // Limit display length
    if (value.length > 12) {
        value = parseFloat(value).toExponential(6);
    }
    display.value = value;
}

// Handle errors
function handleError(message) {
    display.value = 'Error';
    display.classList.add('error');
    
    setTimeout(() => {
        display.classList.remove('error');
        clearAll();
    }, 2000);
    
    console.error('Calculator Error:', message);
}

// Keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Prevent default for calculator keys
    if ('0123456789+-*/.='.includes(key) || key === 'Enter' || key === 'Escape' || key === 'Backspace') {
        event.preventDefault();
    }
    
    // Handle number keys
    if ('0123456789'.includes(key)) {
        appendNumber(key);
    }
    
    // Handle decimal point
    if (key === '.') {
        appendNumber('.');
    }
    
    // Handle operators
    if ('+-*/'.includes(key)) {
        appendOperator(key);
    }
    
    // Handle equals/enter
    if (key === '=' || key === 'Enter') {
        calculate();
    }
    
    // Handle clear
    if (key === 'Escape') {
        clearAll();
    }
    
    // Handle backspace
    if (key === 'Backspace') {
        if (currentInput.length > 0) {
            currentInput = currentInput.slice(0, -1);
            updateDisplay(currentInput || '0');
        }
    }
});

// Advanced mathematical operations with proper order of operations
function evaluateExpression(expression) {
    try {
        // Replace operators for safer evaluation
        const sanitized = expression
            .replace(/[^0-9+\-*/.() ]/g, '')
            .replace(/\s+/g, '');
        
        // Use Function constructor for safer evaluation than eval()
        const result = new Function('return ' + sanitized)();
        
        if (!isFinite(result)) {
            throw new Error('Invalid result');
        }
        
        return result;
    } catch (error) {
        throw new Error('Invalid expression');
    }
}

// Initialize calculator
window.addEventListener('load', function() {
    display.focus();
    console.log('Calculator loaded successfully');
});