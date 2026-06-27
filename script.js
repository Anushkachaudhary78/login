document.getElementById("registerBtn")?.addEventListener("click", registerUser);
document.getElementById("logoutBtn")?.addEventListener("click", logoutUser);
document.getElementById("inBtn")?.addEventListener("click", loginUser);
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("displayName")) {
    loadUserData();
  }
});


function registerUser(){
    let fullname= document.getElementById("fullname").value;
    let fathername= document.getElementById("fathername").value;
    let dob= document.getElementById("dob").value;
    let gender= document.getElementById("gender").value;
    let mobile= document.getElementById("mobile").value;
    let email= document.getElementById("email").value;
    let city= document.getElementById("city").value;
    let state= document.getElementById("state").value;
    let course= document.getElementById("course").value;
    let username= document.getElementById("username").value;
    let password= document.getElementById("password").value;
    let confirmPassword= document.getElementById("confirmPassword").value;

    if(password!=confirmPassword){
        alert("Passwords do not match");
        return;
    }

    if (!fullname || !fathername || !dob || !gender || !mobile ||
        !email || !city || !state || !course || !username || !password) {
        alert("Please fill in all fields");
        return;
    }

   localStorage.setItem("fullname",fullname);
   localStorage.setItem("fathername",fathername);
   localStorage.setItem("dob",dob);
   localStorage.setItem("gender",gender);
   localStorage.setItem("mobile",mobile);
   localStorage.setItem("email",email);
   localStorage.setItem("city",city);
   localStorage.setItem("state",state);
   localStorage.setItem("course",course);
   localStorage.setItem("username",username);
   localStorage.setItem("password",password);

   alert("registration successful");
   window.location.href="index.html";
}

function loginUser(){
    let username= document.getElementById("loginUsername").value;
    let password= document.getElementById("loginPassword").value;
    let storedUsername= localStorage.getItem("username");
    let storedPassword= localStorage.getItem("password");
    if(username==storedUsername && password==storedPassword){
        localStorage.setItem("currentUser",username);
        alert("Login Successful");
        window.location.href="dashboard.html";
    }
    else{
        alert("Invalid username or password");
    }
}

function loadUserData(){
    document.getElementById("displayName").innerHTML= localStorage.getItem("fullname");
    document.getElementById("name").innerHTML= localStorage.getItem("fullname");
    document.getElementById("father").innerHTML= localStorage.getItem("fathername");
    document.getElementById("dob").innerHTML= localStorage.getItem("dob");
    document.getElementById("gender").innerHTML= localStorage.getItem("gender");
    document.getElementById("mobile").innerHTML= localStorage.getItem("mobile");
    document.getElementById("email").innerHTML= localStorage.getItem("email");
    document.getElementById("city").innerHTML= localStorage.getItem("city");
    document.getElementById("state").innerHTML= localStorage.getItem("state");
    document.getElementById("course").innerHTML= localStorage.getItem("course");
    document.getElementById("username").innerHTML= localStorage.getItem("username");
}

function logoutUser(){
    localStorage.removeItem("currentUser");
    alert("Logged Out Successfully");
    window.location.href= "index.html";
}