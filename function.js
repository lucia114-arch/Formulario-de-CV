function updateCV() {
    outNombre.innerText = inNombre.value || "Tu Nombre";
    outPuesto.innerText = inPuesto.value || "Tu Profesión";
    outEmail.innerText = inEmail.value || "correo@ejemplo.com";
    outTelefono.innerText = inTelefono.value || "0000-0000";
    outDireccion.innerText = inDireccion.value || "Tu ciudad, tu país";
    outEducacion.innerText = inEducacion.value || "Agrega tu formación académica.";
    outExperiencia.innerText = inExperiencia.value || "Describe tu experiencia laboral.";
    outHabilidades.innerText = inHabilidades.value || "Lista tus habilidades.";
    outIdiomas.innerText = inIdiomas.value || "Idiomas que dominas.";
}

function loadImage(event) {
    const reader = new FileReader();
    reader.onload = function(){
        outFoto.src = reader.result;
    }
    reader.readAsDataURL(event.target.files[0]);
}

btnDownload.addEventListener("click", function () {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "pt", "a4");
    const cv = document.getElementById("cv-template");

    html2canvas(cv, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL("image/png");
        const imgWidth = doc.internal.pageSize.getWidth();
        const imgHeight = canvas.height * imgWidth / canvas.width;

        doc.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
        doc.save("Curriculum_Estrellado.pdf");
    });
});