class Calculator{
    calculate(a, b, operation){
        switch(operation.toLowerCase()){
            case "add":
                return a + b;
            case "subtract":
            case "sub":
                return a - b;
            case "multiply":
            case "mul":
                return a * b;
            case "divide":
            case "div":
                return b !== 0 ? a / b : "Cannot divide by zero";
            default:
                return "Invalid Operation";
        }
    }
}

const calc = new Calculator();
console.log(calc.calculate(10, 5, "add"));
console.log(calc.calculate(10, 5, "sub"));
console.log(calc.calculate(10, 10, "mul"));
console.log(calc.calculate(10, 5, "div"));
