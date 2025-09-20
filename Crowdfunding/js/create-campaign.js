document.addEventListener("DOMContentLoaded", () => {
    const formSteps = document.querySelectorAll(".form-step");
    const nextStepButtons = document.querySelectorAll(".next-step");
    const prevStepButtons = document.querySelectorAll(".prev-step");
    const form = document.getElementById("campaign-form");
    const progressSteps = document.querySelectorAll(".progress-step");

    let currentStep = 0;

    // Show the correct form step
    function updateFormSteps() {
        formSteps.forEach((step, index) => {
            step.classList.toggle("active", index === currentStep);
            progressSteps[index].classList.toggle("active", index <= currentStep);
        });
    }

    // Validate required fields in the current step
    function validateCurrentStep() {
        const inputs = formSteps[currentStep].querySelectorAll("input[required], select[required], textarea[required]");
        for (const input of inputs) {
            if (!input.checkValidity()) {
                input.reportValidity();
                return false;
            }
        }
        return true;
    }

    // Handle Next Step with validation
    nextStepButtons.forEach((button) => {
        button.addEventListener("click", () => {
            if (validateCurrentStep() && currentStep < formSteps.length - 1) {
                currentStep++;
                updateFormSteps();
            }
        });
    });

    // Handle Previous Step
    prevStepButtons.forEach((button) => {
        button.addEventListener("click", () => {
            if (currentStep > 0) {
                currentStep--;
                updateFormSteps();
            }
        });
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
    
        if (validateCurrentStep()) {
            const formData = new FormData(form);
    
            fetch("api/create_campaign.php", {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert("Campaign Submitted Successfully!"); // Show alert
                    
                    // Redirect to index.html after clicking OK
                    window.location.href = "index.html"; 
                } else {
                    alert("Error: " + data.message);
                }
            })
            .catch(error => console.error("Submission Error:", error));
        }
    });
    
    

    // Image Preview
    const campaignImageInput = document.getElementById("campaign_image");
    const imagePreview = document.getElementById("image-preview");

    campaignImageInput.addEventListener("change", () => {
        const file = campaignImageInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Dynamically Add Rewards
    const addRewardBtn = document.getElementById("add-reward");
    const rewardsContainer = document.getElementById("rewards-container");

    addRewardBtn.addEventListener("click", () => {
        const rewardHtml = `
            <div class="reward-tier">
                <div class="reward-header">
                    <h4>New Reward</h4>
                    <button type="button" class="btn-remove-reward"><i class="fas fa-times"></i></button>
                </div>
                <div class="reward-body">
                    <div class="form-group">
                        <label>Reward Title</label>
                        <input type="text" name="reward_title[]" placeholder="e.g., Early Bird Special" required>
                    </div>
                    <div class="form-group">
                        <label>Pledge Amount ($)</label>
                        <input type="number" name="reward_amount[]" min="1" required>
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <textarea name="reward_description[]" rows="3" placeholder="Describe what donors will receive" required></textarea>
                    </div>
                </div>
            </div>`;
        rewardsContainer.insertAdjacentHTML("beforeend", rewardHtml);
        attachRemoveRewardHandlers();
    });

    // Remove Reward Tier
    function attachRemoveRewardHandlers() {
        const removeButtons = document.querySelectorAll(".btn-remove-reward");
        removeButtons.forEach((button) => {
            button.onclick = () => {
                button.closest(".reward-tier").remove();
            };
        });
    }
    attachRemoveRewardHandlers();
});
