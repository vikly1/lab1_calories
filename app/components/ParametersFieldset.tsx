import type { ParametersErrors, ParametersValues } from "../types/counter";

type ParametersFieldsetProps = {
  values: ParametersValues;
  errors: ParametersErrors;
  onChange: (name: keyof ParametersValues, value: string) => void;
};

export function ParametersFieldset({ values, errors, onChange }: ParametersFieldsetProps) {
  return (
    <fieldset className="form__group form__row">
      <legend className="visually-hidden">Параметры человека</legend>
      <div className="form__group">
        <label className="form__label text text-bold" htmlFor="age">
          Возраст <span className="text-light">лет</span>
        </label>
        <input
          className={`form__control${errors.age ? " form__control_error" : ""}`}
          type="number"
          id="age"
          name="age"
          value={values.age}
          min={1}
          max={150}
          onChange={(event) => onChange("age", event.target.value)}
        />
        {errors.age && <span className="form__error">{errors.age}</span>}
      </div>
      <div className="form__group">
        <label className="form__label text text-bold" htmlFor="height">
          Рост <span className="text-light">см</span>
        </label>
        <input
          className={`form__control${errors.height ? " form__control_error" : ""}`}
          type="number"
          id="height"
          name="height"
          value={values.height}
          min={100}
          max={250}
          onChange={(event) => onChange("height", event.target.value)}
        />
        {errors.height && <span className="form__error">{errors.height}</span>}
      </div>
      <div className="form__group">
        <label className="form__label text text-bold" htmlFor="weight">
          Вес <span className="text-light">кг</span>
        </label>
        <input
          className={`form__control${errors.weight ? " form__control_error" : ""}`}
          type="number"
          id="weight"
          name="weight"
          value={values.weight}
          min={1}
          max={300}
          onChange={(event) => onChange("weight", event.target.value)}
        />
        {errors.weight && <span className="form__error">{errors.weight}</span>}
      </div>
    </fieldset>
  );
}
