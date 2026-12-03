document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('agreementModal');
    const accept = document.getElementById('acceptAgreement');
    if (!modal || !accept) return;
    const accepted = localStorage.getItem('agreementAccepted');
    if (!accepted) modal.style.display = 'flex';
    accept.addEventListener('click', () => {
        localStorage.setItem('agreementAccepted', 'true');
        modal.style.display = 'none';
    });
});