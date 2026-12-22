'use strict';

const expressionDisplay = document.getElementById('expression-display');
const resultDisplay = document.getElementById('result-display');
const keypad = document.getElementById('keypad');

const OPERATORS = new Set(['+', '−', '×', '÷']);
const PRECEDENCE = {
    '+': 1,
    '−': 1,
    '×': 2,
    '÷': 2,
    'u+': 3,
    'u−': 3,
};

let expression = '';
let resultText = '0';
let lastValidResult = null;
let justEvaluated = false;

function formatExpression(raw) {
    let out = '';
    for (let i = 0; i < raw.length; i += 1) {
        const ch = raw[i];
        const prev = i > 0 ? raw[i - 1] : '';
        if (ch === '+' || ch === '×' || ch === '÷') {
            out += ` ${ch} `;
        } else if (ch === '−') {
            const isUnary = prev === '' || prev === '(' || OPERATORS.has(prev);
            out += isUnary ? '−' : ' − ';
        } else {
            out += ch;
        }
    }
    return out;
}

function formatNumber(value) {
    if (!Number.isFinite(value)) {
        return 'Lỗi';
    }
    const cleaned = Number(value.toPrecision(12));
    const normalized = Object.is(cleaned, -0) ? 0 : cleaned;
    return String(normalized);
}

function tokenize(raw) {
    const expr = raw.replace(/-/g, '−').trim();
    if (!expr) {
        return null;
    }

    const tokens = [];
    let i = 0;

    while (i < expr.length) {
        const ch = expr[i];
        const prev = tokens.length > 0 ? tokens[tokens.length - 1] : null;

        if (ch === ' ') {
            i += 1;
            continue;
        }

        if ((ch >= '0' && ch <= '9') || ch === '.') {
            if (prev && (prev.type === 'rp' || prev.type === 'pct')) {
                tokens.push({ type: 'op', value: '×' });
            }
            let numStr = '';
            let dotCount = 0;
            while (i < expr.length && ((expr[i] >= '0' && expr[i] <= '9') || expr[i] === '.')) {
                if (expr[i] === '.') {
                    dotCount += 1;
                    if (dotCount > 1) {
                        return null;
                    }
                }
                numStr += expr[i];
                i += 1;
            }
            if (numStr === '.') {
                return null;
            }
            tokens.push({ type: 'num', value: Number(numStr) });
            continue;
        }

        if (ch === '(') {
            if (prev && (prev.type === 'num' || prev.type === 'rp' || prev.type === 'pct')) {
                tokens.push({ type: 'op', value: '×' });
            }
            tokens.push({ type: 'lp' });
            i += 1;
            continue;
        }

        if (ch === ')') {
            tokens.push({ type: 'rp' });
            i += 1;
            continue;
        }

        if (ch === '%') {
            tokens.push({ type: 'pct' });
            i += 1;
            continue;
        }

        if (OPERATORS.has(ch)) {
            const isUnaryContext = !prev || prev.type === 'op' || prev.type === 'lp';
            if (isUnaryContext && (ch === '+' || ch === '−')) {
                tokens.push({ type: 'op', value: `u${ch}` });
            } else {
                tokens.push({ type: 'op', value: ch });
            }
            i += 1;
            continue;
        }

        return null;
    }

    return tokens;
}

function toRpn(tokens) {
    const output = [];
    const stack = [];

    for (const token of tokens) {
        if (token.type === 'num' || token.type === 'pct') {
            output.push(token);
        } else if (token.type === 'lp') {
            stack.push(token);
        } else if (token.type === 'rp') {
            let foundOpen = false;
            while (stack.length > 0) {
                const top = stack.pop();
                if (top.type === 'lp') {
                    foundOpen = true;
                    break;
                }
                output.push(top);
            }
            if (!foundOpen) {
                return null;
            }
        } else if (token.type === 'op') {
            const isRightAssoc = token.value === 'u+' || token.value === 'u−';
            while (stack.length > 0) {
                const top = stack[stack.length - 1];
                if (top.type !== 'op') {
                    break;
                }
                const shouldPop = isRightAssoc
                    ? PRECEDENCE[top.value] > PRECEDENCE[token.value]
                    : PRECEDENCE[top.value] >= PRECEDENCE[token.value];
                if (!shouldPop) {
                    break;
                }
                output.push(stack.pop());
            }
            stack.push(token);
        }
    }

    while (stack.length > 0) {
        const top = stack.pop();
        if (top.type === 'lp') {
            return null;
        }
        output.push(top);
    }

    return output;
}

function evaluateExpression(raw) {
    const tokens = tokenize(raw);
    if (!tokens) {
        return { error: 'syntax' };
    }

    const rpn = toRpn(tokens);
    if (!rpn) {
        return { error: 'syntax' };
    }

    const stack = [];
    for (const token of rpn) {
        if (token.type === 'num') {
            stack.push(token.value);
        } else if (token.type === 'pct') {
            if (stack.length < 1) {
                return { error: 'syntax' };
            }
            stack.push(stack.pop() / 100);
        } else if (token.value === 'u+' || token.value === 'u−') {
            if (stack.length < 1) {
                return { error: 'syntax' };
            }
            const operand = stack.pop();
            stack.push(token.value === 'u−' ? -operand : operand);
        } else {
            if (stack.length < 2) {
                return { error: 'syntax' };
            }
            const b = stack.pop();
            const a = stack.pop();
            let result;
            if (token.value === '+') {
                result = a + b;
            } else if (token.value === '−') {
                result = a - b;
            } else if (token.value === '×') {
                result = a * b;
            } else if (token.value === '÷') {
                if (b === 0) {
                    return { error: 'divide-by-zero' };
                }
                result = a / b;
            }
            stack.push(result);
        }
    }

    if (stack.length !== 1 || !Number.isFinite(stack[0])) {
        return { error: 'math' };
    }

    return { value: stack[0] };
}

function updateDisplay() {
    if (expressionDisplay) {
        expressionDisplay.textContent = formatExpression(expression);
        expressionDisplay.scrollLeft = expressionDisplay.scrollWidth;
    }
    if (resultDisplay) {
        resultDisplay.textContent = resultText;
        resultDisplay.scrollLeft = resultDisplay.scrollWidth;
    }
}

function updatePreview() {
    if (!expression) {
        resultText = '0';
        lastValidResult = null;
        return;
    }
    const evaluated = evaluateExpression(expression);
    if (!evaluated.error) {
        resultText = formatNumber(evaluated.value);
        lastValidResult = resultText;
    }
}

function getLastNumberSegment() {
    const parts = expression.split(/[+−×÷()%]/);
    return parts[parts.length - 1];
}

function appendNumber(digit) {
    if (justEvaluated) {
        expression = '';
        justEvaluated = false;
    }
    const last = expression.slice(-1);
    if (last === ')' || last === '%') {
        expression += '×';
    }
    const segment = getLastNumberSegment();
    if (segment === '0') {
        expression = expression.slice(0, -1) + digit;
    } else {
        expression += digit;
    }
    updatePreview();
    updateDisplay();
}

function appendDecimal() {
    if (justEvaluated) {
        expression = '';
        justEvaluated = false;
    }
    const last = expression.slice(-1);
    if (last === ')' || last === '%') {
        expression += '×0.';
    } else {
        const segment = getLastNumberSegment();
        if (segment.includes('.')) {
            return;
        }
        if (expression === '' || OPERATORS.has(last) || last === '(') {
            expression += '0.';
        } else {
            expression += '.';
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (justEvaluated) {
        if (lastValidResult === null) {
            return;
        }
        expression = lastValidResult.replace(/-/g, '−');
        justEvaluated = false;
    }

    const last = expression.slice(-1);
    if (expression === '') {
        if (op === '−') {
            expression = '−';
            updateDisplay();
        }
        return;
    }

    if (last === '(') {
        if (op === '−') {
            expression += '−';
            updateDisplay();
        }
        return;
    }

    if (op === '−' && (last === '×' || last === '÷')) {
        expression += '−';
        updateDisplay();
        return;
    }

    if (OPERATORS.has(last)) {
        expression = expression.replace(/[+−×÷]+$/, '');
        if (expression === '' || expression.slice(-1) === '(') {
            if (op === '−') {
                expression += '−';
            }
            updateDisplay();
            return;
        }
    }

    expression += op;
    updateDisplay();
}

function appendParenthesis() {
    if (justEvaluated) {
        expression = '';
        justEvaluated = false;
    }
    const openCount = (expression.match(/\(/g) || []).length;
    const closeCount = (expression.match(/\)/g) || []).length;
    const last = expression.slice(-1);
    const canClose = openCount > closeCount && ((last >= '0' && last <= '9') || last === ')' || last === '%');
    expression += canClose ? ')' : '(';
    updatePreview();
    updateDisplay();
}

function appendPercent() {
    if (justEvaluated) {
        if (lastValidResult === null) {
            return;
        }
        expression = lastValidResult.replace(/-/g, '−');
        justEvaluated = false;
    }
    const last = expression.slice(-1);
    if ((last >= '0' && last <= '9') || last === ')' || last === '%') {
        expression += '%';
        updatePreview();
        updateDisplay();
    }
}

function clearAll() {
    expression = '';
    resultText = '0';
    lastValidResult = null;
    justEvaluated = false;
    updateDisplay();
}

function backspace() {
    if (justEvaluated) {
        justEvaluated = false;
    }
    if (!expression) {
        return;
    }
    expression = expression.slice(0, -1);
    if (!expression) {
        resultText = '0';
        lastValidResult = null;
    } else {
        updatePreview();
    }
    updateDisplay();
}

function calculateResult() {
    if (!expression) {
        return;
    }
    const evaluated = evaluateExpression(expression);
    if (evaluated.error) {
        resultText = 'Lỗi';
        lastValidResult = null;
    } else {
        resultText = formatNumber(evaluated.value);
        lastValidResult = resultText;
    }
    justEvaluated = true;
    updateDisplay();
}

function handleAction(action, value) {
    if (action === 'number') {
        appendNumber(value);
    } else if (action === 'decimal') {
        appendDecimal();
    } else if (action === 'operator') {
        appendOperator(value);
    } else if (action === 'paren') {
        appendParenthesis();
    } else if (action === 'percent') {
        appendPercent();
    } else if (action === 'clear') {
        clearAll();
    } else if (action === 'equals') {
        calculateResult();
    }
}

if (keypad) {
    keypad.addEventListener('click', (event) => {
        const button = event.target.closest('button[data-action]');
        if (!button) {
            return;
        }
        handleAction(button.dataset.action, button.dataset.value || '');
    });
}

document.addEventListener('keydown', (event) => {
    const { key } = event;
    if (key >= '0' && key <= '9') {
        appendNumber(key);
    } else if (key === '.') {
        appendDecimal();
    } else if (key === '+') {
        appendOperator('+');
    } else if (key === '-') {
        appendOperator('−');
    } else if (key === '*') {
        appendOperator('×');
    } else if (key === '/') {
        event.preventDefault();
        appendOperator('÷');
    } else if (key === '%') {
        appendPercent();
    } else if (key === '(' || key === ')') {
        if (justEvaluated) {
            expression = '';
            justEvaluated = false;
        }
        expression += key;
        updatePreview();
        updateDisplay();
    } else if (key === 'Enter' || key === '=') {
        event.preventDefault();
        calculateResult();
    } else if (key === 'Backspace') {
        event.preventDefault();
        backspace();
    } else if (key === 'Escape' || key === 'c' || key === 'C') {
        clearAll();
    }
});

updateDisplay();