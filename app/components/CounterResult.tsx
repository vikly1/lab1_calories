type CounterResultProps = {
  isActive: boolean;
  baseCalories: number;
  maintainCalories: number;
};

export function CounterResult({ isActive, baseCalories, maintainCalories }: CounterResultProps) {
  return (
    <div className={`counter-result${isActive ? " counter-result_active" : ""}`}>
      <h2 className="counter-result__title h2">Ваш результат</h2>
      <div className="counter-result__body">
        <p className="counter-result__text text">
          Суточная норма - <strong>{baseCalories} ккал</strong>, необходимая организму для нормального функционирования.
        </p>
        <p className="counter-result__text text">
          Для поддержания веса нужно употреблять <strong>{maintainCalories} ккал</strong> в день.
        </p>
      </div>
    </div>
  );
}
