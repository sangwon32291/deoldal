// 수량 조절 − n + : 값은 부모가 가지고, 바꿀 때는 onChange로 요청만 한다 (State 끌어올리기)
export default function QtyStepper({ value, onChange, min = 1, max = 20, label = '수량' }) {
  return (
    <div className="stepper" role="group" aria-label={label}>
      <button
        type="button"
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label="하나 빼기"
      >
        −
      </button>
      <span className="stepper-value">{value}</span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        disabled={value >= max}
        aria-label="하나 더하기"
      >
        +
      </button>
    </div>
  );
}
