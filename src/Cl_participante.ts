export default class Cl_participante {
    private _cedula: string;
    private _tipoP: number;
    private _edad: number;

constructor(cedula: string, tipoP: number, edad: number) {
    this._cedula = cedula;
    this._tipoP = tipoP;
    this._edad = edad;
}

set cedula(cedula: string) {
    this._cedula = cedula;
}
get cedula(): string {
    return this._cedula;
}

set tipoP(tipoP: number) {
    this._tipoP = tipoP;
}
get tipoP(): number {
    return this._tipoP;
}

set edad(edad: number) {
    this._edad = edad;
}
get edad(): number {
    return this._edad;
}

montoPagarParti(): number {
    let monto: number = 0;
    if (this._tipoP == 1) {
        monto = 10;
    } else if (this._tipoP == 2) {
        monto = 15;
    } else if (this._tipoP == 3) {
        monto = 20;
    }
    return monto;
}
}