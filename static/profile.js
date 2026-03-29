function initProfile() {
    window.openProfile = openProfile;
    window.closeProfile = closeProfile;
}

function openProfile() {
    const modal = document.getElementById('profile-modal');
    const content = document.getElementById('profile-content');

    content.innerHTML = `
        <div class="px-8 py-6 border-b flex items-center justify-between">
            <h2 class="text-2xl font-semibold">Edit Profile</h2>
            <button onclick="closeProfile()" class="text-3xl">×</button>
        </div>
        <div class="p-8 space-y-6">
            <input id="edit-name" value="${currentUser.name || ''}" placeholder="Full Name" class="w-full rounded-3xl px-6 py-5 border">
            <input id="edit-roll" value="${currentUser.roll_number || ''}" placeholder="Roll Number" class="w-full rounded-3xl px-6 py-5 border">
            <input id="edit-branch" value="${currentUser.branch || ''}" placeholder="Branch" class="w-full rounded-3xl px-6 py-5 border">
            <input id="edit-year" value="${currentUser.year || ''}" placeholder="Year" class="w-full rounded-3xl px-6 py-5 border">
            
            <button onclick="saveProfile()" class="w-full py-6 bg-gradient-to-r from-cyan-400 to-violet-500 text-white rounded-3xl font-semibold">Save Changes</button>
        </div>
    `;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function saveProfile() {
    currentUser.name = document.getElementById('edit-name').value;
    currentUser.roll_number = document.getElementById('edit-roll').value;
    currentUser.branch = document.getElementById('edit-branch').value;
    currentUser.year = document.getElementById('edit-year').value;

    // Save to localStorage
    localStorage.setItem('campuscare_user', JSON.stringify(currentUser));

    // Update MySQL via backend
    fetch('http://localhost:5000/api/update-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentUser)
    }).then(() => {
        loadUserData();           // Refresh all pages
        closeProfile();
        alert('✅ Profile updated successfully!');
    });
}

function closeProfile() {
    const modal = document.getElementById('profile-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}