// This file manages the matching process between requestors and volunteers, analyzing provided information and suggesting matches.

document.addEventListener('DOMContentLoaded', function() {
    const matchForm = document.getElementById('matchForm');
    const resultsContainer = document.getElementById('resultsContainer');

    matchForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        const bloodGroup = document.getElementById('bloodGroup').value;
        const locality = document.getElementById('locality').value;

        fetch('/api/match', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ bloodGroup, locality })
        })
        .then(response => response.json())
        .then(data => {
            displayMatches(data);
        })
        .catch(error => {
            console.error('Error:', error);
        });
    });

    function displayMatches(matches) {
        resultsContainer.innerHTML = '';
        if (matches.length === 0) {
            resultsContainer.innerHTML = '<p>No matches found.</p>';
            return;
        }

        matches.forEach(match => {
            const matchElement = document.createElement('div');
            matchElement.classList.add('match');
            matchElement.innerHTML = `
                <p>Volunteer Name: ${match.name}</p>
                <p>Blood Group: ${match.bloodGroup}</p>
                <p>Locality: ${match.locality}</p>
                <button onclick="contactVolunteer('${match.id}')">Contact</button>
            `;
            resultsContainer.appendChild(matchElement);
        });
    }
});

function contactVolunteer(volunteerId) {
    const requestorEmail = prompt("Please enter your email to contact the volunteer:");
    if (requestorEmail) {
        fetch('/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ volunteerId, requestorEmail })
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
        })
        .catch(error => {
            console.error('Error:', error);
        });
    }
}