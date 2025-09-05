export class UserService {
  static validateUserInput(name: string, email: string, age: any) {
    const errors: string[] = [];

    // Validar que no estén vacíos
    if (!name || !email || age === undefined) {
      errors.push("Todos los campos son obligatorios.");
    }

    // Nombre: solo alfanumérico + espacios + acentos
    const nameRegex = /^[a-zA-ZÀ-ÿ\u00f1\u00d1\s0-9]+$/;
    if (name && !nameRegex.test(name)) {
      errors.push("El nombre solo puede contener letras, números y acentos.");
    }

    // Email válido
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email && !emailRegex.test(email)) {
      errors.push("El correo electrónico no es válido.");
    }

    // Edad numérica
    if (age && isNaN(Number(age))) {
      errors.push("La edad debe ser un número.");
    }

    return errors;
  }
}