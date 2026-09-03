const editForm = document.querySelector('.main-create-block');
const closeLink = document.querySelector('.backwood');

if (editForm && closeLink) {
    let isDirty = false;
    editForm.querySelectorAll('textarea, input[type="text"]').forEach(field => {
        field.addEventListener('input', () => { 
            isDirty = true; 
            if (checkboxes.length > 0) {
                Array.from(checkboxes).forEach((cb) => {
                    cb.addEventListener("change", updateButtonState);
                });
            }
        });
    });

    closeLink.addEventListener('click', (e) => {
        if (isDirty) {
            const confirmed = confirm('Є незбережені зміни. Закрити без збереження?');
            if (!confirmed) e.preventDefault();
        }
    });
}