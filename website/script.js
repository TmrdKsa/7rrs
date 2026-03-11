function handleAccept() {
    showModal('تم القبول', 'شكراً لموافقتك على التعهد. سيتم توجيهك إلى النظام.');
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 2000);
}

function handleReject() {
    showModal('تم الرفض', 'لقد رفضت الموافقة على التعهد. لن تتمكن من الوصول إلى النظام.');
}

function showModal(title, message) {
    const modal = document.getElementById('modal');
    const modalTitle = document.getElementById('modal-title');
    const modalMessage = document.getElementById('modal-message');
    
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('modal');
    modal.classList.remove('show');
}

window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        closeModal();
    }
}
