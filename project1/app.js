const courses = [
    { title: "Full-Stack Web Development", category: "development", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" },
    { title: "UI/UX Design Masterclass", category: "design", image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80" },
    { title: "Digital Marketing Strategy", category: "business", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80" },
    { title: "Advanced React Patterns", category: "development", image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&w=600&q=80" },
    { title: "Business Leadership Fundamentals", category: "business", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=600&q=80" },
    { title: "Mobile App Design Pro", category: "design", image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80" }
];

document.addEventListener('DOMContentLoaded', () => {
    const courseGrid = document.getElementById('courseGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderCourses(filter = 'all') {
        if (!courseGrid) return;
        
        courseGrid.innerHTML = '';
        const filtered = filter === 'all' ? courses : courses.filter(c => c.category === filter);
        
        filtered.forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            card.innerHTML = `
                <img src="${course.image}" alt="${course.title}" class="course-image">
                <div class="course-content">
                    <span class="course-tag">${course.category}</span>
                    <h3 class="course-title">${course.title}</h3>
                    <a href="#" style="color: #38bdf8; text-decoration: none; font-weight: 500;">Learn More →</a>
                </div>
            `;
            courseGrid.appendChild(card);
        });
    }

    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                renderCourses(e.target.dataset.filter);
            });
        });
    }

    // Initial render
    renderCourses();
});
