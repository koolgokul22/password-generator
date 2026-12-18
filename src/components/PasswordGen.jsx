import { useState, useEffect } from "react";
import { generatePassword } from "../lib/generatePassword";
import "./PasswordGen.css";

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [numberChecked, setNumberChecked] = useState(true);
  const [specialCharactersChecked, setSpecialCharactersChecked] =
    useState(true);
  const [sliderValue, setSliderValue] = useState(6);
  const [copyButtonName, setCopyButtonName] = useState("Copy");

  function copyPasswordToClipboard() {
    window.navigator.clipboard.writeText(password);
    setCopyButtonName("Copied !");
    setTimeout(() => {
      setCopyButtonName("Copy");
    }, 1000);
  }

  useEffect(() => {
    setPassword(
      generatePassword({
        length: sliderValue,
        includeNumbers: numberChecked,
        includeSpecialCharacters: specialCharactersChecked,
      })
    );
  }, [numberChecked, specialCharactersChecked, sliderValue]);

  return (
    <>
      <div className="main-container">
        <div className="display-container">
          {/* <h3 className="password-text">{password}</h3> */}
          <input type="text" placeholder="password" value={password} readOnly />
          <button
            className="copy-button"
            onClick={() => copyPasswordToClipboard()}
          >
            {copyButtonName}
          </button>
        </div>
        <div className="checkbox-container">
          <div>
            <label htmlFor="length-slider">{sliderValue}</label>
            <input
              type="range"
              defaultValue={sliderValue}
              name="rangeSlider"
              min="5"
              max="15"
              id="length-slider"
              onChange={(event) => {
                setSliderValue(event?.target?.value);
              }}
            />
          </div>
          <div>
            <input
              type="checkbox"
              checked={specialCharactersChecked}
              name="specialCharactersCheckbox"
              id="specialCharacters"
              onChange={() => setSpecialCharactersChecked((prev) => !prev)}
            />
            <label htmlFor="specialCharacters">Special Characters</label>
          </div>
          <div>
            <input
              type="checkbox"
              checked={numberChecked}
              name="numbersCheckbox"
              id="numberChecked"
              onChange={() => setNumberChecked((prev) => !prev)}
            />
            <label htmlFor="numberChecked">Numbers</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default PasswordGenerator;
