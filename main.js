let nombre=prompt("nombre:");

let apellido=prompt("apellido:");

let getEdad = () => {
    let yob = prompt("ano de nacimiento (formato YYYY):");
    let ay = prompt("ano actual (formato YYYY):");
    let intYob = parseInt(yob);
    let intAy = parseInt(ay);
    let edad = (intAy - intYob);
    return edad;
};

let edad = getEdad();

console.log(`tu nombre completo es ${nombre} ${apellido}.`)

console.log(`tu nombre completo es ${nombre} ${apellido}. Edad: ${edad}`)
