Drink of The Day
================

A codebase that simulates the Cross-Origin Resource Sharing system by creating a "client" which makes a request for the latest drink to a "server" of another origin.

# How to Use
1. Navigate to the server folder at terminal: `cd server`.
2. Install both cors and expressjs modules: `npm install cors express`
3. Open the `index.html` file and run a server. `Go live.`
4.  The website should display an image of a drink as well as its description; this shows that the CORS system is working. To illustrate what happens when the "server" does not have the client's origin in his Allowed-Access-Control-Origin header, open the `index.s` file in the server folder.
5. At line 5, change 'http://127.0.0.1:5500' to 'http://127.0.1.1:5500', or any other website of your choice. Now the "server" will not allow localhost access the resource housed within it.
