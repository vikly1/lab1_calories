import type { Gender } from "../types/counter";

type GenderFieldsetProps = {
  gender: Gender;
  onChange: (gender: Gender) => void;
};

export function GenderFieldset({ gender, onChange }: GenderFieldsetProps) {
  return (
    <fieldset className="form__group">
      <legend className="form__legend h2">Пол</legend>
      <div className="form__btn-radios">
        <div className="form__btn-radio">
          <input
            type="radio"
            id="male"
            name="gender"
            value="male"
            checked={gender === "male"}
            onChange={() => onChange("male")}
          />
          <label htmlFor="male">Мужской</label>
        </div>
        <div className="form__btn-radio">
          <input
            type="radio"
            id="female"
            name="gender"
            value="female"
            checked={gender === "female"}
            onChange={() => onChange("female")}
          />
          <label htmlFor="female">Женский</label>
        </div>
      </div>
    </fieldset>
  );
}
