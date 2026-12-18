
document.getElementById('loginForm').addEventListener('submit',
    function(e)
    {
        e.preventDefault(); // prevent form submission

        // Get input values
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value.trim();

        // Error display elements
        const usernameError= document.getElementById('usernameerror');
        const passwordError= document.getElementById('passworderror');

        usernameError.textContent = '';
        passwordError.textContent ='';

        let isValid = true;

        if (username === '')
        {
            usernameError.textContent ='Username  is required.';
            isValid = false;

        } else if (username.length < 3)   {
            usernameError.textContent ='Username must be at least 3 characters.';
            isValid = false;

        } else if (username.length > 15)  {
            usernameError.textContent = 'username cannot exceed 15 characters.';
             isValid = false;
        } else if (!/^[a-zA-Z0-9]+$/.test(username))  {
            usernameError.textContent ='username must be alphanumberic only.';
            isValid = false;
        }


        //...Passwold Validation...
        if (password === '')
        {
            passwordError.textContent ='password  is required.';
            isValid = false;

        } else if (password.length < 6)   {
            passwordError.textContent ='password must be at least 6 characters.';
            isValid = false;

        } else if (password.length > 20)  {
            passwordError.textContent = 'password cannot exceed 20 characters.';
             isValid = false;
        } else if (!/[A-Z]/.test(password))  {
            passwordError.textContent ='password must be  contain at least one uppercase.';
            isValid = false;
        } else if (!/[a-z]/.test(password))  {
            passwordError.textContent ='password must be  contain at least one lowercase.';
            isValid = false;
        } else if (!/[0-9]/.test(password)) {
          passwordError.textContent ='password must be  contain at least one digit.';
            isValid = false;  
        }  else if (/\s/.test(password)) {
          passwordError.textContent ='password cannot cantain spaces.';
            isValid = false;  
        } 


        //...Final Check...
        if (isValid)
        {
            alert('Login successful');
        }



    });




    