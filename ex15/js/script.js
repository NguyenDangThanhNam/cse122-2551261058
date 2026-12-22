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