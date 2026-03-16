'use strict'

const button = document.getElementById('githubsearch');
const input = document.getElementById('githubusername');
const resultsDiv = document.getElementById('githubviewer');
const errorDiv = document.getElementById('nogithubuserfound')

button.addEventListener('click', function () {
    const username = input.value;

    fetch('https://api.github.com/users/' + username)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.message === 'Not Found') {
                resultsDiv.innerHTML = ` `
                errorDiv.innerHTML = `
                <h2>No User under this Name</h2>
                `
                //show error
            } else {
                //show profile
                errorDiv.innerHTML = ` `
                resultsDiv.innerHTML = `
        <img src="${data.avatar_url}" />
        <h2>${data.login}</h2>
        <!--if clause (condition ? valueIfTrue : valueIfFalse)-->
        <h3>${data.bio ? data.bio : 'No bio available'}</h3>
        <p>Followers: ${data.followers}</p>
        <a href="${data.html_url}">View on GitHub</a>
    `
                // then fetch repos
                fetch('https://api.github.com/users/' + username + '/repos')
                    .then(response => response.json())
                    .then(repos => {
                        console.log(repos)
                    })
            }
        })

})

