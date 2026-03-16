'use strict'

const button = document.getElementById('githubsearch');
const input = document.getElementById('githubusername');
const resultsDiv = document.getElementById('githubviewer');
const errorDiv = document.getElementById('nogithubuserfound')
const resultrepo = document.getElementById('githubrepo');
const errorrepo = document.getElementById('norepofound')


button.addEventListener('click', function () {
    const username = input.value;

    fetch('https://api.github.com/users/' + username)
        .then(response => response.json())
        .then(data => {
            console.log(data)
            if (data.message === 'Not Found') {
                //show error
                resultsDiv.innerHTML = ` `
                errorDiv.innerHTML = `
                <h2>No User under this Name</h2>
                `

            } else {
                //show profile | if clause (condition ? valueIfTrue : valueIfFalse)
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


                        if (repos.length === 0) {
                            //show error
                            resultrepo.innerHTML = ` `
                            errorrepo.innerHTML = `
                            <h2>No Repos for this user</h2>
                            `
                        } else {
                            //Current page for the Back and Next Buttons
                            let currentPage = 0;
                            function showRepos() {
                                let start = currentPage * 4
                                let end = start + 4
                                let currentRepos = repos.slice(start, end)
                                resultrepo.innerHTML = currentRepos.map(repo => `
                                <div>
                                    <h3>${repo.name}</h3>
                                    <p>${repo.description ? repo.description : 'No repo description'}</p>
                                    <p>⭐ ${repo.stargazers_count}</p>
                                    <p>🔱 ${repo.forks_count}</p>
                                    <p>💻 ${repo.language ? repo.language : 'No repo language set'}</p>
                                    <a href="${repo.html_url}">View Repo</a>
                                </div>
                            `).join('') +
                           //Back and Next Buttons with a Page view  
                             `
                            <div class="pagination">
                                <div class="pagination-buttons">
                                    <button id="backBtn" ${currentPage === 0 ? 'disabled' : ''}>Back</button>
                                    <button id="nextBtn" ${end >= repos.length ? 'disabled' : ''}>Next</button>
                                </div>
                                <span>Page ${currentPage + 1} of ${Math.ceil(repos.length / 4)}</span>
                            </div>
                            `
                            //Next Button Clicked Logic
                                document.getElementById('nextBtn').addEventListener('click', function () {
                                    currentPage++
                                    showRepos()
                                })
                            //Back Button Clicked Logic
                                document.getElementById('backBtn').addEventListener('click', function () {
                                    currentPage--
                                    showRepos()
                                })
                            }
                            showRepos();
                        }
                    })
            }
        })

})

