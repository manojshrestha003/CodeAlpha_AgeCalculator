document.getElementById("ageForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const dobInput = document.getElementById("dob").value;
    const errorMessage = document.getElementById('error');
    const result = document.getElementById("result");

    errorMessage.textContent = "";
    result.textContent = "";

    if (!dobInput) {
        errorMessage.textContent = "Please enter your date of birth.";
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    if (dob > today) {
        errorMessage.textContent = "Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    if (days < 0) {
        months -= 1;
        const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years -= 1;
        months += 12;
    }

    result.textContent = `You are ${years} years, ${months} months, and ${days} days old.`;
});
