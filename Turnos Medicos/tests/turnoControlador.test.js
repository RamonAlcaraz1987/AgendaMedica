const test = require('node:test');
const assert = require('node:assert/strict');
const Turno = require('../entidades/turnoModelo');
const turnoControlador = require('../controllers/turnoControlador');

// Respuesta Express simulada: las pruebas no necesitan un servidor ni MySQL.
function crearRespuesta() {
    return {
        statusCode: 200,
        vista: null,
        datos: null,
        mensaje: null,
        redireccion: null,
        render(vista, datos) {
            this.vista = vista;
            this.datos = datos;
            return this;
        },
        status(codigo) {
            this.statusCode = codigo;
            return this;
        },
        send(mensaje) {
            this.mensaje = mensaje;
            return this;
        },
        redirect(ruta) {
            this.redireccion = ruta;
            return this;
        }
    };
}

test('muestra los turnos del médico de la sesión', async (t) => {
    const turnos = [{ id_turno: 10, horario: '10:00' }];
    const modelo = t.mock.method(Turno, 'getTurnosDelDia', async () => turnos);
    const respuesta = crearRespuesta();

    await turnoControlador.getTurnosDelDia(
        { session: { id_agendamedico: 7 } },
        respuesta
    );

    assert.deepEqual(modelo.mock.calls[0].arguments, [7]);
    assert.equal(respuesta.vista, 'delDia');
    assert.deepEqual(respuesta.datos, {
        turnos,
        id_agendamedico: 7
    });
});

test('muestra una lista vacía si no hay turnos del día', async (t) => {
    t.mock.method(Turno, 'getTurnosDelDia', async () => null);
    const respuesta = crearRespuesta();

    await turnoControlador.getTurnosDelDia(
        { session: { id_agendamedico: 7 } },
        respuesta
    );

    assert.equal(respuesta.vista, 'delDia');
    assert.deepEqual(respuesta.datos.turnos, []);
});

test('filtra los turnos pasados por agenda y fecha seleccionada', async (t) => {
    const turnos = [{ id_turno: 4 }];
    const modelo = t.mock.method(Turno, 'getTurnosPasadosPorFecha', async () => turnos);
    const respuesta = crearRespuesta();

    await turnoControlador.getTurnosPasados(
        { session: { id_agendamedico: 3 }, query: { fecha: '2026-11-30' } },
        respuesta
    );

    assert.deepEqual(modelo.mock.calls[0].arguments, [3, '2026-11-30']);
    assert.equal(respuesta.vista, 'pasados');
    assert.deepEqual(respuesta.datos.turnos, turnos);
});

test('confirma la finalización del turno después de actualizar el estado', async (t) => {
    const modelo = t.mock.method(Turno, 'updateFinalizado', async () => ({ affectedRows: 1 }));
    const respuesta = crearRespuesta();

    await turnoControlador.updateFinalizado(
        { body: { id_turno: 22 } },
        respuesta
    );

    assert.deepEqual(modelo.mock.calls[0].arguments, [22]);
    assert.equal(respuesta.mensaje, 'Turno finalizado');
});

test('devuelve HTTP 500 si falla la finalización de un turno', async (t) => {
    t.mock.method(Turno, 'updateFinalizado', async () => {
        throw new Error('Fallo de base de datos simulado');
    });
    const respuesta = crearRespuesta();

    await turnoControlador.updateFinalizado(
        { body: { id_turno: 22 } },
        respuesta
    );

    assert.equal(respuesta.statusCode, 500);
    assert.equal(respuesta.mensaje, 'Error al actualizar el turno');
});

test('redirige al historial del paciente cuando comienza una atención', async (t) => {
    const modelo = t.mock.method(Turno, 'updateEnAtencion', async () => ({ affectedRows: 1 }));
    const respuesta = crearRespuesta();

    await turnoControlador.updateEnAtencion(
        { params: { id_paciente: 5, id_agendamedico: 3, id_turno: 11 } },
        respuesta
    );

    assert.deepEqual(modelo.mock.calls[0].arguments, ['11']);
    assert.equal(respuesta.redireccion, '/atenciones/historial/5/3/11');
});
