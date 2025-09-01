/* Se desea llevar un control de los asistentes al taller de programación en la nube, para lo cual
se tiene los siguientes datos por participante: cédula, tipo (1=Estudiante, 2=Profesor, 3=Invitado)
y edad. Los estudiantes pagan $10, los profesores $15 y los invitados $20. Se requiere determinar el
monto a pagar por cada participante, cuál es el tipo de participante má cuantioso, el total recabado,
y el impuesto que pagan los organizadores del taller, sabiendo que es el 30% de lo vendido.

    Al ser consultada por la forma como desean que se presente la salida, se suministra el siguiente
formato, sobre la base de los siguientes datos:
(Cédula, tipo participante, edad)

(23111906, 1, 17), (14567899, 2, 45), (16556788, 3, 25), (23456789, 1, 18)
Monto a pagar por el participante con cédula 23111906 10$
Monto a pagar por el participante con cédula 14567890 15$
Monto a pagar por el participante con cédula 16556788 20$
Monto a pagar por el participante con cédula 23456789 10$
Tipo de participante más cuantioso es Estudiante
Total recabado 55$
Impuesto que pagan los organizadores del taller 16.5$
*/
import Cl_participante from "./Cl_participante.js";
import Cl_taller from "./Cl_taller.js";
let taller = new Cl_taller();
const participante1 = new Cl_participante("23111906", 1, 17);
const participante2 = new Cl_participante("14567899", 2, 45);
const participante3 = new Cl_participante("16556788", 3, 25);
const participante4 = new Cl_participante("23456789", 1, 18);
taller.procesarParticipante(participante1);
taller.procesarParticipante(participante2);
taller.procesarParticipante(participante3);
taller.procesarParticipante(participante4);
console.log("Monto a pagar por el participante con cédula " + participante1.cedula + " $" + participante1.montoPagarParti());
console.log("Monto a pagar por el participante con cédula " + participante2.cedula + " $" + participante2.montoPagarParti());
console.log("Monto a pagar por el participante con cédula " + participante3.cedula + " $" + participante3.montoPagarParti());
console.log("Monto a pagar por el participante con cédula " + participante4.cedula + " $" + participante4.montoPagarParti());
console.log("Tipo de participante más cuantioso es " + taller.tipoParticipanteCuantioso());
console.log("Total recabado $" + taller.totalRecabado());
console.log("Impuesto que pagan los organizadores del taller $" + taller.impuestoOrganizadores());
let salida = document.getElementById("salida");
if (salida) {
    salida.innerHTML =
        `Monto a pagar por el participante con cédula ${participante1.cedula} $${participante1.montoPagarParti()}<br>` +
            `Monto a pagar por the participante con cédula ${participante2.cedula} $${participante2.montoPagarParti()}<br>` +
            `Monto a pagar por the participante con cédula ${participante3.cedula} $${participante3.montoPagarParti()}<br>` +
            `Monto a pagar por the participante con cédula ${participante4.cedula} $${participante4.montoPagarParti()}<br>` +
            `Tipo de participante más cuantioso es ${taller.tipoParticipanteCuantioso()}<br>` +
            `Total recabado $${taller.totalRecabado()}<br>` +
            `Impuesto que pagan los organizadores del taller $${taller.impuestoOrganizadores()}<br>`;
}
