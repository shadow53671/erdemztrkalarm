let snoozeCount = 3;
let alarmInterval; 
let countdownInterval; 
let selectedCategory = 'matematik';
let correctAnswer = '';
let remainingTime = 0;

const alarmAudio = document.getElementById('alarm-audio');
const hourInput = document.getElementById('alarm-hour');
const minuteInput = document.getElementById('alarm-minute');
const secondInput = document.getElementById('alarm-second');
const timeMessage = document.getElementById('time-message');
const countdownDisplay = document.getElementById('countdown');

// --- RASTGELE GÖREV LİSTELERİ (EN AZ 6 SORU/SEÇENEK) ---

const sporTasks = [
    { q: "3 kez zıplayıp, 'ZIPLA' kelimesini yazın.", a: 'ZIPLA' },
    { q: "5 saniye boyunca kalkıp bekledikten sonra 'AYAKTA' kelimesini yazın.", a: 'AYAKTA' },
    { q: "10 saniye yerinizde koşun. Sonra 'KOŞTUM' kelimesini yazın.", a: 'KOŞTUM' },
    { q: "Kollarınızı 5 kez çevirin. Sonra 'KOL' kelimesini yazın.", a: 'KOL' },
    { q: "Bir bardak su için. Sonra 'SU' kelimesini yazın.", a: 'SU' },
    { q: "5 kez omuz silkip 'OMUZ' kelimesini yazın.", a: 'OMUZ' }
];

const yazilimTasks = [
    { q: 'Hangi anahtar kelime bir döngüyü tamamen durdurur?', a: 'break' },
    { q: 'Veri saklamak için kullanılan temel yapı nedir? (Örn: let x = 5;)', a: 'değişken' },
    { q: 'Bir işlemi birden çok kez tekrarlamak için hangi yapı kullanılır?', a: 'döngü' },
    { q: 'HTML\'de bir düğme (buton) oluşturmak için hangi etiket kullanılır?', a: 'button' },
    { q: 'JavaScript\'te şart kontrolü (karar verme) için kullanılan kelime nedir?', a: 'if' },
    { q: 'Programlamada bir hatayı bulma ve düzeltme işlemine ne denir?', a: 'debug' }
];

const generalTasks = [
    { q: 'Dünyanın en yüksek dağı nedir?', a: 'Everest' },
    { q: 'Güneş Sistemi\'ndeki en büyük gezegen hangisidir?', a: 'Jüpiter' },
    { q: 'İtalya\'nın başkenti neresidir?', a: 'Roma' },
    { q: 'Fransa\'nın başkenti neresidir?', a: 'Paris' },
    { q: 'Resim sanatının ünlü eseri "Yıldızlı Gece" kime aittir?', a: 'Van Gogh' },
    { q: 'Türkiye\'nin en büyük gölü nedir?', a: 'Van Gölü' }
];

const hafizaWords = ['Masaüstü', 'Klavye', 'Bilgisayar', 'Telefon', 'Şarj', 'Gözlük', 'Kahve', 'Güneş']; // 8 kelime

const dilTasks = [
    { q: '"Günaydın" kelimesinin İngilizce karşılığı nedir?', a: 'Good Morning' },
    { q: '"Teşekkürler" kelimesinin İspanyolca karşılığı nedir?', a: 'Gracias' },
    { q: '"Evet" kelimesinin Fransızca karşılığı nedir?', a: 'Oui' },
    { q: '"Su" kelimesinin Almanca karşılığı nedir?', a: 'Wasser' },
    { q: '"Hoşça Kal" kelimesinin İngilizce karşılığı nedir?', a: 'Goodbye' },
    { q: '"Bir" sayısının Arapça karşılığı nedir?', a: 'Wahid' },
    { q: '"Kedi" kelimesinin İngilizce karşılığı nedir?', a: 'Cat' } // 7. soru
];

// --- UTILITY FONKSİYONLARI ---

function updateTimeMessage() {
    const h = parseInt(hourInput.value) || 0;
    const m = parseInt(minuteInput.value) || 0;
    const s = parseInt(secondInput.value) || 0;
    
    let messageParts = [];
    if (h > 0) messageParts.push(`${h} saat`);
    if (m > 0) messageParts.push(`${m} dakika`);
    if (s > 0) messageParts.push(`${s} saniye`);

    if (messageParts.length === 0) {
        timeMessage.innerHTML = 'Lütfen en az 1 saniyelik bir süre girin.';
    } else {
        timeMessage.innerHTML = `Alarm ${messageParts.join(', ')} sonra çalacaktır.`;
    }
}

hourInput.addEventListener('input', updateTimeMessage);
minuteInput.addEventListener('input', updateTimeMessage);
secondInput.addEventListener('input', updateTimeMessage);

// --- GÖREV ÜRETME FONKSİYONLARI (Rastgele Seçim İçin Güncellendi) ---

function createMathTask() {
    const operations = ['+', '-', '*'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1, num2, answer, question;

    if (op === '*') {
        num1 = Math.floor(Math.random() * 9) + 2; 
        num2 = Math.floor(Math.random() * 9) + 2; 
    } else {
        num1 = Math.floor(Math.random() * 30) + 10; 
        num2 = Math.floor(Math.random() * 20) + 5;  
    }

    if (op === '-') {
        if (num2 > num1) [num1, num2] = [num2, num1]; 
        answer = (num1 - num2).toString();
    } else if (op === '+') {
        answer = (num1 + num2).toString();
    } else if (op === '*') {
        answer = (num1 * num2).toString();
    }
    
    question = `**MATEMATİK (${op === '*' ? 'Çarpma' : op === '-' ? 'Çıkarma' : 'Toplama'}):** ${num1} ${op} ${num2} = ?`;
    document.getElementById('question').innerHTML = question;
    return answer;
}

function createSporTask() {
    const task = sporTasks[Math.floor(Math.random() * sporTasks.length)];
    document.getElementById('question').innerHTML = `**SPOR:** ${task.q}`;
    return task.a;
}

function createYazilimTask() {
    const task = yazilimTasks[Math.floor(Math.random() * yazilimTasks.length)];
    document.getElementById('question').innerHTML = `**YAZILIM:** ${task.q}`;
    return task.a;
}

function createGeneralTask() {
    const task = generalTasks[Math.floor(Math.random() * generalTasks.length)];
    document.getElementById('question').innerHTML = `**GENEL KÜLTÜR:** ${task.q}`;
    return task.a;
}

function createHafizaTask() {
    const word = hafizaWords[Math.floor(Math.random() * hafizaWords.length)];
    document.getElementById('question').innerHTML = `**HAFIZA:** Bu kelimeyi (3 saniye) hafızana al: [${word}]. Sonra buraya yaz.`;
    
    // 3 saniye sonra kelimeyi kaldır
    setTimeout(() => {
        document.getElementById('question').innerHTML = `**HAFIZA:** Hangi kelimeyi görmüştün?`;
    }, 3000);
    return word;
}

function createDilTask() {
    const task = dilTasks[Math.floor(Math.random() * dilTasks.length)];
    document.getElementById('question').innerHTML = `**DİL BİLGİSİ:** ${task.q}`;
    return task.a;
}

// Genel görev üretme fonksiyonu
function generateTask(category) {
    document.getElementById('answer').value = ''; 
    switch (category) {
        case 'matematik':
            correctAnswer = createMathTask();
            break;
        case 'spor':
            correctAnswer = createSporTask();
            break;
        case 'yazilim':
            correctAnswer = createYazilimTask();
            break;
        case 'genelkultur':
            correctAnswer = createGeneralTask();
            break;
        case 'hafiza':
            correctAnswer = createHafizaTask();
            break;
        case 'dil':
            correctAnswer = createDilTask();
            break;
        default:
            correctAnswer = createMathTask();
            break;
    }
}

// --- ALARM FONKSİYONLARI ---

function updateCountdownDisplay() {
    const h = Math.floor(remainingTime / 3600);
    const m = Math.floor((remainingTime % 3600) / 60);
    const s = remainingTime % 60;
    
    let timeString = '';
    if (h > 0) { timeString += `${String(h).padStart(2, '0')}:`; }
    timeString += `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    
    countdownDisplay.innerHTML = timeString;
    
    if (remainingTime <= 0) {
        clearInterval(countdownInterval);
        startRinging();
    } else {
        remainingTime--;
    }
}

function setAlarm() {
    selectedCategory = document.getElementById('category').value;
    
    const h = parseInt(hourInput.value) || 0;
    const m = parseInt(minuteInput.value) || 0;
    const s = parseInt(secondInput.value) || 0;

    remainingTime = (h * 3600) + (m * 60) + s;

    if (remainingTime <= 0) {
        document.getElementById('alarm-status').innerHTML = 'Lütfen en az 1 saniyelik bir süre girin!';
        document.getElementById('alarm-status').style.color = '#e74c3c';
        return;
    }

    document.getElementById('alarm-status').innerHTML = `${selectedCategory} alarmı kuruldu! Başlıyor...`;
    document.getElementById('alarm-status').style.color = '#27ae60';
    document.getElementById('message').innerHTML = '';
    document.getElementById('alarm-setup').style.display = 'none';

    countdownDisplay.style.display = 'block';
    updateCountdownDisplay();
    countdownInterval = setInterval(updateCountdownDisplay, 1000);
}

function startRinging() {
    countdownDisplay.style.display = 'none'; 
    document.body.style.backgroundColor = '#fae1e1'; 
    document.getElementById('alarm-ringing').style.display = 'block';
    document.getElementById('alarm-status').style.display = 'none';
    
    updateSnoozeInfo();
    generateTask(selectedCategory);
    
    alarmAudio.play().catch(error => {
         console.log("Ses oynatılamadı.");
    });

    alarmInterval = setInterval(() => {
        // Alarm çalarken arka planı yanıp söndürme efekti
        document.body.style.backgroundColor = document.body.style.backgroundColor === 'rgb(250, 225, 225)' ? '#e74c3c' : '#fae1e1';
    }, 500); 
}

function stopAlarm() {
    clearInterval(alarmInterval); 
    alarmAudio.pause();         
    alarmAudio.currentTime = 0;  
    
    document.body.style.backgroundColor = '#f0f4f8';
    document.getElementById('alarm-ringing').style.display = 'none';
    document.getElementById('alarm-status').innerHTML = 'Shadow Alarm Kapatıldı. İyi Günler!';
    document.getElementById('alarm-status').style.display = 'block';
    document.getElementById('alarm-status').style.color = '#27ae60';
    document.getElementById('alarm-setup').style.display = 'block';
    
    snoozeCount = 3; 
    updateSnoozeInfo();
}

function checkTask() {
    const userAnswer = document.getElementById('answer').value.trim();
    
    if (userAnswer.toLowerCase() === correctAnswer.toLowerCase()) {
        document.getElementById('message').innerHTML = '✅ GÖREV BAŞARILI! Uyanma Zamanı.';
        setTimeout(stopAlarm, 1000);
    } else {
        document.getElementById('message').innerHTML = '❌ YANLIŞ! Tekrar dene veya ertele.';
        generateTask(selectedCategory); // Yanlış cevapta yeni bir görev üretebilir
    }
}

function updateSnoozeInfo() {
    document.getElementById('snooze-info').innerHTML = `Kalan Hak: ${snoozeCount}/3`;
    if (snoozeCount === 0) {
        document.getElementById('snooze-button').disabled = true;
        document.getElementById('snooze-button').innerHTML = 'Erteleme Hakkı Bitti';
    } else {
        document.getElementById('snooze-button').disabled = false;
    }
}

function snoozeAlarm() {
    if (snoozeCount > 0) {
        snoozeCount--;
        updateSnoozeInfo();
        document.getElementById('message').innerHTML = '💤 5 saniye (simülasyon) dinlenme...';
        
        clearInterval(alarmInterval); 
        alarmAudio.pause();
        
        document.getElementById('alarm-ringing').style.display = 'none';
        document.body.style.backgroundColor = '#f0f4f8';
        
        // 5 saniye (gerçekte 5 dakika) sonra tekrar çal
        setTimeout(() => {
            document.getElementById('message').innerHTML = 'Shadow Alarm tekrar çalıyor!';
            startRinging();
        }, 5000); 
    }
}

// Sayfa yüklendiğinde başlatılacaklar
document.addEventListener('DOMContentLoaded', () => {
    countdownDisplay.style.display = 'none';
    updateSnoozeInfo();
    updateTimeMessage(); 
});

// Fonksiyonları global kapsamda tutmak için pencereye ekleyelim (HTML'deki onclick kullanımı için gerekli)
window.setAlarm = setAlarm;
window.checkTask = checkTask;
window.snoozeAlarm = snoozeAlarm;