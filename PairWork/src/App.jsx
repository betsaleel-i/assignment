/*import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'*/
import {useState,useEffect,useRef,memo} from 'react';
import {BrowserRouter, Routes, Route, Link,useParams, Outlet} from "react-router-dom";
function Welcome(){
  return(
    <p>Welcome</p>
  );
}
function CurrentDate(){
  const [time,setTime]= useState(new Date());//initializes the state of date;

  useEffect(()=>{
      const timer=setInterval(()=>{
        setTime(new Date());
      },1000);//perpetual update of the date and time each 1000ms
      return ()=>clearInterval(timer);//clearing the timer after reload or unmounting
    },[]);
  return(
    <p>Today's date is {time.toLocaleString()}</p>
  );
}
function Q1(){
  return(
    <>
      <h2>Question 1</h2>
      <Welcome/>
      <CurrentDate/>
      <hr></hr>
    </>
  );
}
function ListHobbies({hobbies}){
  return(
      <>
      <ul>
        {hobbies.map((hobbi,index)=>
          (<li key={index}>{hobbi}</li>))
        }
      </ul>
      </>
  );
}
function Hobbies(){
  const [hobbies,setHobbies]=useState([]);
  const [hobby,setHobby]=useState("");
  const handleClick=()=>{
    if(hobby.trim()==="")return;
    if(hobbies.includes(hobby)){
      alert("hobby is already in the list");
      return;
    }
    setHobbies(prevHobbies=>[...prevHobbies,hobby]);
    setHobby("");
  }
  const handleKeyDown=(event)=>{
    if(event.key=='Enter'){
      handleClick();
    }
  }
  return(
    <>
      <input type="text" value={hobby} onKeyDown={handleKeyDown} onChange={(e)=>setHobby(e.target.value)}/>
      <button onClick={handleClick}>Enter</button>
      <ListHobbies hobbies={hobbies}/>
    </>
  );
} 
function Q2(){
  return(
    <>
      <h2>Question 2</h2>
      <Hobbies/>
      <hr></hr>
    </>
  );
}
function Button({text="",rgb=[0,0,0]}){
  const colour=`rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
  const buttonStyle={backgroundColor:colour};
  return(
    <>
      <button style={buttonStyle}>{text}</button>
    </>
  );
}
function Q3(){
  const [text,setText]=useState("");
  const [rgb,setRgb]=useState([0,0,0]);
  const updateRgb=(idx,newVal)=>{
    const num=Number(newVal);
    if(num<0||num>255){
      alert("Invalid color input");
      return;
    }
    setRgb(rgb=>rgb.map((color,index)=>index===idx?num:color));
  }
  return(
    <>
      <h2>Question 3</h2>
      <label for="button">Button text</label> 
      <input type="text" value={text} onChange={(e)=>{setText(e.target.value)}} /><br></br><br></br>
      <label for="Red">Red {" [0-255]"}</label> <input type="number" value={rgb[0]} onChange={(e)=>{updateRgb(0,e.target.value)}}></input><br></br><br></br>
      <label for="Green">Green{" [0,255]"}</label> <input type="number" value={rgb[1]} onChange={(e)=>{updateRgb(1,e.target.value)}}></input><br></br><br></br>
      <label for="Blue">Blue{" [0,255]"}</label> <input type="number" value={rgb[2]} onChange={(e)=>{updateRgb(2,e.target.value)}}></input><br></br>
      <br></br>
      <br></br>
      <Button text={text} rgb={rgb}/>
      <hr></hr>
    </>
  );
}
function randomColor(){
  const rgb=[];
  for(let i=0;i<3;i++){
    rgb.push(Math.floor(Math.random() * 256));
  }
  return rgb;
}
function ProfileCard({name,email,age}){
  const [rgb]=useState(()=>randomColor());
  const colour=`rgb(${rgb[0]} ${rgb[1]} ${rgb[2]})`;
  const cardProfileStyle={ backgroundColor:colour,height:"200px",borderTopLeftRadius:'15px',borderTopRightRadius:'15px'};
  const profileCardStyle={width:"180px",border:"solid 1px",borderRadius:"15px"};
  return(
    <div style={profileCardStyle}>
      <div style={cardProfileStyle}></div>
      <div style={{textAlign:'center',fontFamily:'cursive'}}>
        <p>{name},{age}</p>
        <p>{email}</p>
      </div>
    </div>
  );
}
function Q4(){
  const[formData,setFormData]=useState({
    name:"",
    email:'',
    age:"",
  });
  const[isValid,setisValid]=useState(false);
  const handleChange=(event)=>{
    const{name,value}=event.target;
    setFormData((prev)=>({...prev,[name]:value}));
    setisValid(event.target.form.checkValidity());
  }
  const handleSubmit=(event)=>{
    event.preventDefault();
    alert("Form submitted successfully");
    setFormData({name:"",email:"",age:""});
  }
  return (
    <>
      <h2>Question 4</h2>
      <form method="GET" onSubmit={handleSubmit}>
        <fieldset>
        <legend>Details</legend>
        <label htmlFor="name">Name : </label> &nbsp;
        <input id="name" name="name"type="text" placeholder="John Doe" required value={formData.name}  onChange={handleChange}></input><br></br><br></br>
        <label htmlFor="email">Email : </label> &nbsp;
        <input type="email" id="email" name="email" placeholder="JohnDoe@gmail.com" required value={formData.email} onChange={handleChange} ></input><br></br><br></br>
        <label htmlFor="age">Age : </label> &nbsp;
        <input type="number" id="age" name="age" min="0" placeholder="78" required value={formData.age} onChange={handleChange}></input><br></br><br></br>
        </fieldset>
        <button type="submit">Submit</button>
      </form>
      <br></br>
      <br></br>
      {isValid?(<ProfileCard name={formData.name} email={formData.email} age={formData.age} style={{justifySelf:'center'}}/>):(<p>Abide by the constraints</p>)}
      <hr></hr>
    </>
  );
}
function Q5(){
  const districts=["kicukiro","gasabo","nyarugenge","rulindo"]
  return(
    <>
      <h2>Question 5</h2>
      <ul>
        {districts.map((district)=>(<li key={district}>{district}</li>))}
      </ul>
      <hr></hr>
    </>
  );
}
function Q6(){
  const [text,setText]=useState("OFF");
  const handleClick=()=>{
    text==="ON"?setText("OFF"):setText("ON");
  }
  return(
    <>
      <h2>Question 6</h2>
      <button onClick={handleClick}>{text}</button>
      <hr></hr>
    </>
  );
}
function Q7(){
  const[count,setCount]=useState(0);
  const increment=()=>{
    setCount(count=>(count+1))
    setCount(count=>(count+1));   
  }
  const decrement=()=>{ 
    setCount(count=>(count-1));  
  }
  return(
    <>
      <h2>Question 7</h2>
      <h3>Count ={count}</h3>
      <button onClick={increment}>+</button>&nbsp;&nbsp;
      <button onClick={decrement}>-</button>
      <hr></hr>
    </>
  );
}
function Q8(){
  const [divStyle,setDivStyle]=useState({backgroundColor:"rgb(0 0 0)", borderRadius: "10px"});
  const handleHover=()=>{
    const newRgb=randomColor();
    const colour=`rgb(${newRgb[0]} ${newRgb[1]} ${newRgb[2]})`;
    setDivStyle(prevStyle=>({...prevStyle,"backgroundColor":colour}));
  }
  return(
    <>
    <h2>Question 8</h2>
    <div style={divStyle}>

      <button onMouseOver={handleHover}>Hover OVER me</button>
    </div>
    <hr></hr>
    </>
  );
}
function Q9(){
  const[formData,setFormData]=useState({
    name:"",
    email:'',
    age:"",
  });
  const handleChange=(event)=>{
    const{name,value}=event.target;
    setFormData((prev)=>({...prev,[name]:value}));
  }
  const handleSubmit=(event)=>{
    event.preventDefault();
    alert("Form Submitted Successfully\n"+`Name :${formData.name }\n Age :${formData.age }\n Email :${formData.email }\n`);
    console.log(`Name :${formData.name }\n Age :${formData.age }\n Email :${formData.email }\n`);
    setFormData({name:"",email:"",age:""});
  }
  return (
    <>
      <h2>Question 9</h2>
      <form method="GET" onSubmit={handleSubmit}>
        <fieldset>
        <legend>Details</legend>
        <label htmlFor="name">Name : </label> &nbsp;
        <input id="name" name="name"type="text" placeholder="John Doe" required value={formData.name}  onChange={handleChange}></input><br></br><br></br>
        <label htmlFor="email">Email : </label> &nbsp;
        <input type="email" id="email" name="email" placeholder="JohnDoe@gmail.com" required value={formData.email} onChange={handleChange} ></input><br></br><br></br>
        <label htmlFor="age">Age : </label> &nbsp;
        <input type="number" id="age" name="age" min="0" placeholder="78" required value={formData.age} onChange={handleChange}></input><br></br><br></br>
        </fieldset>
        <button type="submit">Submit</button>
      </form>
      <br></br>
      <br></br>
      <hr></hr>
    </>
  );
}
function DropDown({list,labeel}){
  return(
    <div>
      <label htmlFor={labeel}>{labeel}</label>
      <select name={labeel} id={labeel}>
        {list.map((item,idx)=>(<option value={item} key={idx}>{item}</option>))}
      </select>
    </div>
  );
}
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
  },[]);

  const handleOptionClick = (option) => {
    setSelected(option);
    setIsOpen(false);
    onSelect?.(option);
  };

  return (
    <div ref={dropdownRef} style={{ position: "relative", display: "inline-block" }}>
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        style={{
          padding: "10px 16px",
          border: "1px solid #d1d5db",
          borderRadius: "6px",
          background: "#fff",
          cursor: "pointer",
        }}
      >
        {selected ?? placeholder} ▾
      </button>
      {isOpen && (
        <ul
          role="menu"
          style={{
            position: "absolute",
            top: "calc(100% + 4px)",
            left: 0,
            minWidth: "180px",
            margin: 0,
            padding: "4px 0",
            listStyle: "none",
            background: "#fff",
            border: "1px solid #d1d5db",
            borderRadius: "6px",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            zIndex: 100,
          }}
        >
          {options.map((option) => (
            <li key={option} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => handleOptionClick(option)}
                style={{
                  width: "100%",
                  padding: "8px 14px",
                  textAlign: "left",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                }}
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
function Q10(){
  const countries=["","Rwanda","Yemen","Pakistan","Sudan"];
  const laabel="Country";
  return(
    <div>
      <h2>Question 10</h2>
      <DropDown list={countries} labeel={laabel}/>
      <Dropdown/>
      <hr></hr>
    </div>
  );
}
function Q11(){
  const[formData,setFormData]=useState({username:"",passWord:""});
  const handleSubmit=(event)=>{
    event.preventDefault();
    alert(`Form submitted successfully`);
    setFormData({username:"",passWord:""});
  }
  const handleChange=(event)=>{
    const {name,value}=event.target;
    setFormData(prev=>({...prev,[name]:value}));
  }
  return(
    <div>
      <h2>Question 11</h2>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Login</legend>
          <label htmlFor='username'>Username</label>
          <input type="text" required placeholder="John_Doe" name="username" id="username" value={formData.username} onChange={handleChange}/>
          <label htmlFor="passWord">Password</label>
          <input type="password" required name="passWord" id="passWord" value={formData.passWord} onChange={handleChange}/>
          <br></br>
          <button type="submit">Login</button>
        </fieldset>
      </form>
      <hr></hr>
    </div>
  );
}  

function Q12(){
    const [input,setInput]=useState("");
    const handleChange=(event)=>{
      setInput(event.target.value);
    }
    const handleSubmit=(event)=>{
      event.preventDefault();
      alert.log("The submission was successful\n");
      setInput("");
    }
    return(
      <div>
        <h2>Question 12</h2>
        <form onSubmit={handleSubmit}>
          <fieldset>
            <legend>Form</legend>
            <label htmlFor="input">Input :</label>
            <input type="text" value={input} onChange={handleChange} />
          </fieldset>
        </form>
        <p>Entered value : {input}</p>
      </div>
    );

}
function Q13() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({ name: [], email: [], password: [] });

  const validateField = (name, value) => {
    const fieldErrors = [];

    if (name === "name") {
      if (!value.trim()) fieldErrors.push("Enter the name");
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
    }

    return fieldErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Validate all fields on submit in case the user never typed in one
    const newErrors = {
      name: validateField("name", formData.name),
      email: validateField("email", formData.email),
      password: validateField("password", formData.password),
    };
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some((arr) => arr.length > 0);
    if (!hasErrors) {
      alert("Form submitted successfully");
      setErrors({ name: [], email: [], password: [] });
      setFormData({ name: "", email: "", password: "" });
    }
  };

  return (
    <div>
      <h2>Question 13</h2>
      <form method="POST" onSubmit={handleSubmit} noValidate >
        <fieldset style={{padding:30}}>
          <legend>Sign up</legend>

          <label htmlFor="name">Name</label>
          <input
            type="text"
            required
            name="name"
            id="name"
            value={formData.name}
            onChange={handleChange}
          /><br></br>
          {errors.name.length > 0 && <p>{errors.name.map((error,idx)=>(<li key={idx}>{error}</li>))}</p>}

          <label htmlFor="email">Email</label>
          <input
            type="email"
            required
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
          /><br></br>
          {errors.email.length > 0 && <ul>{errors.email.map((error,idx)=>(<li key={idx}>{error}</li>))}</ul>}

          <label htmlFor="password">Password</label>
          <input
            type="password"
            required
            name="password"
            id="password"
            value={formData.password}
            onChange={handleChange}
          /><br></br>
          {errors.password.length > 0 && <p>{errors.password.map((error,idx)=>(<li key={idx}>{error}</li>))}</p>}
        </fieldset>
        <button type="submit">Sign up</button>
      </form>
      <hr />
    </div>
  );
}
// function Time(){
  
// }
const validateField = (name, value) => {
  const fieldErrors = [];

  if (name === "name") {
    if (!value.trim()) fieldErrors.push("Enter the name");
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
  }
  else if(name==="address"){
    if(value.trim()===""){
      fieldErrors.push("Enter an address");
    }
    if(/[^0-9a-zA-Z\s]/.test(value)){
      fieldErrors.push("Addresses cannot contain special characters");
    }
  }

  return fieldErrors;
};
const INITIAL_FORM_DATA = {
  name: "",
  address: "",
  paymentMode: "",
};

const INITIAL_ERRORS = {
  name: [],
  address: [],
  paymentMode: [],
};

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

          <div>
            <label htmlFor="name">Name: </label>
            <input
              id="name"
              name="name"
              type="text"
              minLength={2}
              placeholder="John Doe"
              required
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {isNameValid ? (
            <div>
              <label htmlFor="address">Address: </label>
              <input
                type="text"
                id="address"
                name="address"
                placeholder="KG 232ST"
                required
                value={formData.address}
                onChange={handleChange}
              />
            </div>
          ) : (
            <ul>
              {errors.name.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          )}

          {isAddressValid ? (
            <fieldset>
              <legend>Payment Mode</legend>

              <label htmlFor="card">Card</label>
              <input
                type="radio"
                name="paymentMode"
                id="card"
                value="card"
                required
                checked={formData.paymentMode === "card"}
                onChange={handleChange}
              />

              <label htmlFor="momo">Mobile Money</label>
              <input
                type="radio"
                name="paymentMode"
                id="momo"
                value="momo"
                checked={formData.paymentMode === "momo"}
                onChange={handleChange}
              />

              <label htmlFor="credit">Credit</label>
              <input
                type="radio"
                name="paymentMode"
                id="credit"
                value="credit"
                checked={formData.paymentMode === "credit"}
                onChange={handleChange}
              />
            </fieldset>
          ) : (
            <ul>
              {errors.address.map((error, idx) => (
                <li key={idx}>{error}</li>
              ))}
            </ul>
          )}
        </fieldset>

        <button type="submit">Submit</button>
      </form>
      <hr />
    </>
  );
}
function Q15(){
  const options=["Games","Music","Politics","Technology","Cinema"];
  const [selected,setSelected]=useState([]);

  const handleChange=(event)=>{
    const{value,checked}=event.target;
    if(checked){
      setSelected((prev)=>[...prev,value]);
    }
    else{
      setSelected((prev)=>prev.filter((choice)=>choice!==value));
    }
  }
  const handleSelectAll=()=>{
    setSelected(options);
  }
  const handleClearAll=()=>{
    setSelected([]);
  }
  const handleSubmit=(event)=>{
    event.preventDefault();
    if (selected.length==0){
      alert("No choices");
    }
    else if (selected.length==1){
      alert("Your choice was "+selected[0]);
    }
    else{
      let choices=selected.join(", ")
      alert("Your choices were "+choices);
    }
    setSelected([]);
  }
  return(
    <div>
      <h2>Question 15</h2>
      <form onSubmit={handleSubmit}>
        <fieldset>
          <legend>Options</legend>
          <ul>{options.map((option,idx)=>(<div key={idx}><label htmlFor={option}>{option}</label><input type="checkbox" name={option} value={option} checked={selected.includes(option)} onChange={handleChange}/></div>))}</ul>
        </fieldset>
        <button type="submit">Submit</button> &nbsp;<button  type="button"onClick={handleSelectAll}>Select All</button> &nbsp;<button type="button"onClick={handleClearAll}>Clear All</button>
        <fieldset>
          <legend>Selected</legend>
          {(<ul>{selected.map((choice,idx)=>(<li key={idx}>{choice}</li>))}</ul>)}
        </fieldset>
      </form>
      <hr></hr>
    </div>
  );
}
function Home(){
  return <h1>Home</h1>;
}
function About(){
  return <h1>About</h1>;
}
function Contact(){
  return <h1>Contact</h1>;
}
function NotFound(){
  return <h1>Not Found 404</h1>;
}
function Q16(){
  return(
    <BrowserRouter>
      <h2>Question 16</h2>
      <nav>
        <Link to="/">Home</Link>|<Link to="/About">About</Link>|<Link to="/Contact">Contact</Link>
      </nav>
      <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/About" element={<About/>}/>
          <Route path="/Contact" element={<Contact/>}/>
        </Routes>
       <hr></hr> 
    </BrowserRouter>
  );
}
/*function ProductDetails(){
  const{id}=useParams();
  return(
    <h2>Details for product #{id}</h2>
  );
}
function Products(){
  const products=[11,22,33,44,55,66,777];
  return(
    <div>
      <h2>Products</h2>
      <ul>{products.map((product)=>(<li key={product} ><Link to={"Products/"+product} >Product #{product}</Link></li>))}</ul>
    </div>
  );
}
function Q17(){
  return(
    <BrowserRouter>
      <h2>Question 17</h2>
      <nav>
        <Link to="/">Home</Link>{" "}|{" "}<Link to="/About">About</Link>{" "}|{" "}<Link to="Contact">Contact</Link>{" "}|{" "}<Link to="/Products">Products</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/Contact" element={<Contact/>}/>
        <Route path="/Products" element={<Products/>}/>
        <Route path="/Products/:id" element={<ProductDetails/>}/>
      </Routes> 
    </BrowserRouter>
  );
}*/
function ProductDetails() {
  const { id } = useParams();
  return <h2>Details for product #{id}</h2>;
}

function Products() {
  const products=[22,33,44,55,66,77,88,99,11];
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
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/About">About</Link> |{" "}
        <Link to="/Contact">Contact</Link> |{" "}
        <Link to="/Products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      
    </BrowserRouter>
  );
}
function Q18() {
  return (
    <BrowserRouter>
      <h2>Question 18</h2>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/About">About</Link> |{" "}
        <Link to="/Contact">Contact</Link> |{" "}
        <Link to="/Products">Products</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      
    </BrowserRouter>
  );
}
function Q19() {
  return (
    <BrowserRouter>
      <h2>Question 19</h2>
      <nav>
        <Link to="/">Home</Link> |{" "}
        <Link to="/About">About</Link> |{" "}
        <Link to="/Contact">Contact</Link> |{" "}
        <Link to="/Products">Products</Link>|{" "}
        <Link to="/dashboard">Dashboard</Link>{" "}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Products" element={<Products />} />
        <Route path="/Products/:id" element={<ProductDetails />} />
        <Route path="*" element={<NotFound/>}/>
      </Routes>
      
    </BrowserRouter>
  );
}
const posts = ["d22", "c33", "v44", "h55", "u66", "o77", "o88", "p99"];

function Post() {
  const { postId } = useParams();
  return (
    <div>
      <h3>Post ID {postId}</h3>
      <p>Post Text</p>
    </div>
  );
}

function IndividualBlogs() {
  return (
    <div>
      <h2>Individual Blogs</h2>
      <nav>
        {posts.map((post, index) => (
          <span key={post}>
            <Link to={post}>Blog {post}</Link>
            {index < posts.length - 1 && " | "}
          </span>
        ))}
      </nav>
      <Outlet />
    </div>
  );
}

function MainBlog() {
  return <h1>Main Blog</h1>;
}

function Q20() {
  return (
    <div>
      <h2>Question 20</h2>
      <BrowserRouter>
        <nav>
          <Link to="/mainBlog">Main</Link> |{" "}
          <Link to="/individualBlogs">Individual</Link>
        </nav>

        <Routes>
          <Route path="/mainBlog" element={<MainBlog />} />
          <Route path="/individualBlogs" element={<IndividualBlogs />}>
            <Route path=":postId" element={<Post />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <hr></hr>
    </div>
  );
}
const StaticBadge = memo(function StaticBadge({ label }) {
  alert("StaticBadge rendered");
  return <p>{label}</p>;
})

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <button onClick={() => setCount((c) => c + 1)}>Count: {count}</button>
      <StaticBadge label="I stay the same" />
    </div>
  );
}
function App() {
  return (
    <div style={{marginLeft:"5%",marginRight:"5%",marginBottom:"5%"}}>
      <Q1/>
      <Q2/>
      <Q3/>
      <Q4/>
      <Q5/>
      <Q6/>
      <Q7/>
      <Q8/>
      <Q9/>
      <Q10/>
      <Q11/>
      <Q12/>
      <Q13/>
      <Q14/>
      <Q15/>
      <Q16/>
      <Q17/>
      <Q18/>
      <Q19/>
      <Q20/>
      <Parent/>
    </div>
  );
}
export default App