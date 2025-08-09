        // Configuración de la redirección
        const redireccionarA = "https://api.whatsapp.com/send?phone=541126535325&text=Quiero%20generar%20un%20usuario%20y%20obtener%20mi%20bonificaci%C3%B3n%20al%20200%25";
        const tiempoTotal = 3; // Tiempo en segundos

        // Inicialización del contador
        let contador = tiempoTotal;
        const elementoContador = document.getElementById("contador");

        // Actualización del contador cada segundo
        const intervalo = setInterval(() => {
            contador--;
            elementoContador.textContent = contador;

            if (contador <= 0) {
                clearInterval(intervalo);
                window.location.href = redireccionarA;
            }
        }, 1000);