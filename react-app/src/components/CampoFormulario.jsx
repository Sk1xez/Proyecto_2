function CampoFormulario({
  etiqueta,
  id,
  valor,
  onChange = () => {},
  error,
  tipo = 'input',
  tipoEntrada = 'text',
  placeholder,
  opciones,
  contador,
  deshabilitado = false,
  autoComplete,
  children
}) {
  const claseControl = error ? 'is-invalid' : ''
  const tokens = { nombre: 'given-name', apellidos: 'family-name', correo: 'email', fecha: 'bday', telefono: 'tel-national', region: 'address-level1', comuna: 'address-level2', direccion: 'street-address', calle: 'address-line1', departamento: 'address-line2', confirmar: 'new-password' }
  const campo = id?.replace(/^usuario-/, '')
  const autocompletar = autoComplete ?? tokens[campo]
  const ayuda = [contador !== undefined && `${id}-contador`, error && `${id}-error`].filter(Boolean).join(' ') || undefined

  return (
    <div className="mb-3">
      <label htmlFor={id} className="form-label">
        {etiqueta}
      </label>

      {tipo === 'textarea' && (
        <textarea
          id={id}
          name={id}
          autoComplete={autocompletar}
          aria-invalid={Boolean(error)}
          aria-describedby={ayuda}
          className={`form-control ${claseControl}`}
          rows="4"
          value={valor}
          placeholder={placeholder}
          disabled={deshabilitado}
          onChange={(evento) => onChange(evento.target.value)}
        />
      )}

      {tipo === 'select' && (
        <select
          id={id}
          name={id}
          autoComplete={autocompletar}
          aria-invalid={Boolean(error)}
          aria-describedby={ayuda}
          className={`form-select ${claseControl}`}
          value={valor}
          disabled={deshabilitado}
          onChange={(evento) => onChange(evento.target.value)}
        >
          {opciones
            ? opciones.map((opcion) => (
                <option key={opcion.valor} value={opcion.valor}>
                  {opcion.texto}
                </option>
              ))
            : children}
        </select>
      )}

      {tipo === 'input' && (
        <input
          id={id}
          name={id}
          autoComplete={autocompletar}
          aria-invalid={Boolean(error)}
          aria-describedby={ayuda}
          type={tipoEntrada}
          className={`form-control ${claseControl}`}
          value={valor}
          placeholder={placeholder}
          disabled={deshabilitado}
          onChange={(evento) => onChange(evento.target.value)}
        />
      )}

      {contador !== undefined && (
        <div id={`${id}-contador`} className="form-text text-end">
          {String(valor).length}/{contador}
        </div>
      )}

      {error && (
        <div id={`${id}-error`} className="invalid-feedback" role="alert">
          {error}
        </div>
      )}
    </div>
  )
}

export default CampoFormulario
