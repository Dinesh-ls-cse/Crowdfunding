/// JavaScript code specific to campaign-details.html

document.addEventListener('DOMContentLoaded', function() {
    // Tab switching functionality
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach((btn, index) => {
        btn.addEventListener('click', () => {
            document.querySelector('.tab-btn.active').classList.remove('active');
            document.querySelector('.tab-pane.active').classList.remove('active');
            btn.classList.add('active');
            tabPanes[index].classList.add('active');
        });
    });
});