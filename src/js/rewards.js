function updateRewardLevel(donationCount) {
    let rewardLevel = 0;
    if (donationCount < 5) {
        rewardLevel = 1; // 1 star
    } else if (donationCount >= 5 && donationCount <= 10) {
        rewardLevel = 2; // 2 stars
    } else if (donationCount > 10) {
        rewardLevel = 3; // 3 stars
    }
    return rewardLevel;
}

function displayRewardLevel(rewardLevel) {
    const rewardElement = document.getElementById('reward-level');
    switch (rewardLevel) {
        case 1:
            rewardElement.innerText = 'Reward Level: 1 Star';
            break;
        case 2:
            rewardElement.innerText = 'Reward Level: 2 Stars';
            break;
        case 3:
            rewardElement.innerText = 'Reward Level: 3 Stars';
            break;
        default:
            rewardElement.innerText = 'No Donations Yet';
    }
}

function trackDonations(volunteerId) {
    // Simulated database call to get donation count
    const donationCount = getDonationCountFromDatabase(volunteerId);
    const rewardLevel = updateRewardLevel(donationCount);
    displayRewardLevel(rewardLevel);
}

// Placeholder function to simulate database interaction
function getDonationCountFromDatabase(volunteerId) {
    // This should be replaced with actual database logic
    // For demonstration, returning a static number
    return 7; // Example donation count
}

// Call trackDonations with a sample volunteer ID
trackDonations(1);