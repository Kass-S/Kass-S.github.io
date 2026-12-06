let eyeIcon = document.getElementById('eyeIcon');
let password = document.getElementById('password');
let enterBtn = document.getElementById('enterBtn');

eyeIcon.onclick = function(){
    if(password.type == "password"){
        password.type = "text";
        eyeIcon.src = "eye-show-password.png";
    }else{
        password.type = "password";
        eyeIcon.src = "eye-dont-show-password.png";
    }
}

enterBtn.addEventListener('click', function(){
    console.log(password.value);
    if(password.value.trim() === 'Computers4EVA1!'){
        window.location.href = "HomePage.html";
    }else if(password.value.trim() === ''){
        password.focus()
    }else{
        password.value = '';
        password.focus(); 
    }
})