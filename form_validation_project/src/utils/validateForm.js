const validateForm=(formData)=>{
    const errors={};
    // Validate Name
    if(!formData.name.trim()){
        errors.name="Name is required";
    }
    // Validate Email
    if(!formData.email.trim()){
        errors.email="Email is required";}

    else if(!formData.email.includes("@")){
        errors.email="Email Must have @"
    }
    // Validate Password
    if(!formData.password.trim()){
        errors.password="Password is required";
    }
    else if(formData.password.length<6){
        errors.password="Password must be at least 6 characters long";
    }
    return errors;

     
}
export default validateForm;