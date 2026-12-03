async function mostrarPosts() {
    const lista = document.querySelector("#posts");

    try {
        // 1. Pedir los datos a la API
       const res = await fetch("https://jsonplaceholder.typicode.com/posts?userId=1");
        if (!res.ok) throw new Error("Error en la petición");

        // 2. Convertir la respuesta a JSON
        const posts = await res.json();

        // 3. Mostrar los títulos
        lista.innerHTML = posts
            .map(p => `<li>${p.title}</li>`)
            .join("");

    } catch (error) {
        // 4. Mostrar el mensaje de error
        lista.innerHTML = "<li>No se pudo cargar la información</li>";
    }
}

mostrarPosts();