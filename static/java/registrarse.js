
//booleana de formato email
function validarEm(email){
    patron_mail = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    //console.log(patron_mail.test(email))
    if (email==null || email==""){
        res=0
    }
    else if (patron_mail.test(email)==false){
        res=1
    }
    else{
        res=2
    }
    return res

}

//booleana de formato clave
function validarCla(pass){
    if (pass==null || pass==""){
        result=0  
    }

    else if(pass.length<6){
        result=1
    }

    else{
        result=2
    }
    return result
}



//valida del email
function validarEmail(id){
    email = document.getElementById(id).value;
    em=validarEm(email)

    if (em==0 || em==1){
        if(em==0){
            document.getElementById(id).setAttribute("title","Debe completar este campo");
        }
        else{
            document.getElementById(id).setAttribute("title","Debe introducir un e-mail válido");
        }
    }
    else{
        document.getElementById(id).removeAttribute("title");
    }
}

//valida de la clave
function validarClave(id){
    pass = document.getElementById(id).value;
    cla=validarCla(pass)

    if (cla==0){
        document.getElementById(id).setAttribute("title","Debe completar este campo");
    }
    else if (cla==1){
        document.getElementById(id).setAttribute("title","Mínimo 6 caracteres");
    }
    
    else{
        document.getElementById(id).removeAttribute("title");
    }
}

//validacion de campos normales
function validarCampoSimple(id){
    inp=""
    inp=document.getElementById(id).value

    if (inp==null || inp==""){
        document.getElementById(id).setAttribute("title","Debe completar este campo");
    }
    else{
        document.getElementById(id).removeAttribute("title");
    }
}

//validacion de tel
function validarTelefono(id){
    inp=document.getElementById(id).value
    patron=/^\(?\d{2}\)?[\s\.-]?\d{4}[\s\.-]?\d{4}$/

    if (inp==null || inp==""){
        document.getElementById(id).setAttribute("title","Debe completar este campo");
    }

    else if(patron.test(inp)==false){
        document.getElementById(id).setAttribute("title","Ingrese un numero valido");
    }

    else{
        document.getElementById(id).removeAttribute("title");
    }

}

//validacion de fecha + booleana de formato fecha
function validarFecha(id) {
    fecha = document.getElementById(id).value;
    if (fecha == null || fecha == "") {
        document.getElementById(id).setAttribute("title", "Debe completar este campo");
        return 0;
    }
    else {
        let hoy = new Date();
        let fechaNacimiento = new Date(fecha);
        let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
        let m = hoy.getMonth() - fechaNacimiento.getMonth(); //Calcula la diferencia entre el mes actual y el mes de la fecha de nacimiento.
        if (m < 0 || (m === 0 && hoy.getDate() < fechaNacimiento.getDate())) { //evalúa si ya cumplio años.
            edad=-1; //se resta uno a la edad calculada ya que todavia no cumplio
        }
        if (edad < 18) {
            document.getElementById(id).setAttribute("title", "Debe ser mayor de 18 años");
            return 1;
        } else {
            document.getElementById(id).removeAttribute("title");
            return 2;
        }
    }
}


//----------------validacion completa----------------
function validarRegis(){
    res=true
    
    let nom = document.forms["registro"]["fname"].value; //[nombre del form][name del campo]
    let ape = document.forms["registro"]["lname"].value;
    let tel = document.forms["registro"]["tel"].value;
    let email = document.forms["registro"]["email"].value;
    let pass = document.forms["registro"]["pwd"].value;
    let fecha = document.forms["registro"]["fechaNacimiento"].value;

    patron_mail = /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;
    patron_tel = /^\(?\d{2}\)?[\s\.-]?\d{4}[\s\.-]?\d{4}|^\d{10}$/;

    let msg1 = "Debe COMPLETAR:\n";
    let msg2 = "";
    
    if (nom==null || nom==""){
        msg1=msg1+"Campo 'Nombre'\n";
        res=false;
    }
    else if(nom.length<3){
        msg2+="Tu nombre debe tener al menos 3 caracteres\n"
        res=false;
    }

    if (ape==null || ape==""){
        msg1=msg1+"Campo 'Apellido'\n";
        res=false;
    }
    else if(ape.length<4){
        msg2+="Tu apellido debe tener al menos 4 caracteres\n"
        res=false;
    }

    if (tel==null || tel==""){
        msg1+="Campo 'Telefono'\n";
        res=false;
    }

    else if(patron_tel.test(tel)==false){
        msg2+="El Teléfono no es válido \n";
        res=false;
    }

    if (fecha == null || fecha == "") {
        msg1+= "Campo 'Fecha de Nacimiento'\n";
        res=false;
    }
    else {
        resFecha=validarFecha("fechaNacimiento");
        if (resFecha == 1) {
            msg2+= "Debe ser mayor de 18 años\n";
            res=false;
        }
    }

    if (email==null || email==""){
        msg1+="Campo 'Email'\n";
        res=false;
    }

    else if(patron_mail.test(email)==false){
        msg2+="Email no válido \n"
        res=false;
    }

    if (pass==null || pass==""){
        msg1+="Campo 'Contraseña'\n";
        res=false; 
    }

    else if(pass.length<6){
        msg2+="Tu contraseña debe tener al menos 6 caracteres\n"
        res=false;
    }


    if (res==false){
        alert(msg1 + msg2);
        
    }

    return res
}








