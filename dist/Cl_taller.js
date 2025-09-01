export default class Cl_taller {
    constructor() {
        this.cntTipo1 = 0;
        this.cntTipo2 = 0;
        this.cntTipo3 = 0;
        this.acMontoPagar = 0;
    }
    procesarParticipante(p) {
        this.acMontoPagar += p.montoPagarParti();
        if (p.tipoP === 1) {
            this.cntTipo1++;
        }
        else if (p.tipoP === 2) {
            this.cntTipo2++;
        }
        else if (p.tipoP === 3) {
            this.cntTipo3++;
        }
    }
    tipoParticipanteCuantioso() {
        let tipoMasCuantioso = "";
        if (this.cntTipo1 > this.cntTipo2 && this.cntTipo1 > this.cntTipo3) {
            tipoMasCuantioso = "Estudiante";
        }
        else if (this.cntTipo2 > this.cntTipo1 && this.cntTipo2 > this.cntTipo3) {
            tipoMasCuantioso = "Profesor";
        }
        else if (this.cntTipo3 > this.cntTipo1 && this.cntTipo3 > this.cntTipo2) {
            tipoMasCuantioso = "Invitado";
        }
        else {
            tipoMasCuantioso = "Empate entre tipos de participantes";
        }
        return tipoMasCuantioso;
    }
    totalRecabado() {
        return this.acMontoPagar;
    }
    impuestoOrganizadores() {
        return this.acMontoPagar * 0.3;
    }
}
