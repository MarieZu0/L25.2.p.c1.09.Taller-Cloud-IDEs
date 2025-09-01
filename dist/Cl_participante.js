export default class Cl_participante {
    constructor(cedula, tipoP, edad) {
        this._cedula = cedula;
        this._tipoP = tipoP;
        this._edad = edad;
    }
    set cedula(cedula) {
        this._cedula = cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set tipoP(tipoP) {
        this._tipoP = tipoP;
    }
    get tipoP() {
        return this._tipoP;
    }
    set edad(edad) {
        this._edad = edad;
    }
    get edad() {
        return this._edad;
    }
    montoPagarParti() {
        let monto = 0;
        if (this._tipoP == 1) {
            monto = 10;
        }
        else if (this._tipoP == 2) {
            monto = 15;
        }
        else if (this._tipoP == 3) {
            monto = 20;
        }
        return monto;
    }
}
