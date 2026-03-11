function searchTransactions() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    const table = document.querySelector('.data-table tbody');
    const rows = table.getElementsByTagName('tr');

    for (let row of rows) {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchInput) ? '' : 'none';
    }
}

function viewTransaction(id) {
    alert('عرض تفاصيل المعاملة رقم: ' + id);
}

function approveTransaction(id) {
    if (confirm('هل أنت متأكد من الموافقة على هذه المعاملة؟')) {
        alert('تمت الموافقة على المعاملة رقم: ' + id);
        location.reload();
    }
}

function showNewTransaction() {
    alert('فتح نموذج معاملة جديدة');
}

// Real-time search
document.getElementById('searchInput')?.addEventListener('input', searchTransactions);
