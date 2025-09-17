// Load activities from localStorage
function loadActivities() {
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    const activityLog = document.getElementById('activityLog');
    activityLog.innerHTML = '';
  
    activities.forEach((activity, index) => {
      const li = document.createElement('li');
      li.innerHTML = `
        <strong>${activity.activity}</strong> - 
        ${activity.duration} minutes, 
        ${activity.calories} calories burned
        <button onclick="deleteActivity(${index})">Delete</button>
      `;
      activityLog.appendChild(li);
    });
  }
  
  // Add activity
  document.getElementById('fitnessForm').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const activity = document.getElementById('activity').value;
    const duration = document.getElementById('duration').value;
    const calories = document.getElementById('calories').value;
  
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    activities.push({ activity, duration, calories });
    localStorage.setItem('activities', JSON.stringify(activities));
  
    loadActivities();
    document.getElementById('fitnessForm').reset();
  });
  
  // Delete activity
  function deleteActivity(index) {
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    activities.splice(index, 1);
    localStorage.setItem('activities', JSON.stringify(activities));
    loadActivities();
  }
  
  // Clear all activities
  document.getElementById('clearActivities').addEventListener('click', function () {
    localStorage.removeItem('activities');
    loadActivities();
  });
  
  // Load activities on page load
  document.addEventListener('DOMContentLoaded', loadActivities);