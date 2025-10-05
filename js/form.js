// reservation form
document.addEventListener('DOMContentLoaded', function() {  
  const timeSelect = document.getElementById('reservation-time');
 
  // choices.js
  const choices = new Choices(timeSelect, {
    searchEnabled: false,
  });

  // time option
  const timeOptions = [];
  for (let i = 0; i < 24; i++) {
    const hour = i.toString().padStart(2, '0') + ':00';
    timeOptions.push({
      value: hour,
      label: hour,
      selected: false,
      disabled: false
    });
  }

  choices.setChoices(timeOptions, 'value', 'label', true);


});