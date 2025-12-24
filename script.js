// Teachers data
const teachers = [
    { id: 1, name: "Abdukarimova Laylo Axmedovna", subject: "Ingliz tili", votes: 0, photo: "http://static.photos/education/200x200/1" },
    { id: 2, name: "Abjapparova Guljamal Bakirovna", subject: "Matematika", votes: 0, photo: "http://static.photos/education/200x200/2" },
    { id: 3, name: "Abjapparova Uljan Bakirovna", subject: "Boshlang'ich sinf", votes: 0, photo: "http://static.photos/education/200x200/3" },
    { id: 4, name: "Alimqulova Lobar Yandashovna", subject: "Texnologiya", votes: 0, photo: "http://static.photos/education/200x200/4" },
    { id: 5, name: "Aripova Dilbar Seyitjappar qizi", subject: "Biologiya", votes: 0, photo: "http://static.photos/education/200x200/5" },
    { id: 6, name: "Axmedova Ra'no Asanovna", subject: "Boshlang'ich sinf", votes: 0, photo: "http://static.photos/education/200x200/6" },
    { id: 7, name: "Begimova Nurxon Yerkinovna", subject: "Geografiya", votes: 0, photo: "http://static.photos/education/200x200/7" },
    { id: 8, name: "Beymenova Sholpan Shuxratovna", subject: "Ona tili va adabiyot", votes: 0, photo: "http://static.photos/education/200x200/8" },
    { id: 9, name: "Dexqonboyeva Madinabonu Tolibjon qizi", subject: "Jismoniy tarbiya", votes: 0, photo: "http://static.photos/education/200x200/9" },
    { id: 10, name: "Djumadilova Ayjamal Yerkeevna", subject: "Fizika", votes: 0, photo: "http://static.photos/education/200x200/10" },
    { id: 11, name: "Ilesova Gulaysha Orazgeldiyevna", subject: "Rus tili", votes: 0, photo: "http://static.photos/education/200x200/11" },
    { id: 12, name: "Imankulova Gulmira Shutbay qizi", subject: "Matematika", votes: 0, photo: "http://static.photos/education/200x200/12" },
    { id: 13, name: "Irgabayeva Uldarxan Muratovna", subject: "Matematika", votes: 0, photo: "http://static.photos/education/200x200/13" },
    { id: 14, name: "Turgunbayeva Aliya Aldjanovna", subject: "Boshlang'ich sinf", votes: 0, photo: "http://static.photos/education/200x200/14" },
    { id: 15, name: "Isatova Laura Baxtiyar qizi", subject: "Boshlang'ich sinf", votes: 0, photo: "http://static.photos/education/200x200/15" },
    { id: 16, name: "Jalolova Ra'no Mirvaliyevna", subject: "Boshlang'ich sinf", votes: 0, photo: "http://static.photos/education/200x200/16" },
    { id: 17, name: "Jumaboyeva Saida Sobirjon qizi", subject: "Rus tili", votes: 0, photo: "http://static.photos/education/200x200/17" },
    { id: 18, name: "Jumanava Guliston Jumadilla qizi", subject: "Informatika", votes: 0, photo: "http://static.photos/education/200x200/18" },
    { id: 19, name: "Junusova Zuxra Yermekovna", subject: "Rus tili", votes: 0, photo: "http://static.photos/education/200x200/19" },
    { id: 20, name: "Mambetova Altinay Muxtarovna", subject: "Biologiya", votes: 0, photo: "http://static.photos/education/200x200/20" },
    { id: 21, name: "Maulenov Aziz Aldiarivich", subject: "Texnologiya", votes: 0, photo: "http://static.photos/education/200x200/21" },
    { id: 22, name: "Mirjamolov Abdusamad Abduxamitovich", subject: "Kimyo", votes: 0, photo: "http://static.photos/education/200x200/22" },
    { id: 23, name: "Mirjamolova Sanobar Abduraximovna", subject: "Matematika", votes: 0, photo: "http://static.photos/education/200x200/23" },
    { id: 24, name: "Mirzakulov Daulet Sattorovich", subject: "Geografiya", votes: 0, photo: "http://static.photos/education/200x200/24" },
    { id: 25, name: "Moyliyev Baxtiyor Sadullayevich", subject: "Tarix", votes: 0, photo: "http://static.photos/education/200x200/25" }
];

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadTeachers();
    loadResults();
    
    // Check if user has already voted
    if (localStorage.getItem('hasVoted')) {
        disableAllVoteButtons();
    }
});

// Load teachers to the grid
function loadTeachers() {
    const grid = document.getElementById('teachers-grid');
    grid.innerHTML = '';

    teachers.forEach(teacher => {
        const card = document.createElement('div');
        card.className = 'teacher-card bg-white rounded-lg shadow-md overflow-hidden border border-gray-200';
        card.innerHTML = `
            <div class="p-4">
                <div class="flex items-center mb-4">
                    <img src="${teacher.photo}" alt="${teacher.name}" class="w-16 h-16 rounded-full object-cover border-2 border-gold-500">
                    <div class="ml-4">
                        <h4 class="font-bold text-gray-800">${teacher.name}</h4>
                        <p class="text-sm text-gray-600">${teacher.subject}</p>
                    </div>
                </div>
                <div class="flex justify-center">
                    <button onclick="voteForTeacher(${teacher.id})" 
                            class="vote-btn bg-royal-500 hover:bg-royal-600 text-white font-medium py-2 px-4 rounded-full transition-all">
                        <i data-feather="thumbs-up" class="mr-2"></i>Ovoz berish
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    feather.replace();
}

// Vote for a teacher
function voteForTeacher(teacherId) {
    if (localStorage.getItem('hasVoted')) {
        alert("Siz allaqachon ovoz bergansiz! Har bir foydalanuvchi faqat bir marta ovoz bera oladi.");
        return;
    }

    const teacher = teachers.find(t => t.id === teacherId);
    if (teacher) {
        teacher.votes++;
        localStorage.setItem('hasVoted', 'true');
        disableAllVoteButtons();
        loadResults();
        
        // Show success message
        alert(`Tabriklaymiz! Siz ${teacher.name}ga ovoz berdingiz.`);
    }
}

// Disable all vote buttons
function disableAllVoteButtons() {
    document.querySelectorAll('.vote-btn').forEach(btn => {
        btn.disabled = true;
        btn.innerHTML = '<i data-feather="check" class="mr-2"></i>Ovoz berilgan';
        btn.classList.remove('bg-royal-500', 'hover:bg-royal-600');
        btn.classList.add('bg-gray-400', 'cursor-not-allowed');
        feather.replace();
    });
}

// Load results
function loadResults() {
    const container = document.getElementById('results-container');
    container.innerHTML = '';
    
    // Sort teachers by votes
    const sortedTeachers = [...teachers].sort((a, b) => b.votes - a.votes);
    
    // Calculate total votes
    const totalVotes = sortedTeachers.reduce((sum, teacher) => sum + teacher.votes, 0);
    
    sortedTeachers.forEach(teacher => {
        if (teacher.votes === 0 && totalVotes > 0) return;
        
        const percentage = totalVotes > 0 ? Math.round((teacher.votes / totalVotes) * 100) : 0;
        
        const resultItem = document.createElement('div');
        resultItem.className = 'mb-4';
        resultItem.innerHTML = `
            <div class="flex justify-between items-center mb-1">
                <span class="font-medium text-gray-800">${teacher.name}</span>
                <span class="text-sm font-semibold text-royal-600">${percentage}% (${teacher.votes} ovoz)</span>
            </div>
            <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div class="progress-bar bg-gold-500" style="width: ${percentage}%"></div>
            </div>
        `;
        container.appendChild(resultItem);
    });
    
    if (totalVotes === 0) {
        container.innerHTML = '<p class="text-center text-gray-500">Hozircha hech qanday ovoz berilmagan.</p>';
    }
}

