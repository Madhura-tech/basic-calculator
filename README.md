# Basic Calculator

A fully functional calculator built with HTML, CSS, and JavaScript that performs basic arithmetic operations with advanced features.

## Features

### Core Functionality
- ✅ **Basic Operations**: Addition (+), Subtraction (-), Multiplication (*), Division (/)
- ✅ **Order of Operations**: Follows BODMAS/BIDMAS rules
- ✅ **Decimal Support**: Handle decimal numbers and calculations
- ✅ **Clear Functions**: Clear All (C) and Clear Entry (CE)
- ✅ **Error Handling**: Division by zero and invalid operations

### Advanced Features
- ✅ **Memory Functions**: MC (Memory Clear), MR (Memory Recall), M+ (Memory Add), M- (Memory Subtract)
- ✅ **Percentage Calculations**: Convert numbers to percentages
- ✅ **Square Root**: Calculate square root of numbers
- ✅ **Keyboard Support**: Full keyboard input support
- ✅ **Responsive Design**: Works on all screen sizes

### User Interface
- Modern, professional design with gradient background
- Color-coded buttons for different functions
- Hover effects and smooth animations
- Error state with visual feedback
- Large, easy-to-read display

## How to Use

### Basic Operations
1. **Numbers**: Click number buttons (0-9) or use keyboard
2. **Decimal**: Click "." button or press "." key
3. **Operations**: Click +, -, *, / buttons or use keyboard
4. **Calculate**: Click "=" button or press Enter
5. **Clear**: 
   - "C" button or Escape key: Clear everything
   - "CE" button: Clear current entry only

### Advanced Functions
1. **Percentage**: Enter number, click "%" button
2. **Square Root**: Enter number, click "√" button
3. **Memory Functions**:
   - **MC**: Clear memory
   - **MR**: Recall value from memory
   - **M+**: Add current number to memory
   - **M-**: Subtract current number from memory

### Keyboard Shortcuts
- **Numbers**: 0-9 keys
- **Operations**: +, -, *, / keys
- **Decimal**: . (period) key
- **Calculate**: = or Enter key
- **Clear All**: Escape key
- **Backspace**: Backspace key (delete last digit)

## Technical Implementation

### HTML Structure
- Semantic HTML with proper accessibility
- Grid layout for button arrangement
- Input field for display with readonly attribute

### CSS Styling
- CSS Grid for responsive button layout
- CSS animations and transitions
- Mobile-first responsive design
- Color-coded button categories
- Error state styling with shake animation

### JavaScript Functionality
- **State Management**: Tracks current input, operator, and previous input
- **Error Handling**: Comprehensive error catching and user feedback
- **Precision Handling**: Manages floating-point arithmetic precision
- **Keyboard Events**: Full keyboard support with event listeners
- **Memory Management**: Persistent memory storage during session

## File Structure
```
basic-calculator/
├── index.html          # Main HTML structure
├── style.css           # CSS styling and responsive design
├── script.js           # JavaScript functionality
└── README.md           # This documentation file
```

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Error Handling

The calculator handles various error scenarios:

1. **Division by Zero**: Shows "Error" message and resets after 2 seconds
2. **Invalid Operations**: Prevents invalid mathematical operations
3. **Display Overflow**: Uses scientific notation for very large numbers
4. **Invalid Input**: Sanitizes and validates all inputs
5. **Square Root of Negative**: Prevents invalid square root operations

## Testing

The calculator has been tested for:
- ✅ All basic arithmetic operations
- ✅ Order of operations (BODMAS/BIDMAS)
- ✅ Decimal number calculations
- ✅ Error conditions (division by zero, etc.)
- ✅ Memory functions
- ✅ Keyboard input
- ✅ Responsive design on different screen sizes
- ✅ Edge cases and boundary conditions

## Usage Examples

### Basic Calculations
```
5 + 3 = 8
10 - 4 = 6
7 * 8 = 56
15 / 3 = 5
```

### Advanced Operations
```
25% = 0.25
√16 = 4
Memory: Store 10, M+, then MR to recall
```

### Order of Operations
```
2 + 3 * 4 = 14 (not 20)
(2 + 3) * 4 = 20 (using parentheses)
```

## Development

To run the calculator locally:
1. Download all files to a folder
2. Open `index.html` in a web browser
3. No server or build process required

## Future Enhancements

Potential improvements for future versions:
- Scientific calculator functions (sin, cos, tan, log)
- History of calculations
- Themes and customization options
- Unit conversions
- Graphing capabilities

## License

This project is open source and available under the MIT License.

---

**Note**: This calculator follows modern web development best practices with clean, maintainable code and comprehensive error handling.