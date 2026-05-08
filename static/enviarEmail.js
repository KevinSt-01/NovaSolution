document.getElementById("contactForm").addEventListener("submit",function(e){   
    e.preventDefault();

    emailjs.init("wQ17Bsc25es1kQZyp");
    emailjs.send("service_3jmygjt","template_h0vrzbj", {   
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        message: document.getElementById("message").value,
    })
    .then(function(){   
        document.getElementById("formMsg").textContent = "Mensaje Enviado  ✅";
        document.getElementById("formMsg").style.color = "green";
    },function(error){  
        document.getElementById("formMsg").textContent = "Error al enviar ❌"
        document.getElementById("formMsg").style.color = "red";
        console.error(error);
    });
    document.getElementById("contactForm").reset();
});