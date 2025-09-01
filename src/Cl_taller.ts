import Cl_participante from "./Cl_participante.js";

export default class Cl_taller {
    private cntTipo1: number = 0;
    private cntTipo2: number = 0;
    private cntTipo3: number = 0;
    private acMontoPagar: number = 0;

constructor() {}

procesarParticipante(p: Cl_participante): void {
    this.acMontoPagar += p.montoPagarParti();

    if (p.tipoP === 1) {
        this.cntTipo1++;
    } else if (p.tipoP === 2) {
        this.cntTipo2++;
    } else if (p.tipoP === 3) {
        this.cntTipo3++;
    }
}

tipoParticipanteCuantioso(): string {
    let tipoMasCuantioso: string = "";

    if (this.cntTipo1 > this.cntTipo2 && this.cntTipo1 > this.cntTipo3) {
        tipoMasCuantioso = "Estudiante";
    } else if (this.cntTipo2 > this.cntTipo1 && this.cntTipo2 > this.cntTipo3) {
        tipoMasCuantioso = "Profesor";
    } else if (this.cntTipo3 > this.cntTipo1 && this.cntTipo3 > this.cntTipo2) {
        tipoMasCuantioso = "Invitado";
    } else {
        tipoMasCuantioso = "Empate entre tipos de participantes";
    }

    return tipoMasCuantioso;
}

totalRecabado(): number{
    return this.acMontoPagar
}

impuestoOrganizadores(): number{
    return this.acMontoPagar * 0.3;
}

}