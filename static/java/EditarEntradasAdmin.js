//Validar (aca use la funcion que subiste)
function validar(id){
    dato=""
    dato=document.getElementById(id).value  //Toma lo cargado

    if (dato==null || dato==""){
        document.getElementById(id).setAttribute("title","Debe completar este campo");
    }
    else{
        document.getElementById(id).removeAttribute("title");
    }
}

//----------------validacion completa----------------
function validarR(){
    res=true
    
    let titulo = document.forms["formulario"]["titulo"].value; //[nombre del form][name del campo]
    let deporte = document.forms["formulario"]["deporte"].value;
    let lugar = document.forms["formulario"]["lugar"].value;
    let fecha = document.forms["formulario"]["fecha"].value;
    let descripcion = document.forms["formulario"]["descripcion"].value;
    let entradas = document.forms["formulario"]["entradas"].value;
    let msg1 = "Faltan datos en:\n";
    
    if (titulo==null || titulo==""){
        msg1=msg1+"Campo 'Titulo'\n";
        res=false;
    }
    if (deporte==null || deporte==""){
        msg1=msg1+"Campo 'Deporte'\n";
        res=false;
    }

    if (lugar==null || lugar==""){
        msg1=msg1+"Campo 'Lugar'\n";
        res=false;
    }

    if (fecha==null || fecha==""){
        msg1+="Campo 'Fecha'\n";
        res=false;
    }
    if (descripcion==null || descripcion==""){
        msg1+="Campo 'Descripcion'\n";
        res=false;
    }

    if (entradas==null || entradas==""){
        msg1+="Campo 'Cantidad entradas'\n";
        res=false;
    }
    if (res==false){
        alert(msg1);
        
    }

    return res
}