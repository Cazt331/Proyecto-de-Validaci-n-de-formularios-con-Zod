const { z } = window.Zod;

// 1. Definimos el esquema de validación
const registerSchema = z.object({
  name: z.string().min(1, "El nombre es obligatorio"),
  email: z.string().email("El formato del correo es inválido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

document.getElementById("registerForm").addEventListener("submit", (event) => {
  event.preventDefault();

  // Limpiar errores previos
  const errorContainer = document.getElementById("errors");
  errorContainer.innerHTML = "";

  // 2. Capturamos los valores ingresados
  const formData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value,
  };

  try {
    // 3. Usamos el método .parse() para validar.
    registerSchema.parse(formData);

    //validación fue exitosa
    alert("¡Registro exitoso!");
    console.log("Datos válidos:", formData);

    // Opcional: Limpiar el formulario
  } catch (error) {
    // 4. Si Zod detecta errores, los mostramos en la página
    if (error instanceof z.ZodError) {
      error.errors.forEach((e) => {
        const errorElement = document.createElement("div");
        errorElement.className = "error-item";
        errorElement.textContent = `• ${e.message}`;
        errorContainer.appendChild(errorElement);
      });
    }
  }
});
