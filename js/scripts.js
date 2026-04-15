let Personas = [
    {
        Nombre:"Juan Carlos",
        Edad:45,
        Altura:1.85
    }
];

function nuevaPersona(){
    let anios, alt, nom;

    anios=parseInt(document.getElementById('idedad').value);
    alt=parseFloat(document.getElementById('idaltura').value);
    nom=String(document.getElementById('idnom').value).toUpperCase();

    let objPersona= 
    {
        nombre: nom, Edad: anios, altura: alt
    }
    Personas.push(objPersona);
    console.log(Personas);
    document.getElementById('idnom').value="";
    document.getElementById('idedad').value="";
    document.getElementById('idaltura').value="";
}


document.getElementById('btningresar').addEventListener('click', nuevaPersona);

document.getElementById('btnmostrartodo').addEventListener('click' , ()=>{
Personas.forEach(per => {
    console.log(`nombre : ${per.nombre}, edad : ${per.edad}, altura: ${per.altura}`);
    
});


})


