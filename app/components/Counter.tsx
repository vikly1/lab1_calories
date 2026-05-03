 "use client";

import { type FormEvent, useMemo, useState } from "react";
import { CounterForm } from "./CounterForm";
import { CounterResult } from "./CounterResult";
import type { Activity, Gender, ParametersErrors, ParametersValues } from "../types/counter";

const INITIAL_VALUES: ParametersValues = {
  age: "0",
  height: "0",
  weight: "0",
};

const INITIAL_ERRORS: ParametersErrors = {
  age: "",
  height: "",
  weight: "",
};

const ACTIVITY_COEFFICIENTS: Record<Activity, number> = {
  min: 1.2,
  low: 1.375,
  mid: 1.55,
  high: 1.7,
  "very-high": 1.9,
};

const LIMITS = {
  age: {
    min: 1,
    max: 120,
    label: "Возраст",
  },
  height: {
    min: 100,
    max: 250,
    label: "Рост",
  },
  weight: {
    min: 1,
    max: 300,
    label: "Вес",
  },
} as const;

export function Counter() {
  const [gender, setGender] = useState<Gender>("male");
  const [activity, setActivity] = useState<Activity>("min");
  const [values, setValues] = useState<ParametersValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ParametersErrors>(INITIAL_ERRORS);
  const [isResultVisible, setIsResultVisible] = useState(false);
  const [result, setResult] = useState({ baseCalories: 0, maintainCalories: 0 });

  const isFormValid = useMemo(() => {
    const hasEmptyValues = Object.values(values).some((value) => value === "");
    const hasErrors = Object.values(errors).some(Boolean);
    const hasOutOfRangeValues = (Object.keys(values) as Array<keyof ParametersValues>).some((name) => {
      const numericValue = Number(values[name]);
      return Number.isNaN(numericValue) || numericValue < LIMITS[name].min || numericValue > LIMITS[name].max;
    });
    return !hasEmptyValues && !hasErrors && !hasOutOfRangeValues;
  }, [values, errors]);

  const normalizeValue = (name: keyof ParametersValues, rawValue: string) => {
    if (rawValue === "") {
      return { value: "", error: `${LIMITS[name].label} не должен быть пустым` };
    }

    const numericValue = Number(rawValue);
    if (Number.isNaN(numericValue)) {
      return { value: "", error: "Введите число" };
    }

    const { min, max, label } = LIMITS[name];
    if (numericValue < min) {
      return { value: String(numericValue), error: `${label} должен быть не меньше ${min}` };
    }
    if (numericValue > max) {
      return { value: String(max), error: `${label} не должен быть больше ${max}` };
    }
    return { value: String(numericValue), error: "" };
  };

  const handleParameterChange = (name: keyof ParametersValues, rawValue: string) => {
    const normalized = normalizeValue(name, rawValue);
    setValues((prevValues) => ({ ...prevValues, [name]: normalized.value }));
    setErrors((prevErrors) => ({ ...prevErrors, [name]: normalized.error }));
  };

  const handleReset = () => {
    setGender("male");
    setActivity("min");
    setValues(INITIAL_VALUES);
    setErrors(INITIAL_ERRORS);
    setResult({ baseCalories: 0, maintainCalories: 0 });
    setIsResultVisible(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isFormValid) {
      return;
    }

    const age = Number(values.age);
    const height = Number(values.height);
    const weight = Number(values.weight);

    const baseCalories =
      gender === "male"
        ? 66.5 + 13.75 * weight + 5.003 * height - 6.775 * age
        : 655.1 + 9.563 * weight + 1.85 * height - 4.676 * age;

    const maintainCalories = baseCalories * ACTIVITY_COEFFICIENTS[activity];

    setResult({
      baseCalories: Math.round(baseCalories),
      maintainCalories: Math.round(maintainCalories),
    });
    setIsResultVisible(true);
  };

  return (
    <div className="counter">
      <h1 className="counter__title h1">Счетчик калорий</h1>
      <div className="counter__body">
        <div className="counter__body-main">
          <div className="wrapper">
            <CounterForm
              gender={gender}
              activity={activity}
              values={values}
              errors={errors}
              isSubmitDisabled={!isFormValid}
              onGenderChange={setGender}
              onActivityChange={setActivity}
              onParameterChange={handleParameterChange}
              onSubmit={handleSubmit}
              onReset={handleReset}
            />
          </div>
          <CounterResult
            isActive={isResultVisible}
            baseCalories={result.baseCalories}
            maintainCalories={result.maintainCalories}
          />
        </div>
      </div>
    </div>
  );
}
