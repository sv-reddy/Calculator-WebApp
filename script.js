
const output = document.querySelector(".output");
const buttons = document.querySelectorAll(".box");

let currentInput = "";

buttons.forEach(button => {
    button.addEventListener("click", () => {
    const value = button.textContent;
        switch (value) {
            case "AC":
                currentInput = "";
                output.textContent = "";
                break;
            case "←":
                currentInput = currentInput.slice(0, -1);
                output.textContent = currentInput;
                break;
            case "=":
                try {
                    const sanitized = currentInput;
                    const result = eval(sanitized);
                    output.textContent = result;
                    currentInput = result.toString();
                } catch {
                    output.textContent = "Error";
                    currentInput = "";
                }
                break;
            case "%":
                try {
                    currentInput = (parseFloat(currentInput) / 100).toString();
                    output.textContent = currentInput;
                    } catch {
                    output.textContent = "Error";
                    currentInput = "";
                }
                break;
                default:
                currentInput += value;
                output.textContent = currentInput;
        }
    });
});