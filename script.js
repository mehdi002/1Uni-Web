document.addEventListener('DOMContentLoaded', (event) => {
    const getAppBtn = document.getElementById('getAppBtn');
    const changingWord = document.getElementById('changingWord');
    const words = ['notlarını','festivalleri', 'ders programını', 'yarışmaları', 'büt takvimini', 'YTÜ konserlerini', 'ders iptallerini','ekibe üye arayanları'];
    let currentIndex = 0;

    function changeWord() {
        changingWord.classList.add('fade-out');
        
        setTimeout(() => {
            currentIndex = (currentIndex + 1) % words.length;
            changingWord.textContent = words[currentIndex];
            changingWord.classList.remove('fade-out');
            changingWord.classList.add('fade-in');
        }, 500);

        setTimeout(() => {
            changingWord.classList.remove('fade-in');
        }, 1000);
    }

    // Change word every 2 seconds
    setInterval(changeWord, 3100);

    getAppBtn.addEventListener('mouseenter', () => {
        getAppBtn.style.transform = 'scale(1.1)';
    });
    
    getAppBtn.addEventListener('mouseleave', () => {
        getAppBtn.style.transform = 'scale(1)';
    });
    
    getAppBtn.addEventListener('click', () => {
        alert('Thank you for your interest! The app download will start shortly.');
    });
});

