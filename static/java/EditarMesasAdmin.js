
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
    
    let titulo = document.forms["formulario1"]["titulo"].value; //[nombre del form][name del campo]
    let cant = document.forms["formulario1"]["lugares"].value;
    let fecha = document.forms["formulario1"]["horarios_dis"].value;

    let msg1 = "Faltan datos en:\n";
    
    if (titulo==null || titulo==""){
        msg1=msg1+"Campo 'Titulo'\n";
        res=false;
    }

    if (cant==null || cant==""){
        msg1=msg1+"Campo 'Cantidad lugares'\n";
        res=false;
    }

    if (fecha==null || fecha==""){
        msg1+="Campo 'Fecha'\n";
        res=false;
    }

    if (res==false){
        alert(msg1);
        
    }

    return res
}