const form = document.getElementById('form');
const submitBtn = document.getElementById('submit');
const submitDiv = document.querySelector(".submit")
const inputsDiv = document.querySelector(".inputs")

let preventedOnce = false;

let login, first_name, surname, email, password
const messages = [
    "Підготовуємо дані...",
    "Кличемо поштаря...",
    "Переконуємо спам-фільтр, що ми не боти...",
    "Ще трішки, вже майже...",
    "Сервер думає...",
    "Це нормально, що так довго. Чесно",
];
function changeText(el, newText) {
    el.classList.add('hidden');       
    setTimeout(() => {
        el.textContent = newText;
        el.classList.remove('hidden');
    }, 400);                          
}
form.addEventListener('submit', (e) => {
    if (!preventedOnce) {
        e.preventDefault();
        preventedOnce = true;

        login = document.getElementById("login").value.trim();
        first_name = document.getElementById("name").value.trim();
        surname = document.getElementById("surname").value.trim();
        email = document.getElementById("email").value.trim();
        password = document.getElementById("password").value;

        validate({ login, first_name, surname, email, password });
    }
    else {
        e.preventDefault();
        const inputs = document.querySelectorAll(".input-code-number");
        const code = Array.from(inputs).map(input => input.value.trim()).join("");
        fetch("/validate-code/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            login,
            first_name,
            surname,
            email,
            password,
            code
        })
        })
        .then(res => res.json())
        .then(result => {
            if (result.success) {
                window.location.href = window.location.origin + result.url
            } else {
                inputs.forEach(inp => {
                    inp.style.border = "2px solid #FF6B6B";
                    inp.style.animation = "shake 0.3s ease";
                    setTimeout(() => inp.style.animation = "", 300);
                });

                let errorEl = document.querySelector(".code-error");
                if (!errorEl) {
                    errorEl = document.createElement("p");
                    errorEl.classList.add("code-error");
                    document.querySelector(".code-div").insertAdjacentElement("afterend", errorEl);
                }
                form.style.height = "500px";
                errorEl.textContent = "❌ Код невірний! Спробуйте ще раз.";

                inputs.forEach(inp => inp.value = "");
                inputs[0].focus();
            }
        })
        .catch(err => {console.error("Ошибка:", err)});
    }
});
async function sendcode() {
    
}
function validate(data) {
    fetch("/validate/", {
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(async result => {
        const errorsDiv = document.getElementById("generalErrors")
        const emailErrorsDiv = document.getElementById("emailErrors")
        const passwordErrorsDiv = document.getElementById("passwordErrors")
        const loginErrorsDiv = document.getElementById("loginErrors")
        document.getElementById("email").style.border = "none";
        document.getElementById("password").style.border = "none";
        document.getElementById("login").style.border = "none";
        loginErrorsDiv.innerHTML = ""
        emailErrorsDiv.innerHTML = ""
        passwordErrorsDiv.innerHTML = ""
        errorsDiv.innerHTML = ""
        if (!result.success) {
            const baseHeight = 620; 
            form.style.height = baseHeight + "px";

            let currentHeight = baseHeight;

            result.errors.forEach(error => {
                const li = document.createElement("li");
                li.textContent = error.message;
                currentHeight += 25;
                form.style.height = currentHeight + "px";
                if(error.type === "general"){
                    errorsDiv.appendChild(li);
                } else if(error.type === "email"){
                    document.getElementById("email").style.border = "2px solid red";
                    emailErrorsDiv.appendChild(li);
                } else if(error.type === "password"){
                    document.getElementById("password").style.border = "2px solid red";
                    passwordErrorsDiv.appendChild(li);
                } else if (error.type === "login"){
                    document.getElementById("login").style.border = "2px solid red";
                    loginErrorsDiv.appendChild(li);
                }
            });
            preventedOnce = false; 
            return;
        }
        form.style.height = "300px"; 
        submitDiv.remove();
        inputsDiv.remove();
        const img = document.createElement("img")
        img.src = "/user/images/wait.svg"
        img.id = "waitImg"
        form.appendChild(img)
        const paragph = document.createElement("p")
        paragph.id = "status"
        form.appendChild(paragph) 
        let i = 0;
        paragph.textContent = messages[0];

        const interval = setInterval(() => {
            i++;
            if (i < messages.length) {
                changeText(paragph, messages[i]);
            } else {
                clearInterval(interval);
            }
        }, 3000);

        fetch("/sendcode/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(res => res.json())
        .then(result => {
            clearInterval(interval);
            paragph.remove();
            const subtitle = document.createElement('h3')
            subtitle.classList.add("subtitle")
            subtitle.textContent = "Майже готово!"
            const desc = document.createElement('p')
            desc.classList.add("desc")
            desc.textContent = `Ми надіслали код підтвердження на вашу пошту (${email}).\nВведіть його нижче, щоб продовжити.`
            const helpText = document.createElement('p')
            helpText.classList.add("help-text")
            helpText.textContent = 'Не отримали код? Відправити ще раз'
            
            const divInputs = document.createElement("div")
            divInputs.classList.add("code-div")
            
            const inputNumber1 = document.createElement('input')
            inputNumber1.classList.add('input-code-number')
            inputNumber1.maxLength = 1
            inputNumber1.type = "text"
            inputNumber1.inputMode = "numeric"
            inputNumber1.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber1)
            inputNumber1.focus()

            const inputNumber2 = document.createElement('input')
            inputNumber2.classList.add('input-code-number')
            inputNumber2.maxLength = 1
            inputNumber2.type = "text"
            inputNumber2.inputMode = "numeric"
            inputNumber2.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber2)
            
            const inputNumber3 = document.createElement('input')
            inputNumber3.classList.add('input-code-number')
            inputNumber3.maxLength = 1
            inputNumber3.type = "text"
            inputNumber3.inputMode = "numeric"
            inputNumber3.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber3)
            
            const inputNumber4 = document.createElement('input')
            inputNumber4.classList.add('input-code-number')
            inputNumber4.maxLength = 1
            inputNumber4.type = "text"
            inputNumber4.inputMode = "numeric"
            inputNumber4.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber4)
            
            const inputNumber5 = document.createElement('input')
            inputNumber5.classList.add('input-code-number')
            inputNumber5.maxLength = 1
            inputNumber5.type = "text"
            inputNumber5.inputMode = "numeric"
            inputNumber5.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber5)
            
            const inputNumber6 = document.createElement('input')
            inputNumber6.classList.add('input-code-number')
            inputNumber6.maxLength = 1
            inputNumber6.type = "text"
            inputNumber6.inputMode = "numeric"
            inputNumber6.pattern = "[0-9]*"
            divInputs.appendChild(inputNumber6)
            
            const submitDivvv = document.createElement("div")
            submitDivvv.classList.add("submit")
            
            const inputs = divInputs.querySelectorAll('.input-code-number');

            inputs.forEach((input, index) => {
                input.addEventListener("paste", e => {
                    e.preventDefault();
                    let text = (e.clipboardData || window.clipboardData).getData("text");
                    text = text.replace(/\D/g, "");
                    if (!text) return;
                    for (let i = 0; i < inputs.length; i++) {
                        inputs[i].value = text[i] ?? "";
                    }
                    if ([...inputs].every(inp => inp.value.length === 1)) {
                        buttonSubmit.click();
                    } else {
                        const firstEmpty = [...inputs].find(inp => inp.value === "");
                        if (firstEmpty) firstEmpty.focus();
                    }
                });

                input.addEventListener('input', (e) => {
                    inputs.forEach(inp => inp.style.border = "none");
                    const errorEl = document.querySelector(".code-error");
                    if (errorEl) {
                        errorEl.remove()
                        form.style.height = "485px"
                    };
                    const value = e.target.value;
                    if (value.length === 1 && index < inputs.length - 1) {
                        inputs[index + 1].focus();
                    }
                    if ([...inputs].every(inp => inp.value.length === 1)) {
                        buttonSubmit.click()
                    }
                });
            
                input.addEventListener('keydown', (e) => {
                    if (e.key === 'Backspace') {
                        if (input.value === '' && index > 0) {
                            const prev = inputs[index - 1];
                            prev.focus();
                            prev.value = ''; 
                            e.preventDefault(); 
                        }
                    }
                });
                input.addEventListener('focus', (e) => {
                    e.target.select();
                });
            });
            
            const buttonSubmit = document.createElement('button')
            buttonSubmit.id = 'submit'
            buttonSubmit.textContent = "Підтвердити"
            submitDivvv.appendChild(buttonSubmit)
            img.remove();
            form.style.height = "485px"; 
            form.appendChild(subtitle)
            form.appendChild(desc)
            form.appendChild(divInputs)
            form.appendChild(helpText)
            form.appendChild(submitDivvv)
        })
    })
    .catch(err => {
        console.error("Помилка запроса:", err);
        preventedOnce = false;
    });
}