/**
 * Summer Cool Light 계산기
 * - 수학 연산 로직과 UI 업데이트를 분리한 모듈 구조
 * - 입력 검증(연속 연산자·연속 소수점 방지), 부동소수점 정밀도 처리
 */

(function () {
  'use strict';

  /* ========== 1. 수학 연산 모듈 (부동소수점 오차 보정) ========== */
  const MathUtils = {
    /** 소수 연산 시 반올림할 자릿수 (0.1 + 0.2 등 오차 방지) */
    PRECISION: 12,

    /**
     * 부동소수점 오차를 줄이기 위해 반올림
     * @param {number} value - 반올림할 숫자
     * @returns {number}
     */
    round(value) {
      return Math.round(value * Math.pow(10, this.PRECISION)) / Math.pow(10, this.PRECISION);
    },

    add(a, b) {
      return this.round(Number(a) + Number(b));
    },
    subtract(a, b) {
      return this.round(Number(a) - Number(b));
    },
    multiply(a, b) {
      return this.round(Number(a) * Number(b));
    },
    divide(a, b) {
      const divisor = Number(b);
      if (divisor === 0) return NaN;
      return this.round(Number(a) / divisor);
    }
  };

  /* ========== 2. 수식 파싱 및 계산 ========== */
  /**
   * 화면용 연산자(÷, ×, −)를 실제 연산에 쓰는 기호로 변환
   * @param {string} expr - 화면에 표시된 수식 문자열
   * @returns {string}
   */
  function normalizeExpression(expr) {
    return expr
      .replace(/\s/g, '')
      .replace(/÷/g, '/')
      .replace(/×/g, '*')
      .replace(/−/g, '-');
  }

  /**
   * 수식을 배열로 분리 (숫자와 연산자)
   * 예: "12+3.5−4" -> ["12", "+", "3.5", "-", "4"]
   * @param {string} expr - 정규화된 수식
   * @returns {string[]}
   */
  function tokenize(expr) {
    const normalized = normalizeExpression(expr);
    const tokens = [];
    let current = '';
    for (let i = 0; i < normalized.length; i++) {
      const ch = normalized[i];
      if (ch === '+' || ch === '-' || ch === '*' || ch === '/') {
        if (current) {
          tokens.push(current);
          current = '';
        }
        tokens.push(ch);
      } else {
        current += ch;
      }
    }
    if (current) tokens.push(current);
    return tokens;
  }

  /**
   * 토큰 배열을 순서대로 계산 (좌→우, 곱·나눗셈 우선은 미구현 단순 버전)
   * 규칙: 곱셈·나눗셈 먼저, 그 다음 덧셈·뺄셈
   * @param {string[]} tokens
   * @returns {number|null} 계산 결과 또는 null(오류)
   */
  function evaluateTokens(tokens) {
    if (tokens.length === 0) return null;
    const stack = [];
    let i = 0;
    const applyOp = (op, a, b) => {
      switch (op) {
        case '+': return MathUtils.add(a, b);
        case '-': return MathUtils.subtract(a, b);
        case '*': return MathUtils.multiply(a, b);
        case '/': return MathUtils.divide(a, b);
        default: return NaN;
      }
    };

    stack.push(Number(tokens[0]));
    i = 1;
    while (i < tokens.length) {
      const op = tokens[i];
      const next = tokens[i + 1];
      if (next === undefined || next === '') break;
      const num = Number(next);
      if (Number.isNaN(num)) break;
      if (op === '*' || op === '/') {
        const prev = stack.pop();
        const result = applyOp(op, prev, num);
        if (Number.isNaN(result)) return null;
        stack.push(result);
      } else {
        stack.push(op);
        stack.push(num);
      }
      i += 2;
    }

    let result = stack[0];
    for (let j = 1; j < stack.length; j += 2) {
      const op = stack[j];
      const b = stack[j + 1];
      if (op === undefined || b === undefined) break;
      result = applyOp(op, result, b);
      if (Number.isNaN(result)) return null;
    }
    return result;
  }

  /**
   * 수식 문자열을 계산하여 결과 반환
   * @param {string} expr - 화면에 표시된 수식 (예: "1+2×3")
   * @returns {number|null}
   */
  function calculate(expr) {
    const t = tokenize(expr);
    if (t.length === 0) return null;
    return evaluateTokens(t);
  }

  /* ========== 3. 입력 검증 ========== */
  /**
   * 마지막 토큰이 연산자인지 확인
   * @param {string} expr - normalizeExpression 적용된 수식
   */
  function endsWithOperator(expr) {
    const n = normalizeExpression(expr);
    return /[+\-*/]$/.test(n.trim());
  }

  /**
   * 마지막 숫자에 이미 소수점이 있는지 확인
   * @param {string} expr - 현재 표시 문자열
   */
  function lastNumberHasDot(expr) {
    const n = normalizeExpression(expr).trim();
    const lastOpIndex = n.split('').reduce((idx, ch, i) => {
      if (ch === '+' || ch === '-' || ch === '*' || ch === '/') return i;
      return idx;
    }, -1);
    const lastNum = n.slice(lastOpIndex + 1);
    return lastNum.includes('.');
  }

  /**
   * 숫자 버튼 입력 가능 여부
   */
  function canAppendNumber(displayValue) {
    return true;
  }

  /**
   * 연산자 버튼 입력 가능 여부 (연속 연산자 방지)
   */
  function canAppendOperator(displayValue) {
    const trimmed = displayValue.trim();
    if (!trimmed) return false;
    return !endsWithOperator(trimmed);
  }

  /**
   * 소수점 입력 가능 여부 (연속 소수점·빈 숫자 방지)
   */
  function canAppendDecimal(displayValue) {
    const trimmed = displayValue.trim();
    if (!trimmed) return true;
    if (endsWithOperator(trimmed)) return true;
    return !lastNumberHasDot(trimmed);
  }

  /* ========== 4. UI 상태 및 DOM ========== */
  const state = {
    displayValue: '0',
    lastResult: null
  };

  const displayEl = document.getElementById('display');
  if (!displayEl) return;

  function updateDisplay(value) {
    state.displayValue = value;
    displayEl.textContent = value;
  }

  function getDisplayValue() {
    return state.displayValue;
  }

  /* ========== 5. 버튼 동작 (UI 이벤트만 처리) ========== */
  function onNumberClick(value) {
    const current = getDisplayValue();
    if (current === '0' && value !== '.') {
      updateDisplay(value);
      return;
    }
    if (current === '0' && value === '0') return;
    if (!canAppendNumber(current)) return;
    updateDisplay(current === '0' ? value : current + value);
  }

  function onDecimalClick() {
    const current = getDisplayValue();
    if (!canAppendDecimal(current)) return;
    if (current === '0' || endsWithOperator(normalizeExpression(current))) {
      updateDisplay(current === '0' ? '0.' : current + '0.');
      return;
    }
    updateDisplay(current + '.');
  }

  function onOperatorClick(operator) {
    const current = getDisplayValue();
    if (!canAppendOperator(current)) return;
    if (endsWithOperator(current)) {
      updateDisplay(current.slice(0, -1).trimEnd() + ' ' + operator);
      return;
    }
    updateDisplay(current + ' ' + operator);
  }

  function onEqualsClick() {
    const current = getDisplayValue().trim();
    if (!current || endsWithOperator(normalizeExpression(current))) return;
    const result = calculate(current);
    if (result === null || Number.isNaN(result)) {
      updateDisplay('오류');
      return;
    }
    const str = String(result);
    updateDisplay(str.length > 12 ? result.toExponential(6) : str);
    state.lastResult = result;
    if (typeof result === 'number' && result > 100) {
      fireworkPlay();
    }
  }

  function onClearClick() {
    updateDisplay('0');
    state.lastResult = null;
  }

  /* ========== 6. 이벤트 바인딩 ========== */
  function bindEvents() {
    document.querySelectorAll('.calculator__btn--number').forEach(function (btn) {
      const value = btn.getAttribute('data-value');
      if (value && value !== '.') {
        btn.addEventListener('click', function () { onNumberClick(value); });
      }
    });

    document.querySelector('.calculator__btn--decimal').addEventListener('click', onDecimalClick);

    document.querySelectorAll('.calculator__btn--operator').forEach(function (btn) {
      const op = btn.getAttribute('data-operator');
      if (op) {
        btn.addEventListener('click', function () { onOperatorClick(op); });
      }
    });

    document.getElementById('btn-equals').addEventListener('click', onEqualsClick);
    document.getElementById('btn-clear').addEventListener('click', onClearClick);
  }

  /* ========== 7. 다크 모드 토글 ========== */
  const THEME_KEY = 'calculator-theme';
  const themeToggleEl = document.getElementById('theme-toggle');

  function getPreferredTheme() {
    try {
      return localStorage.getItem(THEME_KEY) || 'light';
    } catch (_) {
      return 'light';
    }
  }

  function applyTheme(theme) {
    document.documentElement.removeAttribute('data-theme');
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (_) {}
  }

  function toggleTheme() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    applyTheme(isDark ? 'light' : 'dark');
  }

  applyTheme(getPreferredTheme());
  if (themeToggleEl) {
    themeToggleEl.addEventListener('click', toggleTheme);
  }

  /* ========== 8. 폭죽 효과 (결과 > 100일 때) ========== */
  function fireworkPlay() {
    const canvas = document.getElementById('firework-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#FFD1DC', '#B2DFDB', '#D1E8FF', '#E6E6FA', '#FFE4B5', '#98FB98'];
    const particleCount = 120;
    const particles = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount + Math.random() * 0.5;
      const speed = 4 + Math.random() * 8;
      particles.push({
        x: centerX,
        y: centerY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3 + Math.random() * 4,
        life: 1,
        decay: 0.012 + Math.random() * 0.01
      });
    }

    let animationId = null;

    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let allDead = true;
      particles.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.life -= p.decay;
        if (p.life > 0) {
          allDead = false;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      if (!allDead) {
        animationId = requestAnimationFrame(tick);
      }
    }

    tick();
  }

  bindEvents();
})();
