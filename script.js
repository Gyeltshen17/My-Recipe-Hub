let isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';


let users = JSON.parse(localStorage.getItem('recipeUsers') || '[]');


const fullRecipes = [
    { title: "Ema Datshi", category: "Dinner", difficulty: "Medium", description: "Iconic Bhutanese chili & cheese stew, creamy and spicy comfort.", img: "ema.png" },
    { title: "Suja Butter Tea", category: "Breakfast", difficulty: "Easy", description: "Traditional Himalayan butter tea, warming and energizing.", img: "suja.png" },
    { title: "Kewa Datshi", category: "Lunch", difficulty: "Medium", description: "Potato & cheese stew, Bhutanese classic with subtle spice.", img: "kewa.png" },
    { title: "Shakam Ema Datshi", category: "Dinner", difficulty: "Hard", description: "Beef jerky cooked with chili & cheese, bold flavor.", img: "shakam.png" },
    { title: "Jasha Maroo", category: "Lunch", difficulty: "Medium", description: "Bhutanese spiced chicken stew with ginger & herbs.", img: "jasha.png" },
    { title: "Goen Hogay", category: "Lunch", difficulty: "Easy", description: "Refreshing cucumber & chili salad, perfect side dish.", img: "goen.png" }
];

let favorites = JSON.parse(localStorage.getItem('recipeFavorites') || '[]');

function saveFavorites() { 
    localStorage.setItem('recipeFavorites', JSON.stringify(favorites)); 
}

function saveUsers() {
    localStorage.setItem('recipeUsers', JSON.stringify(users));
}


function showAuthForm(formType) {
    const loginContainer = document.getElementById('login-form-container');
    const signupContainer = document.getElementById('signup-form-container');
    const forgotContainer = document.getElementById('forgot-form-container');
    
    loginContainer.classList.add('hidden');
    signupContainer.classList.add('hidden');
    forgotContainer.classList.add('hidden');
    
    if (formType === 'login') {
        loginContainer.classList.remove('hidden');
    } else if (formType === 'signup') {
        signupContainer.classList.remove('hidden');
    } else if (formType === 'forgot') {
        forgotContainer.classList.remove('hidden');
    }
}

function handleSignup(name, email, password, confirmPassword) {
    if (!name || !email || !password) {
        alert('Please fill in all fields');
        return false;
    }
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return false;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long');
        return false;
    }
    
    
    if (users.find(u => u.email === email)) {
        alert('User already exists with this email. Please login.');
        return false;
    }
    
    users.push({
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toISOString()
    });
    saveUsers();
    
    alert('Account created successfully! Please login.');
    showAuthForm('login');
    return true;
}

function handleLogin(email, password) {
    if (!email || !password) {
        alert('Please enter email and password');
        return false;
    }
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        isLoggedIn = true;
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('currentUser', JSON.stringify({ name: user.name, email: user.email }));
        updateUIBasedOnAuth();
        alert(` Welcome back, ${user.name}!`);
        showPage('home');
        renderHome();
        return true;
    } else {
        
        if (users.length === 0 && email && password) {
            
            isLoggedIn = true;
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('currentUser', JSON.stringify({ name: 'Guest', email: email }));
            updateUIBasedOnAuth();
            alert(' Welcome to Recipes Hub! (Demo login)');
            showPage('home');
            renderHome();
            return true;
        }
        alert('Invalid email or password. Please try again or sign up.');
        return false;
    }
}


function handleForgotPassword(email) {
    if (!email) {
        alert('Please enter your email address');
        return;
    }
    
    const user = users.find(u => u.email === email);
    
    if (user) {
        
        alert(`Password reset link sent to ${email}\n\nDemo mode - Your password is: ${user.password}\nPlease check console for demo reset.`);
        console.log(`Password reset for ${email}: ${user.password}`);
    } else {
        
        alert(`If an account exists with ${email}, you will receive a password reset link.\n\n(Demo mode - no email actually sent)`);
    }
    
    showAuthForm('login');
}

function updateUIBasedOnAuth() {
    const loginLinks = document.querySelectorAll('.auth-login');
    const logoutLinks = document.querySelectorAll('.auth-logout');
    const favoritesLinks = document.querySelectorAll('.logged-in-only');
    
    if (isLoggedIn) {
        loginLinks.forEach(link => link.style.display = 'none');
        logoutLinks.forEach(link => link.style.display = 'flex');
        favoritesLinks.forEach(link => link.style.display = 'flex');
    } else {
        loginLinks.forEach(link => link.style.display = 'flex');
        logoutLinks.forEach(link => link.style.display = 'none');
        favoritesLinks.forEach(link => link.style.display = 'none');
        const favoritesPage = document.getElementById('favorites-page');
        if (favoritesPage && !favoritesPage.classList.contains('hidden')) {
            showPage('home');
        }
    }
}

function createRecipeCard(recipe) {
    const fav = favorites.includes(recipe.title);
    return `<div class="recipe-card p-4 flex flex-col">
                <img src="${recipe.img}" class="h-48 w-full object-cover rounded-xl" loading="lazy" onerror="this.src='https://placehold.co/600x400/fefaf5/c2410c?text=No+Image'">
                <div class="mt-3 flex gap-2">
                    <span class="text-xs px-2 py-1 bg-orange-100 text-primary rounded-full">${recipe.category}</span>
                    <span class="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded-full">${recipe.difficulty}</span>
                </div>
                <h3 class="font-bold text-lg mt-2 text-gray-800 dark:text-white">${recipe.title}</h3>
                <p class="text-gray-500 text-sm mt-1 flex-1">${recipe.description}</p>
                <div class="flex gap-2 mt-4">
                    <button class="view-recipe flex-1 py-2 border border-gray-300 dark:border-gray-600 rounded-xl text-sm">View</button>
                    <button class="fav-recipe flex-1 py-2 rounded-xl text-sm font-medium ${fav ? 'bg-primary text-white' : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}" data-title="${recipe.title}">${fav ? ' Favorited' : ' Favorite'}</button>
                </div>
            </div>`;
}

function renderHome() { 
    const grid = document.getElementById('home-recipes-grid');
    if(grid) grid.innerHTML = fullRecipes.slice(0,3).map(r => createRecipeCard(r)).join('');
    attachCardEvents();
}

function renderRecipes(filter = 'all', term = '') {
    const grid = document.getElementById('recipes-grid');
    let filtered = fullRecipes.filter(r => (filter === 'all' || r.category === filter) && (r.title.toLowerCase().includes(term.toLowerCase()) || r.description.toLowerCase().includes(term.toLowerCase())));
    grid.innerHTML = filtered.map(r => createRecipeCard(r)).join('');
    attachCardEvents();
}

function renderFavorites() {
    if (!isLoggedIn) {
        showPage('home');
        return;
    }
    const grid = document.getElementById('favorites-grid');
    const favRecipes = fullRecipes.filter(r => favorites.includes(r.title));
    if (favRecipes.length === 0) { 
        document.getElementById('no-favorites-msg')?.classList.remove('hidden'); 
        grid.innerHTML = ''; 
    } else { 
        document.getElementById('no-favorites-msg')?.classList.add('hidden'); 
        grid.innerHTML = favRecipes.map(r => createRecipeCard(r)).join(''); 
    }
    attachCardEvents();
}

function attachCardEvents() {
    document.querySelectorAll('.view-recipe').forEach(btn => btn.onclick = () => alert(' Full recipe details coming soon!'));
    document.querySelectorAll('.fav-recipe').forEach(btn => {
        btn.onclick = (e) => {
            e.stopPropagation();
            if (!isLoggedIn) {
                alert('Please login to save favorites!');
                showPage('login');
                return;
            }
            const title = btn.getAttribute('data-title');
            if (favorites.includes(title)) { 
                favorites = favorites.filter(t => t !== title); 
                btn.textContent = ' Favorite'; 
                btn.classList.remove('bg-primary', 'text-white'); 
                btn.classList.add('bg-gray-100', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-200'); 
            } else { 
                favorites.push(title); 
                btn.textContent = ' Favorited'; 
                btn.classList.add('bg-primary', 'text-white'); 
                btn.classList.remove('bg-gray-100', 'dark:bg-gray-700', 'text-gray-700', 'dark:text-gray-200'); 
            }
            saveFavorites(); 
            renderFavorites(); 
            const activePage = document.querySelector('.page-content:not(.hidden)')?.id;
            if (activePage === 'recipes-page') { 
                const activeFilter = document.querySelector('.filter-chip.active')?.dataset.filter || 'all'; 
                const searchVal = document.getElementById('recipe-search')?.value || ''; 
                renderRecipes(activeFilter, searchVal); 
            } else if (activePage === 'home-page') renderHome();
        };
    });
}

function showPage(pageId) {
    document.querySelectorAll('.page-content').forEach(p => p.classList.add('hidden'));
    document.getElementById(`${pageId}-page`)?.classList.remove('hidden');
    document.querySelectorAll('.nav-link').forEach(link => link.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-link[data-nav="${pageId}"]`);
    if (activeNav) activeNav.classList.add('active');
    if (pageId === 'home') renderHome();
    if (pageId === 'recipes') { 
        renderRecipes('all', ''); 
        initFiltersAndSearch(); 
    }
    if (pageId === 'favorites') renderFavorites();
    if (pageId === 'login') {
        showAuthForm('login');
    }
    window.scrollTo(0, 0);
    const mobileNav = document.getElementById('navLinks');
    if (mobileNav && mobileNav.classList.contains('mobile-open')) {
        mobileNav.classList.remove('mobile-open');
    }
}

function initFiltersAndSearch() {
    const btns = document.querySelectorAll('#recipes-page .filter-chip');
    btns.forEach(btn => {
        btn.onclick = () => { 
            btns.forEach(b => b.classList.remove('active')); 
            btn.classList.add('active'); 
            const searchVal = document.getElementById('recipe-search')?.value || ''; 
            renderRecipes(btn.dataset.filter, searchVal); 
        };
        if (btn.dataset.filter === 'all') btn.classList.add('active');
    });
    const searchInput = document.getElementById('recipe-search');
    if (searchInput) {
        searchInput.oninput = () => { 
            const active = document.querySelector('#recipes-page .filter-chip.active'); 
            const cat = active ? active.dataset.filter : 'all'; 
            renderRecipes(cat, searchInput.value); 
        };
    }
}

function handleLogout() { 
    isLoggedIn = false;
    localStorage.setItem('isLoggedIn', 'false');
    localStorage.removeItem('currentUser');
    favorites = [];
    saveFavorites();
    updateUIBasedOnAuth();
    alert(' Logged out successfully.');
    showPage('home');
    renderHome();
}

function initDarkMode() {
    const isDark = localStorage.getItem('theme') === 'dark';
    if (isDark) document.documentElement.classList.add('dark');
    const toggleBtn = document.getElementById('darkModeToggle');
    toggleBtn?.addEventListener('click', () => {
        if (document.documentElement.classList.contains('dark')) { 
            document.documentElement.classList.remove('dark'); 
            localStorage.setItem('theme', 'light');
        } else { 
            document.documentElement.classList.add('dark'); 
            localStorage.setItem('theme', 'dark');
        }
    });
}

function initMobileMenu() {
    const menuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
        });
    }
}

document.getElementById('contactForm')?.addEventListener('submit', (e) => { 
    e.preventDefault(); 
    const fb = document.getElementById('form-feedback'); 
    fb.textContent = ' Message sent! We\'ll reply soon.'; 
    fb.classList.remove('hidden'); 
    e.target.reset(); 
    setTimeout(() => fb.classList.add('hidden'), 3000); 
});

document.getElementById('loginForm')?.addEventListener('submit', (e) => { 
    e.preventDefault(); 
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    handleLogin(email, password);
});

document.getElementById('signupForm')?.addEventListener('submit', (e) => { 
    e.preventDefault(); 
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('signupConfirmPassword').value;
    handleSignup(name, email, password, confirmPassword);
});

document.getElementById('forgotForm')?.addEventListener('submit', (e) => { 
    e.preventDefault(); 
    const email = document.getElementById('forgotEmail').value;
    handleForgotPassword(email);
});

document.addEventListener('DOMContentLoaded', () => { 
    initDarkMode(); 
    initMobileMenu();
    updateUIBasedOnAuth();
    showPage('home'); 
    renderHome(); 
});

window.showPage = showPage; 
window.handleLogout = handleLogout;
window.showAuthForm = showAuthForm;