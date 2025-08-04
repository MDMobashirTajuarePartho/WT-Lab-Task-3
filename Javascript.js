document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("jobForm");

  const fullName = document.getElementById("fullName");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  const password = document.getElementById("password");
  const experience = document.getElementById("experience");
  const salary = document.getElementById("salary");
  const terms = document.getElementById("terms");

  const validateName = () => /^[A-Za-z ]{3,}$/.test(fullName.value.trim());
  const validateEmail = () => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
  const validatePhone = () => /^\d{11}$/.test(phone.value);
  const validatePassword = () => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password.value);
  const validateExperience = () => experience.value !== "";
  const validateSalary = () => parseInt(salary.value) > 0;
  const validateTerms = () => terms.checked;

  const showValidation = (input, isValid) => {
    input.classList.remove("valid", "invalid");
    input.classList.add(isValid ? "valid" : "invalid");
  };

  const validateField = (input, validationFunc) => {
    const isValid = validationFunc();
    showValidation(input, isValid);
    return isValid;
  };


  fullName.addEventListener("input", () => validateField(fullName, validateName));
  email.addEventListener("input", () => validateField(email, validateEmail));
  phone.addEventListener("input", () => validateField(phone, validatePhone));
  password.addEventListener("input", () => validateField(password, validatePassword));
  experience.addEventListener("change", () => validateField(experience, validateExperience));
  salary.addEventListener("input", () => validateField(salary, validateSalary));

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const validations = [
      [fullName, validateName],
      [email, validateEmail],
      [phone, validatePhone],
      [password, validatePassword],
      [experience, validateExperience],
      [salary, validateSalary],
    ];

    let allValid = true;

    validations.forEach(([input, validator]) => {
      const isValid = validator();
      showValidation(input, isValid);
      if (!isValid) {
        alert(message);
        allValid = false;
      }
    });

    if (!validateTerms()) {
      alert("You must agree to the terms & conditions.");
      allValid = false;
    }

    if (allValid) {
      alert("Application submitted successfully!");
      form.reset();
    
    }
  });
});
