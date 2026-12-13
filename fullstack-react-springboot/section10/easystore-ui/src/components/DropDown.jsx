import React from "react";

export default function DropDown({
  label,
  options,
  selectedValue,
  handleSort,
}) {
  return (
    <div className="flex items-center gap-3 justify-end flex-1 font-primary ">
      <label className="text-lg font-semibold text-primary  dark:text-light">
        {label}
      </label>

      <select
        className="px-2 py-2  border rounded-md transition border-primary dark:border-light focus:ring focus:ring-dark dark:focus:ring-light focus:outline-none  dark:text-light text-gray-900  "
        value={selectedValue}
        onChange={(event) => handleSort(event.target.value)}
      >
        {options.map((optionVal, index) => (
          <option key={index} value={optionVal}>
            {optionVal}
          </option>
        ))}
      </select>
    </div>
  );
}
