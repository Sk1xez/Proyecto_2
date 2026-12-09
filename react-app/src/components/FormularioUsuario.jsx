
import { useState } from 'react'
import { Link } from 'react-router-dom'
import CampoFormulario from './CampoFormulario'
import { listar, comunasDe } from '../data/regiones'
import {
  requerido,
  largoMaximo,
  correoValido,
  contrasenaValida,
  runValido,
  normalizarRun,
  coincideClave, fechaNoFutura, telefonoValido, direccionValida
} from '../utils/validaciones'

const ROLES = [
  { valor: '', texto: 'Seleccione el tipo' },
  { valor: 'Administrador', texto: 'Administrador' },
  { valor: 'Vendedor', texto: 'Vendedor' },
  { valor: 'Cliente', texto: 'Cliente' }
]

const VALORES_VACIOS = {
  run: '',
  nombre: '',
  apellidos: '',
  correo: '',
  contrasena: '',
  confirmar: '',
  rol: '', fechaNacimiento: '', telefono: '', region: '', comuna: '', direccion: ''
}

function FormularioUsuario({
  valoresIniciales = {},
  onGuardar,
  esEdicion = false,
  verificarUnico,
  deshabilitado = false
}) {
  const [valores, setValores] = useState({
    ...VALORES_VACIOS,
    ...valoresIniciales
  })

  const [errores, setErrores] = useState({
    ...VALORES_VACIOS
  })

  const claveObligatoria =
    !esEdicion || valores.contrasena !== ''

  function cambiar(campo, valor) {
    setValores((previos) => ({
      ...previos,
      [campo]: valor,
      ...(campo === 'region' ? { comuna: '' } : {})
    }))

    setErrores((previos) => ({
      ...previos,
      [campo]: ''
    }))
  }

  function enviar(evento) {
    evento.preventDefault()

    if (deshabilitado) return

    const v = valores

    const nuevos = {
      run:
        requerido(v.run) ||
        runValido(v.run),

      nombre:
        requerido(v.nombre) ||
        largoMaximo(v.nombre, 50),

      apellidos:
        requerido(v.apellidos) ||
        largoMaximo(v.apellidos, 100),

      correo:
        requerido(v.correo) ||
        correoValido(v.correo) ||
        largoMaximo(v.correo, 100),

      contrasena: claveObligatoria
        ? requerido(v.contrasena) ||
          contrasenaValida(v.contrasena)
        : '',

      confirmar: claveObligatoria
        ? requerido(v.confirmar) ||
          coincideClave(v.confirmar, v.contrasena)
        : '',

      rol: requerido(v.rol),
      fechaNacimiento: fechaNoFutura(v.fechaNacimiento),
      telefono: telefonoValido(v.telefono),
      region: requerido(v.region), comuna: requerido(v.comuna),
      direccion: requerido(v.direccion) || direccionValida(v.direccion)
    }

    if (verificarUnico) {
      const erroresUnicos = verificarUnico(v)

      for (const [campo, mensaje] of Object.entries(
        erroresUnicos
      )) {
        if (mensaje) {
          nuevos[campo] = mensaje
        }
      }
    }

    setErrores(nuevos)

    const hayErrores = Object.values(nuevos).some(
      (error) => error !== ''
    )

    if (hayErrores) return

    onGuardar({
      run: normalizarRun(v.run),
      nombre: v.nombre.trim(),
      apellidos: v.apellidos.trim(),
      correo: v.correo.trim().toLowerCase(),
      contrasena: v.contrasena,
      rol: v.rol, fechaNacimiento: v.fechaNacimiento || null,
      telefono: v.telefono.trim() || null, region: v.region,
      comuna: v.comuna, direccion: v.direccion.trim()
    })
  }

  return (
    <form onSubmit={enviar} noValidate>
      <CampoFormulario
        etiqueta="RUN"
        id="usuario-run"
        valor={valores.run}
        onChange={(valor) => cambiar('run', valor)}
        error={errores.run}
        placeholder="Sin puntos ni guion"
        deshabilitado={deshabilitado}
      />

      <div className="row">
        <div className="col-md-6">
          <CampoFormulario
            etiqueta="Nombre"
            id="usuario-nombre"
            valor={valores.nombre}
            onChange={(valor) => cambiar('nombre', valor)}
            error={errores.nombre}
            placeholder="Ej: María"
            deshabilitado={deshabilitado}
          />
        </div>

        <div className="col-md-6">
          <CampoFormulario
            etiqueta="Apellidos"
            id="usuario-apellidos"
            valor={valores.apellidos}
            onChange={(valor) => cambiar('apellidos', valor)}
            error={errores.apellidos}
            placeholder="Ej: González"
            deshabilitado={deshabilitado}
          />
        </div>
      </div>

      <CampoFormulario
        etiqueta="Correo electrónico"
        id="usuario-correo"
        tipoEntrada="email"
        valor={valores.correo}
        onChange={(valor) => cambiar('correo', valor)}
        error={errores.correo}
        placeholder="ejemplo@gmail.com"
        deshabilitado={deshabilitado}
      />

      <div className="row">
        <div className="col-md-6">
          <CampoFormulario
            etiqueta={
              esEdicion
                ? 'Nueva contraseña (opcional)'
                : 'Contraseña'
            }
            id="usuario-contrasena"
            tipoEntrada="password"
            autoComplete="new-password"
            valor={valores.contrasena}
            onChange={(valor) =>
              cambiar('contrasena', valor)
            }
            error={errores.contrasena}
            placeholder={
              esEdicion
                ? 'Vacío para mantener la contraseña'
                : 'Mínimo 8 caracteres'
            }
            deshabilitado={deshabilitado}
          />
        </div>

        <div className="col-md-6">
          <CampoFormulario
            etiqueta={
              esEdicion
                ? 'Confirmar nueva contraseña'
                : 'Confirmar contraseña'
            }
            id="usuario-confirmar"
            tipoEntrada="password"
            autoComplete="new-password"
            valor={valores.confirmar}
            onChange={(valor) =>
              cambiar('confirmar', valor)
            }
            error={errores.confirmar}
            deshabilitado={deshabilitado}
          />
        </div>
      </div>

      <CampoFormulario
        etiqueta="Tipo de usuario"
        id="usuario-rol"
        tipo="select"
        valor={valores.rol}
        onChange={(valor) => cambiar('rol', valor)}
        error={errores.rol}
        opciones={ROLES}
        deshabilitado={deshabilitado}
      />

      <div className="row g-3 mb-3">
        <div className="col-md-6"><CampoFormulario etiqueta="Fecha de nacimiento" id="usuario-fecha" tipoEntrada="date" valor={valores.fechaNacimiento} onChange={v => cambiar('fechaNacimiento', v)} error={errores.fechaNacimiento} deshabilitado={deshabilitado} /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Teléfono" id="usuario-telefono" tipoEntrada="tel" valor={valores.telefono} onChange={v => cambiar('telefono', v)} error={errores.telefono} deshabilitado={deshabilitado} /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Región" id="usuario-region" tipo="select" valor={valores.region} onChange={v => cambiar('region', v)} error={errores.region} opciones={[{valor:'', texto:'Seleccione la región'}, ...listar().map(r => ({valor:r.nombre,texto:r.nombre}))]} deshabilitado={deshabilitado} /></div>
        <div className="col-md-6"><CampoFormulario etiqueta="Comuna" id="usuario-comuna" tipo="select" valor={valores.comuna} onChange={v => cambiar('comuna', v)} error={errores.comuna} opciones={[{valor:'', texto:'Seleccione la comuna'}, ...comunasDe(valores.region).map(c => ({valor:c,texto:c}))]} deshabilitado={deshabilitado} /></div>
        <div className="col-12"><CampoFormulario etiqueta="Dirección" id="usuario-direccion" tipo="textarea" valor={valores.direccion} onChange={v => cambiar('direccion', v)} error={errores.direccion} contador={300} deshabilitado={deshabilitado} /></div>
      </div>

      <div className="d-flex gap-2">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={deshabilitado}
        >
          {deshabilitado ? 'Guardando...' : 'Guardar'}
        </button>

        <Link
          to="/admin/usuarios"
          className="btn btn-outline-secondary"
        >
          Cancelar
        </Link>
      </div>
    </form>
  )
}

export default FormularioUsuario
