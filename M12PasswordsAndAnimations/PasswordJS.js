let eyeIcon = document.getElementById('eyeIcon');
let password = document.getElementById('password');
let enterBtn = document.getElementById('enterBtn');
let errMsgArea = document.getElementById('errorMsg');

eyeIcon.onclick = function(){
    if(password.type == "password"){
        password.type = "text";
        eyeIcon.src = "eye-show-password.png";
    }else{
        password.type = "password";
        eyeIcon.src = "eye-dont-show-password.png";
    }
}

password.addEventListener('input', function(){
    enterBtn.disabled = password.value.trim() === '';
    password.classList.remove('wrong');
    errMsgArea.classList.remove('errorMsgShow');
    errorMsg.textContent = '';
})

password.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && !enterBtn.disabled) enterBtn.click();
})
enterBtn.addEventListener('click', function(){
    if(password.value.trim() === 'Computers4EVA1!'){
        window.location.href = "HomePage.html";
    }else{
        password.classList.add('wrong');
        errMsgArea.classList.add('errorMsgShow');
        errorMsg.textContent = 'Incorrect password. Please try again.';
        password.value = '';
        enterBtn.disabled = true;
        password.focus(); 
    }
})
