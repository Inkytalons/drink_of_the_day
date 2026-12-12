document.addEventListener("DOMContentLoaded", () => {
    fetch('http://localhost:3000/api/data')
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok ' + response.statusText);
            }
            return response.json();
        })
        .then(data => {
            document.getElementById('title').innerText = data.drink;
            document.getElementById('blurb').innerText = data.description;
            document.getElementById('imgCont').innerHTML = `<img src="images/${data.img}" class="img">`;
        })
        .catch(error => {
            console.error('There has been a problem with your fetch operation:', error);
            document.getElementById('title').innerText = "Website Not Allowed";
            document.getElementById('blurb').innerHTML = "Sorry, this website is not on the allowed list of websites to pull data from our service. If you think this is an error, please contact us at nurednexu@holomail.com";
            //document.getElementById('imgCont').innerHTML = `<img src="images/" class="img">`;
        });
});