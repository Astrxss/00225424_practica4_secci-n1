console.assert("Legolas" > "Gimi!");

console.clear();

console.dir(window);

const marvel = ['Spider Man', 'Iroman', 'Capitan America', 'Lobezno'];

console.group('Superheroes de Marvel');
marvel.forEach(superhero => console.log(superhero));

console.groupEnd();

function recordatorio(dia, mensajeExtra) {
    let Mensaje;

    if (dia === 'Lunes') {
        
        Mensaje = 'Los Lunes debo atender un cliente especifico.';

    } else if (dia === 'Martes') {

        Mensaje = 'Los Martes visito una agencia fuera de la ciudad.';

    } else if (dia === 'Miercoles') {

        Mensaje = 'Los Miercoles debo llevar a mi hija al ballet (bale).';

    } else if (dia === 'Jueves') {

        Mensaje = 'Los Jueves debo priorizar entregas de desarrollo.';

    } else if (dia === 'Viernes') {

        Mensaje = 'En Viernes debo atender problemas de manera remota.';

    } else if (dia === 'Sabado') {

        Mensaje = 'En Sabado debo hacer lo que mi esposa quiera.';

    } else if (dia === 'Domingo') {

        Mensaje = 'Los Domingos descanso.';

    } else {

        Mensaje = 'No es un dia valido.';

    }

    if (mensajeExtra) {

        Mensaje += ' Nota: ' + mensajeExtra;

    }

    return Mensaje;
}

function mostrarRecordatorio() {
    
    const dia = document.getElementById('dia').value;
    const extra = document.getElementById('extra').value;
    const resultado = recordatorio(dia, extra);

    document.getElementById('resultado').innerText = resultado;
}