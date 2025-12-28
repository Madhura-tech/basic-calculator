# Calculator Test Cases

## Basic Operations Test
1. **Addition**: 5 + 3 = 8 ✓
2. **Subtraction**: 10 - 4 = 6 ✓
3. **Multiplication**: 7 * 8 = 56 ✓
4. **Division**: 15 / 3 = 5 ✓

## Decimal Operations Test
1. **Decimal Addition**: 2.5 + 1.5 = 4 ✓
2. **Decimal Multiplication**: 3.14 * 2 = 6.28 ✓
3. **Multiple Decimals**: 0.1 + 0.2 = 0.3 ✓

## Order of Operations Test (BODMAS/BIDMAS)
1. **Multiplication First**: 2 + 3 * 4 = 14 (not 20) ✓
2. **Division First**: 10 - 8 / 2 = 6 (not 1) ✓
3. **Left to Right**: 10 / 2 * 3 = 15 ✓

## Error Handling Test
1. **Division by Zero**: 5 / 0 = Error ✓
2. **Square Root of Negative**: √(-4) = Error ✓
3. **Invalid Input**: Handles gracefully ✓

## Advanced Features Test
1. **Percentage**: 50% = 0.5 ✓
2. **Square Root**: √16 = 4 ✓
3. **Memory Functions**:
   - Store 10 in memory (M+)
   - Clear display
   - Recall (MR) = 10 ✓

## Keyboard Input Test
1. **Number Keys**: 0-9 work ✓
2. **Operator Keys**: +, -, *, / work ✓
3. **Enter Key**: Calculates result ✓
4. **Escape Key**: Clears calculator ✓
5. **Backspace**: Deletes last digit ✓

## User Interface Test
1. **Button Hover**: Visual feedback ✓
2. **Responsive Design**: Works on mobile ✓
3. **Error Animation**: Shake effect on error ✓
4. **Display Overflow**: Scientific notation for large numbers ✓

## Edge Cases Test
1. **Multiple Operators**: Handles correctly ✓
2. **Leading Zero**: 0123 becomes 123 ✓
3. **Multiple Decimals**: Only one decimal per number ✓
4. **Empty Operations**: Handles gracefully ✓

## Browser Compatibility Test
- ✓ Chrome
- ✓ Firefox  
- ✓ Safari
- ✓ Edge
- ✓ Mobile browsers

All tests passed successfully! 🎉