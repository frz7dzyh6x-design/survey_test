const noBtn = document.getElementById('no-btn');
const fireworksContainer = document.getElementById('fireworks');

// פונקציה שגורמת לכפתור ה"לא" לברוח באקראיות
noBtn.addEventListener('mouseover', () => {
    // השארת מרווח ביטחון מהקצוות
    const padding = 100;
    const maxX = window.innerWidth - noBtn.offsetWidth - padding;
    const maxY = window.innerHeight - noBtn.offsetHeight - padding;

    const randomX = Math.max(padding, Math.random() * maxX);
    const randomY = Math.max(padding, Math.random() * maxY);

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
});

// פונקציה שמופעלת כשלוחצים על "כן"
function celebrate() {
    // הסתרת השאלון
    document.getElementById('quiz-container').classList.add('hidden');
    noBtn.classList.add('hidden');
    
    // הצגת התוצאה
    const resultDiv = document.getElementById('result');
    resultDiv.classList.remove('hidden');
    
    // התחלת יצירת זיקוקים בלופ
    setInterval(createFirework, 200);
}

function createFirework() {
    const f = document.createElement('div');
    f.className = 'firework';
    
    // מיקום אקראי על כל המסך
    f.style.left = Math.random() * 100 + 'vw';
    f.style.top = Math.random() * 100 + 'vh';
    
    // צבע אקראי מהקשת
    const colors = ['#FF0000', '#FF7F00', '#FFFF00', '#00FF00', '#0000FF', '#4B0082', '#9400D3'];
    f.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    f.style.boxShadow = `0 0 20px ${f.style.backgroundColor}`;
    
    fireworksContainer.appendChild(f);
    
    // הסרת הזיקוק מהדף אחרי שהאנימציה נגמרת
    setTimeout(() => f.remove(), 1000);
}