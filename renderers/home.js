// loading the logged-in user profile when the page loads
// and displaying a success message
addEventListener('load', async () => {
    const profile = await window.electronAPI.getProfile(); // retrieve the user info
    document.getElementById('picture').src = profile.picture;
    document.getElementById('name').innerText = profile.name;
    document.getElementById('success').innerText = 'You successfully used OpenID Connect and OAuth 2.0 to authenticate.';
});

document.getElementById('logout').onclick = () => {
    window.electronAPI.logOut();
};

document.getElementById('secured-request').onclick = async () => {
    try {
        const response = await window.electronAPI.getPrivateData();
        const messageJumbotron = document.getElementById('message');
        console.log(response);
        messageJumbotron.innerText = JSON.stringify(response);
        messageJumbotron.style.display = 'block';
    } catch (error) {
        console.error('Error connecting to te API: ' + error);
    }
};