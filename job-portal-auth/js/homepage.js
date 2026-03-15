// Homepage functionality — form validation and mobile nav
document.addEventListener('DOMContentLoaded', function(){
  
  // Job search form validation
  const searchForm = document.getElementById('jobSearchForm');
  if(searchForm){
    searchForm.addEventListener('submit', function(e){
      e.preventDefault();
      
      // Get values
      const keyword = document.querySelector('input[name="keyword"]').value.trim();
      const location = document.querySelector('input[name="location"]').value.trim();
      const sector = document.querySelector('select[name="sector"]').value;
      
      // Clear previous errors
      document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
      document.querySelectorAll('input, select').forEach(el => el.classList.remove('error'));
      
      let hasError = false;
      
      // Validate keyword
      if(!keyword){
        document.getElementById('keywordError').textContent = 'Please enter a job title or keyword';
        document.getElementById('keywordError').style.display = 'block';
        document.querySelector('input[name="keyword"]').classList.add('error');
        hasError = true;
      }
      
      // Validate location
      if(!location){
        document.getElementById('locationError').textContent = 'Please enter a location';
        document.getElementById('locationError').style.display = 'block';
        document.querySelector('input[name="location"]').classList.add('error');
        hasError = true;
      }
      
      // Validate sector
      if(!sector){
        document.getElementById('sectorError').textContent = 'Please select a sector';
        document.getElementById('sectorError').style.display = 'block';
        document.querySelector('select[name="sector"]').classList.add('error');
        hasError = true;
      }
      
      if(!hasError){
        // Navigate to search results page with parameters
        const params = new URLSearchParams();
        params.set('keyword', keyword);
        params.set('location', location);
        if(sector) params.set('sector', sector);
        window.location.href = `jobs.html?${params.toString()}`;
      }
    });
  }
  
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const center = document.querySelector('.nav-center');
  if(toggle){
    toggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !expanded);
      if(center) center.style.display = expanded ? 'none' : 'flex';
    });
  }
  
  // Dropdown hover for touch devices
  document.querySelectorAll('.has-dropdown > a').forEach(link => {
    link.addEventListener('touchstart', function(e){
      const parent = this.parentElement;
      if(!parent.classList.contains('open')){
        e.preventDefault();
        parent.classList.add('open');
        setTimeout(()=> parent.classList.remove('open'), 3000);
      }
    });
  });
});