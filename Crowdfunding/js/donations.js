// donations.js

// Wait for the DOM to fully load
document.addEventListener('DOMContentLoaded', () => {
  const formSteps = document.querySelectorAll('.form-step');
  const nextButtons = document.querySelectorAll('.btn-next');
  const prevButtons = document.querySelectorAll('.btn-prev');
  const amountButtons = document.querySelectorAll('.amount-btn');
  const customAmountInput = document.getElementById('custom_amount');
  const form = document.getElementById('donation-form');

  let currentStep = 0;

  // Show the initial step
  showStep(currentStep);

  // Navigate to the next step
  nextButtons.forEach(button => {
      button.addEventListener('click', () => {
          if (validateStep(currentStep)) {
              currentStep++;
              showStep(currentStep);
              updateStepIndicator(currentStep);
          }
      });
  });

  // Navigate to the previous step
  prevButtons.forEach(button => {
      button.addEventListener('click', () => {
          currentStep--;
          showStep(currentStep);
          updateStepIndicator(currentStep);
      });
  });

  // Amount selection and custom input
  amountButtons.forEach(button => {
      button.addEventListener('click', () => {
          amountButtons.forEach(btn => btn.classList.remove('active'));
          button.classList.add('active');
          customAmountInput.value = button.dataset.amount;
          updateSummary();
      });
  });

  customAmountInput.addEventListener('input', () => {
      amountButtons.forEach(btn => btn.classList.remove('active'));
      updateSummary();
  });

  // Form validation
  function validateStep(step) {
      const currentFields = formSteps[step].querySelectorAll('[required]');
      let isValid = true;
      currentFields.forEach(field => {
          if (!field.checkValidity()) {
              field.reportValidity();
              isValid = false;
          }
      });
      return isValid;
  }

  // Show the specified step
  function showStep(step) {
      formSteps.forEach((formStep, index) => {
          formStep.classList.toggle('active', index === step);
      });
  }

  // Update donation summary
  function updateSummary() {
      const amount = parseFloat(customAmountInput.value) || 0;
      document.getElementById('summary-amount').textContent = `$${amount.toFixed(2)}`;
  }

  // Update step indicator at the top
  function updateStepIndicator(step) {
      document.querySelectorAll('.step').forEach((indicator, index) => {
          indicator.classList.toggle('active', index <= step);
      });
  }

  // Handle form submission
  form.addEventListener('submit', (e) => {
      e.preventDefault();
      document.querySelector('.donation-success').style.display = 'block';
      document.querySelector('.donate-form-container').style.display = 'none';
  });

  // Initialize the summary on page load
  updateSummary();
});
