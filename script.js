const form = document.getElementById('loanForm');
const formSteps = document.querySelectorAll('.form-step');
const nextBtns = document.querySelectorAll('.btn-next');
const prevBtns = document.querySelectorAll('.btn-prev');
const progress = document.getElementById('progress');

let currentStep = 0;

nextBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (!validateStep()) return;
        formSteps[currentStep].classList.remove('form-step-active');
        currentStep++;
        formSteps[currentStep].classList.add('form-step-active');
        updateProgress();
    });
});

prevBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        formSteps[currentStep].classList.remove('form-step-active');
        currentStep--;
        formSteps[currentStep].classList.add('form-step-active');
        updateProgress();
    });
});

form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    form.reset();
    currentStep = 0;
    formSteps.forEach(step => step.classList.remove('form-step-active'));
    formSteps[0].classList.add('form-step-active');
    updateProgress();
});

function updateProgress() {
    const percent = (currentStep / (formSteps.length - 1)) * 100;
    progress.style.width = percent + "%";
}

function validateStep() {
    const inputs = formSteps[currentStep].querySelectorAll('input, select');
    for (let input of inputs) {
        if (!input.checkValidity()) {
            input.reportValidity();
            return false;
        }
    }
    return true;
}
