var userNameInputSi = document.querySelector("#userNameInputSi");
var userEmailInputSi = document.querySelector("#userEmailInputSi");
var userPasswordInputSi = document.querySelector("#userPasswordInputSi");

var userEmailIputLi = document.querySelector("#userEmailIputLi");
var userPasswordInputLi = document.querySelector("#userPasswordInputLi");

var SignUpBtn = document.querySelector("#SignUpBtn");
var LoginBtn = document.querySelector("#LoginBtn");
var logOutBtn = document.querySelector("#logOutBtn");

var worng = document.querySelector(".wrong");
var right = document.querySelector(".right");
var taken = document.querySelector(".taken");
var loginWrong = document.querySelector(".loginWrong");


var signInAnchor = document.querySelector("#signInAnchor");
var signUpAnchor = document.querySelector("#signUpAnchor");

var form = document.querySelectorAll("form");
var WelcomeMesseg = document.querySelector("#WelcomeMesseg");
var userData = [];

var signUpSection = document.querySelector("#signUpSection");
var loginSection = document.querySelector("#loginSection");
var homeSection = document.querySelector("#homeSection");


if (localStorage.getItem("userInfo") == null) {
  userData = [];
} else {
  userData = JSON.parse(localStorage.getItem("userInfo"));
}

signInAnchor.addEventListener("click", function (e) {
  e.preventDefault();
  signUpSection.classList.add("d-none");
  loginSection.classList.remove("d-none");
});

for (var i = 0; i < form.length; i++) {
  form[i].addEventListener("submit", function (e) {
    e.preventDefault();
  });
}




function addUserData() {
  if (
    validateName() == true &&
    validateEmail() == true &&
    validatepassword() == true &&
    AccountTaken() != false
  ) {
    var data = {
      name: userNameInputSi.value,
      email: userEmailInputSi.value,
      password: userPasswordInputSi.value,
    };
    userData.push(data);
    localStorage.setItem("userInfo", JSON.stringify(userData));
    taken.classList.add("d-none");
    right.classList.remove("d-none");
    worng.classList.add("d-none");
    clearData();
  } else {
    right.classList.add("d-none");
    worng.classList.remove("d-none");
    taken.classList.remove("d-none");
  }
}
SignUpBtn.addEventListener("click", function () {
  addUserData();
});



//التحقق من الإسم
function validateName() {
  var nameRegax = /^[A-Z][A-Za-z0-9!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]{2,19}$/;
  if (nameRegax.test(userNameInputSi.value) == true) {
    userNameInputSi.classList.add("is-valid");
    userNameInputSi.classList.remove("is-invalid");
    return true;
  } else {
    userNameInputSi.classList.remove("is-valid");
    userNameInputSi.classList.add("is-invalid");
    return false;
  }
}


userNameInputSi.addEventListener("blur", validateName);




//التحقق من الإيميل
function validateEmail() {
  var emailRegax = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i;
  if (emailRegax.test(userEmailInputSi.value) == true) {
    userEmailInputSi.classList.add("is-valid");
    userEmailInputSi.classList.remove("is-invalid");
    return true;
  } else {
    userEmailInputSi.classList.remove("is-valid");
    userEmailInputSi.classList.add("is-invalid");
    return false;
  }
}
userEmailInputSi.addEventListener("blur", validateEmail);



//التحقق من الباسورد
function validatepassword() {
  var passRegax = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  if (passRegax.test(userPasswordInputSi.value) == true) {
    userPasswordInputSi.classList.add("is-valid");
    userPasswordInputSi.classList.remove("is-invalid");
    return true;
  } else {
    userPasswordInputSi.classList.remove("is-valid");
    userPasswordInputSi.classList.add("is-invalid");
    return false;
  }
}
userPasswordInputSi.addEventListener("blur", validatepassword);




//مسح البيانات
function clearData() {
  userNameInputSi.value = "";
  userPasswordInputSi.value = "";
  userEmailInputSi.value = "";
  userNameInputSi.classList.remove("is-valid");
  userNameInputSi.classList.remove("is-invalid");
  userEmailInputSi.classList.remove("is-valid");
  userEmailInputSi.classList.remove("is-invalid");
  userPasswordInputSi.classList.remove("is-valid");
  userPasswordInputSi.classList.remove("is-invalid");
}
function clearLoginData() {
  userPasswordInputLi.value = "";
}





function logIn() {
  for (var i = 0; i < userData.length; i++) {
    if (
      JSON.parse(localStorage.getItem("userInfo"))[i].email ==
        userEmailIputLi.value &&
      JSON.parse(localStorage.getItem("userInfo"))[i].password ==
        userPasswordInputLi.value
    ) {
      console.log("login");
      homeSection.classList.remove("d-none");
      loginSection.classList.add("d-none");
      loginWrong.classList.add("d-none");
      WelcomeMesseg.innerHTML = `Welcome ${userData[i].name}`;
    } else {
      loginWrong.classList.remove("d-none");
    }
  }
}
LoginBtn.addEventListener("click", logIn);
logOutBtn.addEventListener("click", function () {
  homeSection.classList.add("d-none");
  loginSection.classList.remove("d-none");
  signUpSection.classList.add("d-none");
  loginWrong.classList.add("d-none");
  clearLoginData();
});






function AccountTaken() {
  for (var i = 0; i < userData.length; i++) {
    if (
      JSON.parse(localStorage.getItem("userInfo"))[i].email == userEmailInputSi.value
    ) {
      console.log("taken");
      return false;
    }
  }
}
