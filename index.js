// Random password generator //

function GeneratePassword()
{
    const Alllowercase = "abcdefghijklmnopqrstuvwxyz";
    const Alluppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const Allnumbers   = "0123456789";
    const Allsymbols   = "~!@#$%^&*()_+=-";

    const PasswordLength = Number(document.getElementById("Length").value);
    const Includelowercase = document.getElementById("Lowercase").checked;
    const IncludeUppercase = document.getElementById("Uppercase").checked;
    const IncludeNumbers = document.getElementById("Numbers").checked;
    const IncludeSymbols = document.getElementById("Symbols").checked;
    const Textbox = document.getElementById("Textbox");


    let Allowedchars = "";
    let Password     = "";

    Allowedchars += Includelowercase ? Alllowercase : "";
    Allowedchars += IncludeUppercase ? Alluppercase : "";
    Allowedchars += IncludeNumbers   ? Allnumbers   : "";
    Allowedchars += IncludeSymbols   ? Allsymbols   : "";

    if(PasswordLength <= 0)
    { 
        Textbox.textContent = "Password cannot be less than or equal to 0 characters"
        return;
    }

    else if(Allowedchars.length  === 0)
    {
        Textbox.textContent = "Please select atleast one set of characters";
        return;
    }

    for(let i = 0; i < PasswordLength; i++)
    {
        const Index = Math.floor(Math.random() * Allowedchars.length);
        Password += Allowedchars[Index]
    }
    
    Textbox.textContent = Password;
}

