const users = [
    { id: 1, name: "Laura Gómez", email: "laura@email.com" },
    { id: 2, name: "Carlos Ruiz", email: "carlos@email.com" },
    { id: 3, name: "Ana Torres", email: "ana@email.com" }
];

function getUsers() {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            if (Math.random() < 0.2) {
                reject("Error al cargar usuarios");
            } else {
                resolve(users);
            }
        }, 2000);
    });
}

async function loadUsers() {
    try {
        const result = await getUsers();
        console.log("Usuarios cargados:");
        console.log(result);
    } catch (error) {
        console.log("Ocurrió un error:");
        console.log(error);
    }
}

loadUsers();