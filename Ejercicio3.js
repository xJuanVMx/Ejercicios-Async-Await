function login(email, password) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            const emailCorrecto = "JuanD@email.com";
            const passwordCorrecto = "12345";

            if (email === emailCorrecto && password === passwordCorrecto) {
                resolve("Login exitoso");
            } else {
                reject("Credenciales incorrectas");
            }
        }, 2000);
    });
}

async function startLogin() {
    try {
        const mensaje = await login("JuanD@email.com", "12345");
        console.log(mensaje);
    } catch (error) {
        console.log(error);
    }
}

startLogin();