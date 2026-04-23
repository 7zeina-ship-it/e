// بيانات الأسئلة
var quizData = [
    {
        q: "من هو الملك الذي وضع أول قانون مدون في بابل؟",
        options: ["نبوخذ نصر", "حمورابي", "سرجون الأكدي"],
        correct: 1
    },
    {
        q: "ما هي الحضارة التي اشتهرت ببناء الزقورات؟",
        options: ["السومرية", "الفينيقية", "الرومانية"],
        correct: 0
    },
    {
        q: "أين توجد بوابة عشتار الأصلية حالياً؟",
        options: ["بغداد", "باريس", "برلين"],
        correct: 2
    },
    {
        q: "ما هو الاسم القديم لمدينة الموصل التي كانت عاصمة الآشوريين؟",
        options: ["بابل", "نينوى", "أور"],
        correct: 1
    },
    {
        q: "من هو الملك السومري صاحب أقدم ملحمة أدبية في التاريخ؟",
        options: ["جلجامش", "إيتانا", "لوجال باندا"],
        correct: 0
    },
    {
        q: "ماذا يسمى المعبد المدرج الذي اشتهرت به حضارات العراق؟",
        options: ["الأهرامات", "الزقورة", "المسلة"],
        correct: 1
    },
    {
        q: "أي حضارة ابتكرت نظام تقسيم الوقت (الساعة 60 دقيقة)؟",
        options: ["الآشورية", "الأكدية", "السومرية"],
        correct: 2
    },
    {
        q: "في أي مدينة عراقية قديمة اكتُشفت أول عجلة في التاريخ؟",
        options: ["أور", "الوركاء", "بابل"],
        correct: 0
    },
    {
        q: "من هو الملك الذي بنى الجنائن المعلقة في بابل؟",
        options: ["نبوخذ نصر الثاني", "حمورابي", "آشور بانيبال"],
        correct: 0
    },
    {
        q: "ما هو الرمز الذي يمثل الحماية والقوة في القصور الآشورية؟",
        options: ["أسد بابل", "الثور المجنح (لاماسو)", "نسر آشور"],
        correct: 1
    },
    {
        q: "ما هي المادة التي كان السومريون يكتبون عليها؟",
        options: ["ورق البردي", "الألواح الطينية", "الجلود"],
        correct: 1
    },
    {
        q: "من هو مؤسس أول إمبراطورية في التاريخ (الإمبراطورية الأكدية)؟",
        options: ["سرجون الأكدي", "نرام سين", "شروكين"],
        correct: 0
    },
    {
        q: "بأي لغة كُتبت مسلة حمورابي؟",
        options: ["باللغة العربية", "بالخط المسماري", "بالهيروغليفية"],
        correct: 1
    }
];

var currentIndex = 0;
var score = 0;

function loadNextQuestion() {
    var questionText = document.getElementById('question-text');
    var optionsBox = document.getElementById('options-box');
    var actionBtn = document.getElementById('action-btn');


    if (actionBtn) actionBtn.style.display = 'none';

    if (currentIndex < quizData.length) {
        var currentQ = quizData[currentIndex];
        questionText.innerText = (currentIndex + 1) + ". " + currentQ.q;
        optionsBox.innerHTML = '';

        currentQ.options.forEach(function(opt, i) {
            var button = document.createElement('button');
            button.innerText = opt;
            button.className = 'sub-card';
            button.style.width = '100%';
            button.style.marginBottom = '10px';
            button.style.cursor = 'pointer';

            button.onclick = function() {
                checkSelection(i);
            };

            optionsBox.appendChild(button);
        });

    } else {
        showFinalResult();
    }
}

function checkSelection(selected) {

    
    var buttons = document.querySelectorAll('#options-box button');
    buttons.forEach(btn => btn.disabled = true);

    if (selected === quizData[currentIndex].correct) {
        score++;
    }

    currentIndex++;


    setTimeout(loadNextQuestion, 500);
}

function showFinalResult() {
    var container = document.getElementById('quiz-container');
    var rank;

    if (score === quizData.length) {
        rank = "خبير بالحضارات 🏆";
    } else if (score >= 5) {
        rank = "ممتاز 👏";
    } else {
        rank = "حاول مرة ثانية ";
    }

    container.innerHTML =
        '<div style="text-align: center; padding: 20px;">' +
            '<h3 style="color: #FFD700; font-size: 1.8rem;">انتهى التحدي!</h3>' +
            '<p style="font-size: 1.3rem; color: white;" نتيجتك: ' + score + ' من ' + quizData.length + '</p>' +
            '<p style="color: #d4af37;">' + rank + '</p>' +
            '<br>' +
            '<button class="btn" onclick="location.reload()">إعادة الاختبار</button>' +
        '</div>';
}
function toggleMainCard(btn) {
    const details = btn.parentElement.nextElementSibling;
    details.classList.toggle('open');
    
    
    if (!btn.dataset.originalText) {
        btn.dataset.originalText = btn.innerHTML;
    }

    if (details.classList.contains('open')) {
       
        btn.innerHTML = "إغلاق التفاصيل ▲";
    } else {
        
        btn.innerHTML = btn.dataset.originalText;
    }
}

function openGallery() {
    const mainView = document.getElementById('main-view');
    const galleryView = document.getElementById('gallery-view');
    
   
    mainView.style.opacity = '0';
    
    setTimeout(() => {
        mainView.style.display = 'none';
        galleryView.style.display = 'block';
        
       
        setTimeout(() => {
            galleryView.style.opacity = '1';
        }, 50);
        
    }, 500); 
}

function closeGallery() {
    const mainView = document.getElementById('main-view');
    const galleryView = document.getElementById('gallery-view');
    
   
    galleryView.style.opacity = '0';
    
    setTimeout(() => {
        galleryView.style.display = 'none';
        mainView.style.display = 'block';
        
        setTimeout(() => {
            mainView.style.opacity = '1';
        }, 50);
        
    }, 500);
}
