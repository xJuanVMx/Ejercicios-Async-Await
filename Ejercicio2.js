function getUser() {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            const user = {id: 1, nombre: "Laura Gómez"};
            resolve(user);
        }, 1500);
    });
}

function getTasksByUser(userId) {
    return new Promise(function (resolve, reject) {
        setTimeout(() => {
            const tasks = ["Leer un libro","Hacer ejercicio","Estudiar JavaScript"];
            resolve(tasks);
        }, 1000);
    });
}

async function loadUserTasks() {
    try {
        const user = await getUser();
        const tasks = await getTasksByUser(user.id);

        console.log("Usuario:", user.nombre);
        console.log("Tareas:");
        console.log(tasks);
    } catch (error) {
        console.log("Ocurrió un error");
    }
}

loadUserTasks();