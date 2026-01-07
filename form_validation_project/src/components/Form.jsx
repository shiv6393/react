import React, { useState } from 'react'
import validateForm from "../utils/validateForm";

const Form = () => {
    let [formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    });
    let[errors,setErrors]=useState({});
    let handleChange=(e)=>{
        let {name,value}=e.target;
        setFormData((prev)=>({
            ...prev,
            [name]:value
        }))
    }
    let handleSubmit=(e)=>{
        e.preventDefault();
        let validationErrors=validateForm(formData);
        setErrors(validationErrors);
        if(Object.keys(validationErrors).length===0){
            console.log("Form Submitted Successfully",formData);
        }else{
            console.log("Validation Errors",validationErrors);
        }
        

        
    }
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text"
        placeholder='Enter Your name'
        name='name'
        value={formData.name}
        onChange={handleChange}

        />
        <input type="email" name="email" 
        placeholder='Enter Your EmaiId'
        value={formData.email}
        onChange={handleChange}
        
        />
        <input type="password" name="password"
        placeholder='Enter Your Password'
        value={formData.password}
        onChange={handleChange}
        />
        <button type='submit'>Sumit Form</button>
      </form>
    </div>
  )
}

export default Form
