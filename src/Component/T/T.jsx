import React, { useState } from "react";

const T = () => {
  const [inputValue, setInputValue] = useState("");
  const [storeValue, setStroeValue] = useState([]);

  const [editIndex, setEditIndex] = useState(null); // Track karega kaun si row edit ho rahi hai
  const [editInputText, setEditInputText] = useState(""); // naye input box ke andar text ko track kare ga
  const handleInputValue = () => {
    if (inputValue.trim() === "") {
      alert("enter the task first");
      return;
    }
    setStroeValue([...storeValue, inputValue]);
    setInputValue("");
  };
  const handleSavaeValue = (toIndex) => {
    if (editInputText.trim() === "") {
      alert("enter the task first");
      return;
    }
    const updateValue = storeValue.map((item, index) => {
      if (index === toIndex) {
        return editInputText; // Naya text array me daal diya
      }
      return item; // baki ko waise choor dete hai
    });
    setStroeValue(updateValue);
    setEditIndex(null); // Edit mode close kiya
    setEditInputText(""); // state clear kar diye hai ab
  };
  const handleDeleteItem = (toIndex) => {
    const delteValue = storeValue.filter((_, index) => index !== toIndex);
    setStroeValue(delteValue);
  };

  return (
    <>
      <div>
        <input
          type="text"
          placeholder="enter the text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button onClick={(e) => handleInputValue(e.target.value)}>
          add the value
        </button>

        <ul>
          {storeValue.map((value, index) => (
            <li key={index}>
              {/* agar editindex match ho jaye to ek nay input open karne ke liye mai yeha par ternary oprator ka use karenge */}
              {editIndex === index ? (
                <>
                  <input
                    type="text"
                    placeholder="edit here...."
                    value={editInputText}
                    onChange={(e) => setEditInputText(e.target.value)}
                  />
                  <button onClick={() => handleSavaeValue(index)}>Save</button>
                </>
              ) : (
                <>
                  {/* agar input box band hai toh noraml text or edit button dikhe display par */}
                  <span>{value}</span>
                  <button
                    onClick={() => {
                      setEditIndex(index);
                      setEditInputText(value);
                    }}
                  >
                    Edit
                  </button>
                  <button onClick={() => handleDeleteItem(index)}>
                    Delete
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};

export default T;
