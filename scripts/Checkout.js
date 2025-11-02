/*  multi-step: https://css-tricks.com/how-to-create-multi-step-forms-with-vanilla-javascript-and-css/
 *  pricing: https://codepen.io/CodeOpacity/pen/rNQVwXP
 */
let currentFormStep = 0;

// Tax rate constant (12%)
const TAX_RATE = 0.12;

// Store user selections throughout the checkout process
const checkoutData = {
    membership: null,
    membershipName: null,
    price: null,
    subtotal: null,
    tax: null,
    total: null,
    firstName: null,
    lastName: null
};
//  CSS-Tricks formSteps array pattern
const CHECKOUT_STEPS = ['step-1', 'step-2', 'step-3'];
const TOTAL_STEPS = CHECKOUT_STEPS.length;

// CSS-Tricks updateStepVisibility() function
// purpose: update progress indicator visual
function updateStepVisibility(stepIndex) {
    // Hide all checkout steps
    const allSteps = document.querySelectorAll('.checkout-step');
    allSteps.forEach((step, index) => {
        step.classList.toggle('active', index === stepIndex);
    });

    // Update progress indicator
    const progressSteps = document.querySelectorAll('.progress-step');
    progressSteps.forEach((progressStep, index) => {
        // Mark as active if current or previous step
        progressStep.classList.toggle('active', index <= stepIndex);
    });

    // Scroll to top for better UX
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// CSS-Tricks navRight click handler
// purpose: next progress step
function goToNextStep() {
    if (currentFormStep < TOTAL_STEPS - 1) {
        currentFormStep++;
        updateStepVisibility(currentFormStep);
    }
}

// CSS-Tricks navLeft click handler
// purpose: previous progress step
function goToPreviousStep() {
    if (currentFormStep > 0) {
        currentFormStep--;
        updateStepVisibility(currentFormStep);
    }
}

// purpose: calculate pricing for selected membership --> go to next step
function selectMembership(cardElement) {
    // Extract membership data from card
    checkoutData.membership = cardElement.dataset.pass;
    checkoutData.membershipName = cardElement.querySelector('.card-badge').textContent;

    // Calculate price with tax
    const basePrice = parseFloat(cardElement.dataset.price);
    checkoutData.subtotal = basePrice;
    checkoutData.tax = basePrice * TAX_RATE;
    checkoutData.total = basePrice + checkoutData.tax;

    // Store original price for reference
    checkoutData.price = basePrice;

    // Move to next step
    goToNextStep();
}

// Validation pattern from CSS-Tricks
// purpose: ensure user enters name --> prevents error when showing welcome message
function validateUserDetails() {
    const firstNameInput = document.getElementById('first-name');
    const lastNameInput = document.getElementById('last-name');

    const firstName = firstNameInput.value.trim();
    const lastName = lastNameInput.value.trim();

    // Basic validation for required fields
    if (!firstName || !lastName) {
        alert('Please enter your first and last name');
        return false;
    }

    // Store validated data
    checkoutData.firstName = firstName;
    checkoutData.lastName = lastName;

    return true;
}

// CSS-Tricks updateSummaryValues() function
// purpose: populate order summary with selected membership and pricing
function updateOrderSummary() {
    // Update membership name
    const membershipElement = document.getElementById('confirm-membership');
    if (membershipElement) {
        membershipElement.textContent = checkoutData.membershipName || '—';
    }

    // Update subtotal
    const subtotalElement = document.getElementById('confirm-subtotal');
    if (subtotalElement && checkoutData.subtotal !== null) {
        subtotalElement.textContent = `$${checkoutData.subtotal.toFixed(2)}`;
    }

    // Update tax
    const taxElement = document.getElementById('confirm-tax');
    if (taxElement && checkoutData.tax !== null) {
        taxElement.textContent = `$${checkoutData.tax.toFixed(2)}`;
    }

    // Update total price
    const totalElement = document.getElementById('confirm-total');
    if (totalElement && checkoutData.total !== null) {
        totalElement.textContent = `$${checkoutData.total.toFixed(2)}`;
    }
}

// Form submit handler pattern from CSS-Tricks
// purpose: Show confirmation / welcome message page
function handleFormSubmit() {
    // Hide confirmation content
    const confirmationLayout = document.querySelector('.confirmation-layout');
    const buttonRow = document.querySelector('#step-3 .button-row');
    const successMessage = document.getElementById('success-message');
    const welcomeName = document.getElementById('welcome-name');

    if (confirmationLayout) confirmationLayout.style.display = 'none';
    if (buttonRow) buttonRow.style.display = 'none';

    // Show success message with user's name
    if (successMessage) {
        successMessage.style.display = 'block';
        if (welcomeName) {
            welcomeName.textContent = checkoutData.firstName;
        }
    }

    // In a real application, this would send data to a server
    console.log('Order submitted:', checkoutData);
}

// CSS-Tricks DOMContentLoaded pattern
// purpose: controls event flow for checkout process
document.addEventListener('DOMContentLoaded', () => {
    // Show first step on load
    updateStepVisibility(0);

    document.addEventListener('click', (event) => {
        const target = event.target;
        const button = target.closest('.pass-card, .next-btn, .back-btn, #final-submit');

        if (!button) return;

        event.preventDefault();
        
        if (button.classList.contains('pass-card')) {
            const allCards = document.querySelectorAll('.pass-card');
            allCards.forEach(card => card.classList.remove('selected'));

            const membershipCard = button.closest('.pass-card');
            if (membershipCard) {
                membershipCard.classList.add('selected');
            }
        }
        else if (button.classList.contains('next-btn')) {
            //First step: membership selection
            if(currentFormStep === 0) {
                const selectedCard = document.querySelector('.pass-card.selected');
                if (selectedCard) {
                    selectMembership(selectedCard);
                }
            // Validate and proceed to confirmation
            }
            else if (validateUserDetails()) {
                updateOrderSummary();
                goToNextStep();
            }
        }
        else if (button.classList.contains('back-btn')) {
            // Navigate backwards
            goToPreviousStep();
        }
        else if (button.id === 'final-submit') {
            // Final submission
            handleFormSubmit();
        }
    });
});