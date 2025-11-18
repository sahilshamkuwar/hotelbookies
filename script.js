console.log("Hotel Management System loaded!");
<script>
  // Simple JS for success message
  document.getElementById("newsletterForm").addEventListener("submit", function(e) {
    e.preventDefault(); // stop page refresh
    document.getElementById("successMessage").style.display = "block";
    document.getElementById("newsletterForm").reset();
  });
</script>