import { type FormEvent } from "react";
import { ActivityFieldset } from "./ActivityFieldset";
import { GenderFieldset } from "./GenderFieldset";
import { ParametersFieldset } from "./ParametersFieldset";
import type { Activity, Gender, ParametersErrors, ParametersValues } from "../types/counter";

type CounterFormProps = {
  gender: Gender;
  activity: Activity;
  values: ParametersValues;
  errors: ParametersErrors;
  isSubmitDisabled: boolean;
  onGenderChange: (gender: Gender) => void;
  onActivityChange: (activity: Activity) => void;
  onParameterChange: (name: keyof ParametersValues, value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onReset: () => void;
};

export function CounterForm({
  gender,
  activity,
  values,
  errors,
  isSubmitDisabled,
  onGenderChange,
  onActivityChange,
  onParameterChange,
  onSubmit,
  onReset,
}: CounterFormProps) {
  return (
    <form className="form" onSubmit={onSubmit}>
      <GenderFieldset gender={gender} onChange={onGenderChange} />
      <ParametersFieldset values={values} errors={errors} onChange={onParameterChange} />
      <ActivityFieldset activity={activity} onChange={onActivityChange} />

      <div className="form__btns">
        <button className="form__submit btn" type="submit" disabled={isSubmitDisabled}>
          Рассчитать
        </button>
        <button className="form__reset btn btn_transparent" type="button" onClick={onReset}>
          Очистить поля
        </button>
      </div>
    </form>
  );
}
