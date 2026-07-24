// مسكنا العناصر
const Filterbutton = document.querySelectorAll('.cat-btn');
const Menucard = document.querySelectorAll('.menu-card');
// حدث(clickع الزرار)
Filterbutton.forEach(button => {
    button.addEventListener('click', () => {
        // نشيل ال(active) ونضيفه للزر الجديد

        Filterbutton.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        // القيمه بتاعت الفلتر جوا متغير 
        const Filtervalue = button.getAttribute('data-filter');
        // عمنا لووب ع الكاتيجوري وتحكمنا ف العرض بتاعها

        Menucard.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            if (Filtervalue === 'all' || cardCategory === Filtervalue) {
                card.style.display = 'flex';
            }
            else {
                card.style.display = 'none';
            }
        })


    })
})
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
    // بينمع الريلود
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // رسالة تم ارسال رسالتك
        const nameInput = contactForm.querySelector('input[type="text"]').value;
        alert(`شكرًا لك يا " ${nameInput}" تم استلام رسالتك بنجاح وسنتواصل معك قريباً.`);
        contactForm.reset();
    });
}
const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');

        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Close navigation menu when a link is clicked
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });