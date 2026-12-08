import { useState, useEffect, useRef, memo } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
  Outlet,
} from "react-router-dom";
import "./App.css";

/* =========================================================================
   Q1 — Components: welcome message + current date
   ========================================================================= */

function Welcome() {
  return <p>Welcome</p>;
}

function CurrentDate() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return <p className="mono">Today's date is {time.toLocaleString()}</p>;
}

function Q1() {
  return (
    <>
      <h2>Question 1</h2>
      <Welcome />
      <CurrentDate />
    </>
  );
}

/* =========================================================================
   Q2 — Parent + child components: hobby list (case-insensitive duplicates)
   ========================================================================= */

function ListHobbies({ hobbies }) {
  return (
    <ul>
      {hobbies.map((hobbi, index) => (
        <li key={index}>{hobbi}</li>
      ))}
    </ul>
  );
}

function Hobbies() {
  const [hobbies, setHobbies] = useState([]);
  const [hobby, setHobby] = useState("");

  const handleClick = () => {
    const trimmed = hobby.trim();
    if (trimmed === "") return;

    // Duplicate check ignores case so "Reading" and "reading" collide.
    const isDuplicate = hobbies.some(
      (h) => h.toLowerCase() === trimmed.toLowerCase()
    );
    if (isDuplicate) {
      alert("That hobby is already in the list");
      return;
    }

    setHobbies((prevHobbies) => [...prevHobbies, trimmed]);
    setHobby("");
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleClick();
    }
  };

  return (
    <>
      <div className="inline-row">
        <input
          type="text"
          value={hobby}
          onKeyDown={handleKeyDown}
          onChange={(e) => setHobby(e.target.value)}
          placeholder="Add a hobby"
        />
        <button onClick={handleClick}>Enter</button>
      </div>
      <ListHobbies hobbies={hobbies} />
    </>
  );
}

function Q2() {
  return (
    <>
      <h2>Question 2</h2>
      <Hobbies />
    </>
  );
}

/* =========================================================================
   Q3 — Reusable button with text + rgb props
   ========================================================================= */

function Button({ text = "", rgb = [0, 0, 0] }) {
  const colour = `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
  const buttonStyle = { backgroundColor: colour };
  return <button style={buttonStyle}>{text}</button>;
}

function Q3() {
  const [text, setText] = useState("");
  const [rgb, setRgb] = useState([0, 0, 0]);

  const updateRgb = (idx, newVal) => {
    if (newVal === "") {
      setRgb((prev) => prev.map((c, i) => (i === idx ? "" : c)));
      return;
    }
    const num = Number(newVal);
    if (Number.isNaN(num) || num < 0 || num > 255) {
      alert("Invalid color input");
      return;
    }
    setRgb((prev) => prev.map((c, i) => (i === idx ? num : c)));
  };

  const numericRgb = rgb.map((v) => (v === "" ? 0 : v));

  return (
    <>
      <h2>Question 3</h2>

      <label htmlFor="button-text">Button text</label>
      <input
        id="button-text"
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Click me"
      />

      <label htmlFor="red">Red [0-255]</label>
      <input
        id="red"
        type="number"
        value={rgb[0]}
        onChange={(e) => updateRgb(0, e.target.value)}
      />

      <label htmlFor="green">Green [0-255]</label>
      <input
        id="green"
        type="number"
        value={rgb[1]}
        onChange={(e) => updateRgb(1, e.target.value)}
      />

      <label htmlFor="blue">Blue [0-255]</label>
      <input
        id="blue"
        type="number"
        value={rgb[2]}
        onChange={(e) => updateRgb(2, e.target.value)}
      />

      <div className="preview">
        <Button text={text} rgb={numericRgb} />
      </div>
    </>
  );
}

/* =========================================================================
   Q4 — Profile card with name, email, age props
   ========================================================================= */

function randomColor() {
  const rgb = [];
  for (let i = 0; i < 3; i++) {
    rgb.push(Math.floor(Math.random() * 256));
  }
  return rgb;
}

function ProfileCard({ name, email, age }) {
  const [rgb] = useState(() => randomColor());
  const colour = `rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;

  return (
    <div className="profile-card">
      <div className="profile-banner" style={{ backgroundColor: colour }} />
      <div className="profile-body">
        <p className="profile-name">
          {name}, {age}
        </p>
        <p className="profile-email">{email}</p>
      </div>
    </div>
  );
}

function Q4() {
  const [formData, setFormData] = useState({ name: "", email: "", age: "" });
  const [isValid, setIsValid] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setIsValid(event.target.form.checkValidity());
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Form submitted successfully");
    setFormData({ name: "", email: "", age: "" });
  };

  return (
    <>
      <h2>Question 4</h2>

      <form method="GET" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Details</legend>

          <label htmlFor="q4-name">Name</label>
          <input
            id="q4-name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <label htmlFor="q4-email">Email</label>
          <input
            id="q4-email"
            name="email"
            type="email"
            placeholder="JohnDoe@gmail.com"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label htmlFor="q4-age">Age</label>
          <input
            id="q4-age"
            name="age"
            type="number"
            min="0"
            placeholder="78"
            required
            value={formData.age}
            onChange={handleChange}
          />
        </fieldset>

        <button type="submit">Submit</button>
      </form>

      <div className="preview">
        {isValid ? (
          <ProfileCard name={formData.name} email={formData.email} age={formData.age} />
        ) : (
          <p className="hint">Abide by the constraints</p>
        )}
      </div>
    </>
  );
}

/* =========================================================================
   Q5 — Display a list of items with .map()
   ========================================================================= */

function Q5() {
  const districts = ["kicukiro", "gasabo", "nyarugenge", "rulindo"];

  return (
    <>
      <h2>Question 5</h2>
      <ul>
        {districts.map((district) => (
          <li key={district}>{district}</li>
        ))}
      </ul>
    </>
  );
}

/* =========================================================================
   Q6 — Toggle button ON / OFF
   ========================================================================= */

function Q6() {
  const [text, setText] = useState("OFF");

  const handleClick = () => {
    text === "ON" ? setText("OFF") : setText("ON");
  };

  return (
    <>
      <h2>Question 6</h2>
      <button onClick={handleClick}>{text}</button>
    </>
  );
}

/* =========================================================================
   Q7 — Counter with increment / decrement
   ========================================================================= */

function Q7() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };

  const decrement = () => {
    setCount((count) => count - 1);
  };

  return (
    <>
      <h2>Question 7</h2>
      <p className="readout">Count = {count}</p>
      <div className="inline-row">
        <button onClick={increment}>+</button>
        <button onClick={decrement}>−</button>
      </div>
    </>
  );
}

/* =========================================================================
   Q8 — Change a div's background colour on hover
   ========================================================================= */

function Q8() {
  const [divStyle, setDivStyle] = useState({
    backgroundColor: "rgb(0 0 0)",
    borderRadius: "10px",
  });

  const handleHover = () => {
    const newRgb = randomColor();
    const colour = `rgb(${newRgb[0]} ${newRgb[1]} ${newRgb[2]})`;
    setDivStyle((prevStyle) => ({ ...prevStyle, backgroundColor: colour }));
  };

  return (
    <>
      <h2>Question 8</h2>
      <div className="hover-box" style={divStyle}>
        <button onMouseOver={handleHover}>Hover over me</button>
      </div>
    </>
  );
}

/* =========================================================================
   Q9 — Log user input to the console on submit
   ========================================================================= */

function Q9() {
  const [formData, setFormData] = useState({ name: "", email: "", age: "" });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert(
      "Form Submitted Successfully\n" +
        `Name :${formData.name}\n Age :${formData.age}\n Email :${formData.email}\n`
    );
    console.log(
      `Name :${formData.name}\n Age :${formData.age}\n Email :${formData.email}\n`
    );
    setFormData({ name: "", email: "", age: "" });
  };

  return (
    <>
      <h2>Question 9</h2>

      <form method="GET" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Details</legend>

          <label htmlFor="q9-name">Name</label>
          <input
            id="q9-name"
            name="name"
            type="text"
            placeholder="John Doe"
            required
            value={formData.name}
            onChange={handleChange}
          />

          <label htmlFor="q9-email">Email</label>
          <input
            id="q9-email"
            name="email"
            type="email"
            placeholder="JohnDoe@gmail.com"
            required
            value={formData.email}
            onChange={handleChange}
          />

          <label htmlFor="q9-age">Age</label>
          <input
            id="q9-age"
            name="age"
            type="number"
            min="0"
            placeholder="78"
            required
            value={formData.age}
            onChange={handleChange}
          />
        </fieldset>

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

/* =========================================================================
   Q10 — Custom dropdown that shows / hides options on click
   ========================================================================= */

function Dropdown({
  options = ["Profile", "Settings", "Billing", "Log out"],
  placeholder = "Select an option",
  onSelect,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
    onSelect?.(option);
  };

  return (
    <div className="dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="dropdown-trigger"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selected ?? placeholder} ▾
      </button>

      {isOpen && (
        <ul role="menu" className="dropdown-menu">
          {options.map((option) => (
            <li key={option} role="none">
              <button
                type="button"
                role="menuitem"
                className="dropdown-item"
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Q10() {
  const countries = ["Rwanda", "Yemen", "Pakistan", "Sudan"];
  const [selected, setSelected] = useState(null);

  return (
    <div>
      <h2>Question 10</h2>
      <Dropdown
        options={countries}
        placeholder="Select a country"
        onSelect={setSelected}
      />
      <p className="readout">Selected: {selected ?? "—"}</p>
    </div>
  );
}

/* =========================================================================
   Q11 — Simple login form (with Show password toggle)
   ========================================================================= */

function Q11() {
  const [formData, setFormData] = useState({ username: "", passWord: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Login successful");
    setFormData({ username: "", passWord: "" });
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div>
      <h2>Question 11</h2>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Login</legend>

          <label htmlFor="username">Username</label>
          <input
            id="username"
            type="text"
            name="username"
            required
            placeholder="John_Doe"
            value={formData.username}
            onChange={handleChange}
          />

          <label htmlFor="passWord">Password</label>
          <input
            id="passWord"
            type={showPassword ? "text" : "password"}
            name="passWord"
            required
            value={formData.passWord}
            onChange={handleChange}
          />
          <div className="show-password">
            <input
              type="checkbox"
              id="q11-show-password"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            <label htmlFor="q11-show-password">Show password</label>
          </div>
        </fieldset>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

/* =========================================================================
   Q12 — Controlled form with a single input
   ========================================================================= */

function Q12() {
  const [input, setInput] = useState("");

  const handleChange = (event) => {
    setInput(event.target.value);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("The submission was successful");
    setInput("");
  };

  return (
    <div>
      <h2>Question 12</h2>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Form</legend>

          <label htmlFor="controlled-input">Input</label>
          <input
            id="controlled-input"
            type="text"
            value={input}
            onChange={handleChange}
          />
        </fieldset>

        <button type="submit">Submit</button>
      </form>

      <p className="readout">Entered value: {input}</p>
    </div>
  );
}

/* =========================================================================
   Shared validation helpers (used by Q13, Q14, Q26 – Q30)
   ========================================================================= */

const validateField = (name, value) => {
  const fieldErrors = [];

  if (name === "name") {
    if (!value.trim()) fieldErrors.push("Enter the name");
    if (/\d/.test(value)) fieldErrors.push("Names cannot contain numbers");
    if (/[^a-zA-Z0-9\s]/.test(value)) {
      fieldErrors.push("Special characters are not allowed in names");
    }
  } else if (name === "firstName") {
    if (!value.trim()) fieldErrors.push("First name is required");
    if (/\d/.test(value)) fieldErrors.push("Names cannot contain numbers");
    if (/[^a-zA-Z0-9\s]/.test(value)) {
      fieldErrors.push("Special characters are not allowed in names");
    }
  } else if (name === "lastName") {
    if (!value.trim()) fieldErrors.push("Last name is required");
    if (/\d/.test(value)) fieldErrors.push("Names cannot contain numbers");
    if (/[^a-zA-Z0-9\s]/.test(value)) {
      fieldErrors.push("Special characters are not allowed in names");
    }
  } else if (name === "email") {
    if (!value.trim()) fieldErrors.push("Email is required");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      fieldErrors.push("Enter a valid email address");
    }
  } else if (name === "password") {
    if (value.length < 8) {
      fieldErrors.push("Password must be at least 8 characters long");
    }
    if (!/[^a-zA-Z0-9]/.test(value)) {
      fieldErrors.push("Password must contain a special character");
    }
    if (!/\d/.test(value)) {
      fieldErrors.push("Password must contain at least a number");
    }
  } else if (name === "address") {
    if (value.trim() === "") {
      fieldErrors.push("Enter an address");
    }
    if (/[^0-9a-zA-Z\s]/.test(value)) {
      fieldErrors.push("Addresses cannot contain special characters");
    }
  } else if (name === "phone") {
    if (!value.trim()) fieldErrors.push("Phone number is required");
    else if (!/^\d+$/.test(value))
      fieldErrors.push("Phone number must contain digits only");
  } else if (name === "subject") {
    if (!value.trim()) fieldErrors.push("Subject is required");
  } else if (name === "studentId") {
    if (!value.trim()) fieldErrors.push("Student ID is required");
    else if (!/^[a-zA-Z0-9]+$/.test(value))
      fieldErrors.push("Student ID must be alphanumeric only");
  } else if (name === "dateOfBirth") {
    if (!value.trim()) fieldErrors.push("Date of birth is required");
  } else if (name === "licenseNumber") {
    if (!value.trim()) fieldErrors.push("License number is required");
  } else if (name === "vehicleType") {
    if (!value) fieldErrors.push("Select a vehicle type");
  } else if (name === "bookTitle") {
    if (!value.trim()) fieldErrors.push("Book title is required");
  } else if (name === "author") {
    if (!value.trim()) fieldErrors.push("Author is required");
  } else if (name === "isbn") {
    if (!value.trim()) fieldErrors.push("ISBN is required");
  } else if (name === "publishedYear") {
    if (!value.trim()) fieldErrors.push("Published year is required");
    else if (!/^\d{4}$/.test(value))
      fieldErrors.push("Published year must be a four-digit number");
  } else if (name === "moduleName") {
    if (!value.trim()) fieldErrors.push("Module name is required");
  } else if (name === "moduleCode") {
    if (!value.trim()) fieldErrors.push("Module code is required");
  } else if (name === "description") {
    if (!value.trim()) fieldErrors.push("Description is required");
  } else if (name === "credits") {
    if (!value.trim()) fieldErrors.push("Credits are required");
    else if (!/^\d+$/.test(value)) fieldErrors.push("Credits must be numeric");
  }

  return fieldErrors;
};

const validateAll = (formData) => {
  const newErrors = {};
  Object.keys(formData).forEach((key) => {
    newErrors[key] = validateField(key, formData[key]);
  });
  return newErrors;
};

function Errors({ list }) {
  if (!list || list.length === 0) return null;
  return (
    <ul className="errors">
      {list.map((error, idx) => (
        <li key={idx}>{error}</li>
      ))}
    </ul>
  );
}

/* =========================================================================
   Q13 — Sign-up form with email / password validation (Show password)
   ========================================================================= */

function Q13() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({ name: [], email: [], password: [] });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateAll(formData);
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((arr) => arr.length > 0);
    if (!hasErrors) {
      alert("Successful SignUp");
      setErrors({ name: [], email: [], password: [] });
      setFormData({ name: "", email: "", password: "" });
    }
  };

  return (
    <div>
      <h2>Question 13</h2>

      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Sign up</legend>

          <label htmlFor="q13-name">Name</label>
          <input
            id="q13-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <Errors list={errors.name} />

          <label htmlFor="q13-email">Email</label>
          <input
            id="q13-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <Errors list={errors.email} />

          <label htmlFor="q13-password">Password</label>
          <input
            id="q13-password"
            type={showPassword ? "text" : "password"}
            name="password"
            required
            value={formData.password}
            onChange={handleChange}
          />
          <div className="show-password">
            <input
              type="checkbox"
              id="q13-show-password"
              checked={showPassword}
              onChange={(e) => setShowPassword(e.target.checked)}
            />
            <label htmlFor="q13-show-password">Show password</label>
          </div>
          <Errors list={errors.password} />
        </fieldset>

        <button type="submit">Sign up</button>
      </form>
    </div>
  );
}

/* =========================================================================
   Q14 — Multi-step form (name → address → payment)
   ========================================================================= */

const INITIAL_FORM_DATA = { name: "", address: "", paymentMode: "" };
const INITIAL_ERRORS = { name: [], address: [], paymentMode: [] };

function Q14() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState(INITIAL_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateAll(formData);
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((arr) => arr.length > 0);
    if (hasErrors) return;

    const summary = Object.entries(formData)
      .map(([key, value]) => `${key} : ${value}`)
      .join("\n");

    window.alert(summary);
    setFormData(INITIAL_FORM_DATA);
    setErrors(INITIAL_ERRORS);
  };

  const isNameValid = formData.name.length > 0 && errors.name.length === 0;
  const isAddressValid =
    isNameValid && formData.address.length > 0 && errors.address.length === 0;

  return (
    <>
      <h2>Question 14</h2>

      <form method="POST" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Details</legend>

          <label htmlFor="q14-name">Name</label>
          <input
            id="q14-name"
            name="name"
            type="text"
            minLength={2}
            placeholder="John Doe"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <Errors list={errors.name} />

          {isNameValid && (
            <>
              <label htmlFor="q14-address">Address</label>
              <input
                id="q14-address"
                type="text"
                name="address"
                placeholder="KG 232ST"
                required
                value={formData.address}
                onChange={handleChange}
              />
              <Errors list={errors.address} />
            </>
          )}

          {isAddressValid && (
            <fieldset>
              <legend>Payment Mode</legend>

              <div className="option-row">
                <input
                  type="radio"
                  name="paymentMode"
                  id="card"
                  value="card"
                  required
                  checked={formData.paymentMode === "card"}
                  onChange={handleChange}
                />
                <label htmlFor="card">Card</label>
              </div>

              <div className="option-row">
                <input
                  type="radio"
                  name="paymentMode"
                  id="momo"
                  value="momo"
                  checked={formData.paymentMode === "momo"}
                  onChange={handleChange}
                />
                <label htmlFor="momo">Mobile Money</label>
              </div>

              <div className="option-row">
                <input
                  type="radio"
                  name="paymentMode"
                  id="credit"
                  value="credit"
                  checked={formData.paymentMode === "credit"}
                  onChange={handleChange}
                />
                <label htmlFor="credit">Credit</label>
              </div>

              <Errors list={errors.paymentMode} />
            </fieldset>
          )}
        </fieldset>

        <button type="submit">Submit</button>
      </form>
    </>
  );
}

/* =========================================================================
   Q15 — Multi-checkbox form
   ========================================================================= */

function Q15() {
  const options = ["Games", "Music", "Politics", "Technology", "Cinema"];
  const [selected, setSelected] = useState([]);

  const handleChange = (event) => {
    const { value, checked } = event.target;
    if (checked) {
      setSelected((prev) => [...prev, value]);
    } else {
      setSelected((prev) => prev.filter((choice) => choice !== value));
    }
  };

  const handleSelectAll = () => setSelected(options);
  const handleClearAll = () => setSelected([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    if (selected.length === 0) {
      alert("No choices");
    } else if (selected.length === 1) {
      alert("Your choice was " + selected[0]);
    } else {
      alert("Your choices were " + selected.join(", "));
    }
    setSelected([]);
  };

  return (
    <div>
      <h2>Question 15</h2>

      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Options</legend>
          <ul className="option-list">
            {options.map((option, idx) => (
              <li className="option-row" key={idx}>
                <input
                  type="checkbox"
                  id={option}
                  name={option}
                  value={option}
                  checked={selected.includes(option)}
                  onChange={handleChange}
                />
                <label htmlFor={option}>{option}</label>
              </li>
            ))}
          </ul>
        </fieldset>

        <div className="inline-row">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleSelectAll}>
            Select All
          </button>
          <button type="button" onClick={handleClearAll}>
            Clear All
          </button>
        </div>

        <fieldset>
          <legend>Selected</legend>
          <ul>
            {selected.map((choice, idx) => (
              <li key={idx}>{choice}</li>
            ))}
          </ul>
        </fieldset>
      </form>
    </div>
  );
}

/* =========================================================================
   Q16 – Q20 — Pages shared by the routing questions
   ========================================================================= */

function Home() {
  return <h3 className="page-title">Home</h3>;
}

function About() {
  return <h3 className="page-title">About</h3>;
}

function Contact() {
  return <h3 className="page-title">Contact</h3>;
}

function NotFound() {
  return <h3 className="page-title">Not Found 404</h3>;
}

/* =========================================================================
   Q16 — Basic router: Home, About, Contact
   ========================================================================= */

function Q16() {
  return (
    <BrowserRouter>
      <h2>Question 16</h2>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

/* =========================================================================
   Q17 — Product details page with a URL parameter
   ========================================================================= */

function ProductDetails() {
  const { id } = useParams();
  return <h3 className="page-title">Details for product #{id}</h3>;
}

function Products() {
  const products = [22, 33, 44, 55, 66, 77, 88, 99, 11];
  return (
    <ul>
      {products.map((product) => (
        <li key={product}>
          <Link to={`/Products/${product}`}>Product #{product}</Link>
        </li>
      ))}
    </ul>
  );
}

function Q17() {
  return (
    <BrowserRouter>
      <h2>Question 17</h2>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

/* =========================================================================
   Q18 — Navigation bar with links
   ========================================================================= */

function Q18() {
  return (
    <BrowserRouter>
      <h2>Question 18</h2>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

/* =========================================================================
   Q19 — Not Found page for undefined routes
   ========================================================================= */

function Q19() {
  return (
    <BrowserRouter>
      <h2>Question 19</h2>
      <nav className="nav">
        <Link to="/">Home</Link>
        <Link to="/About">About</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Products">Products</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

/* =========================================================================
   Q20 — Nested routes (blog → post)
   ========================================================================= */

const posts = ["d22", "c33", "v44", "h55", "u66", "o77", "o88", "p99"];

function Post() {
  const { postId } = useParams();
  return (
    <div>
      <h3 className="page-title">Post ID {postId}</h3>
      <p>Post Text</p>
    </div>
  );
}

function IndividualBlogs() {
  return (
    <div>
      <h3 className="page-title">Individual Blogs</h3>
      <nav className="nav">
        {posts.map((post) => (
          <Link key={post} to={post}>
            Blog {post}
          </Link>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}

function MainBlog() {
  return <h3 className="page-title">Main Blog</h3>;
}

function Q20() {
  return (
    <div>
      <h2>Question 20</h2>
      <BrowserRouter>
        <nav className="nav">
          <Link to="/mainBlog">Main</Link>
          <Link to="/individualBlogs">Individual</Link>
        </nav>
        <Routes>
          <Route path="/mainBlog" element={<MainBlog />} />
          <Route path="/individualBlogs" element={<IndividualBlogs />}>
            <Route path=":postId" element={<Post />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

/* =========================================================================
   Q21 — React.memo prevents unnecessary re-render
   ========================================================================= */

const StaticBadge = memo(function StaticBadge({ label }) {
  console.log("StaticBadge rendered");
  return <p>{label}</p>;
});

function Q21() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Question 21</h2>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <StaticBadge label="I stay the same" />
    </div>
  );
}

/* =========================================================================
   Q22 — Memoized list stays static as the counter changes
   ========================================================================= */

const LIST_ITEMS = ["Games", "Music", "Politics", "Technology", "Cinema"];

const ListItems = memo(function ListItems({ items }) {
  console.log("ListItems rendered");
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
});

function Q22() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Question 22</h2>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <ListItems items={LIST_ITEMS} />
    </div>
  );
}

/* =========================================================================
   Q23 — Heavy calculation memoized
   ========================================================================= */

function heavySum(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i ** 2;
  }
  return total;
}

const HeavyComponent = memo(function HeavyComponent({ n }) {
  console.log("Heavy Component rendered");
  const total = heavySum(n);
  return <p className="readout">{total}</p>;
});

function Q23() {
  const [count, setCount] = useState(0);
  console.log("Parent Component rendered");

  return (
    <div>
      <h2>Question 23</h2>
      <p className="readout">{count}</p>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
      <HeavyComponent n={100000000} />
    </div>
  );
}

/* =========================================================================
   Q24 — Todo list with checkboxes and remove buttons
   ========================================================================= */

const TodoList = memo(function TodoList() {
  const [tasks, setTasks] = useState([]);
  const inputRef = useRef();
  const nextId = useRef(1);

  console.log("TodoList rendered");

  const handleAddTask = () => {
    const text = inputRef.current.value;
    if (!text.trim()) return;
    setTasks((prev) => [
      ...prev,
      { id: nextId.current++, text: text.trim(), done: false },
    ]);
    inputRef.current.value = "";
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const removeTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div>
      {tasks.length === 0 && <p className="hint">No Tasks, add them to start</p>}

      {tasks.map((task) => (
        <div className="todo-item" key={task.id}>
          <input
            type="checkbox"
            id={`q24-task-${task.id}`}
            checked={task.done}
            onChange={() => toggleTask(task.id)}
          />
          <label
            htmlFor={`q24-task-${task.id}`}
            className={task.done ? "done" : ""}
          >
            {task.text}
          </label>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => removeTask(task.id)}
          >
            Remove
          </button>
        </div>
      ))}

      <div className="inline-row">
        <input type="text" ref={inputRef} placeholder="Enter new task" />
        <button onClick={handleAddTask}>Add new Task</button>
      </div>
    </div>
  );
});

function Q24() {
  const [count, setCount] = useState(0);
  console.log("Q24 parent rendered");

  return (
    <div>
      <h2>Question 24</h2>
      <button onClick={() => setCount((c) => c + 1)}>Parent Counter: {count}</button>
      <hr className="divider" />
      <TodoList />
    </div>
  );
}

/* =========================================================================
   Q25 — Live clock without re-rendering static UI
   ========================================================================= */

const StaticPanel = memo(function StaticPanel() {
  console.log("StaticPanel rendered");
  return (
    <p className="hint">
      This block never re-renders — only the clock above it does.
    </p>
  );
});

function LiveClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return <p className="readout mono">{time.toLocaleTimeString()}</p>;
}

function Q25() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Question 25</h2>
      <LiveClock />
      <StaticPanel />
      <button onClick={() => setCount((c) => c + 1)}>
        Parent renders: {count}
      </button>
    </div>
  );
}

/* =========================================================================
   Q26 – Q30 — Registration forms
   ========================================================================= */

const INITIAL_26 = { name: "", email: "", subject: "", phone: "" };
const INITIAL_26_ERRORS = { name: [], email: [], subject: [], phone: [] };

const INITIAL_27 = {
  firstName: "",
  lastName: "",
  email: "",
  studentId: "",
  dateOfBirth: "",
};
const INITIAL_27_ERRORS = {
  firstName: [],
  lastName: [],
  email: [],
  studentId: [],
  dateOfBirth: [],
};

const INITIAL_28 = {
  name: "",
  licenseNumber: "",
  phone: "",
  vehicleType: "",
};
const INITIAL_28_ERRORS = {
  name: [],
  licenseNumber: [],
  phone: [],
  vehicleType: [],
};

const INITIAL_29 = {
  bookTitle: "",
  author: "",
  isbn: "",
  publishedYear: "",
};
const INITIAL_29_ERRORS = {
  bookTitle: [],
  author: [],
  isbn: [],
  publishedYear: [],
};

const INITIAL_30 = {
  moduleName: "",
  moduleCode: "",
  description: "",
  credits: "",
};
const INITIAL_30_ERRORS = {
  moduleName: [],
  moduleCode: [],
  description: [],
  credits: [],
};

/* -------- Q26 — Lecturer Registration -------- */

function Q26() {
  const [formData, setFormData] = useState(INITIAL_26);
  const [errors, setErrors] = useState(INITIAL_26_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateAll(formData);
    setErrors(newErrors);
    if (!Object.values(newErrors).some((arr) => arr.length > 0)) {
      alert("Lecturer registered successfully");
      setFormData(INITIAL_26);
      setErrors(INITIAL_26_ERRORS);
    }
  };

  return (
    <div>
      <h2>Question 26</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Lecturer Registration</legend>

          <label htmlFor="q26-name">Name</label>
          <input
            id="q26-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <Errors list={errors.name} />

          <label htmlFor="q26-email">Email</label>
          <input
            id="q26-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <Errors list={errors.email} />

          <label htmlFor="q26-subject">Subject</label>
          <input
            id="q26-subject"
            type="text"
            name="subject"
            required
            value={formData.subject}
            onChange={handleChange}
          />
          <Errors list={errors.subject} />

          <label htmlFor="q26-phone">Phone Number</label>
          <input
            id="q26-phone"
            type="text"
            inputMode="numeric"
            name="phone"
            required
            placeholder="0788123456"
            value={formData.phone}
            onChange={handleChange}
          />
          <Errors list={errors.phone} />
        </fieldset>

        <button type="submit">Register Lecturer</button>
      </form>
    </div>
  );
}

/* -------- Q27 — Student Registration -------- */

function Q27() {
  const [formData, setFormData] = useState(INITIAL_27);
  const [errors, setErrors] = useState(INITIAL_27_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateAll(formData);
    setErrors(newErrors);
    if (!Object.values(newErrors).some((arr) => arr.length > 0)) {
      alert("Student registered successfully");
      setFormData(INITIAL_27);
      setErrors(INITIAL_27_ERRORS);
    }
  };

  return (
    <div>
      <h2>Question 27</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Student Registration</legend>

          <label htmlFor="q27-firstName">First Name</label>
          <input
            id="q27-firstName"
            type="text"
            name="firstName"
            required
            value={formData.firstName}
            onChange={handleChange}
          />
          <Errors list={errors.firstName} />

          <label htmlFor="q27-lastName">Last Name</label>
          <input
            id="q27-lastName"
            type="text"
            name="lastName"
            required
            value={formData.lastName}
            onChange={handleChange}
          />
          <Errors list={errors.lastName} />

          <label htmlFor="q27-email">Email</label>
          <input
            id="q27-email"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
          <Errors list={errors.email} />

          <label htmlFor="q27-studentId">Student ID</label>
          <input
            id="q27-studentId"
            type="text"
            name="studentId"
            required
            placeholder="S12345"
            value={formData.studentId}
            onChange={handleChange}
          />
          <Errors list={errors.studentId} />

          <label htmlFor="q27-dateOfBirth">Date of Birth</label>
          <input
            id="q27-dateOfBirth"
            type="date"
            name="dateOfBirth"
            required
            value={formData.dateOfBirth}
            onChange={handleChange}
          />
          <Errors list={errors.dateOfBirth} />
        </fieldset>

        <button type="submit">Register Student</button>
      </form>
    </div>
  );
}

/* -------- Q28 — Driver Registration -------- */

function Q28() {
  const [formData, setFormData] = useState(INITIAL_28);
  const [errors, setErrors] = useState(INITIAL_28_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateAll(formData);
    setErrors(newErrors);
    if (!Object.values(newErrors).some((arr) => arr.length > 0)) {
      alert("Driver registered successfully");
      setFormData(INITIAL_28);
      setErrors(INITIAL_28_ERRORS);
    }
  };

  return (
    <div>
      <h2>Question 28</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Driver Registration</legend>

          <label htmlFor="q28-name">Name</label>
          <input
            id="q28-name"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
          <Errors list={errors.name} />

          <label htmlFor="q28-licenseNumber">License Number</label>
          <input
            id="q28-licenseNumber"
            type="text"
            name="licenseNumber"
            required
            value={formData.licenseNumber}
            onChange={handleChange}
          />
          <Errors list={errors.licenseNumber} />

          <label htmlFor="q28-phone">Phone Number</label>
          <input
            id="q28-phone"
            type="text"
            inputMode="numeric"
            name="phone"
            required
            placeholder="0788123456"
            value={formData.phone}
            onChange={handleChange}
          />
          <Errors list={errors.phone} />

          <label htmlFor="q28-vehicleType">Vehicle Type</label>
          <select
            id="q28-vehicleType"
            name="vehicleType"
            required
            value={formData.vehicleType}
            onChange={handleChange}
          >
            <option value="">Select a vehicle</option>
            <option value="car">Car</option>
            <option value="truck">Truck</option>
            <option value="motorcycle">Motorcycle</option>
          </select>
          <Errors list={errors.vehicleType} />
        </fieldset>

        <button type="submit">Register Driver</button>
      </form>
    </div>
  );
}

/* -------- Q29 — Book Registration -------- */

function Q29() {
  const [formData, setFormData] = useState(INITIAL_29);
  const [errors, setErrors] = useState(INITIAL_29_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateAll(formData);
    setErrors(newErrors);
    if (!Object.values(newErrors).some((arr) => arr.length > 0)) {
      alert("Book registered successfully");
      setFormData(INITIAL_29);
      setErrors(INITIAL_29_ERRORS);
    }
  };

  return (
    <div>
      <h2>Question 29</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Book Registration</legend>

          <label htmlFor="q29-bookTitle">Book Title</label>
          <input
            id="q29-bookTitle"
            type="text"
            name="bookTitle"
            required
            value={formData.bookTitle}
            onChange={handleChange}
          />
          <Errors list={errors.bookTitle} />

          <label htmlFor="q29-author">Author</label>
          <input
            id="q29-author"
            type="text"
            name="author"
            required
            value={formData.author}
            onChange={handleChange}
          />
          <Errors list={errors.author} />

          <label htmlFor="q29-isbn">ISBN</label>
          <input
            id="q29-isbn"
            type="text"
            name="isbn"
            required
            placeholder="978-3-16-148410-0"
            value={formData.isbn}
            onChange={handleChange}
          />
          <Errors list={errors.isbn} />

          <label htmlFor="q29-publishedYear">Published Year</label>
          <input
            id="q29-publishedYear"
            type="text"
            name="publishedYear"
            required
            inputMode="numeric"
            maxLength={4}
            placeholder="1999"
            value={formData.publishedYear}
            onChange={handleChange}
          />
          <Errors list={errors.publishedYear} />
        </fieldset>

        <button type="submit">Register Book</button>
      </form>
    </div>
  );
}

/* -------- Q30 — Module Registration -------- */

function Q30() {
  const [formData, setFormData] = useState(INITIAL_30);
  const [errors, setErrors] = useState(INITIAL_30_ERRORS);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const newErrors = validateAll(formData);
    setErrors(newErrors);
    if (!Object.values(newErrors).some((arr) => arr.length > 0)) {
      alert("Module registered successfully");
      setFormData(INITIAL_30);
      setErrors(INITIAL_30_ERRORS);
    }
  };

  return (
    <div>
      <h2>Question 30</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Module Registration</legend>

          <label htmlFor="q30-moduleName">Module Name</label>
          <input
            id="q30-moduleName"
            type="text"
            name="moduleName"
            required
            value={formData.moduleName}
            onChange={handleChange}
          />
          <Errors list={errors.moduleName} />

          <label htmlFor="q30-moduleCode">Module Code</label>
          <input
            id="q30-moduleCode"
            type="text"
            name="moduleCode"
            required
            placeholder="CS201"
            value={formData.moduleCode}
            onChange={handleChange}
          />
          <Errors list={errors.moduleCode} />

          <label htmlFor="q30-description">Description</label>
          <textarea
            id="q30-description"
            name="description"
            required
            rows={3}
            value={formData.description}
            onChange={handleChange}
          />
          <Errors list={errors.description} />

          <label htmlFor="q30-credits">Credits</label>
          <input
            id="q30-credits"
            type="text"
            inputMode="numeric"
            name="credits"
            required
            placeholder="10"
            value={formData.credits}
            onChange={handleChange}
          />
          <Errors list={errors.credits} />
        </fieldset>

        <button type="submit">Register Module</button>
      </form>
    </div>
  );
}

/* =========================================================================
   App
   ========================================================================= */

function App() {
  return (
    <div className="page">
      <header className="page-header">
        <span className="eyebrow">Interactive Web Development</span>
        <h1>React Practical</h1>

        <p className="team">
          <span className="team-label">Team</span>
          ISHIMWE GANZA Caleb &amp; IRERA Betsaleel
        </p>

        <p className="lede">
          Thirty exercises on components, events, forms, routing, memoization,
          and registration forms.
        </p>
      </header>

      <main>
        <section className="card"><Q1 /></section>
        <section className="card"><Q2 /></section>
        <section className="card"><Q3 /></section>
        <section className="card"><Q4 /></section>
        <section className="card"><Q5 /></section>
        <section className="card"><Q6 /></section>
        <section className="card"><Q7 /></section>
        <section className="card"><Q8 /></section>
        <section className="card"><Q9 /></section>
        <section className="card"><Q10 /></section>
        <section className="card"><Q11 /></section>
        <section className="card"><Q12 /></section>
        <section className="card"><Q13 /></section>
        <section className="card"><Q14 /></section>
        <section className="card"><Q15 /></section>
        <section className="card"><Q16 /></section>
        <section className="card"><Q17 /></section>
        <section className="card"><Q18 /></section>
        <section className="card"><Q19 /></section>
        <section className="card"><Q20 /></section>
        <section className="card"><Q21 /></section>
        <section className="card"><Q22 /></section>
        <section className="card"><Q23 /></section>
        <section className="card"><Q24 /></section>
        <section className="card"><Q25 /></section>
        <section className="card"><Q26 /></section>
        <section className="card"><Q27 /></section>
        <section className="card"><Q28 /></section>
        <section className="card"><Q29 /></section>
        <section className="card"><Q30 /></section>
      </main>
    </div>
  );
}

export default App;