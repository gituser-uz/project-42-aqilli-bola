// Demo mavzular
const topics = [
    {subject: "Matematika", class: 1, topic: "Qo‘shish"},
    {subject: "Ona tili", class: 2, topic: "So‘zlar"},
    {subject: "Matematika", class: 3, topic: "Ko‘paytirish"}
];

let currentUser = null;

// Bosqichlar
const firstStep = document.getElementById('firstStep');
const loginStep = document.getElementById('loginStep');
const testStep = document.getElementById('testStep');

// 1-BOSQICH: Ro'yxatdan o'tish
document.getElementById('goLoginBtn').addEventListener('click', ()=>{
    const name = document.getElementById('userName').value.trim();
    const cls = document.getElementById('userClass').value;
    if(!name) { alert("Ismingizni kiriting!"); return; }
    currentUser = {name, class: cls, status:"Bepul"};
    firstStep.style.display="none";
    loginStep.style.display="block";
});

// 2-BOSQICH: Login + Parol
document.getElementById('loginBtn').addEventListener('click', ()=>{
    const login = document.getElementById('loginUser').value.trim();
    const pass = document.getElementById('loginPass').value.trim();
    if(login==="" || pass==="") { alert("Login va parol kiriting!"); return; }
    // Demo: hamma foydalanuvchilar shu login bilan o‘tadi
    loginStep.style.display="none";
    testStep.style.display="block";
    renderTopics();
});

// 3-BOSQICH: Test va mavzular
const container = document.getElementById('topicsContainer');
function renderTopics(){
    container.innerHTML="";
    topics.forEach(t=>{
        const div = document.createElement('div');
        div.className='topicCard';
        div.innerHTML=`<h3>${t.subject} (${t.class}-sinf)</h3><p>${t.topic}</p>`;
        container.appendChild(div);
    });
}

// Premium tugmasi
document.getElementById('premiumBtn').addEventListener('click', ()=>{
    currentUser.status="Premium";
    alert(currentUser.name + " Premiumga aylanadi!");
});


