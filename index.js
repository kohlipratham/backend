require('dotenv').config()
const express = require('express')
const app = express()
const port = 4000

const githubData = {
    "login": "kohlipratham",
    "id": 220592350,
    "node_id": "U_kgDODSX43g",
    "avatar_url": "https://avatars.githubusercontent.com/u/220592350?v=4",
    "gravatar_id": "",
    "url": "https://api.github.com/users/kohlipratham",
    "html_url": "https://github.com/kohlipratham",
    "followers_url": "https://api.github.com/users/kohlipratham/followers",
    "following_url": "https://api.github.com/users/kohlipratham/following{/other_user}",
    "gists_url": "https://api.github.com/users/kohlipratham/gists{/gist_id}",
    "starred_url": "https://api.github.com/users/kohlipratham/starred{/owner}{/repo}",
    "subscriptions_url": "https://api.github.com/users/kohlipratham/subscriptions",
    "organizations_url": "https://api.github.com/users/kohlipratham/orgs",
    "repos_url": "https://api.github.com/users/kohlipratham/repos",
    "events_url": "https://api.github.com/users/kohlipratham/events{/privacy}",
    "received_events_url": "https://api.github.com/users/kohlipratham/received_events",
    "type": "User",
    "user_view_type": "public",
    "site_admin": false,
    "name": "Pratham Kohli",
    "company": null,
    "blog": "",
    "location": "India",
    "email": null,
    "hireable": null,
    "bio": "### 👋 Hey there, I’m Pratham Kohli!\r\n\r\nI'm a **Front-End Web Developer** based in Delhi, India, specializing in Responsive design",
    "twitter_username": null,
    "public_repos": 7,
    "public_gists": 0,
    "followers": 0,
    "following": 0,
    "created_at": "2025-07-13T12:50:50Z",
    "updated_at": "2026-03-02T06:02:32Z"
}

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send('pkdotcom')
})

app.get('/login', (req, res) => {
    res.send('<h1>Please Login at Chai Aur Code</h1>')
})

app.get('/youtube', (req, res) => {
    res.send("<h2>chai aur code</h2>")
})

app.get('/github', (req, res) => {
    res.json(githubData)
})
app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${port}`)
})
